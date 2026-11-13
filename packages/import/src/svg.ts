/**
 * SVG → DesignDoc. Pure (own XML parser), so it runs in a Web Worker and in Node tests.
 *
 * - shapes / paths → ShapeObj (rect & ellipse stay native shapes when the transform has no skew, else `path`);
 *   transforms are flattened into page coordinates, stroke widths scaled.
 * - fills: solid, linear and radial gradients (objectBoundingBox / userSpaceOnUse, gradientTransform, href chains).
 * - <text>/<tspan> → TextObj (lines merged into one text box when they line up), fonts mapped to the manifest.
 * - <image> with data: URLs → ImageObj. External URLs are never fetched (left out, with a note).
 * - <g> → GroupObj (one level, as the editor edits one level of groups); <use>/<symbol>, nested <svg>, <style> classes.
 * - clip-path / mask / pattern fills / filters (without text inside) → the element is kept as a vector picture
 *   (a sanitised standalone SVG asset), so it still looks right.
 * Sanitising: scripts, event handlers, foreignObject and every external reference are dropped; entities are never expanded.
 */
import type { Fill, GroupObj, Obj, Stop, Stroke, TextObj, TextRun } from '@art/schema';
import { Assets, dataUrlBytes, estimateWidth, fileBase, group, imageObj, makeDoc, mergeRuns, newPageObj, pathShape, rectShape, textObj, throwIfAborted, sniffMime } from './build';
export { mergeRuns };
import { parseColor, toHex } from './color';
import { FontMapper } from './fonts';
import {
  I, apply, decompose, ellipseSegs, mul, nums, parsePathD, parseTransform, polySegs, rectSegs, scale, scaleOf, segsBounds, transformSegs, translate,
  unionBox, type Box, type Mat, type Seg,
} from './geom';
import { evenOddToNonZero } from './fillrule';
import { liftBackground, normaliseStops } from './post';
import { ImportError, type FontInfo, type ImportResult } from './types';
import { local, parseXml, serialize, type XNode } from './xml';

export interface SvgOptions {
  name?: string;
  fonts?: FontInfo[];
  signal?: AbortSignal;
}

/* ---------------- CSS (simple selectors from <style>) ---------------- */

interface Compound { tag?: string; id?: string; classes: string[] }
interface Rule { sel: Compound[]; spec: number; order: number; decls: [string, string][] }

function parseDecls(s: string): [string, string][] {
  const out: [string, string][] = [];
  for (const part of s.split(';')) {
    const k = part.indexOf(':');
    if (k < 0) continue;
    const name = part.slice(0, k).trim().toLowerCase();
    const val = part.slice(k + 1).replace(/!important/i, '').trim();
    if (name && val) out.push([name, val]);
  }
  return out;
}

function parseCss(src: string, startOrder = 0): Rule[] {
  const rules: Rule[] = [];
  src = src.replace(/\/\*[\s\S]*?\*\//g, '');
  let i = 0;
  let order = startOrder;
  while (i < src.length) {
    const open = src.indexOf('{', i);
    if (open < 0) break;
    const head = src.slice(i, open).trim();
    // find the matching close brace (at-rules may nest)
    let depth = 1, j = open + 1;
    for (; j < src.length && depth; j++) {
      if (src[j] === '{') depth++;
      else if (src[j] === '}') depth--;
    }
    const body = src.slice(open + 1, j - 1);
    i = j;
    if (head.startsWith('@')) continue; // @media/@font-face/@import… ignored
    const decls = parseDecls(body);
    for (const selRaw of head.split(',')) {
      const sel = selRaw.trim();
      if (!sel || /[:[\]>+~*]/.test(sel)) continue; // only tag/#id/.class compounds with descendant combinators
      const comps: Compound[] = [];
      let spec = 0;
      for (const c of sel.split(/\s+/)) {
        const m = /^([a-zA-Z][\w-]*)?((?:[#.][\w-]+)*)$/.exec(c);
        if (!m) { comps.length = 0; break; }
        const comp: Compound = { classes: [] };
        if (m[1]) { comp.tag = m[1]; spec += 1; }
        for (const t of m[2]!.match(/[#.][\w-]+/g) ?? []) {
          if (t[0] === '#') { comp.id = t.slice(1); spec += 100; } else { comp.classes.push(t.slice(1)); spec += 10; }
        }
        comps.push(comp);
      }
      if (comps.length) rules.push({ sel: comps, spec, order: order++, decls });
    }
  }
  return rules;
}

const matchCompound = (x: XNode, c: Compound) => {
  if (c.tag && local(x) !== c.tag) return false;
  if (c.id && x.attrs.id !== c.id) return false;
  if (c.classes.length) {
    const cls = (x.attrs.class ?? '').split(/\s+/);
    if (!c.classes.every((k) => cls.includes(k))) return false;
  }
  return true;
};

function matches(x: XNode, sel: Compound[]): boolean {
  if (!matchCompound(x, sel[sel.length - 1]!)) return false;
  let k = sel.length - 2;
  let p = x.parent;
  while (k >= 0 && p) {
    if (matchCompound(p, sel[k]!)) k--;
    p = p.parent;
  }
  return k < 0;
}

/* ---------------- styles ---------------- */

const INHERITED = new Set([
  'fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin',
  'font-family', 'font-size', 'font-weight', 'font-style', 'text-anchor', 'visibility', 'letter-spacing', 'color', 'text-decoration',
  'paint-order', 'dominant-baseline',
]);
const PROPS = new Set([...INHERITED, 'opacity', 'display', 'clip-path', 'mask', 'filter', 'stop-color', 'stop-opacity', 'font', 'mix-blend-mode']);
type Style = Record<string, string>;

const UNIT: Record<string, number> = { px: 1, pt: 96 / 72, pc: 16, mm: 96 / 25.4, cm: 96 / 2.54, in: 96, q: 96 / 101.6 };

function len(v: string | undefined, ref = 0, fontSize = 16, dflt = 0): number {
  if (v === undefined || v === '') return dflt;
  const m = /^\s*([-+]?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?)\s*([a-z%]*)\s*$/i.exec(v);
  if (!m) return dflt;
  const n = parseFloat(m[1]!);
  const u = m[2]!.toLowerCase();
  if (!u) return n;
  if (u === '%') return (n / 100) * ref;
  if (u === 'em') return n * fontSize;
  if (u === 'ex') return n * fontSize * 0.5;
  if (u === 'rem') return n * 16;
  return n * (UNIT[u] ?? 1);
}

const BLEND = new Set(['multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity']);

interface Ctx {
  m: Mat;
  style: Style;
  /** viewport for % lengths */
  vw: number;
  vh: number;
  depth: number;
}

class SvgImporter {
  ids = new Map<string, XNode>();
  rules: Rule[] = [];
  cssText = '';
  assets = new Assets();
  notes = new Set<string>();
  fonts: FontMapper;
  pageW = 300;
  pageH = 150;
  constructor(private root: XNode, private o: SvgOptions) {
    this.fonts = new FontMapper(o.fonts ?? []);
    const walk = (x: XNode) => {
      if (x.attrs.id) this.ids.set(x.attrs.id, x);
      if (local(x) === 'style') this.cssText += x.text + '\n';
      x.children.forEach(walk);
    };
    walk(root);
    this.cssText = this.cssText.replace(/@import[^;]*;?/gi, '').replace(/url\(\s*['"]?(?!#)[^)]*\)/gi, 'none');
    this.rules = parseCss(this.cssText);
  }

  /** Own (non-inherited merge) declared properties: presentation attrs < CSS rules < style attribute. */
  declared(x: XNode): Style {
    const s: Style = {};
    for (const [k, v] of Object.entries(x.attrs)) if (PROPS.has(k)) s[k] = v.trim();
    const hits = this.rules.filter((r) => matches(x, r.sel)).sort((a, b) => a.spec - b.spec || a.order - b.order);
    for (const r of hits) for (const [k, v] of r.decls) s[k] = v;
    if (x.attrs.style) for (const [k, v] of parseDecls(x.attrs.style)) s[k] = v;
    if (s.font) expandFont(s);
    return s;
  }

  computed(x: XNode, parent: Style): Style {
    const own = this.declared(x);
    const s: Style = {};
    for (const [k, v] of Object.entries(parent)) if (INHERITED.has(k)) s[k] = v;
    for (const [k, v] of Object.entries(own)) {
      if (v === 'inherit') { if (parent[k] !== undefined) s[k] = parent[k]!; continue; }
      s[k] = v;
    }
    // font-size % / em are relative to the parent size
    if (own['font-size']) s['font-size'] = String(len(own['font-size'], parseFloat(parent['font-size'] ?? '16'), parseFloat(parent['font-size'] ?? '16'), 16));
    return s;
  }

  ref(v: string | undefined): XNode | undefined {
    if (!v) return undefined;
    const m = /url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/.exec(v) ?? /^#(.+)$/.exec(v.trim());
    return m ? this.ids.get(m[1]!) : undefined;
  }

  /* ---------- top ---------- */

  run(): ImportResult {
    const r = this.root;
    const vb = r.attrs.viewBox ? nums(r.attrs.viewBox) : [];
    const hasVb = vb.length === 4 && vb[2]! > 0 && vb[3]! > 0;
    let w = len(r.attrs.width, hasVb ? vb[2]! : 300, 16, NaN);
    let h = len(r.attrs.height, hasVb ? vb[3]! : 150, 16, NaN);
    if (/%/.test(r.attrs.width ?? '')) w = NaN;
    if (/%/.test(r.attrs.height ?? '')) h = NaN;
    if (!(w > 0) && !(h > 0)) {
      w = hasVb ? vb[2]! : 300;
      h = hasVb ? vb[3]! : 150;
    } else if (!(w > 0)) w = hasVb ? (h * vb[2]!) / vb[3]! : 300;
    else if (!(h > 0)) h = hasVb ? (w * vb[3]!) / vb[2]! : 150;
    // very small or huge SVGs (icons, maps) get a workable page size: keep the aspect ratio
    let k = 1;
    const big = Math.max(w, h);
    if (big < 200) k = 1080 / big;
    else if (big > 8000) k = 8000 / big;
    this.pageW = w * k;
    this.pageH = h * k;
    let m: Mat = scale(k);
    if (hasVb) m = mul(m, viewBoxMatrix(vb, w, h, r.attrs.preserveAspectRatio));
    const ctx: Ctx = { m, style: this.computed(r, { fill: '#000000', 'font-size': '16' }), vw: hasVb ? vb[2]! : w, vh: hasVb ? vb[3]! : h, depth: 0 };
    let objs = this.children(r, ctx);
    objs = finalize(objs);
    const bg = liftBackground(objs, this.pageW, this.pageH);
    const page = newPageObj(bg.objects, bg.bg ?? { t: 'solid', c: '#ffffff' });
    const doc = makeDoc(this.o.name ? fileBase(this.o.name) : 'Imported SVG', this.pageW, this.pageH, [page], this.assets.assets);
    if (!page.objects.length && !bg.bg) throw new ImportError('empty');
    return { doc, blobs: this.assets.blobs, fonts: this.fonts.report(), notes: [...this.notes], kind: 'svg', sourcePages: 1 };
  }

  children(x: XNode, ctx: Ctx): Obj[] {
    const out: Obj[] = [];
    for (const c of x.children) {
      throwIfAborted(this.o.signal);
      const r = this.node(c, ctx);
      if (r) out.push(...r);
    }
    return out;
  }

  /** Converts one element. Returns objects in page coordinates (groups may nest; `finalize` flattens). */
  node(x: XNode, pctx: Ctx, viaUse = false): Obj[] | null {
    const tag = local(x);
    if (SKIP.has(tag)) return null;
    if (pctx.depth > 60) return null;
    const style = this.computed(x, pctx.style);
    if (style.display === 'none') return null;
    if (tag === 'symbol' && !viaUse) return null;
    const own = parseTransform(x.attrs.transform);
    const ctx: Ctx = { ...pctx, m: mul(pctx.m, own), style, depth: pctx.depth + 1 };
    const opacity = clamp01(parseFloat(style.opacity ?? '1'));
    if (opacity <= 0) return null;

    // things we cannot represent natively → keep as a vector picture
    const clip = style['clip-path'] && style['clip-path'] !== 'none' ? this.ref(style['clip-path']) : undefined;
    const mask = style.mask && style.mask !== 'none' ? this.ref(style.mask) : undefined;
    const filt = style.filter && style.filter !== 'none' ? this.ref(style.filter) : undefined;
    const fillRef = this.ref(style.fill);
    const patternFill = !!fillRef && local(fillRef) === 'pattern';
    if (clip || mask || filt || (patternFill && tag !== 'g')) {
      const plain = { ...ctx, style: { ...style, 'clip-path': 'none', mask: 'none', filter: 'none' } };
      const inner = this.convert(x, tag, plain);
      const bb = boundsOf(inner);
      if (!bb) return null;
      if (clip && !mask && !filt && !patternFill && this.clipIsHarmless(clip, ctx, bb)) return wrapOpacity(inner, opacity);
      if (filt && !clip && !mask && hasText(x)) {
        this.notes.add('Some effects (shadows, blurs) were left out so the text stays editable.');
        return wrapOpacity(inner, opacity);
      }
      const pic = this.picture(x, pctx, bb, !!filt);
      if (pic) {
        this.notes.add('Clipped, masked or filtered parts were kept as pictures so they look the same.');
        return [{ ...pic, opacity: r3(opacity) }];
      }
      return wrapOpacity(inner, opacity);
    }
    const objs = this.convert(x, tag, ctx);
    if (!objs) return null;
    if (style['mix-blend-mode'] && BLEND.has(style['mix-blend-mode'])) for (const o of objs) o.blend = style['mix-blend-mode'] as Obj['blend'];
    return wrapOpacity(objs, opacity, tag === 'g' || tag === 'a' || tag === 'svg' || tag === 'switch' || tag === 'use' || tag === 'symbol');
  }

  convert(x: XNode, tag: string, ctx: Ctx): Obj[] | null {
    switch (tag) {
      case 'g':
      case 'a': {
        const kids = this.children(x, ctx);
        const g = group0(kids, x.attrs.id ?? x.attrs['inkscape:label']);
        return g ? [g] : null;
      }
      case 'switch': {
        const first = x.children.find((c) => !SKIP.has(local(c)) && !c.attrs.requiredExtensions);
        return first ? this.node(first, ctx) : null;
      }
      case 'svg': {
        const vb = x.attrs.viewBox ? nums(x.attrs.viewBox) : [];
        const w = len(x.attrs.width, ctx.vw, 16, ctx.vw);
        const h = len(x.attrs.height, ctx.vh, 16, ctx.vh);
        let m = mul(ctx.m, translate(len(x.attrs.x, ctx.vw), len(x.attrs.y, ctx.vh)));
        if (vb.length === 4 && vb[2]! > 0 && vb[3]! > 0) m = mul(m, viewBoxMatrix(vb, w, h, x.attrs.preserveAspectRatio));
        const kids = this.children(x, { ...ctx, m, vw: vb[2] ?? w, vh: vb[3] ?? h });
        const g = group0(kids);
        return g ? [g] : null;
      }
      case 'use': {
        const t = this.ref(x.attrs.href ?? x.attrs['xlink:href']);
        if (!t || isAncestor(t, x)) return null;
        let m = mul(ctx.m, translate(len(x.attrs.x, ctx.vw), len(x.attrs.y, ctx.vh)));
        if (local(t) === 'symbol') {
          const vb = t.attrs.viewBox ? nums(t.attrs.viewBox) : [];
          const w = len(x.attrs.width ?? t.attrs.width, ctx.vw, 16, vb[2] ?? ctx.vw);
          const h = len(x.attrs.height ?? t.attrs.height, ctx.vh, 16, vb[3] ?? ctx.vh);
          if (vb.length === 4 && vb[2]! > 0 && vb[3]! > 0) m = mul(m, viewBoxMatrix(vb, w, h, t.attrs.preserveAspectRatio));
          const style = this.computed(t, ctx.style);
          const kids = this.children(t, { ...ctx, m, style });
          const g = group0(kids);
          return g ? [g] : null;
        }
        return this.node(t, { ...ctx, m }, true);
      }
      case 'symbol': {
        const kids = this.children(x, ctx);
        const g = group0(kids);
        return g ? [g] : null;
      }
      case 'rect':
      case 'circle':
      case 'ellipse':
      case 'line':
      case 'polyline':
      case 'polygon':
      case 'path':
        return this.shape(x, tag, ctx);
      case 'text':
        return this.text(x, ctx);
      case 'image':
        return this.image(x, ctx);
      default:
        return null;
    }
  }

  /* ---------- shapes ---------- */

  geometry(x: XNode, tag: string, ctx: Ctx): { segs: Seg[]; prim?: { kind: 'rect' | 'ellipse'; x: number; y: number; w: number; h: number; rx: number; ry: number }; open: boolean } | null {
    const a = x.attrs;
    const L = (v: string | undefined, ref: number) => len(v, ref, parseFloat(ctx.style['font-size'] ?? '16'));
    switch (tag) {
      case 'rect': {
        const w = L(a.width, ctx.vw), h = L(a.height, ctx.vh);
        if (!(w > 0 && h > 0)) return null;
        let rx = a.rx !== undefined ? L(a.rx, ctx.vw) : NaN;
        let ry = a.ry !== undefined ? L(a.ry, ctx.vh) : NaN;
        if (Number.isNaN(rx)) rx = Number.isNaN(ry) ? 0 : ry;
        if (Number.isNaN(ry)) ry = rx;
        const X = L(a.x, ctx.vw), Y = L(a.y, ctx.vh);
        return { segs: rectSegs(X, Y, w, h, rx, ry), prim: { kind: 'rect', x: X, y: Y, w, h, rx: Math.min(rx, w / 2), ry: Math.min(ry, h / 2) }, open: false };
      }
      case 'circle': {
        const r = L(a.r, Math.hypot(ctx.vw, ctx.vh) / Math.SQRT2);
        if (!(r > 0)) return null;
        const cx = L(a.cx, ctx.vw), cy = L(a.cy, ctx.vh);
        return { segs: ellipseSegs(cx, cy, r, r), prim: { kind: 'ellipse', x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, rx: 0, ry: 0 }, open: false };
      }
      case 'ellipse': {
        const rx = L(a.rx, ctx.vw), ry = L(a.ry, ctx.vh);
        if (!(rx > 0 && ry > 0)) return null;
        const cx = L(a.cx, ctx.vw), cy = L(a.cy, ctx.vh);
        return { segs: ellipseSegs(cx, cy, rx, ry), prim: { kind: 'ellipse', x: cx - rx, y: cy - ry, w: 2 * rx, h: 2 * ry, rx: 0, ry: 0 }, open: false };
      }
      case 'line':
        return { segs: [{ c: 'M', x: L(a.x1, ctx.vw), y: L(a.y1, ctx.vh) }, { c: 'L', x: L(a.x2, ctx.vw), y: L(a.y2, ctx.vh) }], open: true };
      case 'polyline':
      case 'polygon': {
        const p = nums(a.points ?? '');
        if (p.length < 4) return null;
        return { segs: polySegs(p, tag === 'polygon'), open: tag === 'polyline' };
      }
      case 'path': {
        const segs = parsePathD(a.d ?? '');
        return segs.length ? { segs, open: !segs.some((s) => s.c === 'Z') } : null;
      }
    }
    return null;
  }

  shape(x: XNode, tag: string, ctx: Ctx): Obj[] | null {
    const g = this.geometry(x, tag, ctx);
    if (!g) return null;
    const st = ctx.style;
    if (st.visibility === 'hidden' || st.visibility === 'collapse') return null;
    const pageSegs = transformSegs(g.segs, ctx.m);
    const bb = segsBounds(pageSegs);
    if (!bb) return null;
    const userBox = segsBounds(g.segs) ?? bb;
    const fill = g.open && tag === 'line' ? { t: 'none' as const } : this.paint(st.fill ?? '#000000', parseFloat(st['fill-opacity'] ?? '1'), st, ctx.m, userBox, bb);
    const stroke = this.stroke(st, ctx.m);
    if (fill.t === 'none' && !stroke) return null;
    if (st['marker-start'] || st['marker-end'] || x.attrs['marker-end'] || x.attrs['marker-start']) this.notes.add('Arrow heads (SVG markers) were left out.');
    // native rect / ellipse when the transform keeps right angles
    const dec = decompose(ctx.m);
    if (g.prim && dec && (g.prim.kind === 'ellipse' || Math.abs(dec.sx - dec.sy) < 1e-3 * dec.sx || g.prim.rx === 0)) {
      const p = g.prim;
      const [cx, cy] = apply(ctx.m, p.x + p.w / 2, p.y + p.h / 2);
      const w = p.w * dec.sx, h = p.h * dec.sy;
      const box = { x: cx - w / 2, y: cy - h / 2, w, h };
      if (p.kind === 'ellipse' || p.rx === p.ry) {
        const fillRel = fill.t === 'linear' || fill.t === 'radial' ? this.paint(st.fill ?? '', parseFloat(st['fill-opacity'] ?? '1'), st, ctx.m, userBox, box, dec.rot) : fill;
        return [rectShape(box, fillRel, stroke, p.rx * dec.sx, normRot(dec.rot), p.kind)];
      }
    }
    let segs = pageSegs;
    if ((st['fill-rule'] ?? 'nonzero') === 'evenodd' && fill.t !== 'none') segs = evenOddToNonZero(segs);
    const s = pathShape(segs, fill, stroke, x.attrs.id);
    return s ? [s] : null;
  }

  stroke(st: Style, m: Mat): Stroke | undefined {
    const p = st.stroke;
    if (!p || p === 'none') return undefined;
    const w = len(st['stroke-width'] ?? '1', 1, parseFloat(st['font-size'] ?? '16'), 1) * scaleOf(m);
    if (!(w > 0)) return undefined;
    let c = this.solid(p, parseFloat(st['stroke-opacity'] ?? '1'), st);
    if (!c) return undefined;
    const s: Stroke = { c, w: r3(w) };
    const dash = st['stroke-dasharray'];
    if (dash && dash !== 'none') {
      const d = nums(dash).map((v) => r3(v * scaleOf(m)));
      if (d.length && d.some((v) => v > 0)) s.dash = d.length % 2 ? [...d, ...d] : d;
    }
    const cap = st['stroke-linecap'];
    if (cap === 'round' || cap === 'square' || cap === 'butt') s.cap = cap;
    const join = st['stroke-linejoin'];
    if (join === 'round' || join === 'bevel' || join === 'miter') s.join = join;
    return s;
  }

  /** A single colour for paints that cannot be gradients (strokes, text runs). */
  solid(p: string, alpha: number, st: Style): string | null {
    const t = this.ref(p);
    if (t) {
      const stops = this.stops(t);
      if (stops.length) return stops[0]!.c;
      const fb = /\)\s*(.+)$/.exec(p)?.[1];
      return fb ? this.solid(fb, alpha, st) : null;
    }
    const v = p.trim() === 'currentColor' ? st.color ?? '#000000' : p;
    const c = parseColor(v);
    return c ? toHex(c, clamp01(alpha)) : null;
  }

  /** Fill for an element: solid / linear / radial / none. `bb` = page box of the object the fill is relative to. */
  paint(p: string, alpha: number, st: Style, m: Mat, userBox: Box, bb: Box, rotDeg = 0): Fill {
    if (!p || p === 'none') return { t: 'none' };
    const t = this.ref(p);
    if (t) {
      const kind = local(t);
      if (kind === 'linearGradient' || kind === 'radialGradient') {
        const f = this.gradient(t, alpha, m, userBox, bb, rotDeg);
        if (f) return f;
      }
      const fb = /\)\s*(.+)$/.exec(p)?.[1];
      if (fb && fb !== 'none') return this.paint(fb, alpha, st, m, userBox, bb);
      const c = this.solid(p, alpha, st);
      return c ? { t: 'solid', c } : { t: 'none' };
    }
    const c = this.solid(p, alpha, st);
    return c ? { t: 'solid', c } : { t: 'none' };
  }

  gattr(g: XNode, name: string, seen = new Set<XNode>()): string | undefined {
    if (g.attrs[name] !== undefined) return g.attrs[name];
    seen.add(g);
    const parent = this.ref(g.attrs.href ?? g.attrs['xlink:href']);
    return parent && !seen.has(parent) ? this.gattr(parent, name, seen) : undefined;
  }

  stops(g: XNode, alpha = 1, seen = new Set<XNode>()): Stop[] {
    const own = g.children.filter((c) => local(c) === 'stop');
    if (!own.length) {
      seen.add(g);
      const parent = this.ref(g.attrs.href ?? g.attrs['xlink:href']);
      return parent && !seen.has(parent) ? this.stops(parent, alpha, seen) : [];
    }
    let last = 0;
    return own.map((s) => {
      const st = this.computed(s, {});
      const off = s.attrs.offset ?? '0';
      let o = off.endsWith('%') ? parseFloat(off) / 100 : parseFloat(off);
      o = Math.max(last, clamp01(Number.isFinite(o) ? o : 0));
      last = o;
      const c = parseColor(st['stop-color'] ?? 'black') ?? { r: 0, g: 0, b: 0, a: 1 };
      return { o: r3(o), c: toHex(c, clamp01(parseFloat(st['stop-opacity'] ?? '1')) * clamp01(alpha)) };
    });
  }

  gradient(g: XNode, alpha: number, m: Mat, ub: Box, bb: Box, rotDeg: number): Fill | null {
    const stops = this.stops(g, alpha);
    if (!stops.length) return null;
    if (stops.length === 1) return { t: 'solid', c: stops[0]!.c };
    const units = this.gattr(g, 'gradientUnits') ?? 'objectBoundingBox';
    const gt = parseTransform(this.gattr(g, 'gradientTransform'));
    const obb = units !== 'userSpaceOnUse';
    const unitM: Mat = obb ? [ub.w || 1, 0, 0, ub.h || 1, ub.x, ub.y] : I;
    const full = mul(m, mul(unitM, gt));
    const L = (name: string, d: string, ref: number) => {
      const v = this.gattr(g, name) ?? d;
      return v.endsWith('%') ? (parseFloat(v) / 100) * (obb ? 1 : ref) : parseFloat(v);
    };
    // object rotation: the fill is expressed in the object's own (unrotated) box
    const toBox = rotDeg ? mul(rotateAbout(-rotDeg, bb.x + bb.w / 2, bb.y + bb.h / 2), I) : I;
    if (local(g) === 'linearGradient') {
      const p1 = apply(toBox, ...apply(full, L('x1', '0%', this.pageW), L('y1', '0%', this.pageH)));
      const p2 = apply(toBox, ...apply(full, L('x2', '100%', this.pageW), L('y2', '0%', this.pageH)));
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      const ln = Math.hypot(dx, dy);
      if (ln < 1e-9) return { t: 'solid', c: stops[stops.length - 1]!.c };
      const ux = dx / ln, uy = dy / ln;
      const angle = (Math.atan2(ux, -uy) * 180) / Math.PI;
      // CSS gradient line through the box centre, length = projection of the box on the direction
      const half = (Math.abs(bb.w * ux) + Math.abs(bb.h * uy)) / 2 || 1;
      const cx = bb.x + bb.w / 2, cy = bb.y + bb.h / 2;
      const tOf = (p: [number, number]) => ((p[0] - cx) * ux + (p[1] - cy) * uy) / (2 * half) + 0.5;
      const t1 = tOf(p1), t2 = tOf(p2);
      const mapped = stops.map((s) => ({ o: t1 + s.o * (t2 - t1), c: s.c }));
      return { t: 'linear', angle: r3(((angle % 360) + 360) % 360), stops: normaliseStops(mapped) };
    }
    const c = apply(toBox, ...apply(full, L('cx', '50%', this.pageW), L('cy', '50%', this.pageH)));
    const r = L('r', '50%', Math.hypot(this.pageW, this.pageH) / Math.SQRT2) * scaleOf(full);
    const big = Math.max(bb.w, bb.h) || 1;
    return { t: 'radial', cx: r3((c[0] - bb.x) / (bb.w || 1)), cy: r3((c[1] - bb.y) / (bb.h || 1)), r: r3(r / big), stops: normaliseStops(stops) };
  }

  /* ---------- clip / picture fallback ---------- */

  /** A clip-path made of one axis-aligned rectangle that does not cut anything visible can be ignored. */
  clipIsHarmless(clip: XNode, ctx: Ctx, content: Box): boolean {
    const kids = clip.children.filter((c) => !SKIP.has(local(c)));
    if (kids.length !== 1 || local(kids[0]!) !== 'rect') return false;
    const units = clip.attrs.clipPathUnits;
    if (units === 'objectBoundingBox') return false;
    const rk = kids[0]!;
    const m = mul(mul(ctx.m, parseTransform(clip.attrs.transform)), parseTransform(rk.attrs.transform));
    const dec = decompose(m);
    if (!dec || Math.abs(normRot(dec.rot)) > 0.01 || rk.attrs.rx || rk.attrs.ry) return false;
    const segs = transformSegs(rectSegs(len(rk.attrs.x, ctx.vw), len(rk.attrs.y, ctx.vh), len(rk.attrs.width, ctx.vw), len(rk.attrs.height, ctx.vh)), m);
    const cb = segsBounds(segs);
    if (!cb) return false;
    const e = 0.75;
    const contains = (b: Box) => cb.x <= b.x + e && cb.y <= b.y + e && cb.x + cb.w >= b.x + b.w - e && cb.y + cb.h >= b.y + b.h - e;
    // either nothing is cut, or the clip covers the whole page (the page edge clips anyway)
    return contains(content) || contains({ x: 0, y: 0, w: this.pageW, h: this.pageH });
  }

  /** The element (with its defs and inherited style) as a sanitised standalone SVG picture placed over `bb`. */
  picture(x: XNode, pctx: Ctx, bb: Box, filtered: boolean): Obj | null {
    const pad = filtered ? Math.max(4, 0.12 * Math.max(bb.w, bb.h)) : 1;
    let box = { x: bb.x - pad, y: bb.y - pad, w: bb.w + 2 * pad, h: bb.h + 2 * pad };
    // clip to the page (anything outside is invisible anyway)
    const x0 = Math.max(0, box.x), y0 = Math.max(0, box.y), x1 = Math.min(this.pageW, box.x + box.w), y1 = Math.min(this.pageH, box.y + box.h);
    if (x1 - x0 < 0.5 || y1 - y0 < 0.5) return null;
    box = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    const refs = new Set<XNode>();
    const collect = (n: XNode) => {
      const scan = (v: string) => {
        for (const mm of v.matchAll(/url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/g)) add(this.ids.get(mm[1]!));
        const h = /^#(.+)$/.exec(v.trim());
        if (h) add(this.ids.get(h[1]!));
      };
      for (const v of Object.values(n.attrs)) scan(v);
      const st = this.declared(n);
      for (const v of Object.values(st)) scan(v);
      n.children.forEach(collect);
    };
    const add = (n: XNode | undefined) => {
      if (!n || refs.has(n) || isAncestor(n, x)) return;
      refs.add(n);
      collect(n);
    };
    collect(x);
    const inherited = Object.entries(pctx.style)
      .filter(([k]) => INHERITED.has(k))
      .map(([k, v]) => `${k}="${escAttr(v)}"`)
      .join(' ');
    const m = pctx.m;
    const defs = [...refs].map((n) => sanitize(n)).join('');
    const css = this.cssText.trim() ? `<style>${this.cssText.replace(/</g, '')}</style>` : '';
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${r3(box.w)}" height="${r3(box.h)}" viewBox="${r3(box.x)} ${r3(box.y)} ${r3(box.w)} ${r3(box.h)}">` +
      css + (defs ? `<defs>${defs}</defs>` : '') +
      `<g transform="matrix(${m.map((v) => +v.toFixed(6)).join(' ')})" ${inherited}>${sanitize(x, true)}</g></svg>`;
    const bytes = new TextEncoder().encode(svg);
    const a = this.assets.add(bytes, 'image/svg+xml', r3(box.w), r3(box.h), 'Imported vector part');
    return a ? { ...imageObj(a, box), name: 'Vector part' } : null;
  }

  /* ---------- images ---------- */

  image(x: XNode, ctx: Ctx): Obj[] | null {
    const href = (x.attrs.href ?? x.attrs['xlink:href'] ?? '').trim();
    if (ctx.style.visibility === 'hidden') return null;
    const d = href.startsWith('data:') ? dataUrlBytes(href) : null;
    if (!d) {
      if (href) this.notes.add('Images linked from other websites or files were left out (nothing is downloaded).');
      return null;
    }
    let { bytes, mime } = d;
    const sniffed = sniffMime(bytes);
    if (sniffed) mime = sniffed;
    if (!/^image\/(png|jpe?g|gif|webp|bmp|svg\+xml)$/.test(mime)) return null;
    if (mime === 'image/svg+xml') {
      try {
        bytes = new TextEncoder().encode(sanitize(parseXml(new TextDecoder().decode(bytes)), true));
      } catch { return null; }
    }
    const a = this.assets.add(bytes, mime);
    if (!a) return null;
    const X = len(x.attrs.x, ctx.vw), Y = len(x.attrs.y, ctx.vh);
    let W = len(x.attrs.width, ctx.vw, 16, NaN), H = len(x.attrs.height, ctx.vh, 16, NaN);
    if (!(W > 0) && !(H > 0)) { W = a.w; H = a.h; }
    else if (!(W > 0)) W = (H * a.w) / a.h;
    else if (!(H > 0)) H = (W * a.h) / a.w;
    // preserveAspectRatio: meet (fit inside) / slice (crop) / none (stretch)
    const par = (x.attrs.preserveAspectRatio ?? 'xMidYMid meet').trim();
    let vx = X, vy = Y, vw = W, vh = H;
    let crop: { x: number; y: number; w: number; h: number } | undefined;
    if (!par.startsWith('none')) {
      const [ax, ay] = alignOf(par);
      const sc = par.includes('slice') ? Math.max(W / a.w, H / a.h) : Math.min(W / a.w, H / a.h);
      const iw = a.w * sc, ih = a.h * sc;
      if (par.includes('slice')) {
        const cw = W / sc, ch = H / sc;
        crop = { x: r3((a.w - cw) * ax), y: r3((a.h - ch) * ay), w: r3(cw), h: r3(ch) };
      } else {
        vx = X + (W - iw) * ax;
        vy = Y + (H - ih) * ay;
        vw = iw;
        vh = ih;
      }
    }
    const dec = decompose(ctx.m);
    const [cx, cy] = apply(ctx.m, vx + vw / 2, vy + vh / 2);
    if (dec) {
      const w = vw * dec.sx, h = vh * dec.sy;
      const o = imageObj(a, { x: cx - w / 2, y: cy - h / 2, w, h }, normRot(dec.rot), crop);
      if (dec.flip) o.flipY = true;
      return [o];
    }
    const bb = segsBounds(transformSegs(rectSegs(vx, vy, vw, vh), ctx.m))!;
    return [imageObj(a, bb, 0, crop)];
  }

  /* ---------- text ---------- */

  text(x: XNode, ctx: Ctx): Obj[] | null {
    interface Piece { text: string; st: Style }
    interface Chunk { x: number; y: number; anchor: string; pieces: Piece[]; st: Style }
    const chunks: Chunk[] = [];
    const fs0 = parseFloat(ctx.style['font-size'] ?? '16');
    let cx = len(first(x.attrs.x), ctx.vw, fs0) + len(first(x.attrs.dx), ctx.vw, fs0);
    let cy = len(first(x.attrs.y), ctx.vh, fs0) + len(first(x.attrs.dy), ctx.vh, fs0);
    let cur: Chunk | null = null;
    const startChunk = (st: Style) => {
      cur = { x: cx, y: cy, anchor: st['text-anchor'] ?? 'start', pieces: [], st };
      chunks.push(cur);
    };
    const advance = (t: string, st: Style) => {
      cx += estimateWidth(t, parseFloat(st['font-size'] ?? '16'), weightOf(st['font-weight']));
    };
    const visit = (n: XNode, st: Style, isRoot: boolean) => {
      if (!isRoot) {
        const fs = parseFloat(st['font-size'] ?? '16');
        const hasX = n.attrs.x !== undefined, hasY = n.attrs.y !== undefined;
        const dy = len(first(n.attrs.dy), ctx.vh, fs);
        const dx = len(first(n.attrs.dx), ctx.vw, fs);
        if (hasX) cx = len(first(n.attrs.x), ctx.vw, fs);
        if (hasY) cy = len(first(n.attrs.y), ctx.vh, fs);
        cx += dx;
        cy += dy;
        if (hasX || hasY || dy) cur = null;
      }
      for (const p of n.parts) {
        if (typeof p === 'string') {
          const t = p.replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ');
          if (!t) continue;
          if (!cur) {
            if (!t.trim()) continue;
            startChunk(st);
          }
          const c = cur!;
          const txt = c.pieces.length ? t : t.replace(/^\s+/, '');
          c.pieces.push({ text: txt, st });
          advance(txt, st);
        } else {
          const tag = local(p);
          if (tag !== 'tspan' && tag !== 'textPath' && tag !== 'a') continue;
          if (tag === 'textPath') this.notes.add('Text on a path was imported as straight text.');
          const cst = this.computed(p, st);
          if (cst.display === 'none') continue;
          visit(p, cst, false);
        }
      }
    };
    visit(x, ctx.style, true);
    for (const c of chunks) {
      const last = c.pieces[c.pieces.length - 1];
      if (last) last.text = last.text.replace(/\s+$/, '');
      c.pieces = c.pieces.filter((p) => p.text);
    }
    const live = chunks.filter((c) => c.pieces.length);
    if (!live.length) return null;
    // merge consecutive chunks that form a paragraph (same x & anchor & size, steady line steps)
    const blocks: Chunk[][] = [];
    for (const c of live) {
      const b = blocks[blocks.length - 1];
      const prev = b?.[b.length - 1];
      const size = parseFloat(c.st['font-size'] ?? '16');
      if (b && prev && Math.abs(prev.x - c.x) < size * 0.2 && prev.anchor === c.anchor && sameFont(prev.st, c.st)) {
        const step = c.y - prev.y;
        const want = b.length > 1 ? b[1]!.y - b[0]!.y : step;
        if (step > size * 0.8 && step < size * 2.6 && Math.abs(step - want) < size * 0.15) { b.push(c); continue; }
      }
      blocks.push([c]);
    }
    const out: Obj[] = [];
    const dec = decompose(ctx.m) ?? { rot: 0, sx: scaleOf(ctx.m), sy: scaleOf(ctx.m), flip: false };
    for (const b of blocks) {
      const st0 = b[0]!.st;
      const size = parseFloat(st0['font-size'] ?? '16');
      const lineH = b.length > 1 ? (b[b.length - 1]!.y - b[0]!.y) / (b.length - 1) / size : 1.2;
      const allText = b.map((c) => c.pieces.map((p) => p.text).join('')).join('\n');
      const family = this.fonts.map(st0['font-family'] ?? 'sans-serif', allText);
      const weight = this.fonts.weight(family, weightOf(st0['font-weight']));
      const italic = /italic|oblique/.test(st0['font-style'] ?? '');
      const ls = len(st0['letter-spacing'] === 'normal' ? '0' : st0['letter-spacing'], 0, size, 0) / size;
      const runs: TextRun[] = [];
      b.forEach((c, li) => {
        if (li) runs.push({ text: '\n' });
        for (const p of c.pieces) {
          const r: TextRun = { text: p.text };
          const ps = parseFloat(p.st['font-size'] ?? '16');
          if (Math.abs(ps - size) > 0.01) r.size = r3(ps * dec.sx);
          const pw = weightOf(p.st['font-weight']);
          if (pw !== weightOf(st0['font-weight'])) r.weight = this.fonts.weight(family, pw);
          const pi = /italic|oblique/.test(p.st['font-style'] ?? '');
          if (pi !== italic) r.italic = pi;
          if ((p.st['font-family'] ?? '') !== (st0['font-family'] ?? '')) {
            const f = this.fonts.map(p.st['font-family'], p.text);
            if (f !== family) r.font = f;
          }
          if ((p.st.fill ?? '') !== (st0.fill ?? '') || (p.st['fill-opacity'] ?? '') !== (st0['fill-opacity'] ?? '')) {
            const c2 = this.solid(p.st.fill ?? '#000', parseFloat(p.st['fill-opacity'] ?? '1'), p.st);
            if (c2) r.fill = c2;
          }
          const deco = p.st['text-decoration'] ?? '';
          if (deco.includes('underline') && !(st0['text-decoration'] ?? '').includes('underline')) r.underline = true;
          runs.push(r);
        }
      });
      const merged = mergeRuns(runs);
      const widest = Math.max(...b.map((c) => c.pieces.reduce((s, p) => s + estimateWidth(p.text, parseFloat(p.st['font-size'] ?? '16'), weightOf(p.st['font-weight']), ls), 0)));
      const wLocal = widest * 1.12 + size * 0.4;
      const hLocal = size * lineH * b.length;
      const anchor = b[0]!.anchor;
      const ax = b[0]!.x;
      const left = anchor === 'middle' ? ax - wLocal / 2 : anchor === 'end' ? ax - wLocal : ax;
      const top = b[0]!.y - size * (lineH / 2 + 0.35);
      const [pcx, pcy] = apply(ctx.m, left + wLocal / 2, top + hLocal / 2);
      const W = wLocal * dec.sx, H = hLocal * dec.sy;
      const box = { x: pcx - W / 2, y: pcy - H / 2, w: W, h: H };
      const fillP = st0.fill ?? '#000000';
      let fill: Fill = this.paint(fillP, parseFloat(st0['fill-opacity'] ?? '1'), st0, ctx.m, { x: left, y: top, w: wLocal, h: hLocal }, box, dec.rot);
      const stroke = this.stroke(st0, ctx.m);
      const hollow = fill.t === 'none' && !!stroke;
      if (fill.t === 'none' && !stroke) continue;
      if (fill.t === 'none') fill = { t: 'solid', c: stroke!.c };
      const deco = st0['text-decoration'] ?? '';
      const t: TextObj = textObj({
        box, rot: normRot(dec.rot), runs: merged, font: family, size: r3(size * dec.sx), weight, ...(italic ? { italic } : {}),
        ...(deco.includes('underline') ? { underline: true } : {}), ...(deco.includes('line-through') ? { strike: true } : {}),
        align: anchor === 'middle' ? 'center' : anchor === 'end' ? 'right' : 'left', lineH: r3(lineH), letterSp: r3(ls), fill,
        ...(stroke ? { stroke } : {}), ...(hollow ? { hollow } : {}), autoH: true,
      });
      out.push(t);
    }
    return out.length ? out : null;
  }
}

/* ---------------- helpers ---------------- */

const SKIP = new Set(['defs', 'style', 'script', 'title', 'desc', 'metadata', 'clipPath', 'mask', 'linearGradient', 'radialGradient', 'pattern', 'filter', 'marker', 'foreignObject', 'font', 'font-face', 'animate', 'animateTransform', 'animateMotion', 'set', 'namedview', 'sodipodi:namedview', 'view', 'cursor']);
const DROP_EL = new Set(['script', 'foreignObject', 'iframe', 'audio', 'video', 'animate', 'animateTransform', 'animateMotion', 'set', 'handler', 'listener', 'discard']);

/** Re-serialises a node without scripts, event handlers or external references. */
export function sanitize(x: XNode, withNs = false): string {
  const s = serialize(x, {
    el: (n) => !DROP_EL.has(local(n)),
    attr: (k, v) => {
      const lk = k.toLowerCase();
      if (lk.startsWith('on')) return null;
      if (lk === 'href' || lk === 'xlink:href' || lk === 'src') return v.trim().startsWith('#') || /^data:image\/(png|jpe?g|gif|webp|bmp);/i.test(v.trim()) ? v : null;
      if (lk === 'style' || PROPS.has(lk)) return v.replace(/url\(\s*['"]?(?!#)[^)]*\)/gi, 'none');
      return v;
    },
  });
  if (withNs && local(x) === 'svg' && !/xmlns=/.test(s.slice(0, 300))) return s.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  return s;
}

function expandFont(s: Style) {
  // "italic bold 12px/30px Georgia, serif"
  const m = /^\s*((?:(?:italic|oblique|normal|bold|bolder|lighter|\d{3}|small-caps)\s+)*)([\d.]+[a-z%]*)(?:\/[\d.]+[a-z%]*)?\s+(.+)$/i.exec(s.font!);
  if (!m) return;
  const pre = m[1]!.toLowerCase();
  if (/italic|oblique/.test(pre) && !s['font-style']) s['font-style'] = 'italic';
  const w = /bold|\d{3}/.exec(pre)?.[0];
  if (w && !s['font-weight']) s['font-weight'] = w;
  if (!s['font-size']) s['font-size'] = m[2]!;
  if (!s['font-family']) s['font-family'] = m[3]!;
}

function weightOf(v: string | undefined): number {
  if (!v) return 400;
  if (v === 'bold' || v === 'bolder') return 700;
  if (v === 'normal') return 400;
  if (v === 'lighter') return 300;
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? Math.max(100, Math.min(900, Math.round(n / 100) * 100)) : 400;
}

const sameFont = (a: Style, b: Style) => (a['font-size'] ?? '') === (b['font-size'] ?? '') && (a['font-family'] ?? '') === (b['font-family'] ?? '');
const first = (v: string | undefined) => (v === undefined ? undefined : v.trim().split(/[\s,]+/)[0]);
const clamp01 = (v: number) => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 1);
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const normRot = (d: number) => {
  let r = ((d % 360) + 360) % 360;
  if (r > 180) r -= 360;
  return Math.abs(r) < 1e-6 ? 0 : r3(r);
};
const escAttr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const isAncestor = (a: XNode, x: XNode) => {
  for (let p: XNode | undefined = x; p; p = p.parent) if (p === a) return true;
  return false;
};
const hasText = (x: XNode): boolean => local(x) === 'text' || x.children.some(hasText);

function rotateAbout(deg: number, cx: number, cy: number): Mat {
  const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return mul(translate(cx, cy), mul([c, s, -s, c, 0, 0], translate(-cx, -cy)));
}

function alignOf(par: string): [number, number] {
  const a = /x(Min|Mid|Max)Y(Min|Mid|Max)/.exec(par);
  const v = (s: string | undefined) => (s === 'Min' ? 0 : s === 'Max' ? 1 : 0.5);
  return [v(a?.[1]), v(a?.[2])];
}

/** viewBox → viewport matrix (preserveAspectRatio aware). */
export function viewBoxMatrix(vb: number[], w: number, h: number, par = 'xMidYMid meet'): Mat {
  const [vx, vy, vw, vh] = vb as [number, number, number, number];
  let sx = w / vw, sy = h / vh;
  let tx = -vx * sx, ty = -vy * sy;
  if (!par.trim().startsWith('none')) {
    const s = par.includes('slice') ? Math.max(sx, sy) : Math.min(sx, sy);
    const [ax, ay] = alignOf(par);
    sx = sy = s;
    tx = -vx * s + (w - vw * s) * ax;
    ty = -vy * s + (h - vh * s) * ay;
  }
  return [sx, 0, 0, sy, tx, ty];
}

function boundsOf(objs: Obj[] | null): Box | null {
  let b: Box | null = null;
  for (const o of objs ?? []) {
    const r = ((o.rot || 0) * Math.PI) / 180;
    const c = Math.abs(Math.cos(r)), s = Math.abs(Math.sin(r));
    const w = o.w * c + o.h * s, h = o.w * s + o.h * c;
    const pad = 'stroke' in o && o.stroke ? o.stroke.w / 2 : 0;
    b = unionBox(b, { x: o.x + o.w / 2 - w / 2 - pad, y: o.y + o.h / 2 - h / 2 - pad, w: w + 2 * pad, h: h + 2 * pad });
  }
  return b;
}

/** Group without flattening (nesting resolved later by `finalize`). */
function group0(kids: Obj[], name?: string): Obj | null {
  if (!kids.length) return null;
  if (kids.length === 1) return kids[0]!;
  const bb = boundsOf(kids)!;
  return { id: uidLike(), type: 'group', x: bb.x, y: bb.y, w: bb.w, h: bb.h, rot: 0, opacity: 1, children: kids, ...(name ? { name: name.slice(0, 60) } : {}) };
}
let gid = 0;
const uidLike = () => `g${Date.now().toString(36)}${(gid++).toString(36)}${Math.random().toString(36).slice(2, 8)}`;

function wrapOpacity(objs: Obj[] | null, opacity: number, isContainer = false): Obj[] | null {
  if (!objs || opacity >= 1) return objs;
  if (isContainer && objs.length === 1) return [{ ...objs[0]!, opacity: r3(objs[0]!.opacity * opacity) }];
  return objs.map((o) => ({ ...o, opacity: r3(o.opacity * opacity) }));
}

/** Unwraps single wrapper groups and keeps only one level of groups (what the editor can edit). */
export function finalize(objs: Obj[]): Obj[] {
  let list = objs;
  while (list.length === 1 && list[0]!.type === 'group') {
    const g = list[0] as GroupObj;
    list = g.children.map((c) => (g.opacity < 1 ? { ...c, opacity: r3(c.opacity * g.opacity) } : c));
  }
  const out: Obj[] = [];
  for (const o of list) {
    if (o.type === 'group') {
      const g = group(o.children, o.name, o.opacity);
      if (g) out.push(g);
    } else out.push(o);
  }
  return out;
}

/** Parses SVG text into a design. */
export function importSvg(text: string, o: SvgOptions = {}): ImportResult {
  let root: XNode;
  try {
    root = parseXml(text);
  } catch (e) {
    throw new ImportError('corrupt', e instanceof Error ? e.message : undefined);
  }
  if (local(root) !== 'svg') throw new ImportError('corrupt', 'no <svg> element');
  return new SvgImporter(root, o).run();
}

