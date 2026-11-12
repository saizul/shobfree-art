/**
 * DesignDoc page -> flat vector scene (display list) shared by the SVG, PDF and canvas backends.
 * Semantics mirror the engine's view/draw.ts (drawPlaced/drawObj/drawText) step by step.
 * Every node carries an ABSOLUTE page matrix; groups only add opacity/blend/clip (page space).
 */
import type { Asset, BlendMode, DesignDoc, Fill, Filters, IconData, Obj, Page, Shadow, Stop, TextObj } from '@art/schema';
import { I, apply, mul, parsePath, placement, rectSegs, rotate, scale, transformSegs, translate, type M, type Seg } from './geom';
import { parseIconData, type ParsedIcon } from './icons';
import { FRAMES, PATTERNS, PATTERN_DEFAULTS, fillColor, linearPoints, maskPath, radialGeom, type PatternDef } from '@art/engine/core';
import { qrPath } from '@art/engine/core';
import { lineWidthOf, rectPath, shapeGeometry } from '@art/engine/core';
import { layoutCurve, layoutText, type TStyle } from '@art/engine/core';
import type { TextEngine } from './text';
import type { ExportWarning } from './types';

void FRAMES;

/* ---------------- node types ---------------- */

export type Paint =
  | { t: 'solid'; c: string }
  | { t: 'linear'; x0: number; y0: number; x1: number; y1: number; stops: Stop[] }
  | { t: 'radial'; cx: number; cy: number; r: number; stops: Stop[] }
  | { t: 'pattern'; def: PatternDef; c1: string; c2: string; size: number }
  /** image drawn into rect (x,y,w,h) of local space; tile = repeat that rect */
  | { t: 'image'; img: ImgRef; x: number; y: number; w: number; h: number; tile: boolean };

export interface StrokeSpec {
  c: string;
  w: number;
  dash?: number[];
  cap?: 'butt' | 'round' | 'square';
  join?: 'miter' | 'round' | 'bevel';
}

export interface ImgRef {
  key: string;
  mime: string;
  /** natural pixel size of the bytes */
  pw: number;
  ph: number;
  blob: () => Promise<Blob>;
}

export interface TextDraw {
  text: string;
  /** local matrix for this run (curved glyphs) — pen at (x, y) inside it */
  m?: M;
  x: number;
  y: number;
  css: string;
  ls: number;
  fill?: string;
}

export type Node =
  | { k: 'group'; opacity?: number; blend?: BlendMode; clip?: Seg[]; children: Node[]; id?: string }
  | { k: 'path'; m: M; segs: Seg[]; fill?: Paint; rule?: 'nonzero' | 'evenodd'; stroke?: StrokeSpec; alpha?: number }
  | { k: 'image'; m: M; img: ImgRef; w: number; h: number }
  /** Blurred silhouette (canvas shadowBlur semantics). segs in PAGE space; dx/dy/blur page px. */
  | { k: 'blur'; segs: Seg[]; strokeW?: number; c: string; blur: number; dx: number; dy: number }
  /** Native text (canvas fillText) — used for textAs:'raster' and the playground stub renderer. */
  | { k: 'text'; m: M; draws: TextDraw[]; paint: Paint; mode: 'fill' | 'stroke'; lineW?: number; strokeC?: string; shadow?: Shadow; glow?: { c: string; blur: number } }
  /** Raw SVG markup in a w×h viewBox (complex colour icons). */
  | { k: 'svg'; m: M; body: string; w: number; h: number };

export interface Scene {
  w: number;
  h: number;
  /** extra margin around the page that is painted (bleed) */
  bleed: number;
  nodes: Node[];
  links: { x: number; y: number; w: number; h: number; url: string }[];
}

/* ---------------- build context ---------------- */

export interface BuildCtx {
  doc: DesignDoc;
  text: TextEngine;
  textAs: 'outline' | 'raster';
  icon: (ref: string) => Promise<IconData | undefined>;
  image: (asset: Asset, filters?: Filters) => Promise<ImgRef | undefined>;
  warn: (w: ExportWarning) => void;
  /** yield to the event loop every few objects */
  tick: () => Promise<void>;
  pageId?: string;
}

const iconCache = new Map<string, ParsedIcon | null>();

/* ---------------- paints ---------------- */

async function toPaint(fill: Fill | undefined, w: number, h: number, cx: BuildCtx): Promise<Paint | null> {
  if (!fill) return null;
  switch (fill.t) {
    case 'none':
      return null;
    case 'solid':
      return { t: 'solid', c: fill.c };
    case 'linear': {
      const p = linearPoints(fill.angle, w, h);
      return { t: 'linear', ...p, stops: clampStops(fill.stops) };
    }
    case 'radial': {
      const r = radialGeom(fill, w, h);
      return { t: 'radial', cx: r.x, cy: r.y, r: r.r, stops: clampStops(fill.stops) };
    }
    case 'pattern': {
      const def = PATTERNS[fill.id] ?? PATTERNS.dots!;
      return { t: 'pattern', def, c1: fill.c1 ?? PATTERN_DEFAULTS.c1, c2: fill.c2 ?? PATTERN_DEFAULTS.c2, size: def.size * (fill.scale || 1) };
    }
    case 'image': {
      const a = cx.doc.assets[fill.asset];
      const img = a ? await cx.image(a) : undefined;
      if (!img || !a) {
        cx.warn({ code: 'missing-asset', message: `image fill asset ${fill.asset} missing`, pageId: cx.pageId });
        return { t: 'solid', c: '#e5e7eb' };
      }
      const iw = img.pw, ih = img.ph;
      if (fill.fit === 'tile') {
        const s = a.w ? a.w / iw : 1;
        return { t: 'image', img, x: 0, y: 0, w: iw * s, h: ih * s, tile: true };
      }
      const s = fill.fit === 'cover' ? Math.max(w / iw, h / ih) : Math.min(w / iw, h / ih);
      return { t: 'image', img, x: (w - iw * s) / 2, y: (h - ih * s) / 2, w: iw * s, h: ih * s, tile: false };
    }
  }
}

const clampStops = (s: Stop[]) => s.map((x) => ({ o: Math.max(0, Math.min(1, x.o)), c: x.c }));

/* ---------------- helpers ---------------- */

const pathNode = (m: M, segs: Seg[], fill?: Paint | null, stroke?: StrokeSpec, rule?: 'nonzero' | 'evenodd'): Node => ({
  k: 'path',
  m,
  segs,
  ...(fill ? { fill } : {}),
  ...(stroke ? { stroke } : {}),
  ...(rule && rule !== 'nonzero' ? { rule } : {}),
});

const blur = (segs: Seg[], m: M, sh: Shadow | { c: string; x: number; y: number; blur: number }, strokeW?: number): Node => ({
  k: 'blur',
  segs: transformSegs(segs, m),
  c: sh.c,
  blur: sh.blur,
  dx: sh.x,
  dy: sh.y,
  ...(strokeW ? { strokeW: strokeW * Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) } : {}),
});

/** Text box height (engine textBoxH): autoH = laid-out height. */
export function textBoxH(o: TextObj, cx: BuildCtx): number {
  if (!o.autoH) return o.h;
  return o.curve ? layoutCurve(o, cx.text.measurer).height : layoutText(o, cx.text.measurer).height;
}

function vOffset(o: TextObj, contentH: number) {
  if (o.autoH) return 0;
  if (o.vAlign === 'middle') return (o.h - contentH) / 2;
  if (o.vAlign === 'bottom') return o.h - contentH;
  return 0;
}

/* ---------------- build ---------------- */

export async function buildScene(page: Page, cx: BuildCtx, bleed = 0, transparent = false): Promise<Scene> {
  const { w, h } = cx.doc.size;
  const nodes: Node[] = [];
  const links: Scene['links'] = [];
  cx.pageId = page.id;
  if (!transparent) {
    const W = w + bleed * 2, H = h + bleed * 2;
    const paint = await toPaint(page.bg, W, H, cx);
    if (paint) nodes.push(pathNode(translate(-bleed, -bleed), rectSegs(0, 0, W, H), paint));
  }
  for (const o of page.objects) {
    await buildPlaced(o, nodes, links, cx);
    await cx.tick();
  }
  return { w, h, bleed, nodes, links };
}

async function buildPlaced(o: Obj, out: Node[], links: Scene['links'], cx: BuildCtx): Promise<void> {
  if (o.hidden || o.opacity <= 0) return;
  if (o.type === 'text') await cx.text.prepare(o);
  const h = o.type === 'text' ? textBoxH(o, cx) : o.h;
  const P = placement(o, h);
  if (o.link) {
    const pts = [apply(P, 0, 0), apply(P, o.w, 0), apply(P, o.w, h), apply(P, 0, h)];
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    links.push({ x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), url: o.link });
  }
  const body: Node[] = [];
  const mp = maskPath(o.mask);
  let shadow = true;
  let clip: Seg[] | undefined;
  if (mp) {
    clip = transformSegs(parsePath(mp), mul(P, scale(o.w, h)));
    if (o.shadow) body.push({ k: 'blur', segs: clip, c: o.shadow.c, blur: o.shadow.blur, dx: o.shadow.x, dy: o.shadow.y });
    shadow = false;
  }
  const inner: Node[] = [];
  try {
    await buildObj(o, P, h, inner, links, cx, shadow);
  } catch (e) {
    cx.warn({ code: 'raster-fallback', message: `object ${o.id} (${o.type}) skipped: ${(e as Error).message}`, pageId: cx.pageId, objId: o.id });
  }
  if (clip) body.push({ k: 'group', clip, children: inner });
  else body.push(...inner);
  const blend = o.blend && o.blend !== 'normal' ? o.blend : undefined;
  if (o.opacity < 1 || blend) out.push({ k: 'group', id: o.id, ...(o.opacity < 1 ? { opacity: Math.max(0, o.opacity) } : {}), ...(blend ? { blend } : {}), children: body });
  else out.push(...body);
}

async function buildObj(o: Obj, P: M, h: number, out: Node[], links: Scene['links'], cx: BuildCtx, shadow: boolean) {
  switch (o.type) {
    case 'shape': {
      const g = shapeGeometry(o);
      const main = parsePath(g.d);
      const heads = g.heads.map(parsePath);
      if (o.shape === 'line' || o.shape === 'arrow') {
        const col = o.stroke?.c ?? fillColor(o.fill);
        const st: StrokeSpec = { cap: 'round', ...o.stroke, c: col, w: lineWidthOf(o) };
        if (shadow && o.shadow) {
          out.push(blur(main, P, o.shadow, st.w));
          if (heads.length) out.push(blur(heads.flat(), P, o.shadow));
        }
        out.push(pathNode(P, main, null, st));
        for (const hd of heads) out.push(pathNode(P, hd, { t: 'solid', c: col }));
        return;
      }
      const paint = await toPaint(o.fill, o.w, o.h, cx);
      const hasStroke = !!o.stroke && o.stroke.w > 0;
      if (shadow && o.shadow) {
        if (paint) out.push(blur(main, P, o.shadow));
        else if (hasStroke) out.push(blur(main, P, o.shadow, o.stroke!.w));
      }
      if (paint) out.push(pathNode(P, main, paint));
      if (hasStroke) out.push(pathNode(P, main, null, o.stroke));
      return;
    }
    case 'path': {
      const segs = parsePath(o.d);
      const paint = await toPaint(o.fill, o.w, o.h, cx);
      if (shadow && o.shadow) out.push(blur(segs, P, o.shadow, paint ? undefined : o.stroke?.w));
      if (paint) out.push(pathNode(P, segs, paint));
      if (o.stroke && o.stroke.w > 0) out.push(pathNode(P, segs, null, o.stroke));
      return;
    }
    case 'image': {
      const clipSegs = parsePath(rectPath(0, 0, o.w, o.h, o.radius ?? 0));
      if (shadow && o.shadow) out.push(blur(clipSegs, P, o.shadow));
      const asset = cx.doc.assets[o.asset];
      const img = asset ? await cx.image(asset, o.filters) : undefined;
      if (!img || !asset) {
        cx.warn({ code: 'missing-asset', message: `image ${o.asset} missing`, pageId: cx.pageId, objId: o.id });
        out.push(pathNode(P, clipSegs, { t: 'solid', c: '#e5e7eb' }));
      } else {
        const aw = asset.w || img.pw, ah = asset.h || img.ph;
        const c = o.crop ?? { x: 0, y: 0, w: aw, h: ah };
        const sx = o.w / Math.max(1e-3, c.w), sy = o.h / Math.max(1e-3, c.h);
        const m = mul(P, mul(translate(-c.x * sx, -c.y * sy), scale(sx, sy)));
        const imgNode: Node = { k: 'image', m, img, w: aw, h: ah };
        const needClip = !!o.radius || !!o.crop;
        out.push(needClip ? { k: 'group', clip: transformSegs(clipSegs, P), children: [imgNode] } : imgNode);
      }
      if (o.stroke && o.stroke.w > 0) out.push(pathNode(P, clipSegs, null, o.stroke));
      return;
    }
    case 'icon': {
      let ic = iconCache.get(o.icon);
      if (ic === undefined) {
        const data = await cx.icon(o.icon).catch(() => undefined);
        ic = data ? parseIconData(data) : null;
        iconCache.set(o.icon, ic);
      }
      if (!ic) {
        cx.warn({ code: 'missing-icon', message: `icon ${o.icon} could not be loaded`, pageId: cx.pageId, objId: o.id });
        return;
      }
      const s = Math.min(o.w / ic.w, o.h / ic.h);
      const im = mul(translate((o.w - ic.w * s) / 2, (o.h - ic.h * s) / 2), scale(s));
      const paint = (await toPaint(o.fill, o.w, o.h, cx)) ?? { t: 'solid' as const, c: '#000' };
      if (ic.complex) {
        const data = await cx.icon(o.icon);
        if (data) out.push({ k: 'svg', m: mul(P, im), body: data.body.replace(/currentColor/g, fillColor(o.fill)), w: ic.w, h: ic.h });
        return;
      }
      const anyStroke = ic.items.some((i) => i.stroke);
      if (shadow && o.shadow) {
        for (const it of ic.items) {
          const segs = transformSegs(it.segs, im);
          if (it.fill) out.push(blur(segs, P, o.shadow));
          if (it.stroke || (ic.mode === 'stroke' && !anyStroke)) out.push(blur(segs, P, o.shadow, (o.stroke?.w ?? it.sw) * s));
        }
      }
      for (const it of ic.items) {
        const segs = transformSegs(it.segs, im);
        const fillP: Paint | null = it.fill ? (it.fill === 'current' ? paint : { t: 'solid', c: it.fill }) : null;
        const doStroke = it.stroke || (ic.mode === 'stroke' && !anyStroke);
        const strokeC = o.stroke?.c ?? (it.stroke && it.stroke !== 'current' ? it.stroke : fillColor(o.fill, '#000'));
        const node = pathNode(P, segs, fillP, doStroke ? { c: strokeC, w: (o.stroke?.w ?? it.sw) * s, cap: it.cap, join: it.join } : undefined, it.rule) as Extract<Node, { k: 'path' }>;
        if (it.opacity < 1) node.alpha = it.opacity;
        out.push(node);
      }
      return;
    }
    case 'qr': {
      const box = rectSegs(0, 0, o.w, o.h);
      if (shadow && o.shadow) out.push(blur(box, P, o.shadow));
      if (o.bg && o.bg !== 'transparent') out.push(pathNode(P, box, { t: 'solid', c: o.bg }));
      out.push(pathNode(P, parsePath(qrPath(o.text, o.w, o.h, o.ecc)), { t: 'solid', c: o.fg || '#000' }));
      return;
    }
    case 'group': {
      for (const c of o.children) await buildPlaced(c, out, links, cx);
      return;
    }
    case 'text':
      if (cx.textAs === 'raster') return buildTextNative(o, P, h, out, cx, shadow);
      return buildTextOutline(o, P, h, out, cx, shadow);
  }
}

/* ---------------- text ---------------- */

type Pass = 'glow' | 'stroke' | 'fill';
function textPasses(o: TextObj): Pass[] {
  const out: Pass[] = [];
  if (o.glow && o.glow.blur > 0) out.push('glow');
  if (o.stroke && o.stroke.w > 0 && !o.hollow) out.push('stroke');
  out.push('fill');
  return out;
}

interface GlyphRun {
  segs: Seg[];
  /** per-run solid colour override */
  fill?: string;
  bold: number;
}

/** Outline every visible run of a text object in box space. */
function outlineRuns(o: TextObj, h: number, cx: BuildCtx): { runs: GlyphRun[]; decor: { segs: Seg[]; fill?: string }[]; bg: Seg[]; sys: TextDraw[] } {
  const te = cx.text;
  const runs: GlyphRun[] = [];
  const decor: { segs: Seg[]; fill?: string }[] = [];
  const bg: Seg[] = [];
  const sys: TextDraw[] = [];
  let tofu = false;
  const add = (text: string, st: TStyle, x: number, y: number, m?: M) => {
    const r = te.shape(text, st, x, y);
    if (r.tofu && text.trim()) tofu = true;
    // clusters no font file has (symbols, emoji): native system-font text, rasterised by the backends
    for (const s of r.sys) sys.push({ text: s.text, x: s.x, y, css: te.css(st), ls: 0, ...(m ? { m } : {}), ...(st.fill ? { fill: st.fill } : {}) });
    runs.push({ segs: m ? transformSegs(r.segs, m) : r.segs, ...(st.fill ? { fill: st.fill } : {}), bold: r.synthBold ? st.size / 32 : 0 });
  };
  if (o.curve) {
    const C = layoutCurve(o, te.measurer);
    const oy = vOffset(o, C.height);
    for (const g of C.glyphs) add(g.text, g.st, -g.w / 2, 0, mul(translate(g.x, g.y + oy), rotate((g.rot * 180) / Math.PI)));
  } else {
    const L = layoutText(o, te.measurer);
    const oy = vOffset(o, L.height);
    if (o.bgBox) {
      for (const ln of L.lines) {
        if (!ln.segs.length && !ln.marker) continue;
        const x0 = ln.marker ? Math.min(ln.marker.x, ln.x) : ln.x;
        bg.push(...parsePath(rectPath(x0 - o.bgBox.pad, oy + ln.top - o.bgBox.pad * 0.25, ln.x + ln.w - x0 + o.bgBox.pad * 2, ln.h + o.bgBox.pad * 0.5, o.bgBox.radius)));
      }
    }
    for (const ln of L.lines) {
      const y = oy + ln.baseline;
      if (ln.marker) add(ln.marker.text, ln.marker.st, ln.marker.x, y);
      for (const s of ln.segs) {
        if (!s.text.trim()) continue;
        add(s.text, s.st, s.x, y);
      }
      for (const s of ln.segs) {
        if (!s.st.underline && !s.st.strike) continue;
        const t = Math.max(1, s.st.size / 16);
        const trimmed = s.text.replace(/\s+$/, '');
        const w = trimmed.length === s.text.length ? s.w : te.measurer.width(trimmed, s.st);
        const segs: Seg[] = [];
        if (s.st.underline) segs.push(...rectSegs(s.x, y + s.st.size * 0.12, w, t));
        if (s.st.strike) segs.push(...rectSegs(s.x, y - s.st.size * 0.3, w, t));
        decor.push({ segs, ...(s.st.fill ? { fill: s.st.fill } : {}) });
      }
    }
  }
  if (tofu) cx.warn({ code: 'missing-font', message: `text ${o.id}: some characters have no glyph in the font files`, pageId: cx.pageId, objId: o.id });
  void h;
  return { runs, decor, bg, sys };
}

async function buildTextOutline(o: TextObj, P: M, h: number, out: Node[], cx: BuildCtx, shadow: boolean) {
  const paint = (await toPaint(o.fill, o.w, h, cx)) ?? null;
  const { runs, decor, bg, sys } = outlineRuns(o, h, cx);
  if (bg.length && o.bgBox) out.push(pathNode(P, bg, { t: 'solid', c: o.bgBox.c }));
  const all = runs.flatMap((r) => r.segs);
  const passes = textPasses(o);
  // engine: the shadow goes with the FIRST pass, unless that pass is the glow
  if (shadow && o.shadow && passes[0] !== 'glow') {
    if (passes[0] === 'stroke') out.push(blur(all, P, o.shadow, o.stroke!.w * 2));
    else if (o.hollow) out.push(blur(all, P, o.shadow, o.stroke?.w || Math.max(1, o.size / 25)));
    else out.push(blur([...all, ...decor.flatMap((d) => d.segs)], P, o.shadow));
  }
  for (const pass of passes) {
    if (pass === 'glow') {
      const g = o.glow!;
      out.push(blur(all, P, { c: g.c, x: 0, y: 0, blur: g.blur }));
      out.push(pathNode(P, all, { t: 'solid', c: g.c }));
    } else if (pass === 'stroke') {
      out.push(pathNode(P, all, null, { c: o.stroke!.c, w: o.stroke!.w * 2, join: 'round', cap: 'round' }));
    } else if (o.hollow) {
      out.push(pathNode(P, all, null, { c: o.stroke?.c ?? fillColor(o.fill), w: o.stroke?.w || Math.max(1, o.size / 25), join: 'round' }));
    } else {
      // group consecutive runs with the same paint
      let cur: { segs: Seg[]; fill?: string; bold: number } | undefined;
      const flush = () => {
        if (!cur || !cur.segs.length) return;
        const p: Paint | null = cur.fill ? { t: 'solid', c: cur.fill } : paint;
        if (p) out.push(pathNode(P, cur.segs, p, cur.bold && p.t === 'solid' ? { c: p.c, w: cur.bold, join: 'round' } : undefined));
      };
      for (const r of runs) {
        if (cur && cur.fill === r.fill && cur.bold === r.bold) cur.segs.push(...r.segs);
        else {
          flush();
          cur = { segs: [...r.segs], ...(r.fill ? { fill: r.fill } : {}), bold: r.bold };
        }
      }
      flush();
      for (const d of decor) {
        const p: Paint | null = d.fill ? { t: 'solid', c: d.fill } : paint;
        if (p) out.push(pathNode(P, d.segs, p));
      }
      if (sys.length) out.push({ k: 'text', m: P, draws: sys, paint: paint ?? { t: 'solid', c: fillColor(o.fill) }, mode: 'fill' });
    }
  }
}

/** textAs:'raster' — native canvas text, rasterised later by the SVG/PDF backends. */
async function buildTextNative(o: TextObj, P: M, h: number, out: Node[], cx: BuildCtx, shadow: boolean) {
  const te = cx.text;
  const paint = (await toPaint(o.fill, o.w, h, cx)) ?? { t: 'solid' as const, c: 'transparent' };
  const draws: TextDraw[] = [];
  if (o.curve) {
    const C = layoutCurve(o, te.measurer);
    const oy = vOffset(o, C.height);
    for (const g of C.glyphs) draws.push({ text: g.text, m: mul(translate(g.x, g.y + oy), rotate((g.rot * 180) / Math.PI)), x: -g.w / 2, y: 0, css: te.css(g.st), ls: g.st.letterSp * g.st.size, ...(g.st.fill ? { fill: g.st.fill } : {}) });
  } else {
    const L = layoutText(o, te.measurer);
    const oy = vOffset(o, L.height);
    if (o.bgBox) {
      const bg: Seg[] = [];
      for (const ln of L.lines) {
        if (!ln.segs.length && !ln.marker) continue;
        const x0 = ln.marker ? Math.min(ln.marker.x, ln.x) : ln.x;
        bg.push(...parsePath(rectPath(x0 - o.bgBox.pad, oy + ln.top - o.bgBox.pad * 0.25, ln.x + ln.w - x0 + o.bgBox.pad * 2, ln.h + o.bgBox.pad * 0.5, o.bgBox.radius)));
      }
      out.push(pathNode(P, bg, { t: 'solid', c: o.bgBox.c }));
    }
    for (const ln of L.lines) {
      const y = oy + ln.baseline;
      if (ln.marker) draws.push({ text: ln.marker.text, x: ln.marker.x, y, css: te.css(ln.marker.st), ls: ln.marker.st.letterSp * ln.marker.st.size });
      for (const s of ln.segs) if (s.text.trim()) draws.push({ text: s.text, x: s.x, y, css: te.css(s.st), ls: s.st.letterSp * s.st.size, ...(s.st.fill ? { fill: s.st.fill } : {}) });
    }
  }
  const passes = textPasses(o);
  passes.forEach((pass, i) => {
    const sh = shadow && i === 0 && pass !== 'glow' && o.shadow ? { shadow: o.shadow } : {};
    if (pass === 'glow') out.push({ k: 'text', m: P, draws, paint: { t: 'solid', c: o.glow!.c }, mode: 'fill', glow: o.glow! });
    else if (pass === 'stroke') out.push({ k: 'text', m: P, draws, paint, mode: 'stroke', lineW: o.stroke!.w * 2, strokeC: o.stroke!.c, ...sh });
    else if (o.hollow) out.push({ k: 'text', m: P, draws, paint, mode: 'stroke', lineW: o.stroke?.w || Math.max(1, o.size / 25), strokeC: o.stroke?.c ?? fillColor(o.fill), ...sh });
    else out.push({ k: 'text', m: P, draws, paint, mode: 'fill', ...sh });
  });
}

export { I };
