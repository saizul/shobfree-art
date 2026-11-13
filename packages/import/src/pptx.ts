/**
 * PowerPoint (.pptx) → DesignDoc. Pure: fflate (MIT, already shipped) unzips, our XML parser + DrawingML reader does
 * the rest, so it runs in a Web Worker.
 *
 * - slide size from presentation.xml; one page per slide (speaker notes → page notes)
 * - shapes (prstGeom → native rect / ellipse / triangle / star / heart / line / arrow, other presets and custGeom → path)
 * - text bodies → TextObj (runs: bold / italic / underline / strike / size / colour / font; paragraph alignment,
 *   bullets, line spacing, anchor, insets, autofit scale), with placeholder / layout / master / theme inheritance
 * - pictures (crop via srcRect) and picture fills, groups (one level), connectors
 * - slide / layout / master backgrounds (solid, gradient, picture), theme colours (with lumMod/lumOff/tint/shade/alpha)
 *   and theme fonts (+mj-lt / +mn-lt), shape style references
 * - tables → editable table (WP14 model when there are no merged cells) or grouped cells; charts → placeholder + note
 */
import { strFromU8 } from 'fflate';
import { unzipCapped } from './unzip';
import type { Fill, GroupObj, Obj, Page, ShapeKind, ShapeObj, Stroke, TextObj, TextRun } from '@art/schema';
import { uid } from '@art/schema';
import { Assets, fileBase, group, imageObj, makeDoc, mergeRuns, newPageObj, pathShape, rectShape, sniffMime, textObj, throwIfAborted } from './build';
import { parseColor, toHex, type Rgba } from './color';
import { FontMapper } from './fonts';
import { mul, parsePathD, rotate, translate, transformSegs, scale as scaleM, type Mat, type Seg } from './geom';
import { ImportError, type FontInfo, type ImportResult } from './types';
import { child, childrenNamed, find, local, parseXml, path, type XNode } from './xml';

export interface PptxOptions {
  name?: string;
  fonts?: FontInfo[];
  signal?: AbortSignal;
  onProgress?: (p: { done: number; total: number; label: string }) => void;
}

const EMU = 9525; // EMU per px at 96 dpi
const px = (v: string | undefined, d = 0) => (v === undefined ? d : parseInt(v, 10) / EMU);
const r3 = (v: number) => Math.round(v * 1000) / 1000;

/* ---------------- package ---------------- */

class Pkg {
  private xmlCache = new Map<string, XNode | null>();
  constructor(readonly files: Record<string, Uint8Array>) {}
  has(p: string) {
    return !!this.files[p];
  }
  xml(p: string): XNode | null {
    if (this.xmlCache.has(p)) return this.xmlCache.get(p)!;
    const b = this.files[p];
    let x: XNode | null = null;
    if (b) {
      try { x = parseXml(strFromU8(b)); } catch { x = null; }
    }
    this.xmlCache.set(p, x);
    return x;
  }
  /** Relationships of a part: id → { target (absolute path), type }. */
  rels(p: string): Map<string, { target: string; type: string; external: boolean }> {
    const dir = p.slice(0, p.lastIndexOf('/') + 1);
    const relPath = dir + '_rels/' + p.slice(dir.length) + '.rels';
    const out = new Map<string, { target: string; type: string; external: boolean }>();
    const x = this.xml(relPath);
    for (const r of x?.children ?? []) {
      const t = r.attrs.Target ?? '';
      const external = r.attrs.TargetMode === 'External';
      out.set(r.attrs.Id ?? '', { target: external ? t : resolvePath(dir, t), type: r.attrs.Type ?? '', external });
    }
    return out;
  }
  relOfType(p: string, type: string): string | undefined {
    for (const r of this.rels(p).values()) if (r.type.endsWith('/' + type)) return r.target;
    return undefined;
  }
}

function resolvePath(dir: string, t: string): string {
  if (t.startsWith('/')) return t.slice(1);
  const parts = (dir + t).split('/');
  const out: string[] = [];
  for (const s of parts) {
    if (s === '..') out.pop();
    else if (s !== '.' && s !== '') out.push(s);
  }
  return out.join('/');
}

/* ---------------- theme & colours ---------------- */

interface Theme {
  colors: Record<string, string>; // dk1, lt1, accent1…
  major: string;
  minor: string;
  lines: number[]; // lnStyleLst widths (px)
  fills: XNode[]; // fillStyleLst
  bgFills: XNode[]; // bgFillStyleLst
}

function readTheme(x: XNode | null): Theme {
  const t: Theme = { colors: {}, major: 'Calibri Light', minor: 'Calibri', lines: [0.75, 2, 3], fills: [], bgFills: [] };
  const els = find(x ?? undefined, 'a:themeElements');
  const cs = child(els, 'a:clrScheme');
  for (const c of cs?.children ?? []) {
    const v = c.children[0];
    if (!v) continue;
    const hex = v.name === 'a:srgbClr' ? v.attrs.val : v.name === 'a:sysClr' ? v.attrs.lastClr ?? (v.attrs.val === 'window' ? 'FFFFFF' : '000000') : undefined;
    if (hex) t.colors[local(c)] = '#' + hex.toLowerCase();
  }
  const fs = child(els, 'a:fontScheme');
  t.major = path(fs, 'a:majorFont', 'a:latin')?.attrs.typeface || t.major;
  t.minor = path(fs, 'a:minorFont', 'a:latin')?.attrs.typeface || t.minor;
  const fmt = child(els, 'a:fmtScheme');
  const ln = childrenNamed(child(fmt, 'a:lnStyleLst'), 'a:ln').map((l) => px(l.attrs.w, 9525));
  if (ln.length) t.lines = ln;
  t.fills = child(fmt, 'a:fillStyleLst')?.children ?? [];
  t.bgFills = child(fmt, 'a:bgFillStyleLst')?.children ?? [];
  return t;
}

const PRESET_COLORS: Record<string, string> = { black: '#000000', white: '#ffffff', red: '#ff0000', green: '#008000', blue: '#0000ff', yellow: '#ffff00', gray: '#808080', grey: '#808080', orange: '#ffa500', purple: '#800080', darkGray: '#a9a9a9', ltGray: '#d3d3d3', navy: '#000080' };

function rgbToHsl(c: Rgba): [number, number, number] {
  const r = c.r / 255, g = c.g / 255, b = c.b / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn;
  const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

/* ---------------- slide context ---------------- */

interface Ctx {
  theme: Theme;
  /** bg1/tx1/… → dk1/lt1/… */
  map: Record<string, string>;
  /** relationships of the part being read */
  part: string;
  /** colour that `phClr` resolves to (style references) */
  ph?: string;
}

const PH_ALIAS: Record<string, string> = { ctrTitle: 'title', subTitle: 'body', obj: 'body', '': 'body' };

class PptxImporter {
  pkg: Pkg;
  fonts: FontMapper;
  assets = new Assets();
  notes = new Set<string>();
  w = 960;
  h = 540;
  defaultText: XNode | undefined;

  constructor(files: Record<string, Uint8Array>, private o: PptxOptions) {
    this.pkg = new Pkg(files);
    this.fonts = new FontMapper(o.fonts ?? []);
  }

  run(): ImportResult {
    const pres = this.pkg.xml('ppt/presentation.xml');
    if (!pres) throw new ImportError('corrupt', 'no ppt/presentation.xml');
    const sz = child(pres, 'p:sldSz');
    this.w = px(sz?.attrs.cx, 9144000);
    this.h = px(sz?.attrs.cy, 5143500);
    this.defaultText = child(pres, 'p:defaultTextStyle');
    const rels = this.pkg.rels('ppt/presentation.xml');
    const slides = childrenNamed(child(pres, 'p:sldIdLst'), 'p:sldId')
      .map((s) => rels.get(s.attrs['r:id'] ?? '')?.target)
      .filter((p): p is string => !!p && this.pkg.has(p));
    if (!slides.length) throw new ImportError('empty');
    const pages: Page[] = [];
    slides.forEach((sp, i) => {
      throwIfAborted(this.o.signal);
      this.o.onProgress?.({ done: i, total: slides.length, label: `Slide ${i + 1} of ${slides.length}` });
      pages.push(this.slide(sp, i));
    });
    this.o.onProgress?.({ done: slides.length, total: slides.length, label: 'Finishing…' });
    const doc = makeDoc(this.o.name ? fileBase(this.o.name) : 'Imported presentation', this.w, this.h, pages, this.assets.assets);
    return { doc, blobs: this.assets.blobs, fonts: this.fonts.report(), notes: [...this.notes], kind: 'pptx', sourcePages: slides.length };
  }

  slide(sp: string, index: number): Page {
    const slide = this.pkg.xml(sp)!;
    const layoutP = this.pkg.relOfType(sp, 'slideLayout');
    const layout = layoutP ? this.pkg.xml(layoutP) : null;
    const masterP = layoutP ? this.pkg.relOfType(layoutP, 'slideMaster') : undefined;
    const master = masterP ? this.pkg.xml(masterP) : null;
    const themeP = masterP ? this.pkg.relOfType(masterP, 'theme') : undefined;
    const theme = readTheme(themeP ? this.pkg.xml(themeP) : null);
    const map: Record<string, string> = { bg1: 'lt1', tx1: 'dk1', bg2: 'lt2', tx2: 'dk2' };
    const cm = child(master ?? undefined, 'p:clrMap');
    if (cm) Object.assign(map, cm.attrs);
    for (const ov of [layout, slide]) {
      const o = path(ov ?? undefined, 'p:clrMapOvr', 'a:overrideClrMapping');
      if (o) Object.assign(map, o.attrs);
    }
    const mk = (part: string): Ctx => ({ theme, map, part });
    const levels: Level[] = [
      { x: slide, part: sp },
      ...(layout && layoutP ? [{ x: layout, part: layoutP }] : []),
      ...(master && masterP ? [{ x: master, part: masterP }] : []),
    ];
    // background: slide → layout → master
    let bg: Fill = { t: 'solid', c: '#ffffff' };
    const bgObjs: Obj[] = [];
    for (const lv of levels) {
      const b = path(lv.x, 'p:cSld', 'p:bg');
      if (!b) continue;
      const r = this.background(b, mk(lv.part));
      if (r) {
        if (r.fill) bg = r.fill;
        if (r.image) bgObjs.push(r.image);
        break;
      }
    }
    const objs: Obj[] = [...bgObjs];
    // decorations from master and layout (non-placeholder shapes)
    const showMaster = slide.attrs.showMasterSp !== '0' && layout?.attrs.showMasterSp !== '0';
    if (master && masterP && showMaster) objs.push(...this.tree(path(master, 'p:cSld', 'p:spTree'), { ...mk(masterP) }, levels.slice(2), true));
    if (layout && layoutP && slide.attrs.showMasterSp !== '0') objs.push(...this.tree(path(layout, 'p:cSld', 'p:spTree'), { ...mk(layoutP) }, levels.slice(1), true));
    objs.push(...this.tree(path(slide, 'p:cSld', 'p:spTree'), mk(sp), levels, false));
    const page = newPageObj(objs, bg, `Slide ${index + 1}`);
    if (slide.attrs.show === '0') page.name = `Slide ${index + 1} (hidden)`;
    const notes = this.notesOf(sp);
    if (notes) page.notes = notes;
    return page;
  }

  notesOf(sp: string): string | undefined {
    const np = this.pkg.relOfType(sp, 'notesSlide');
    const x = np ? this.pkg.xml(np) : null;
    if (!x) return undefined;
    for (const s of findAllShapes(path(x, 'p:cSld', 'p:spTree'))) {
      const ph = path(s, 'p:nvSpPr', 'p:nvPr', 'p:ph');
      if (ph?.attrs.type !== 'body') continue;
      const t = childrenNamed(child(s, 'p:txBody'), 'a:p').map((p) => paraText(p)).join('\n').trim();
      if (t) return t.slice(0, 5000);
    }
    return undefined;
  }

  background(b: XNode, ctx: Ctx): { fill?: Fill; image?: Obj } | null {
    const pr = child(b, 'p:bgPr');
    if (pr) {
      const blip = child(pr, 'a:blipFill');
      if (blip) {
        const img = this.blipImage(blip, ctx, { x: 0, y: 0, w: this.w, h: this.h }, 0, false, false);
        return img ? { image: { ...img, name: 'Background picture', locked: true } } : null;
      }
      const f = this.fill(pr, ctx, { w: this.w, h: this.h });
      return f ? { fill: f } : null;
    }
    const ref = child(b, 'p:bgRef');
    if (ref) {
      const c = this.color(ref, ctx);
      const idx = parseInt(ref.attrs.idx ?? '0', 10);
      const style = idx >= 1001 ? ctx.theme.bgFills[idx - 1001] : ctx.theme.fills[idx - 1];
      if (style) {
        const f = this.fillNode(style, { ...ctx, ph: c ?? undefined }, { w: this.w, h: this.h });
        if (f) return { fill: f };
      }
      return c ? { fill: { t: 'solid', c } } : null;
    }
    return null;
  }

  /* ---------- colours & fills ---------- */

  /** Colour of the first colour child of `x` (srgbClr, schemeClr, …) with modifiers applied. */
  color(x: XNode | undefined, ctx: Ctx): string | null {
    if (!x) return null;
    const c = x.children.find((k) => /^a:(srgbClr|schemeClr|sysClr|prstClr|scrgbClr|hslClr)$/.test(k.name));
    if (!c) return null;
    let base: Rgba | null = null;
    switch (c.name) {
      case 'a:srgbClr':
        base = parseColor('#' + (c.attrs.val ?? '000000'));
        break;
      case 'a:sysClr':
        base = parseColor('#' + (c.attrs.lastClr ?? (c.attrs.val === 'window' ? 'FFFFFF' : '000000')));
        break;
      case 'a:prstClr':
        base = parseColor(PRESET_COLORS[c.attrs.val ?? ''] ?? c.attrs.val ?? '#000000');
        break;
      case 'a:scrgbClr':
        base = { r: (parseInt(c.attrs.r ?? '0', 10) / 100000) * 255, g: (parseInt(c.attrs.g ?? '0', 10) / 100000) * 255, b: (parseInt(c.attrs.b ?? '0', 10) / 100000) * 255, a: 1 };
        break;
      case 'a:hslClr': {
        const [r, g, b] = hslToRgb(parseInt(c.attrs.hue ?? '0', 10) / 60000, parseInt(c.attrs.sat ?? '0', 10) / 100000, parseInt(c.attrs.lum ?? '0', 10) / 100000);
        base = { r, g, b, a: 1 };
        break;
      }
      case 'a:schemeClr': {
        const v = c.attrs.val ?? 'tx1';
        if (v === 'phClr') base = parseColor(ctx.ph ?? '#000000');
        else base = parseColor(ctx.theme.colors[ctx.map[v] ?? v] ?? ctx.theme.colors[v] ?? '#000000');
        break;
      }
    }
    if (!base) return null;
    let col = { ...base };
    for (const m of c.children) {
      const v = parseInt(m.attrs.val ?? '0', 10) / 100000;
      switch (local(m)) {
        case 'alpha':
          col.a = v;
          break;
        case 'lumMod': {
          const [h, s, l] = rgbToHsl(col);
          const [r, g, b] = hslToRgb(h, s, Math.min(1, l * v));
          col = { ...col, r, g, b };
          break;
        }
        case 'lumOff': {
          const [h, s, l] = rgbToHsl(col);
          const [r, g, b] = hslToRgb(h, s, Math.max(0, Math.min(1, l + v)));
          col = { ...col, r, g, b };
          break;
        }
        case 'satMod': {
          const [h, s, l] = rgbToHsl(col);
          const [r, g, b] = hslToRgb(h, Math.min(1, s * v), l);
          col = { ...col, r, g, b };
          break;
        }
        case 'tint':
          col = { ...col, r: 255 - (255 - col.r) * v, g: 255 - (255 - col.g) * v, b: 255 - (255 - col.b) * v };
          break;
        case 'shade':
          col = { ...col, r: col.r * v, g: col.g * v, b: col.b * v };
          break;
      }
    }
    return toHex(col);
  }

  /** Fill from a properties node (spPr / bgPr / tcPr) — the first fill child. */
  fill(pr: XNode | undefined, ctx: Ctx, box: { w: number; h: number }): Fill | null {
    if (!pr) return null;
    for (const k of pr.children) {
      const f = this.fillNode(k, ctx, box);
      if (f) return f;
    }
    return null;
  }

  fillNode(k: XNode, ctx: Ctx, _box: { w: number; h: number }): Fill | null {
    switch (k.name) {
      case 'a:noFill':
        return { t: 'none' };
      case 'a:solidFill': {
        const c = this.color(k, ctx);
        return c ? { t: 'solid', c } : null;
      }
      case 'a:gradFill': {
        const stops = childrenNamed(child(k, 'a:gsLst'), 'a:gs')
          .map((g) => ({ o: r3(parseInt(g.attrs.pos ?? '0', 10) / 100000), c: this.color(g, ctx) ?? '#000000' }))
          .sort((a, b) => a.o - b.o);
        if (stops.length < 2) return stops[0] ? { t: 'solid', c: stops[0].c } : null;
        const p = child(k, 'a:path');
        if (p) return { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops };
        const lin = child(k, 'a:lin');
        const ang = lin ? parseInt(lin.attrs.ang ?? '0', 10) / 60000 : 90;
        return { t: 'linear', angle: r3((ang + 90) % 360), stops };
      }
      case 'a:pattFill': {
        const c = this.color(child(k, 'a:fgClr'), ctx);
        return c ? { t: 'solid', c } : null;
      }
      case 'a:grpFill':
        return null;
    }
    return null;
  }

  stroke(ln: XNode | undefined, ctx: Ctx, styleColor?: string | null, styleW?: number): Stroke | undefined {
    if (ln && child(ln, 'a:noFill')) return undefined;
    const c = (ln && (this.color(child(ln, 'a:solidFill'), ctx) ?? gradFirst(this, ln, ctx))) ?? styleColor;
    if (!c) return undefined;
    const w = ln?.attrs.w ? px(ln.attrs.w) : styleW ?? 0.75;
    if (!(w > 0)) return undefined;
    const s: Stroke = { c, w: r3(Math.max(0.5, w)) };
    const dash = child(ln, 'a:prstDash')?.attrs.val;
    if (dash && dash !== 'solid') {
      const u = Math.max(1, s.w);
      s.dash = dash.includes('dot') && !dash.includes('Dash') ? [u, u * 2] : dash.toLowerCase().includes('lg') ? [u * 8, u * 3] : [u * 4, u * 3];
    }
    const cap = ln?.attrs.cap;
    if (cap === 'rnd') s.cap = 'round';
    else if (cap === 'sq') s.cap = 'square';
    if (child(ln, 'a:round')) s.join = 'round';
    else if (child(ln, 'a:bevel')) s.join = 'bevel';
    return s;
  }

  /* ---------- shape tree ---------- */

  tree(spTree: XNode | undefined, ctx: Ctx, levels: Level[], decorOnly: boolean, gm?: Mat): Obj[] {
    const out: Obj[] = [];
    for (let k of spTree?.children ?? []) {
      if (k.name === 'mc:AlternateContent') {
        const choice = child(k, 'mc:Choice')?.children[0];
        k = choice && KNOWN.has(choice.name) ? choice : child(k, 'mc:Fallback')?.children[0] ?? k;
      }
      try {
        const r = this.element(k, ctx, levels, decorOnly, gm ?? [1, 0, 0, 1, 0, 0]);
        if (r) out.push(...r);
      } catch (e) {
        if (e instanceof ImportError) throw e;
        this.notes.add('Some objects could not be read and were left out.');
      }
    }
    return out;
  }

  element(k: XNode, ctx: Ctx, levels: Level[], decorOnly: boolean, gm: Mat): Obj[] | null {
    switch (k.name) {
      case 'p:sp':
      case 'p:cxnSp': {
        const ph = path(k, k.name === 'p:sp' ? 'p:nvSpPr' : 'p:nvCxnSpPr', 'p:nvPr', 'p:ph');
        if (decorOnly && ph) return null; // master/layout placeholders are prompts, not content
        return this.sp(k, ctx, levels, gm);
      }
      case 'p:pic': {
        if (decorOnly && path(k, 'p:nvPicPr', 'p:nvPr', 'p:ph')) return null;
        const xf = this.xfrm(child(child(k, 'p:spPr'), 'a:xfrm'), gm);
        if (!xf) return null;
        const blip = child(k, 'p:blipFill');
        const img = blip ? this.blipImage(blip, ctx, xf, xf.rot, xf.flipH, xf.flipV) : null;
        if (!img) return [this.missing(xf, 'Picture')];
        const geom = path(k, 'p:spPr', 'a:prstGeom')?.attrs.prst;
        if (geom === 'ellipse') img.mask = { frame: 'circle' };
        else if (geom === 'roundRect') img.radius = r3(Math.min(xf.w, xf.h) * 0.1667);
        const ln = this.stroke(path(k, 'p:spPr', 'a:ln'), ctx);
        if (ln) img.stroke = ln;
        return [img];
      }
      case 'p:grpSp': {
        const gx = child(child(k, 'p:grpSpPr'), 'a:xfrm');
        let m = gm;
        if (gx) {
          const off = child(gx, 'a:off'), ext = child(gx, 'a:ext'), cho = child(gx, 'a:chOff'), che = child(gx, 'a:chExt');
          const x = px(off?.attrs.x), y = px(off?.attrs.y), w = px(ext?.attrs.cx), h = px(ext?.attrs.cy);
          const cx = px(cho?.attrs.x), cy = px(cho?.attrs.y), cw = px(che?.attrs.cx) || w, ch = px(che?.attrs.cy) || h;
          const rot = parseInt(gx.attrs.rot ?? '0', 10) / 60000;
          // child space → group box → rotate/flip about the group centre → parent
          let local: Mat = mul(translate(x, y), mul(scaleM(cw ? w / cw : 1, ch ? h / ch : 1), translate(-cx, -cy)));
          const fl: Mat = [gx.attrs.flipH === '1' ? -1 : 1, 0, 0, gx.attrs.flipV === '1' ? -1 : 1, 0, 0];
          const about = (mm: Mat) => mul(translate(x + w / 2, y + h / 2), mul(mm, translate(-(x + w / 2), -(y + h / 2))));
          local = mul(about(mul(rotate(rot), fl)), local);
          m = mul(gm, local);
        }
        const kids = this.tree(k, ctx, levels, decorOnly, m);
        const g = group(kids, path(k, 'p:nvGrpSpPr', 'p:cNvPr')?.attrs.name);
        return g ? [g] : null;
      }
      case 'p:graphicFrame': {
        const xf = this.xfrm(child(k, 'p:xfrm'), gm);
        if (!xf) return null;
        const data = path(k, 'a:graphic', 'a:graphicData');
        const tbl = child(data, 'a:tbl');
        if (tbl) return this.table(tbl, xf, ctx);
        if ((data?.attrs.uri ?? '').includes('chart')) {
          this.notes.add('Charts were added as placeholders — rebuild them with Apps → Charts.');
          return this.placeholder(xf, 'Chart (not imported)');
        }
        if ((data?.attrs.uri ?? '').includes('diagram')) {
          this.notes.add('SmartArt diagrams were added as placeholders.');
          return this.placeholder(xf, 'SmartArt (not imported)');
        }
        return null;
      }
      case 'p:contentPart':
        this.notes.add('Ink drawings were left out.');
        return null;
    }
    return null;
  }

  /** Box of an a:xfrm through the group matrix. Rotation/flips of the group are folded in (no skew in PPTX). */
  xfrm(x: XNode | undefined, gm: Mat): (Box & { rot: number; flipH: boolean; flipV: boolean }) | null {
    if (!x) return null;
    const off = child(x, 'a:off'), ext = child(x, 'a:ext');
    if (!off || !ext) return null;
    const bx = px(off.attrs.x), by = px(off.attrs.y), bw = px(ext.attrs.cx), bh = px(ext.attrs.cy);
    let rot = parseInt(x.attrs.rot ?? '0', 10) / 60000;
    let flipH = x.attrs.flipH === '1', flipV = x.attrs.flipV === '1';
    const c = [gm[0] * (bx + bw / 2) + gm[2] * (by + bh / 2) + gm[4], gm[1] * (bx + bw / 2) + gm[3] * (by + bh / 2) + gm[5]];
    const sx = Math.hypot(gm[0], gm[1]), det = gm[0] * gm[3] - gm[1] * gm[2];
    const sy = det / (sx || 1);
    const grot = (Math.atan2(gm[1], gm[0]) * 180) / Math.PI;
    if (sy < 0) { flipV = !flipV; rot = -rot; }
    rot += grot;
    const w = bw * sx, h = bh * Math.abs(sy);
    return { x: c[0]! - w / 2, y: c[1]! - h / 2, w, h, rot: normRot(rot), flipH, flipV };
  }

  /** Placeholder shape `ph` in the layout/master matching the slide's placeholder. */
  phShapes(ph: XNode, levels: Level[]): { sp: XNode; part: string; lvl: number }[] {
    const out: { sp: XNode; part: string; lvl: number }[] = [];
    const type = ph.attrs.type ?? '';
    const idx = ph.attrs.idx;
    for (let i = 1; i < levels.length; i++) {
      const lv = levels[i]!;
      const shapes = findAllShapes(path(lv.x, 'p:cSld', 'p:spTree'));
      let hit: XNode | undefined;
      for (const s of shapes) {
        const p2 = path(s, 'p:nvSpPr', 'p:nvPr', 'p:ph');
        if (!p2) continue;
        if (idx !== undefined && p2.attrs.idx === idx && i === 1) { hit = s; break; }
      }
      if (!hit)
        for (const s of shapes) {
          const p2 = path(s, 'p:nvSpPr', 'p:nvPr', 'p:ph');
          if (p2 && (PH_ALIAS[p2.attrs.type ?? ''] ?? p2.attrs.type) === (PH_ALIAS[type] ?? type)) { hit = s; break; }
        }
      if (hit) out.push({ sp: hit, part: lv.part, lvl: i });
    }
    return out;
  }

  sp(k: XNode, ctx: Ctx, levels: Level[], gm: Mat): Obj[] | null {
    const spPr = child(k, 'p:spPr');
    const nv = child(k, 'p:nvSpPr') ?? child(k, 'p:nvCxnSpPr');
    const ph = path(nv, 'p:nvPr', 'p:ph');
    const inherited = ph ? this.phShapes(ph, levels) : [];
    const xfNode = child(spPr, 'a:xfrm') ?? inherited.map((h) => path(h.sp, 'p:spPr', 'a:xfrm')).find(Boolean);
    const xf = this.xfrm(xfNode, ph && !child(spPr, 'a:xfrm') ? [1, 0, 0, 1, 0, 0] : gm);
    if (!xf || (xf.w < 0.01 && xf.h < 0.01)) return null;
    const style = child(k, 'p:style');
    const styleFill = style ? this.color(child(style, 'a:fillRef'), ctx) : null;
    const fillIdx = parseInt(child(style, 'a:fillRef')?.attrs.idx ?? '0', 10);
    const styleLine = style ? this.color(child(style, 'a:lnRef'), ctx) : null;
    const lnIdx = parseInt(child(style, 'a:lnRef')?.attrs.idx ?? '0', 10);
    const fontRefColor = style ? this.color(child(style, 'a:fontRef'), ctx) : null;
    const name = path(nv, 'p:cNvPr')?.attrs.name;
    const out: Obj[] = [];

    // geometry + fill
    const prst = path(spPr, 'a:prstGeom')?.attrs.prst ?? (child(spPr, 'a:custGeom') ? 'cust' : inherited.length ? 'rect' : 'rect');
    let fill: Fill | null = this.fill(spPr, ctx, xf);
    const blip = child(spPr, 'a:blipFill');
    if (!fill && !blip) {
      if (fillIdx > 0 && styleFill) {
        const st = ctx.theme.fills[fillIdx - 1];
        fill = (st && this.fillNode(st, { ...ctx, ph: styleFill }, xf)) || { t: 'solid', c: styleFill };
      } else fill = { t: 'none' };
    }
    const lnNode = child(spPr, 'a:ln');
    const stroke = this.stroke(lnNode, ctx, lnIdx > 0 ? styleLine : null, lnIdx > 0 ? ctx.theme.lines[lnIdx - 1] : undefined);
    const isLine = k.name === 'p:cxnSp' || LINE_PRESETS.has(prst);
    if (blip) {
      const img = this.blipImage(blip, ctx, xf, xf.rot, xf.flipH, xf.flipV);
      if (img) {
        if (prst === 'ellipse') img.mask = { frame: 'circle' };
        else if (prst === 'roundRect') img.radius = r3(Math.min(xf.w, xf.h) * 0.1667);
        if (stroke) img.stroke = stroke;
        out.push(img);
      }
    } else if (isLine) {
      const s = this.line(prst, xf, stroke, lnNode);
      if (s) out.push(s);
    } else if ((fill && fill.t !== 'none') || stroke) {
      const s = this.geometry(prst, spPr, xf, fill ?? { t: 'none' }, stroke);
      if (s) {
        if (name) s.name = name.slice(0, 60);
        out.push(s);
      }
    }

    // text
    const tx = child(k, 'p:txBody');
    if (tx) {
      const t = this.text(tx, xf, ctx, ph, inherited, levels, fontRefColor);
      if (t) out.push(t);
    }
    return out.length ? out : null;
  }

  geometry(prst: string, spPr: XNode | undefined, xf: Box & { rot: number; flipH: boolean; flipV: boolean }, fill: Fill, stroke?: Stroke): ShapeObj | null {
    const adj = (n: string, d: number) => {
      const gd = childrenNamed(path(spPr, 'a:prstGeom', 'a:avLst'), 'a:gd').find((g) => g.attrs.name === n);
      const m = /val\s+(-?\d+)/.exec(gd?.attrs.fmla ?? '');
      return m ? parseInt(m[1]!, 10) : d;
    };
    const base = (shape: ShapeKind, extra: Partial<ShapeObj> = {}): ShapeObj => {
      const s = rectShape(xf, fill, stroke, 0, xf.rot);
      s.shape = shape;
      Object.assign(s, extra);
      if (xf.flipH) s.flipX = true;
      if (xf.flipV) s.flipY = true;
      return s;
    };
    const ss = Math.min(xf.w, xf.h);
    switch (prst) {
      case 'rect':
      case 'flowChartProcess':
        return base('rect');
      case 'roundRect':
      case 'flowChartAlternateProcess':
      case 'round1Rect':
      case 'round2SameRect':
        return base('rect', { radius: r3((ss * adj(prst === 'roundRect' || prst === 'flowChartAlternateProcess' ? 'adj' : 'adj1', 16667)) / 100000) });
      case 'flowChartTerminator':
        return base('rect', { radius: r3(ss / 2) });
      case 'ellipse':
      case 'flowChartConnector':
        return base('ellipse');
      case 'triangle':
        if (adj('adj', 50000) === 50000) return base('tri');
        break;
      case 'star5':
        return base('star', { points: 5, innerRatio: 0.382 });
      case 'star4':
        return base('star', { points: 4, innerRatio: 0.25 });
      case 'star6':
        return base('star', { points: 6, innerRatio: 0.5 });
      case 'star8':
        return base('star', { points: 8, innerRatio: 0.7 });
      case 'heart':
        return base('heart');
      case 'pentagon':
        return base('poly', { points: 5 });
      case 'cust': {
        const segs = custSegs(child(spPr, 'a:custGeom'), xf);
        if (segs.length) return this.pathAt(segs, xf, fill, stroke);
        return base('rect');
      }
    }
    const segs = presetSegs(prst, xf.w, xf.h, adj);
    if (segs) return this.pathAt(segs, xf, fill, stroke);
    this.notes.add('Some uncommon shape types were drawn as rectangles.');
    return base('rect');
  }

  /** Box-space segments (0..w, 0..h) → a path object at xf (keeping rotation and flips as object properties). */
  pathAt(segs: Seg[], xf: Box & { rot: number; flipH: boolean; flipV: boolean }, fill: Fill, stroke?: Stroke): ShapeObj | null {
    const s = pathShape(transformSegs(segs, translate(xf.x, xf.y)), fill, stroke);
    if (!s) return null;
    // keep the shape's own box (path bounds can be smaller, e.g. a triangle) so rotation pivots match
    s.d = segsToBox(segs);
    s.x = r3(xf.x); s.y = r3(xf.y); s.w = r3(Math.max(0.01, xf.w)); s.h = r3(Math.max(0.01, xf.h));
    s.rot = xf.rot;
    if (xf.flipH) s.flipX = true;
    if (xf.flipV) s.flipY = true;
    return s;
  }

  line(prst: string, xf: Box & { rot: number; flipH: boolean; flipV: boolean }, stroke: Stroke | undefined, ln: XNode | undefined): ShapeObj | null {
    if (!stroke) return null;
    const heads = { start: headOf(child(ln, 'a:headEnd')), end: headOf(child(ln, 'a:tailEnd')) };
    if (prst.startsWith('bentConnector') || prst.startsWith('curvedConnector')) {
      const w = xf.w, h = xf.h;
      const segs: Seg[] = prst.startsWith('bent')
        ? [{ c: 'M', x: 0, y: 0 }, { c: 'L', x: w / 2, y: 0 }, { c: 'L', x: w / 2, y: h }, { c: 'L', x: w, y: h }]
        : [{ c: 'M', x: 0, y: 0 }, { c: 'C', x1: w / 2, y1: 0, x2: w / 2, y2: h, x: w, y: h }];
      const s = this.pathAt(segs, xf, { t: 'none' }, stroke);
      if (s && (heads.start !== 'none' || heads.end !== 'none')) this.notes.add('Arrow heads on bent connectors were left out.');
      return s;
    }
    // straight line from one corner of the box to the other (flips choose the corners), as a rotated 'line' shape
    const cx = xf.x + xf.w / 2, cy = xf.y + xf.h / 2;
    let dx = xf.w * (xf.flipH ? -1 : 1), dy = xf.h * (xf.flipV ? -1 : 1);
    const r0 = (xf.rot * Math.PI) / 180;
    [dx, dy] = [dx * Math.cos(r0) - dy * Math.sin(r0), dx * Math.sin(r0) + dy * Math.cos(r0)];
    const len = Math.max(1, Math.hypot(dx, dy));
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    const h = Math.max(8, stroke.w * 4);
    const s: ShapeObj = {
      ...rectShape({ x: cx - len / 2, y: cy - h / 2, w: len, h }, { t: 'solid', c: stroke.c.slice(0, 7) }, stroke, 0, normRot(ang)),
      shape: heads.start !== 'none' || heads.end !== 'none' ? 'arrow' : 'line',
    };
    if (heads.start !== 'none' || heads.end !== 'none') s.heads = heads;
    return s;
  }

  /* ---------- pictures ---------- */

  blipImage(blipFill: XNode, ctx: Ctx, xf: Box, rot: number, flipH: boolean, flipV: boolean): Obj & { type: 'image' } | null {
    const blip = child(blipFill, 'a:blip');
    const id = blip?.attrs['r:embed'];
    if (!id) {
      if (blip?.attrs['r:link']) this.notes.add('Linked (not embedded) pictures were left out.');
      return null;
    }
    const rel = this.pkg.rels(ctx.part).get(id);
    if (!rel || rel.external) return null;
    const bytes = this.pkg.files[rel.target];
    if (!bytes) return null;
    const mime = sniffMime(bytes);
    if (!mime || mime === 'image/bmp') {
      this.notes.add('Some pictures use formats browsers cannot show (EMF, WMF or TIFF) and were left as placeholders.');
      return null;
    }
    const a = this.assets.add(bytes, mime, undefined, undefined, rel.target.split('/').pop());
    if (!a) return null;
    const src = child(blipFill, 'a:srcRect');
    let crop: { x: number; y: number; w: number; h: number } | undefined;
    if (src) {
      const l = parseInt(src.attrs.l ?? '0', 10) / 100000, t = parseInt(src.attrs.t ?? '0', 10) / 100000;
      const r = parseInt(src.attrs.r ?? '0', 10) / 100000, b = parseInt(src.attrs.b ?? '0', 10) / 100000;
      if (l || t || r || b) {
        // negative values extend the picture (letterbox): clamp to the image
        const x0 = Math.max(0, l), y0 = Math.max(0, t), x1 = Math.min(1, 1 - r), y1 = Math.min(1, 1 - b);
        if (x1 > x0 && y1 > y0) crop = { x: r3(x0 * a.w), y: r3(y0 * a.h), w: r3((x1 - x0) * a.w), h: r3((y1 - y0) * a.h) };
      }
    }
    const alpha = child(blip, 'a:alphaModFix')?.attrs.amt;
    const img = imageObj(a, xf, rot, crop);
    if (flipH) img.flipX = true;
    if (flipV) img.flipY = true;
    if (alpha) img.opacity = r3(parseInt(alpha, 10) / 100000);
    return img;
  }

  missing(xf: Box & { rot?: number }, what: string): Obj {
    return { ...rectShape(xf, { t: 'solid', c: '#f3f4f6' }, { c: '#9ca3af', w: 1, dash: [4, 4] }, 0, xf.rot ?? 0), name: `${what} (not imported)` };
  }

  placeholder(xf: Box & { rot: number }, label: string): Obj[] {
    const box = this.missing(xf, label);
    const size = Math.max(10, Math.min(24, xf.h / 6));
    const t = textObj({
      box: { x: xf.x, y: xf.y + xf.h / 2 - size * 0.7, w: xf.w, h: size * 1.4 }, runs: [{ text: label }], font: this.fonts.map('Inter'), size: r3(size), weight: 500,
      align: 'center', lineH: 1.2, letterSp: 0, fill: { t: 'solid', c: '#6b7280' }, autoH: true,
    });
    return [group([box, t], label)!];
  }

  /* ---------- tables ---------- */

  table(tbl: XNode, xf: Box & { rot: number }, ctx: Ctx): Obj[] {
    const cols = childrenNamed(child(tbl, 'a:tblGrid'), 'a:gridCol').map((c) => px(c.attrs.w));
    const rows = childrenNamed(tbl, 'a:tr');
    if (!cols.length || !rows.length) return [];
    const kx = xf.w / (cols.reduce((a, b) => a + b, 0) || 1);
    const heights = rows.map((r) => px(r.attrs.h));
    const ky = Math.max(1, xf.h / (heights.reduce((a, b) => a + b, 0) || 1)) || 1;
    const gid = uid();
    const children: Obj[] = [];
    let merged = false;
    const fills: string[][] = [];
    const tcolor: string[][] = [];
    let y = xf.y;
    let fontId = '', size = 0;
    rows.forEach((tr, ri) => {
      const rh = heights[ri]! * ky;
      let x = xf.x;
      fills[ri] = [];
      tcolor[ri] = [];
      childrenNamed(tr, 'a:tc').forEach((tc, ci) => {
        const cw = (cols[ci] ?? 0) * kx;
        if (tc.attrs.hMerge === '1' || tc.attrs.vMerge === '1') { merged = true; x += cw; return; }
        const span = parseInt(tc.attrs.gridSpan ?? '1', 10), rspan = parseInt(tc.attrs.rowSpan ?? '1', 10);
        if (span > 1 || rspan > 1) merged = true;
        let w = 0;
        for (let k = 0; k < span; k++) w += (cols[ci + k] ?? 0) * kx;
        let h = 0;
        for (let k = 0; k < rspan; k++) h += (heights[ri + k] ?? 0) * ky;
        const tcPr = child(tc, 'a:tcPr');
        const own = this.fill(tcPr, ctx, { w, h });
        // no own fill: the table style colours the header row with accent 1 and the body light
        const f = own ?? { t: 'solid' as const, c: ri === 0 ? (ctx.theme.colors.accent1 ?? '#4472c4') : ri % 2 ? '#ffffff' : '#eef2f7' };
        const border = this.stroke(child(tcPr, 'a:lnB') ?? child(tcPr, 'a:lnR'), ctx) ?? { c: '#cbd5e1', w: 1 };
        fills[ri]![ci] = f.t === 'solid' ? f.c : '#ffffff';
        children.push({ ...rectShape({ x, y, w, h }, f, border), id: `${gid}-b${ri}x${ci}`, name: `Cell ${ri + 1},${ci + 1}` });
        const body = child(tc, 'a:txBody');
        const t = body ? this.text(body, { x, y, w, h, rot: 0, flipH: false, flipV: false }, ctx, undefined, [], [], !own && ri === 0 ? '#ffffff' : null, { l: 91440, r: 91440, t: 45720, b: 45720 }) : null;
        if (t) {
          if (tcPr?.attrs.anchor === 'ctr') t.vAlign = 'middle';
          else if (tcPr?.attrs.anchor === 'b') t.vAlign = 'bottom';
          tcolor[ri]![ci] = t.fill.t === 'solid' ? t.fill.c : '#111827';
          fontId ||= t.font;
          size ||= t.size;
          children.push({ ...t, id: `${gid}-t${ri}x${ci}`, name: `Cell text ${ri + 1},${ci + 1}` });
        }
        x += cw;
      });
      y += rh;
    });
    const g = group(children, 'Table');
    if (!g || g.type !== 'group') return g ? [g] : [];
    const out: GroupObj = { ...g, id: gid, x: r3(xf.x), y: r3(xf.y), w: r3(xf.w), h: r3(xf.h) };
    if (!merged) {
      // editable with Table → Edit cells (WP14 model); the cell geometry/colours above are kept until a rebuild
      const firstRow = path(tbl, 'a:tblPr')?.attrs.firstRow === '1';
      const body = fills[1]?.[0] ?? fills[0]?.[0] ?? '#ffffff';
      out.app = {
        kind: 'table', rows: rows.length, cols: cols.length, header: firstRow, border: { c: '#cbd5e1', w: 1 }, fill: body,
        headerFill: fills[0]?.[0] ?? body, headerText: tcolor[0]?.[0] ?? '#ffffff', text: tcolor[1]?.[0] ?? tcolor[0]?.[0] ?? '#111827',
        font: fontId || 'inter', size: size || 16, align: 'left', colW: cols.map((c) => r3(c / cols.reduce((a, b) => a + b, 0))),
      };
    } else this.notes.add('Tables with merged cells were imported as grouped cells.');
    return [out];
  }

  /* ---------- text ---------- */

  text(tx: XNode, xf: Box & { rot: number; flipH: boolean; flipV: boolean }, ctx: Ctx, ph: XNode | undefined, inh: { sp: XNode; part: string; lvl: number }[], levels: Level[], fontRefColor: string | null, insetDefaults?: { l: number; r: number; t: number; b: number }): TextObj | null {
    const paras = childrenNamed(tx, 'a:p');
    if (!paras.some((p) => paraText(p).trim())) return null;
    // body properties (own → placeholder inheritance)
    const bodies = [child(tx, 'a:bodyPr'), ...inh.map((h) => path(h.sp, 'p:txBody', 'a:bodyPr'))].filter(Boolean) as XNode[];
    const battr = (n: string) => bodies.find((b) => b.attrs[n] !== undefined)?.attrs[n];
    const ins = insetDefaults ?? { l: 91440, r: 91440, t: 45720, b: 45720 };
    const L = px(battr('lIns'), ins.l / EMU), R = px(battr('rIns'), ins.r / EMU), T = px(battr('tIns'), ins.t / EMU), B = px(battr('bIns'), ins.b / EMU);
    const anchor = battr('anchor');
    const auto = bodies.map((b) => child(b, 'a:normAutofit')).find(Boolean);
    const fontScale = auto?.attrs.fontScale ? parseInt(auto.attrs.fontScale, 10) / 100000 : 1;
    const spcRed = auto?.attrs.lnSpcReduction ? parseInt(auto.attrs.lnSpcReduction, 10) / 100000 : 0;
    const vert = battr('vert');
    if (vert && vert !== 'horz') this.notes.add('Vertical text was imported as horizontal text.');

    // style sources for paragraph levels, highest priority first
    const phType = PH_ALIAS[ph?.attrs.type ?? (ph ? '' : 'x')] ?? ph?.attrs.type;
    const master = levels.length ? levels[levels.length - 1]!.x : undefined;
    const txStyles = child(master, 'p:txStyles');
    const masterStyle = !ph ? child(txStyles, 'p:otherStyle') : phType === 'title' ? child(txStyles, 'p:titleStyle') : phType === 'body' ? child(txStyles, 'p:bodyStyle') : child(txStyles, 'p:otherStyle');
    const lstStyles = [child(tx, 'a:lstStyle'), ...inh.map((h) => path(h.sp, 'p:txBody', 'a:lstStyle')), masterStyle, this.defaultText];

    interface P { runs: TextRun[]; align: TextObj['align']; bullet: 'bullet' | 'number' | null; bulletChar: string; lineH: number; size: number; text: string }
    const ps: P[] = [];
    for (const p of paras) {
      const pPr = child(p, 'a:pPr');
      const lvl = parseInt(pPr?.attrs.lvl ?? '0', 10);
      const chain = [pPr, ...lstStyles.map((s) => child(s, `a:lvl${lvl + 1}pPr`))].filter(Boolean) as XNode[];
      const pget = (n: string) => chain.find((c) => c.attrs[n] !== undefined)?.attrs[n];
      const pchild = (n: string) => chain.map((c) => child(c, n)).find(Boolean);
      const defs = chain.map((c) => child(c, 'a:defRPr')).filter(Boolean) as XNode[];
      const algn = pget('algn');
      const align: TextObj['align'] = algn === 'ctr' ? 'center' : algn === 'r' ? 'right' : algn === 'just' || algn === 'dist' ? 'justify' : 'left';
      const buChar = pchild('a:buChar');
      // closest definition wins: a:buNone on the paragraph beats an inherited bullet
      const firstBu = chain.map((c) => c.children.find((k) => k.name === 'a:buNone' || k.name === 'a:buChar' || k.name === 'a:buAutoNum')).find(Boolean);
      const bullet = !firstBu || firstBu.name === 'a:buNone' ? null : firstBu.name === 'a:buAutoNum' ? 'number' : 'bullet';
      const spcPct = pchild('a:lnSpc');
      const pct = child(spcPct, 'a:spcPct')?.attrs.val;
      const lineH = (pct ? parseInt(pct, 10) / 100000 : 1) * 1.2 * (1 - spcRed);
      const runs: TextRun[] = [];
      let sizeMax = 0;
      for (const r of p.children) {
        if (r.name === 'a:br') { runs.push({ text: '\n' }); continue; }
        if (r.name !== 'a:r' && r.name !== 'a:fld') continue;
        const t = child(r, 'a:t')?.text ?? '';
        if (!t) continue;
        const rPr = child(r, 'a:rPr');
        const rc = [rPr, ...defs].filter(Boolean) as XNode[];
        const rget = (n: string) => rc.find((c) => c.attrs[n] !== undefined)?.attrs[n];
        const rchild = (n: string) => rc.map((c) => child(c, n)).find(Boolean);
        const sz = (parseInt(rget('sz') ?? '1800', 10) / 100) * (96 / 72) * fontScale;
        sizeMax = Math.max(sizeMax, sz);
        let face = rchild('a:latin')?.attrs.typeface ?? '+mn-lt';
        if (/[ঀ-৿]/.test(t)) face = rchild('a:cs')?.attrs.typeface ?? face;
        if (face === '+mj-lt' || face === '+mj-ea' || face === '+mj-cs') face = ctx.theme.major;
        else if (face.startsWith('+mn')) face = ctx.theme.minor;
        const fillN = rchild('a:solidFill') ?? rchild('a:gradFill');
        const color = (fillN && (fillN.name === 'a:solidFill' ? this.color(fillN, ctx) : gradFirst(this, { ...fillN, children: [fillN] } as XNode, ctx))) ?? fontRefColor ?? this.color({ name: 'x', attrs: {}, children: [{ name: 'a:schemeClr', attrs: { val: 'tx1' }, children: [], text: '', parts: [] }], text: '', parts: [] }, ctx) ?? '#000000';
        const run: TextRun = { text: rget('cap') === 'all' ? t.toUpperCase() : t, size: r3(sz), font: this.fonts.map(face, t), fill: color };
        if (rget('b') === '1' || rget('b') === 'true') run.weight = 700;
        if (rget('i') === '1' || rget('i') === 'true') run.italic = true;
        const u = rget('u');
        if (u && u !== 'none') run.underline = true;
        const st = rget('strike');
        if (st && st !== 'noStrike') run.strike = true;
        const spc = rget('spc');
        if (spc) run.letterSp = r3(((parseInt(spc, 10) / 100) * (96 / 72)) / sz);
        runs.push(run);
      }
      if (!sizeMax) {
        const e = child(p, 'a:endParaRPr')?.attrs.sz ?? defs.find((d) => d.attrs.sz)?.attrs.sz;
        sizeMax = (parseInt(e ?? '1800', 10) / 100) * (96 / 72) * fontScale;
      }
      ps.push({ runs, align, bullet, bulletChar: buChar?.attrs.char ?? '•', lineH, size: sizeMax, text: runs.map((r) => r.text).join('') });
    }
    // object-level style = most common run style; runs keep only differences
    const all = ps.flatMap((p) => p.runs).filter((r) => r.text !== '\n');
    if (!all.length) return null;
    const pick = <K extends keyof TextRun>(k: K, d: TextRun[K]) => {
      const m = new Map<string, number>();
      for (const r of all) { const v = JSON.stringify(r[k] ?? d); m.set(v, (m.get(v) ?? 0) + r.text.length); }
      return JSON.parse([...m].sort((a, b) => b[1] - a[1])[0]![0]) as TextRun[K];
    };
    const size = pick('size', 24)!;
    const font = pick('font', 'inter')!;
    const fill = pick('fill', '#000000')!;
    const weightBase = pick('weight', 400)!;
    const italic = pick('italic', false)!;
    const nonEmpty = ps.filter((p) => p.text.trim());
    const allBullets = nonEmpty.length > 0 && nonEmpty.every((p) => p.bullet === nonEmpty[0]!.bullet && p.bullet);
    const runs: TextRun[] = [];
    ps.forEach((p, i) => {
      if (i) runs.push({ text: '\n' });
      if (p.bullet && !allBullets && p.text.trim()) runs.push({ text: (p.bullet === 'number' ? `${i + 1}. ` : p.bulletChar + ' ') });
      for (const r of p.runs) {
        const o: TextRun = { text: r.text };
        if (r.size !== size && r.size) o.size = r.size;
        if (r.font !== font && r.font) o.font = r.font;
        if (r.fill !== fill && r.fill) o.fill = r.fill;
        if ((r.weight ?? 400) !== weightBase) o.weight = r.weight ?? 400;
        if (!!r.italic !== !!italic) o.italic = !!r.italic;
        if (r.underline) o.underline = true;
        if (r.strike) o.strike = true;
        if (r.letterSp) o.letterSp = r.letterSp;
        runs.push(o);
      }
    });
    const lineH = nonEmpty[0]?.lineH ?? 1.2;
    const box = { x: xf.x + L, y: xf.y + T, w: Math.max(4, xf.w - L - R), h: Math.max(4, xf.h - T - B) };
    // rotation pivots around the shape centre: the inset box shares it only when insets are symmetric — shift accordingly
    if (xf.rot) {
      const dcx = (L - R) / 2, dcy = (T - B) / 2;
      const a = (xf.rot * Math.PI) / 180;
      const ox = dcx * Math.cos(a) - dcy * Math.sin(a) - dcx, oy = dcx * Math.sin(a) + dcy * Math.cos(a) - dcy;
      box.x += ox;
      box.y += oy;
    }
    const t = textObj({
      box, rot: xf.rot, runs: mergeRuns(runs), font, size: r3(size), weight: this.fonts.weight(font, weightBase), ...(italic ? { italic: true } : {}),
      align: ps.find((p) => p.text.trim())?.align ?? 'left', vAlign: anchor === 'ctr' ? 'middle' : anchor === 'b' ? 'bottom' : 'top',
      lineH: r3(Math.max(0.7, lineH)), letterSp: 0, fill: { t: 'solid', c: fill }, autoH: false,
      ...(allBullets ? { list: nonEmpty[0]!.bullet! } : {}),
    });
    return t;
  }
}

interface Level { x: XNode; part: string }
type Box = { x: number; y: number; w: number; h: number };
const KNOWN = new Set(['p:sp', 'p:pic', 'p:grpSp', 'p:graphicFrame', 'p:cxnSp']);
const LINE_PRESETS = new Set(['line', 'straightConnector1', 'bentConnector2', 'bentConnector3', 'bentConnector4', 'curvedConnector3']);

function gradFirst(imp: PptxImporter, x: XNode, ctx: Ctx): string | null {
  const g = child(x, 'a:gradFill');
  const gs = g ? child(child(g, 'a:gsLst'), 'a:gs') : undefined;
  return gs ? imp.color(gs, ctx) : null;
}

function headOf(x: XNode | undefined): 'none' | 'arrow' | 'circle' | 'bar' {
  const t = x?.attrs.type;
  if (!t || t === 'none') return 'none';
  if (t === 'oval') return 'circle';
  return 'arrow';
}

const normRot = (d: number) => {
  let r = ((d % 360) + 360) % 360;
  if (r > 180) r -= 360;
  return Math.abs(r) < 1e-6 ? 0 : r3(r);
};

function paraText(p: XNode): string {
  return p.children.map((r) => (r.name === 'a:br' ? '\n' : r.name === 'a:r' || r.name === 'a:fld' ? child(r, 'a:t')?.text ?? '' : '')).join('');
}

function findAllShapes(tree: XNode | undefined, out: XNode[] = []): XNode[] {
  for (const k of tree?.children ?? []) {
    if (k.name === 'p:sp') out.push(k);
    else if (k.name === 'p:grpSp') findAllShapes(k, out);
  }
  return out;
}

const f2 = (v: number) => String(Math.round(v * 100) / 100);
function segsToBox(segs: Seg[]): string {
  return segs.map((s) => (s.c === 'Z' ? 'Z' : s.c === 'C' ? `C${f2(s.x1)} ${f2(s.y1)} ${f2(s.x2)} ${f2(s.y2)} ${f2(s.x)} ${f2(s.y)}` : `${s.c}${f2(s.x)} ${f2(s.y)}`)).join('');
}

/** custGeom path list → box-space segments (each path has its own w/h coordinate space). */
function custSegs(g: XNode | undefined, xf: Box): Seg[] {
  const out: Seg[] = [];
  for (const p of childrenNamed(child(g, 'a:pathLst'), 'a:path')) {
    const pw = parseInt(p.attrs.w ?? '0', 10) || 0, ph = parseInt(p.attrs.h ?? '0', 10) || 0;
    const sx = pw ? xf.w / pw : 1 / EMU, sy = ph ? xf.h / ph : 1 / EMU;
    const pt = (n: XNode | undefined) => [parseInt(n?.attrs.x ?? '0', 10) * sx, parseInt(n?.attrs.y ?? '0', 10) * sy] as const;
    let cx = 0, cy = 0;
    for (const c of p.children) {
      const pts = childrenNamed(c, 'a:pt');
      switch (c.name) {
        case 'a:moveTo': { const [x, y] = pt(pts[0]); out.push({ c: 'M', x, y }); cx = x; cy = y; break; }
        case 'a:lnTo': { const [x, y] = pt(pts[0]); out.push({ c: 'L', x, y }); cx = x; cy = y; break; }
        case 'a:cubicBezTo': {
          const [x1, y1] = pt(pts[0]), [x2, y2] = pt(pts[1]), [x, y] = pt(pts[2]);
          out.push({ c: 'C', x1, y1, x2, y2, x, y }); cx = x; cy = y; break;
        }
        case 'a:quadBezTo': {
          const [qx, qy] = pt(pts[0]), [x, y] = pt(pts[1]);
          out.push({ c: 'C', x1: cx + (2 / 3) * (qx - cx), y1: cy + (2 / 3) * (qy - cy), x2: x + (2 / 3) * (qx - x), y2: y + (2 / 3) * (qy - y), x, y }); cx = x; cy = y; break;
        }
        case 'a:arcTo': {
          // wR hR stAng swAng (60000ths of a degree), starting at the current point
          const wr = parseInt(c.attrs.wR ?? '0', 10) * sx, hr = parseInt(c.attrs.hR ?? '0', 10) * sy;
          const st = (parseInt(c.attrs.stAng ?? '0', 10) / 60000) * (Math.PI / 180), sw = (parseInt(c.attrs.swAng ?? '0', 10) / 60000) * (Math.PI / 180);
          const ocx = cx - wr * Math.cos(st), ocy = cy - hr * Math.sin(st);
          const n = Math.max(1, Math.ceil(Math.abs(sw) / (Math.PI / 2)));
          for (let i = 0; i < n; i++) {
            const a0 = st + (sw * i) / n, a1 = st + (sw * (i + 1)) / n;
            const k = (4 / 3) * Math.tan((a1 - a0) / 4);
            const p0 = [ocx + wr * Math.cos(a0), ocy + hr * Math.sin(a0)], p3 = [ocx + wr * Math.cos(a1), ocy + hr * Math.sin(a1)];
            out.push({ c: 'C', x1: p0[0]! - k * wr * Math.sin(a0), y1: p0[1]! + k * hr * Math.cos(a0), x2: p3[0]! + k * wr * Math.sin(a1), y2: p3[1]! - k * hr * Math.cos(a1), x: p3[0]!, y: p3[1]! });
            cx = p3[0]!; cy = p3[1]!;
          }
          break;
        }
        case 'a:close':
          out.push({ c: 'Z' });
          break;
      }
    }
  }
  return out;
}

/** A few common preset geometries as box-space paths. Returns null for unknown presets. */
function presetSegs(prst: string, w: number, h: number, adj: (n: string, d: number) => number): Seg[] | null {
  const P = (pts: [number, number][]): Seg[] => [...pts.map(([x, y], i) => ({ c: i ? 'L' : 'M', x, y }) as Seg), { c: 'Z' }];
  const ss = Math.min(w, h);
  switch (prst) {
    case 'triangle': {
      const a = adj('adj', 50000) / 100000;
      return P([[w * a, 0], [w, h], [0, h]]);
    }
    case 'rtTriangle':
      return P([[0, 0], [w, h], [0, h]]);
    case 'diamond':
    case 'flowChartDecision':
      return P([[w / 2, 0], [w, h / 2], [w / 2, h], [0, h / 2]]);
    case 'parallelogram': {
      const a = (ss * adj('adj', 25000)) / 100000;
      return P([[a, 0], [w, 0], [w - a, h], [0, h]]);
    }
    case 'trapezoid': {
      const a = (ss * adj('adj', 25000)) / 100000;
      return P([[a, 0], [w - a, 0], [w, h], [0, h]]);
    }
    case 'hexagon': {
      const a = (ss * adj('adj', 25000)) / 100000;
      return P([[a, 0], [w - a, 0], [w, h / 2], [w - a, h], [a, h], [0, h / 2]]);
    }
    case 'octagon': {
      const a = (ss * adj('adj', 29289)) / 100000;
      return P([[a, 0], [w - a, 0], [w, a], [w, h - a], [w - a, h], [a, h], [0, h - a], [0, a]]);
    }
    case 'homePlate': {
      const a = (ss * adj('adj', 50000)) / 100000;
      return P([[0, 0], [w - a, 0], [w, h / 2], [w - a, h], [0, h]]);
    }
    case 'chevron': {
      const a = (ss * adj('adj', 50000)) / 100000;
      return P([[0, 0], [w - a, 0], [w, h / 2], [w - a, h], [0, h], [a, h / 2]]);
    }
    case 'rightArrow':
    case 'leftArrow': {
      const a1 = adj('adj1', 50000) / 100000, a2 = (ss * adj('adj2', 50000)) / 100000;
      const t = (h * (1 - a1)) / 2;
      const pts: [number, number][] = [[0, t], [w - a2, t], [w - a2, 0], [w, h / 2], [w - a2, h], [w - a2, h - t], [0, h - t]];
      return P(prst === 'leftArrow' ? pts.map(([x, y]) => [w - x, y]) : pts);
    }
    case 'upArrow':
    case 'downArrow': {
      const a1 = adj('adj1', 50000) / 100000, a2 = (ss * adj('adj2', 50000)) / 100000;
      const t = (w * (1 - a1)) / 2;
      const pts: [number, number][] = [[t, h], [t, a2], [0, a2], [w / 2, 0], [w, a2], [w - t, a2], [w - t, h]];
      return P(prst === 'downArrow' ? pts.map(([x, y]) => [x, h - y]) : pts);
    }
    case 'plus': {
      const a = (ss * adj('adj', 25000)) / 100000;
      return P([[a, 0], [w - a, 0], [w - a, a], [w, a], [w, h - a], [w - a, h - a], [w - a, h], [a, h], [a, h - a], [0, h - a], [0, a], [a, a]]);
    }
    case 'snip1Rect': {
      const a = (ss * adj('adj', 16667)) / 100000;
      return P([[0, 0], [w - a, 0], [w, a], [w, h], [0, h]]);
    }
    case 'donut': {
      const a = (ss * adj('adj', 25000)) / 100000;
      return parsePathD(`M0 ${h / 2}A${w / 2} ${h / 2} 0 1 1 ${w} ${h / 2}A${w / 2} ${h / 2} 0 1 1 0 ${h / 2}ZM${a} ${h / 2}A${w / 2 - a} ${h / 2 - a} 0 1 0 ${w - a} ${h / 2}A${w / 2 - a} ${h / 2 - a} 0 1 0 ${a} ${h / 2}Z`);
    }
    case 'wedgeRectCallout':
    case 'wedgeRoundRectCallout': {
      const dx = (w * adj('adj1', -20833)) / 100000, dy = (h * adj('adj2', 62500)) / 100000;
      const tx = w / 2 + dx, ty = h / 2 + dy;
      return P([[0, 0], [w, 0], [w, h], [Math.min(w, w * 0.58), h], [tx, ty], [w * 0.42, h], [0, h]]);
    }
    case 'cloud':
    case 'cloudCallout':
      return parsePathD(`M${w * 0.25} ${h * 0.85}C${w * 0.05} ${h * 0.85} 0 ${h * 0.55} ${w * 0.15} ${h * 0.45}C${w * 0.1} ${h * 0.15} ${w * 0.4} ${h * 0.05} ${w * 0.5} ${h * 0.2}C${w * 0.6} 0 ${w * 0.9} ${h * 0.1} ${w * 0.85} ${h * 0.4}C${w} ${h * 0.5} ${w} ${h * 0.85} ${w * 0.75} ${h * 0.85}Z`);
  }
  return null;
}

/** Imports a .pptx file (bytes). */
export async function importPptx(bytes: Uint8Array, o: PptxOptions = {}): Promise<ImportResult> {
  // password-protected Office files are not ZIPs but encrypted OLE containers
  if (bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0) throw new ImportError('locked');
  let files: Record<string, Uint8Array>;
  try {
    files = unzipCapped(bytes);
  } catch (e) {
    if (e instanceof ImportError) throw e;
    throw new ImportError('corrupt', e instanceof Error ? e.message : undefined);
  }
  if (!files['ppt/presentation.xml']) throw new ImportError('corrupt', 'not a PowerPoint file');
  return new PptxImporter(files, o).run();
}
