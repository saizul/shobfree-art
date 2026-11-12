/**
 * Template building kit: object builders, real text measurement (engine layoutText), fitting and stacking.
 * Layout functions receive a Ctx and add objects to the current page.
 */
import type { Asset, Fill, IconObj, ImageObj, Obj, Page, ShapeObj, Stroke, TextObj, TextRun, Shadow } from '@art/schema';
import { hasBangla } from '@art/schema';
import type { Face, FontPair } from './fonts.ts';
import type { Palette } from './palettes.ts';
import { coverCrop, photoUrl, pickPhoto } from './photos.ts';

/* ---------------- measurement (injected) ---------------- */
export interface TextMeasure {
  /** Layout height (px) and line count for a text object at its current w. */
  layout(o: TextObj): { height: number; lines: number; widest: number };
  /** Advance width of a single word. */
  word(o: TextObj, word: string): number;
}

/** Rough measurer for unit tests (no fonts in Node). */
export const roughMeasure: TextMeasure = {
  layout(o) {
    const cw = o.size * 0.55;
    let lines = 0, widest = 0;
    for (const para of o.runs.map((r) => r.text).join('').split('\n')) {
      let cur = 0;
      lines++;
      for (const w of para.split(' ')) {
        const ww = (w.length + 1) * cw;
        if (cur && cur + ww > o.w) { lines++; cur = 0; }
        cur += ww;
        widest = Math.max(widest, cur);
      }
    }
    return { height: lines * o.size * o.lineH, lines, widest };
  },
  word: (o, w) => w.length * o.size * 0.55,
};

let M: TextMeasure = roughMeasure;
export const setMeasure = (m: TextMeasure) => void (M = m);

/** Nearest available weights per family id (filled from the fonts manifest). */
let WEIGHTS = new Map<string, number[]>();
export const setFontWeights = (m: Map<string, number[]>) => void (WEIGHTS = m);
export const nearest = (font: string, w: number) => {
  const a = WEIGHTS.get(font);
  if (!a?.length) return w;
  return a.reduce((b, x) => (Math.abs(x - w) < Math.abs(b - w) || (Math.abs(x - w) === Math.abs(b - w) && x > b) ? x : b), a[0]!);
};

/* ---------------- deterministic rng ---------------- */
export function rng(seedStr: string) {
  let h = 1779033703 ^ seedStr.length;
  for (let i = 0; i < seedStr.length; i++) h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353), (h = (h << 13) | (h >>> 19));
  let a = h >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------------- context ---------------- */
export type Role = 'head' | 'body' | 'label' | 'script' | 'num';

export interface TextOpts {
  x: number;
  y: number;
  w: number;
  size: number;
  role?: Role;
  name: string;
  align?: TextObj['align'];
  color?: string;
  fill?: Fill;
  weight?: number;
  lineH?: number;
  ls?: number;
  upper?: boolean;
  italic?: boolean;
  /** Shrink until the text fits this height. */
  maxH?: number;
  maxLines?: number;
  minSize?: number;
  /** Force a face (ignores role/script choice). */
  face?: Face;
  extra?: Partial<TextObj>;
  /** Mixed runs: overrides per run (same order as text split by '|'). */
  runs?: TextRun[];
}

export interface Problem { id: string; msg: string }

export class Ctx {
  pages: Page[] = [];
  page!: Page;
  n = 0;
  problems: Problem[] = [];
  readonly r: () => number;
  /** Text object ids allowed to overlap other texts (by design). */
  overlapOk = new Set<string>();
  constructor(
    readonly id: string,
    readonly W: number,
    readonly H: number,
    readonly pal: Palette,
    readonly fp: FontPair,
    readonly minFont: number,
  ) {
    this.r = rng(id);
    this.newPage();
  }
  /** 1 % of the short side */
  get u() { return Math.min(this.W, this.H) / 100; }
  get objs() { return this.page.objects; }

  newPage(name?: string, bg?: Fill | string): Page {
    this.page = { id: `${this.id}-p${this.pages.length + 1}`, ...(name ? { name } : {}), bg: bg ? toFill(bg) : { t: 'solid', c: this.pal.bg }, objects: [] };
    this.pages.push(this.page);
    return this.page;
  }
  bg(f: Fill | string) { this.page.bg = toFill(f); }
  nid() { return `${this.id}-${(this.n++).toString(36)}`; }
  add<T extends Obj>(o: T): T { this.page.objects.push(o); return o; }

  /* ---------- shapes ---------- */
  shape(shape: ShapeObj['shape'], x: number, y: number, w: number, h: number, fill: Fill | string, name: string, extra: Partial<ShapeObj> = {}): ShapeObj {
    return this.add({ id: this.nid(), type: 'shape', name, shape, x: r2(x), y: r2(y), w: r2(w), h: r2(h), rot: 0, opacity: 1, fill: toFill(fill), ...extra } as ShapeObj);
  }
  rect(x: number, y: number, w: number, h: number, fill: Fill | string, name: string, extra: Partial<ShapeObj> = {}) {
    return this.shape('rect', x, y, w, h, fill, name, extra);
  }
  ellipse(x: number, y: number, w: number, h: number, fill: Fill | string, name: string, extra: Partial<ShapeObj> = {}) {
    return this.shape('ellipse', x, y, w, h, fill, name, extra);
  }
  circle(cx: number, cy: number, r: number, fill: Fill | string, name: string, extra: Partial<ShapeObj> = {}) {
    return this.ellipse(cx - r, cy - r, 2 * r, 2 * r, fill, name, extra);
  }
  /** Path in box space (0..w, 0..h). */
  path(x: number, y: number, w: number, h: number, d: string, fill: Fill | string, name: string, extra: Partial<ShapeObj> = {}) {
    return this.shape('path', x, y, w, h, fill, name, { d, ...extra });
  }
  line(x: number, y: number, w: number, color: string, weight: number, name: string, extra: Partial<ShapeObj> = {}) {
    return this.shape('line', x, y - weight, w, weight * 2, color, name, { stroke: { c: color, w: weight, cap: 'butt' }, ...extra });
  }
  icon(ref: string, x: number, y: number, s: number, color: string, name: string, extra: Partial<IconObj> = {}): IconObj {
    return this.add({ id: this.nid(), type: 'icon', name, icon: ref, x: r2(x), y: r2(y), w: r2(s), h: r2(s), rot: 0, opacity: 1, fill: { t: 'solid', c: color }, ...extra } as IconObj);
  }
  /**
   * Photo slot. With a matching CC0 photo (see photos.ts: hint -> PHOTO_BY_TEMPLATE -> tags) this adds an ImageObj
   * named "Photo: <theme>" with a cover crop and the frame mask. Otherwise an intentional placeholder: a soft
   * gradient shape named "Photo placeholder" plus a small centred picture glyph ("Photo placeholder art").
   * `hint`: a photo theme, an exact photo id, or 'none' (always placeholder).
   */
  photo(x: number, y: number, w: number, h: number, frame: string, fill?: Fill | string, extra: Partial<ShapeObj> = {}, hint?: string): ShapeObj | ImageObj {
    const slot = this.photoSlot++;
    const p = this.noPhotos ? undefined : pickPhoto(hint, this.id, this.tags, slot, this.photosUsed);
    if (p) {
      this.photosUsed.add(p.id);
      this.assets[p.id] = { id: p.id, mime: 'image/webp', w: p.w, h: p.h, url: photoUrl(p), name: p.id };
      this.lastPhotoArt = undefined;
      const theme = p.themes[0]!;
      const img: ImageObj = {
        id: this.nid(), type: 'image', name: `Photo: ${theme}`, asset: p.id,
        x: r2(x), y: r2(y), w: r2(w), h: r2(h), rot: extra.rot ?? 0, opacity: extra.opacity ?? 1,
        crop: coverCrop(p, w, h),
        ...(extra.mask ? { mask: extra.mask } : frame && frame !== 'none' ? { mask: { frame } } : {}),
        ...(extra.shadow ? { shadow: extra.shadow } : {}),
        ...(extra.stroke ? { stroke: extra.stroke } : {}),
      };
      return this.add(img);
    }
    const f = fill ?? { t: 'linear', angle: 160, stops: [{ o: 0, c: this.pal.deco }, { o: 1, c: mixHex(this.pal.deco, this.pal.accent2, 0.65) }] };
    const fm = frame && frame !== 'none' ? { mask: { frame } } : {};
    const ph = this.rect(x, y, w, h, f, 'Photo placeholder', { ...fm, ...extra });
    // small centred "picture" glyph (rounded frame + sun + hills) so the slot reads as an intentional photo frame
    const s = Math.min(w, h) * 0.2;
    const gx = w / 2 - s / 2, gy = h / 2 - s * 0.4, gw = s, gh = s * 0.8, t = Math.max(1.5, s * 0.07), rr = s * 0.12;
    const frameD = `M${gx + rr} ${gy}H${gx + gw - rr}Q${gx + gw} ${gy} ${gx + gw} ${gy + rr}V${gy + gh - rr}Q${gx + gw} ${gy + gh} ${gx + gw - rr} ${gy + gh}H${gx + rr}Q${gx} ${gy + gh} ${gx} ${gy + gh - rr}V${gy + rr}Q${gx} ${gy} ${gx + rr} ${gy}Z` +
      `M${gx + t + rr * 0.6} ${gy + t}Q${gx + t} ${gy + t} ${gx + t} ${gy + t + rr * 0.6}V${gy + gh - t - rr * 0.6}Q${gx + t} ${gy + gh - t} ${gx + t + rr * 0.6} ${gy + gh - t}H${gx + gw - t - rr * 0.6}Q${gx + gw - t} ${gy + gh - t} ${gx + gw - t} ${gy + gh - t - rr * 0.6}V${gy + t + rr * 0.6}Q${gx + gw - t} ${gy + t} ${gx + gw - t - rr * 0.6} ${gy + t}Z`;
    const sr = s * 0.09, sx = gx + gw * 0.7, sy = gy + gh * 0.32;
    const sun = `M${sx - sr} ${sy}a${sr} ${sr} 0 1 0 ${2 * sr} 0a${sr} ${sr} 0 1 0 ${-2 * sr} 0Z`;
    const hills = `M${gx + t} ${gy + gh * 0.82}L${gx + gw * 0.36} ${gy + gh * 0.5}L${gx + gw * 0.58} ${gy + gh * 0.7}L${gx + gw * 0.72} ${gy + gh * 0.58}L${gx + gw - t} ${gy + gh * 0.8}L${gx + gw - t} ${gy + gh - t}L${gx + t} ${gy + gh - t}Z`;
    this.lastPhotoArt = this.shape('path', x, y, w, h, toFill(this.pal.dark ? '#ffffff' : this.pal.ink), 'Photo placeholder art', { d: roundD(frameD + sun + hills), opacity: 0.22, ...fm, ...(extra.rot ? { rot: extra.rot } : {}) });
    return ph;
  }
  /** The art layer added by the last placeholder photo() call (undefined when a real photo was used). */
  lastPhotoArt?: ShapeObj;
  /** Template tags (set by generate.ts) used to match photo themes. */
  tags: string[] = [];
  /** Images used by the template (become doc.assets). */
  assets: Record<string, Asset> = {};
  /** Force vector placeholders for every slot of this template. */
  noPhotos = false;
  private photoSlot = 0;
  private photosUsed = new Set<string>();

  /** Full-bleed or boxed photo without a frame, behind other content (returns undefined if no photo matches). */
  photoBg(x: number, y: number, w: number, h: number, hint?: string, extra: Partial<ImageObj> = {}): ImageObj | undefined {
    const slot = this.photoSlot++;
    const p = this.noPhotos ? undefined : pickPhoto(hint, this.id, this.tags, slot, this.photosUsed);
    if (!p) return undefined;
    this.photosUsed.add(p.id);
    this.assets[p.id] = { id: p.id, mime: 'image/webp', w: p.w, h: p.h, url: photoUrl(p), name: p.id };
    return this.add({
      id: this.nid(), type: 'image', name: `Photo: ${p.themes[0]}`, asset: p.id,
      x: r2(x), y: r2(y), w: r2(w), h: r2(h), rot: 0, opacity: 1, crop: coverCrop(p, w, h), ...extra,
    } as ImageObj);
  }

  /* ---------- text ---------- */
  face(role: Role, text: string): Face {
    const bn = hasBangla(text);
    const fp = this.fp;
    switch (role) {
      case 'head': case 'num': return bn ? fp.bnHead : fp.head;
      case 'script': return bn ? fp.bnHead : fp.script ?? fp.head;
      case 'label': return bn ? { ...fp.bnBody, weight: 700 } : fp.label ?? { ...fp.body, weight: 700, ls: 0.14, upper: true };
      default: return bn ? fp.bnBody : fp.body;
    }
  }

  text(s0: string | undefined, o: TextOpts): TextObj {
    const str = s0 ?? '';
    const role = o.role ?? 'body';
    const f = o.face ?? this.face(role, str);
    const bn = hasBangla(str);
    const size0 = Math.max(o.size * (f.scale ?? 1), o.minSize ?? this.minFont);
    const lineH = o.lineH ?? f.lineH ?? (bn ? 1.4 : 1.25);
    const t: TextObj = {
      id: this.nid(), type: 'text', name: o.name,
      x: r2(o.x), y: r2(o.y), w: r2(o.w), h: 10, rot: 0, opacity: 1,
      runs: o.runs ?? [{ text: str }],
      font: f.font, size: r1(size0), weight: nearest(f.font, o.weight ?? f.weight),
      ...(o.italic ?? f.italic ? { italic: true } : {}),
      align: o.align ?? 'left', lineH,
      letterSp: bn ? Math.min(o.ls ?? f.ls ?? 0, 0.04) : o.ls ?? f.ls ?? 0,
      ...((o.upper ?? f.upper) && !bn ? { transform: 'upper' as const } : {}),
      fill: o.fill ?? { t: 'solid', c: o.color ?? this.pal.ink },
      autoH: true,
      ...o.extra,
    };
    this.fit(t, o.maxH, o.maxLines, o.minSize ?? this.minFont);
    return this.add(t);
  }

  /** Shrink font size until the text fits: words fit the width, lines <= maxLines, height <= maxH. */
  fit(t: TextObj, maxH?: number, maxLines?: number, minSize = this.minFont) {
    const words = t.runs.map((r) => r.text).join('').split(/\s+/).filter(Boolean);
    const isBn = hasBangla(t.runs.map((r) => r.text).join(''));
    for (let guard = 0; guard < 60; guard++) {
      const L = M.layout(t);
      const wordsFit = words.every((w) => M.word(t, isBn ? w : t.transform === 'upper' ? w.toUpperCase() : w) <= t.w + 0.5);
      const ok = wordsFit && (!maxLines || L.lines <= maxLines) && (!maxH || L.height <= maxH + 0.5);
      t.h = r2(L.height);
      if (ok) return;
      const next = r1(t.size * 0.96);
      if (next < minSize) {
        this.problems.push({ id: t.id, msg: `"${t.name}" does not fit at min size ${minSize}` });
        return;
      }
      t.size = next;
      if (t.runs.some((r) => r.size)) t.runs = t.runs.map((r) => (r.size ? { ...r, size: r1(r.size * 0.96) } : r));
    }
  }

  /** Re-measure after changing w or runs. */
  remeasure(t: TextObj) { t.h = r2(M.layout(t).height); }

  /** Shrink the box width to the widest line (keeps the anchor implied by align). */
  hug(t: TextObj, pad = 2): TextObj {
    const w = Math.ceil(M.layout(t).widest + pad);
    if (w < t.w) {
      if (t.align === 'center') t.x = r2(t.x + (t.w - w) / 2);
      else if (t.align === 'right') t.x = r2(t.x + t.w - w);
      t.w = w;
      t.h = r2(M.layout(t).height);
    }
    return t;
  }
  /**
   * Build a vertical stack and make it fit [y0, y1]: `build(k)` creates the groups at scale k;
   * if the stack is too tall everything it added is removed and rebuilt smaller.
   */
  fitStack(build: (k: number) => (Obj | Obj[] | null | undefined)[], o: { y0: number; y1: number; gap: (k: number) => number | number[]; anchor?: 'top' | 'middle' | 'bottom' }) {
    let k = 1;
    for (let i = 0; i < 14; i++) {
      const before = new Set(this.page.objects);
      const nProblems = this.problems.length;
      const groups = build(k).filter((g): g is Obj | Obj[] => !!g && (!Array.isArray(g) || g.length > 0));
      const res = vstack(groups, { y0: o.y0, y1: o.y1, gap: o.gap(k), anchor: o.anchor ?? 'top' });
      if (res.bottom - res.top <= o.y1 - o.y0 + 0.5 || i === 13) {
        if (res.bottom - res.top > o.y1 - o.y0 + 0.5) this.problems.push({ id: this.id, msg: `stack does not fit (${Math.round(res.bottom - res.top)} > ${Math.round(o.y1 - o.y0)})` });
        return { ...res, k };
      }
      this.page.objects = this.page.objects.filter((x) => before.has(x));
      this.problems.length = nProblems;
      k *= 0.94;
    }
    return { top: o.y0, bottom: o.y1, k };
  }

  /** Remove an object from the current page. */
  drop(o: Obj) { const i = this.page.objects.indexOf(o); if (i >= 0) this.page.objects.splice(i, 1); }
  /** Move an object to the end (top) of the painter order. */
  front(o: Obj) { this.drop(o); this.page.objects.push(o); }
}

/* ---------------- stacking ---------------- */
export interface Box { x: number; y: number; w: number; h: number }
export function bbox(objs: Obj[]): Box {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const o of objs) { x0 = Math.min(x0, o.x); y0 = Math.min(y0, o.y); x1 = Math.max(x1, o.x + o.w); y1 = Math.max(y1, o.y + o.h); }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
export function moveY(objs: Obj[], dy: number) { for (const o of objs) o.y = r2(o.y + dy); }
export function moveX(objs: Obj[], dx: number) { for (const o of objs) o.x = r2(o.x + dx); }

/**
 * Lay out groups vertically with gaps, inside [y0, y1], anchored top / middle / bottom.
 * Returns the final top and bottom y.
 */
export function vstack(groups: (Obj | Obj[])[], o: { y0: number; y1?: number; gap: number | number[]; anchor?: 'top' | 'middle' | 'bottom' }) {
  const gs = groups.map((g) => (Array.isArray(g) ? g : [g])).filter((g) => g.length);
  const gap = (i: number) => (Array.isArray(o.gap) ? o.gap[i] ?? o.gap[o.gap.length - 1] ?? 0 : o.gap);
  const boxes = gs.map(bbox);
  const total = boxes.reduce((s, b, i) => s + b.h + (i ? gap(i - 1) : 0), 0);
  const y1 = o.y1 ?? o.y0;
  let y = o.anchor === 'bottom' ? y1 - total : o.anchor === 'middle' ? o.y0 + (y1 - o.y0 - total) / 2 : o.y0;
  const top = y;
  gs.forEach((g, i) => {
    moveY(g, y - boxes[i]!.y);
    y += boxes[i]!.h + gap(i);
  });
  return { top, bottom: top + total };
}

/* ---------------- helpers ---------------- */
const roundD = (d: string) => d.replace(/-?\d+\.\d+/g, (m) => String(Math.round(parseFloat(m) * 10) / 10));
function mixHex(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i]! - v) * t).toString(16).padStart(2, '0')).join('');
}
export const r1 = (v: number) => Math.round(v * 10) / 10;
export const r2 = (v: number) => Math.round(v * 100) / 100;
export const solid = (c: string): Fill => ({ t: 'solid', c });
export const toFill = (f: Fill | string): Fill => (typeof f === 'string' ? solid(f) : f);
export const lin = (angle: number, ...cs: string[]): Fill => ({ t: 'linear', angle, stops: cs.map((c, i) => ({ o: cs.length === 1 ? 0 : i / (cs.length - 1), c })) });
export const rad = (cx: number, cy: number, r: number, ...cs: string[]): Fill => ({ t: 'radial', cx, cy, r, stops: cs.map((c, i) => ({ o: i / (cs.length - 1), c })) });
export const stroke = (c: string, w: number, extra: Partial<Stroke> = {}): Stroke => ({ c, w, ...extra });
export const shadow = (c: string, x: number, y: number, blur: number): Shadow => ({ c, x, y, blur });
