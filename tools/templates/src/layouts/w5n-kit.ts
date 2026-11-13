/**
 * W5-N helpers (NOT a layout module, never spread into LAYOUTS): brand identity layouts — logos, business cards,
 * letterheads and invoices. Theme with optional extra brand palettes (labels.np), font overrides (labels.hf/bf/lf/sf),
 * and a library of original abstract marks (`nmark`) built from simple geometry written for ShobFree Art.
 * Nothing here traces or imitates an existing logo.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { bbox, moveX, moveY } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { faceOf, read, onColor, mix, withAlpha, contrast, pp, rrect, hole, ellPts, thick, type Pt } from './w4d-kit.ts';
import { circleD, circleHole } from '../art.ts';

export { faceOf, read, onColor, mix, withAlpha, contrast, pp, rrect, hole, ellPts, thick, circleD, circleHole, bbox, moveX, moveY };
export type { Pt };

export const lab = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const sp = (s: string | undefined, sep = '|') => (s ?? '').split(sep).map((x) => x.trim()).filter(Boolean);
export const r2 = (v: number) => Math.round(v * 100) / 100;
const f = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- extra brand palettes (used when labels.np is set) ---------------- */
interface XP { bg: string; bg2: string; ink: string; mut: string; fill: string; fill2: string; soft: string; words: string[] }
export const XPAL: Record<string, XP> = {
  sage: { bg: '#eef1ea', bg2: '#e2e8dc', ink: '#1f2a1f', mut: '#45543f', fill: '#56704e', fill2: '#d9a441', soft: '#d7e0cf', words: ['sage green', 'olive', 'natural'] },
  navycream: { bg: '#f6f1e7', bg2: '#ece4d4', ink: '#14213d', mut: '#3d4a66', fill: '#14213d', fill2: '#e07a5f', soft: '#e6dcc8', words: ['navy', 'cream', 'classic'] },
  mustard: { bg: '#1d1d1b', bg2: '#2a2a27', ink: '#f4efe3', mut: '#cfc8b6', fill: '#e3a72f', fill2: '#7fa58a', soft: '#34342f', words: ['black', 'mustard', 'dark'] },
  tealpeach: { bg: '#fdf0e6', bg2: '#f8e2d2', ink: '#10393b', mut: '#355758', fill: '#12706b', fill2: '#f4a582', soft: '#f3d9c6', words: ['teal', 'peach', 'warm'] },
  plum: { bg: '#2a1530', bg2: '#3a1f42', ink: '#fbeff7', mut: '#dcc3d6', fill: '#e58fb5', fill2: '#f4c95d', soft: '#45284d', words: ['plum', 'pink', 'dark'] },
  cobalt: { bg: '#ffffff', bg2: '#f1f4fb', ink: '#0d1b4c', mut: '#3f4b75', fill: '#2541b2', fill2: '#ffb000', soft: '#e3e8f8', words: ['cobalt blue', 'white', 'yellow'] },
  olive: { bg: '#f3efe2', bg2: '#e8e2cf', ink: '#2e3020', mut: '#55573f', fill: '#66662a', fill2: '#c46a3a', soft: '#e0d9c1', words: ['olive', 'khaki', 'earthy'] },
  bordeaux: { bg: '#fbf6f1', bg2: '#f3e9df', ink: '#3a0f1a', mut: '#683843', fill: '#7b1e3a', fill2: '#d8b26e', soft: '#efe0d4', words: ['burgundy', 'wine', 'gold'] },
  ice: { bg: '#f2f7fb', bg2: '#e3eef6', ink: '#102331', mut: '#3d5364', fill: '#1c6fc0', fill2: '#4fd1a5', soft: '#d9e8f3', words: ['ice blue', 'blue', 'fresh'] },
  graphite: { bg: '#22252a', bg2: '#2d3137', ink: '#f1f3f5', mut: '#c3c9cf', fill: '#ff6b4a', fill2: '#ffd166', soft: '#373c43', words: ['graphite', 'charcoal', 'orange'] },
  rust: { bg: '#f9efe5', bg2: '#f1e1d1', ink: '#2b1a12', mut: '#5b4033', fill: '#b94e1b', fill2: '#2f5d62', soft: '#efdccb', words: ['rust', 'orange', 'earthy'] },
  lilac: { bg: '#f5f0fa', bg2: '#ebe2f5', ink: '#2d1f3d', mut: '#57466b', fill: '#7a55b5', fill2: '#f2b5d4', soft: '#e4d9f1', words: ['lilac', 'purple', 'soft'] },
  espresso: { bg: '#2b1d16', bg2: '#38271e', ink: '#f5ebe0', mut: '#d8c7b5', fill: '#d4a373', fill2: '#8fb996', soft: '#44322a', words: ['brown', 'coffee', 'tan'] },
  citrus: { bg: '#fffbea', bg2: '#fff3c4', ink: '#1f2d16', mut: '#45543a', fill: '#e8590c', fill2: '#2b8a3e', soft: '#fdecb0', words: ['orange', 'citrus', 'green'] },
  deepsea: { bg: '#0b2e3b', bg2: '#103b4b', ink: '#e9f5f2', mut: '#a9cfc7', fill: '#4fd1c5', fill2: '#f6ad55', soft: '#1a4a5b', words: ['deep teal', 'aqua', 'dark'] },
  cherry: { bg: '#fff5f5', bg2: '#ffe7e7', ink: '#330a10', mut: '#682a33', fill: '#d6293e', fill2: '#ffc93c', soft: '#ffdada', words: ['cherry red', 'red', 'bright'] },
  pine: { bg: '#f4f1ea', bg2: '#e9e4d8', ink: '#13261f', mut: '#3d5148', fill: '#1f4d3a', fill2: '#c9a227', soft: '#dfe3d6', words: ['pine green', 'dark green', 'gold'] },
  blushgrey: { bg: '#f6f4f3', bg2: '#ebe7e5', ink: '#2a2a2e', mut: '#55555c', fill: '#c98b8b', fill2: '#8a9ba8', soft: '#e7dedb', words: ['dusty pink', 'grey', 'soft'] },
};

/* ---------------- theme ---------------- */
export interface NT {
  bg: string; bg2: string; ink: string; mut: string; fill: string; onFill: string; fill2: string; onFill2: string;
  /** fill readable as small text on bg */ acc: string; soft: string; surf: string; line: string; dark: boolean;
  hf: Face; bf: Face; lf: Face; sf: Face;
}
export function nt(c: Ctx, k: Copy): NT {
  const p = c.pal;
  const x = k.labels?.np ? XPAL[k.labels.np] : undefined;
  const bg = x?.bg ?? p.bg;
  const dark = contrast('#ffffff', bg) > contrast('#111111', bg);
  const ink0 = x?.ink ?? p.ink, mut0 = x?.mut ?? p.muted;
  const ink = contrast(ink0, bg) >= 4.6 ? ink0 : onColor(bg);
  const mut = contrast(mut0, bg) >= 4.6 ? mut0 : read(mix(ink, bg, 0.3), bg);
  const fill = x?.fill ?? p.accent, fill2 = x?.fill2 ?? p.accent2;
  const onF = x ? onColor(fill, '#ffffff', ink0 === '#ffffff' ? bg : (dark ? bg : '#15161a')) : p.onAccent;
  const onFill = contrast(onF, fill) >= 4.6 ? onF : onColor(fill);
  const onFill2 = x ? onColor(fill2) : p.onAccent2 && contrast(p.onAccent2, fill2) >= 4.6 ? p.onAccent2 : onColor(fill2);
  const hf = k.labels?.hf ? faceOf(k.labels.hf, Number(k.labels.hw ?? 700)) : c.fp.head;
  const bf = k.labels?.bf ? faceOf(k.labels.bf, Number(k.labels.bw ?? 400), { lineH: 1.45 }) : c.fp.body;
  const lf = k.labels?.lf ? faceOf(k.labels.lf, Number(k.labels.lw ?? 600), { ls: 0.16, upper: true }) : c.fp.label ?? { ...bf, weight: 700, ls: 0.14, upper: true };
  const sf = k.labels?.sf ? faceOf(k.labels.sf, 400) : c.fp.script ?? faceOf('great-vibes');
  return {
    bg, bg2: x?.bg2 ?? p.bg2, ink, mut, fill, onFill, fill2, onFill2, acc: read(fill, bg, 4.6), soft: x?.soft ?? p.deco,
    surf: x ? mix(bg, dark ? '#000000' : '#ffffff', 0.5) : p.surface, line: mix(ink, bg, 0.8), dark, hf, bf, lf, sf,
  };
}
/** Document variant: light paper page (white or a very pale tint of the palette background), dark text. */
export function paper(t: NT): NT {
  const sat = (h: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return Math.max(r!, g!, b!) - Math.min(r!, g!, b!); };
  if (!t.dark && sat(t.bg) < 0.25) return t;
  const bg = t.dark ? '#ffffff' : mix(t.bg, '#ffffff', 0.86);
  const ink = contrast(t.ink, bg) >= 7 ? t.ink : '#1d2026', mut = contrast(t.mut, bg) >= 4.6 ? t.mut : '#4a505c';
  return { ...t, bg, bg2: mix(t.fill, bg, 0.93), ink, mut, acc: read(t.fill, bg, 4.6), soft: mix(t.fill, bg, 0.88), surf: '#ffffff', line: mix(ink, bg, 0.82), dark: false };
}
/** Readable colour for text on `fill`, preferring `want`. */
export const ok = (want: string, bg: string | string[], need = 4.6) => read(want, bg, need);
export const isDark = (hex: string) => contrast('#ffffff', hex) > contrast('#111111', hex);

/* ---------------- text ---------------- */
export interface TO {
  name?: string; face?: Face; align?: 'left' | 'center' | 'right' | 'justify'; lines?: number; maxH?: number; weight?: number;
  ls?: number; upper?: boolean; italic?: boolean; lineH?: number; minSize?: number; hollow?: number;
}
/** Text with an explicit face. `hollow` = outline stroke width (text drawn as outline). */
export function tx(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, face: Face, o: TO = {}): TextObj {
  const t = c.text(s ?? '', {
    x, y, w, size, color, name: o.name ?? 'Text', align: o.align ?? 'left', face,
    ...(o.lines ? { maxLines: o.lines } : {}), ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.weight ? { weight: o.weight } : {}),
    ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.upper !== undefined ? { upper: o.upper } : {}), ...(o.italic ? { italic: true } : {}),
    ...(o.lineH ? { lineH: o.lineH } : {}), ...(o.minSize ? { minSize: o.minSize } : {}),
    ...(o.hollow ? { extra: { hollow: true, stroke: { c: color, w: o.hollow } } } : {}),
  });
  return t;
}
/** Single-line text hugging its width, centred on cx (or left at x / right at x). */
export function wd(c: Ctx, s: string | undefined, at: number, y: number, maxW: number, size: number, color: string, face: Face, o: TO & { anchor?: 'left' | 'center' | 'right' } = {}): TextObj {
  const a = o.anchor ?? 'center';
  const x = a === 'center' ? at - maxW / 2 : a === 'right' ? at - maxW : at;
  const t = tx(c, s, x, y, maxW, size, color, face, { lines: 1, ...o, align: a });
  return c.hug(t, 0);
}
export const vmid = (t: Obj, cy: number) => { t.y = r2(cy - t.h / 2); return t; };
export const bot = (o: Obj) => o.y + o.h;
export function hcenter(objs: Obj[], cx: number) { const b = bbox(objs); moveX(objs, cx - (b.x + b.w / 2)); }
export function vcenter(objs: Obj[], cy: number) { const b = bbox(objs); moveY(objs, cy - (b.y + b.h / 2)); }

/** Initials of a brand / person (max n letters). */
export const initials = (s: string, n = 2) =>
  s.replace(/^(Dr\.?|Mr\.?|Ms\.?|Mrs\.?|The)\s+/i, '').split(/[\s&+-]+/).filter((w) => /\p{L}/u.test(w)).slice(0, n).map((w) => [...w][0]).join('').toUpperCase();

/** Stack vertically inside [y0, y1] with shrink-to-fit; items built at scale k. */
export function stack(c: Ctx, y0: number, y1: number, build: (k: number) => (Obj | Obj[] | null | undefined | false)[], gap: number | number[], anchor: 'top' | 'middle' | 'bottom' = 'middle') {
  return c.fitStack((k) => build(k).filter((x): x is Obj | Obj[] => !!x), { y0, y1, anchor, gap: (k) => (Array.isArray(gap) ? gap.map((g) => g * k) : gap * k) });
}

/* ---------------- contacts ---------------- */
export interface CI { icon: string; text: string }
export function contactItems(k: Copy, withPlace = true): CI[] {
  return [
    k.phone ? { icon: 'lucide:phone', text: k.phone } : null, k.email ? { icon: 'lucide:mail', text: k.email } : null,
    k.web ? { icon: 'lucide:globe', text: k.web } : null, withPlace && k.place ? { icon: 'lucide:map-pin', text: k.place } : null,
  ].filter((v): v is CI => !!v);
}
/** Vertical icon + text list starting at (x, y). Returns objects. */
export function contactCol(c: Ctx, items: CI[], x: number, y: number, w: number, size: number, col: string, icol: string, face: Face, o: { gap?: number; icons?: boolean; align?: 'left' | 'right' } = {}): Obj[] {
  const out: Obj[] = [];
  const s = size * 1.05, g = o.gap ?? size * 0.55, icons = o.icons ?? true;
  let yy = y;
  for (const it of items) {
    if (o.align === 'right') {
      const t = tx(c, it.text, x, yy, w - (icons ? s + size * 0.6 : 0), size, col, face, { name: 'Contact', lines: 1, align: 'right' });
      if (icons) out.push(c.icon(it.icon, x + w - s, yy + (t.h - s) / 2, s, icol, 'Contact icon'));
      out.push(t);
      yy += Math.max(s, t.h) + g;
      continue;
    }
    const tx0 = icons ? x + s + size * 0.6 : x;
    const t = tx(c, it.text, tx0, yy, w - (tx0 - x), size, col, face, { name: 'Contact', lines: 1 });
    if (icons) out.push(c.icon(it.icon, x, yy + (t.h - s) / 2, s, icol, 'Contact icon'));
    out.push(t);
    yy += Math.max(s, t.h) + g;
  }
  return out;
}

/* ---------------- original marks ---------------- */
export type NMark =
  | 'tiles' | 'venn' | 'prism' | 'steps' | 'rainbow' | 'sprout' | 'wavecircle' | 'propeller' | 'dots9' | 'arrowsq' | 'burst8' | 'pinwheel'
  | 'chev3' | 'drop' | 'sunhill' | 'keyarch' | 'hexring' | 'loop' | 'brackets' | 'flame' | 'grain' | 'cross' | 'roof' | 'clover' | 'rise'
  | 'halfmoon' | 'needle' | 'bookmark' | 'pulse' | 'gem';
export const NMARKS: NMark[] = ['tiles', 'venn', 'prism', 'steps', 'rainbow', 'sprout', 'wavecircle', 'propeller', 'dots9', 'arrowsq', 'burst8', 'pinwheel', 'chev3', 'drop', 'sunhill', 'keyarch', 'hexring', 'loop', 'brackets', 'flame', 'grain', 'cross', 'roof', 'clover', 'rise', 'halfmoon', 'needle', 'bookmark', 'pulse', 'gem'];

const C = (cx: number, cy: number, r: number) => circleD(cx, cy, r);
const CH = (cx: number, cy: number, r: number) => circleHole(cx, cy, r);
const rot = (p: Pt, a: number, o: Pt): Pt => { const s = Math.sin(a), co = Math.cos(a); return [o[0] + (p[0] - o[0]) * co - (p[1] - o[1]) * s, o[1] + (p[0] - o[0]) * s + (p[1] - o[1]) * co]; };
const rotAll = (pts: Pt[], a: number, o: Pt) => pts.map((p) => rot(p, a, o));
/** Lens (vesica) between two points with given width. */
function lens(a: Pt, b: Pt, wdt: number, n = 14): Pt[] {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n, h = Math.sin(Math.PI * t) * wdt / 2; out.push([a[0] + dx * t + nx * h, a[1] + dy * t + ny * h]); }
  for (let i = n - 1; i > 0; i--) { const t = i / n, h = Math.sin(Math.PI * t) * wdt / 2; out.push([a[0] + dx * t - nx * h, a[1] + dy * t - ny * h]); }
  return out;
}
/** Sector (pie slice) points. */
const sector = (cx: number, cy: number, r: number, a0: number, a1: number): Pt[] => [[cx, cy], ...ellPts(cx, cy, r, r, 0, 24, a0, a1)];
const teardrop = (cx: number, cy: number, r: number, tipY: number): Pt[] => {
  const d = Math.max(r * 1.05, cy - tipY), be = Math.acos(r / d);
  return [[cx, tipY], ...ellPts(cx, cy, r, r, 0, 30, -Math.PI / 2 + be, Math.PI * 1.5 - be)];
};

/** Layers of an original mark in an s x s box: [d, role]; role a = main, b = second, c = deep, x = background colour. */
export function nmarkLayers(kind: NMark, s: number): [string, 'a' | 'b' | 'c' | 'x'][] {
  const h = s / 2;
  switch (kind) {
    case 'tiles': {
      const g = s * 0.06, q = (s - g) / 2;
      return [
        [pp(sector(q, q, q, Math.PI, Math.PI * 1.5).map(([x, y]) => [x, y])), 'a'],
        [pp(rrect(q + g, 0, q, q, q * 0.08)), 'b'],
        [pp(rrect(0, q + g, q, q, q * 0.08)), 'c'],
        [pp(sector(q + g, q + g, q, 0, Math.PI / 2)), 'a'],
      ];
    }
    case 'venn': {
      const r = s * 0.27;
      return [[C(h, s * 0.3, r), 'a'], [C(s * 0.31, s * 0.64, r), 'b'], [C(s * 0.69, s * 0.64, r), 'c']];
    }
    case 'prism': {
      const A: Pt = [h, s * 0.04], B: Pt = [s * 0.96, s * 0.9], D: Pt = [s * 0.04, s * 0.9], M: Pt = [h, s * 0.62];
      return [[pp([A, M, D]), 'a'], [pp([A, B, M]), 'b'], [pp([D, M, B]), 'c']];
    }
    case 'steps': {
      const t = s * 0.24, r = t * 0.5;
      return [[pp(rrect(0, s * 0.7, s * 0.52, t, r)), 'c'], [pp(rrect(s * 0.24, s * 0.38, s * 0.52, t, r)), 'b'], [pp(rrect(s * 0.48, s * 0.06, s * 0.52, t, r)), 'a']];
    }
    case 'rainbow': {
      const band = (R: number, t: number): string => pp([...ellPts(h, s * 0.86, R, R, 0, 32, Math.PI, Math.PI * 2), ...ellPts(h, s * 0.86, R - t, R - t, 0, 32, Math.PI, Math.PI * 2).reverse()]);
      return [[band(s * 0.48, s * 0.13), 'a'], [band(s * 0.32, s * 0.13), 'b'], [band(s * 0.16, s * 0.13), 'c']];
    }
    case 'sprout': {
      return [
        [thick([[h, s * 0.98], [h, s * 0.42]], s * 0.07), 'c'],
        [pp(lens([h, s * 0.56], [s * 0.06, s * 0.2], s * 0.3)), 'a'],
        [pp(lens([h, s * 0.46], [s * 0.94, s * 0.08], s * 0.32)), 'b'],
      ];
    }
    case 'wavecircle': {
      const wave = (y: number, t: number) => {
        const top: Pt[] = [], btm: Pt[] = [];
        for (let i = 0; i <= 24; i++) { const x = s * 0.02 + (s * 0.96 * i) / 24, yy = y + Math.sin((i / 24) * Math.PI * 2) * s * 0.05; top.push([x, yy]); btm.push([x, yy + t]); }
        return [...top, ...btm.reverse()];
      };
      return [[C(h, h, h), 'a'], [pp(wave(s * 0.4, s * 0.09)), 'x'], [pp(wave(s * 0.6, s * 0.09)), 'x']];
    }
    case 'propeller': {
      const out: [string, 'a' | 'b' | 'c' | 'x'][] = [];
      const roles: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];
      for (let i = 0; i < 3; i++) out.push([pp(rotAll(lens([h, h], [h, s * 0.02], s * 0.34), (i * 2 * Math.PI) / 3, [h, h])), roles[i]!]);
      return out;
    }
    case 'dots9': {
      const out: [string, 'a' | 'b' | 'c' | 'x'][] = [];
      const r = s * 0.12;
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) out.push([C(s * 0.17 + j * s * 0.33, s * 0.17 + i * s * 0.33, r), i === 0 && j === 2 ? 'b' : 'a']);
      return out;
    }
    case 'arrowsq': {
      const t = s * 0.12;
      const arrow: Pt[] = [[s * 0.3, s * 0.3], [s * 0.72, s * 0.3], [s * 0.72, s * 0.72], [s * 0.72 - t, s * 0.72], [s * 0.72 - t, s * 0.3 + t * 1.7], [s * 0.34, s * 0.78], [s * 0.26, s * 0.7], [s * 0.72 - t * 1.7, s * 0.3 + t], [s * 0.3, s * 0.3 + t]];
      return [[pp(rrect(0, 0, s, s, s * 0.22)) + hole(arrow), 'a']];
    }
    case 'burst8': {
      const sq = (a: number) => rotAll([[s * 0.15, s * 0.15], [s * 0.85, s * 0.15], [s * 0.85, s * 0.85], [s * 0.15, s * 0.85]], a, [h, h]);
      return [[pp(sq(0)), 'a'], [pp(sq(Math.PI / 4)), 'b'], [C(h, h, s * 0.17), 'x']];
    }
    case 'pinwheel': {
      const tri: Pt[] = [[h, h], [h, 0], [s, 0]];
      const roles: ('a' | 'b' | 'a' | 'c')[] = ['a', 'b', 'a', 'c'];
      return roles.map((r, i) => [pp(rotAll(tri, (i * Math.PI) / 2, [h, h])), r] as [string, 'a' | 'b' | 'c']);
    }
    case 'chev3': {
      const ch = (y: number) => thick([[s * 0.1, y + s * 0.26], [h, y], [s * 0.9, y + s * 0.26]], s * 0.12);
      return [[ch(s * 0.04), 'a'], [ch(s * 0.34), 'b'], [ch(s * 0.64), 'c']];
    }
    case 'drop': {
      const d = teardrop(h, s * 0.64, s * 0.34, s * 0.02);
      return [[pp(d) + hole(lens([s * 0.38, s * 0.82], [s * 0.66, s * 0.46], s * 0.16)), 'a']];
    }
    case 'sunhill': {
      const ring = C(h, h, h) + CH(h, h, h * 0.86);
      const sun = pp(ellPts(h, s * 0.6, s * 0.2, s * 0.2, 0, 24, Math.PI, Math.PI * 2));
      const hill: Pt[] = [];
      for (const p of ellPts(h, h, h * 0.8, h * 0.8, 0, 30, 0.1, Math.PI - 0.1)) hill.push(p);
      return [[ring, 'a'], [sun, 'b'], [pp([[s * 0.1, s * 0.62], [s * 0.9, s * 0.62], ...hill.filter((p) => p[1] > s * 0.62)]), 'c']];
    }
    case 'keyarch': {
      const arch: Pt[] = [...ellPts(h, s * 0.42, s * 0.4, s * 0.4, 0, 30, Math.PI, Math.PI * 2), [s * 0.9, s], [s * 0.1, s]];
      const key: Pt[] = [...ellPts(h, s * 0.48, s * 0.11, s * 0.11, 0, 20, Math.PI * 0.68, Math.PI * 2.32), [s * 0.58, s * 0.8], [s * 0.42, s * 0.8]];
      return [[pp(arch) + hole(key), 'a']];
    }
    case 'hexring': {
      const hex = (r: number): Pt[] => Array.from({ length: 6 }, (_, i) => [h + r * Math.cos(Math.PI / 6 + (i * Math.PI) / 3), h + r * Math.sin(Math.PI / 6 + (i * Math.PI) / 3)] as Pt);
      return [[pp(hex(h)) + hole(hex(h * 0.72)), 'a'], [pp(hex(h * 0.4)), 'b']];
    }
    case 'loop': {
      const r = s * 0.26, t = s * 0.1;
      return [[C(s * 0.3, h, r) + CH(s * 0.3, h, r - t), 'a'], [C(s * 0.7, h, r) + CH(s * 0.7, h, r - t), 'b']];
    }
    case 'brackets': {
      const t = s * 0.11;
      return [
        [thick([[s * 0.3, s * 0.18], [s * 0.06, h], [s * 0.3, s * 0.82]], t), 'a'],
        [thick([[s * 0.7, s * 0.18], [s * 0.94, h], [s * 0.7, s * 0.82]], t), 'a'],
        [thick([[s * 0.58, s * 0.14], [s * 0.42, s * 0.86]], t), 'b'],
      ];
    }
    case 'flame': {
      return [[pp(teardrop(h, s * 0.62, s * 0.36, 0)), 'a'], [pp(teardrop(h, s * 0.74, s * 0.18, s * 0.36)), 'b']];
    }
    case 'grain': {
      const out: [string, 'a' | 'b' | 'c' | 'x'][] = [[thick([[h, s], [h, s * 0.1]], s * 0.05), 'c']];
      for (let i = 0; i < 4; i++) {
        const y = s * 0.22 + i * s * 0.17;
        out.push([pp(lens([h, y + s * 0.08], [s * 0.2, y - s * 0.06], s * 0.12)), i % 2 ? 'b' : 'a']);
        out.push([pp(lens([h, y + s * 0.08], [s * 0.8, y - s * 0.06], s * 0.12)), i % 2 ? 'a' : 'b']);
      }
      out.push([pp(lens([h, s * 0.2], [h, 0], s * 0.13)), 'a']);
      return out;
    }
    case 'cross': {
      const t = s * 0.32;
      return [[pp(rrect(h - t / 2, 0, t, s, t * 0.3)), 'a'], [pp(rrect(0, h - t / 2, s, t, t * 0.3)), 'a'], [C(h, h, t * 0.3), 'x']];
    }
    case 'roof': {
      const t = s * 0.1;
      const door: Pt[] = [...ellPts(h, s * 0.66, s * 0.13, s * 0.13, 0, 16, Math.PI, Math.PI * 2), [s * 0.63, s], [s * 0.37, s]];
      return [[thick([[s * 0.04, s * 0.5], [h, s * 0.1], [s * 0.96, s * 0.5]], t), 'a'], [thick([[s * 0.2, s * 0.62], [h, s * 0.34], [s * 0.8, s * 0.62]], t), 'b'], [pp(door), 'c']];
    }
    case 'clover': {
      const r = s * 0.24;
      return [[C(h, s * 0.26, r) + C(s * 0.74, h, r) + C(h, s * 0.74, r) + C(s * 0.26, h, r), 'a'], [C(h, h, s * 0.1), 'x']];
    }
    case 'rise': {
      return [[C(s * 0.12, s * 0.86, s * 0.1), 'c'], [C(s * 0.36, s * 0.7, s * 0.15), 'b'], [C(s * 0.7, s * 0.42, s * 0.28), 'a']];
    }
    case 'halfmoon': {
      return [[pp(ellPts(h, h, h, h, 0, 32, Math.PI / 2, Math.PI * 1.5)), 'a'], [pp(ellPts(h, h, h, h, 0, 32, -Math.PI / 2, Math.PI / 2)), 'b'], [C(h, h, s * 0.16), 'x']];
    }
    case 'needle': {
      return [[C(h, h, h * 0.92) + CH(h, h, h * 0.78), 'a'], [thick([[s * 0.16, s * 0.84], [s * 0.84, s * 0.16]], s * 0.06), 'b'], [C(s * 0.76, s * 0.24, s * 0.06), 'x']];
    }
    case 'bookmark': {
      return [[pp([[s * 0.04, s * 0.14], [s * 0.48, s * 0.06], [s * 0.48, s * 0.94], [s * 0.04, s * 0.86]]), 'a'], [pp([[s * 0.52, s * 0.06], [s * 0.96, s * 0.14], [s * 0.96, s * 0.86], [s * 0.52, s * 0.94]]), 'b'], [pp([[s * 0.62, 0], [s * 0.8, 0], [s * 0.8, s * 0.42], [s * 0.71, s * 0.34], [s * 0.62, s * 0.42]]), 'c']];
    }
    case 'pulse': {
      return [[pp(rrect(0, 0, s, s, h)), 'a'], [thick([[s * 0.12, h], [s * 0.34, h], [s * 0.44, s * 0.28], [s * 0.56, s * 0.74], [s * 0.66, h], [s * 0.88, h]], s * 0.07), 'x']];
    }
    case 'gem': {
      const top = s * 0.3;
      const P: Pt[] = [[s * 0.2, s * 0.08], [s * 0.8, s * 0.08], [s, top], [h, s * 0.96], [0, top]];
      return [[pp(P), 'a'], [pp([[s * 0.2, s * 0.08], [s * 0.8, s * 0.08], [s * 0.66, top], [s * 0.34, top]]), 'b'], [pp([[s * 0.34, top], [s * 0.66, top], [h, s * 0.96]]), 'c']];
    }
  }
}
export interface MC { a: string; b: string; c: string; x: string }
export function nmark(c: Ctx, kind: NMark, x: number, y: number, s: number, col: MC, name = 'Logo mark', opacity = 1): Obj[] {
  return nmarkLayers(kind, s).map(([d, r], i) => c.path(x, y, s, s, d, col[r], `${name} ${i + 1}`, opacity < 1 && r !== 'x' ? { opacity } : {}));
}
/** Default mark colours from the theme. */
export const mcol = (t: NT, bg = t.bg): MC => ({ a: t.fill, b: t.fill2, c: t.dark ? mix(t.fill, '#ffffff', 0.4) : mix(t.fill, '#000000', 0.35), x: bg });
/** Mark colours in one colour (for marks on a solid fill). */
export const mone = (col: string, bg: string): MC => ({ a: col, b: mix(col, bg, 0.35), c: mix(col, bg, 0.2), x: bg });

/** The brand symbol: icon (k.icon), original mark (labels.mark) or initials. */
export function symbol(c: Ctx, k: Copy, t: NT, x: number, y: number, s: number, col: MC, o: { name?: string; face?: Face } = {}): Obj[] {
  if (k.labels?.mark) return nmark(c, k.labels.mark as NMark, x, y, s, col, o.name ?? 'Logo mark');
  if (k.icon) return [c.icon(k.icon, x, y, s, col.a, o.name ?? 'Logo icon')];
  const tt = tx(c, initials(k.brand ?? 'A'), x - s, y, s * 3, s * 0.82, col.a, o.face ?? t.hf, { name: 'Monogram', align: 'center', lines: 1, minSize: 1 });
  vmid(tt, y + s / 2);
  return [tt];
}

/* ---------------- shapes ---------------- */
export const ringD = (cx: number, cy: number, r: number, t: number) => C(cx, cy, r) + CH(cx, cy, r - t);
export const hexPts = (cx: number, cy: number, r: number, flat = false): Pt[] => Array.from({ length: 6 }, (_, i) => [cx + r * Math.cos((flat ? 0 : Math.PI / 6) + (i * Math.PI) / 3), cy + r * Math.sin((flat ? 0 : Math.PI / 6) + (i * Math.PI) / 3)] as Pt);
export function polyRingD(pts: Pt[], inner: Pt[]): string { return pp(pts) + hole(inner); }
/** Ticket badge: rectangle with semicircle notches in the middle of both sides. */
export function ticketD(w: number, h: number, nr: number): string {
  return pp([[0, 0], [w, 0], ...ellPts(w, h / 2, nr, nr, 0, 16, -Math.PI / 2, -Math.PI * 1.5), [w, h], [0, h], ...ellPts(0, h / 2, nr, nr, 0, 16, Math.PI / 2, -Math.PI / 2)]);
}
/** Pennant: flag pointing right. */
export const pennantD = (w: number, h: number) => pp([[0, 0], [w, h / 2], [0, h]]);
/** Rays behind a badge. */
export function raysD(cx: number, cy: number, R: number, n = 24, r0 = 0): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n, b = a + Math.PI / n;
    d += pp([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * R, cy + Math.sin(a) * R], [cx + Math.cos(b) * R, cy + Math.sin(b) * R], [cx + Math.cos(b) * r0, cy + Math.sin(b) * r0]]);
  }
  return d;
}
/** Zigzag / scalloped edge circle (badge). */
export function scallopD(cx: number, cy: number, R: number, n = 28, depth = 0.06): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 6; i++) { const a = (i * 2 * Math.PI) / (n * 6); const rr = R * (1 - depth * (0.5 - 0.5 * Math.cos(a * n))); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
  return pp(pts);
}
/** Wave band top edge across width w (filled down to h). */
export function waveFill(w: number, h: number, y0: number, amp: number, waves = 1.5, phase = 0): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 48; i++) { const x = (w * i) / 48; pts.push([x, y0 + Math.sin(phase + (i / 48) * Math.PI * 2 * waves) * amp]); }
  pts.push([w, h], [0, h]);
  return pp(pts);
}
/** Organic blob. */
export function blobD(cx: number, cy: number, rx: number, ry: number, r: () => number, n = 8, j = 0.18): string {
  const pts: Pt[] = [];
  const rad = Array.from({ length: n }, () => 1 - j + r() * j * 2);
  for (let i = 0; i < n * 8; i++) {
    const t = (i / (n * 8)) * n, i0 = Math.floor(t) % n, i1 = (i0 + 1) % n, fr = t - Math.floor(t);
    const m = rad[i0]! + (rad[i1]! - rad[i0]!) * (0.5 - 0.5 * Math.cos(fr * Math.PI));
    const a = (i / (n * 8)) * Math.PI * 2;
    pts.push([cx + Math.cos(a) * rx * m, cy + Math.sin(a) * ry * m]);
  }
  return pp(pts);
}
/** Dot grid pattern d in w x h. */
export function dotsD(w: number, h: number, gap: number, r: number): string {
  let d = '';
  for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) d += C(x, y, r);
  return d;
}
/** Diagonal hatch stripes in w x h. */
export function hatchD(w: number, h: number, gap: number, t: number): string {
  let d = '';
  for (let x = -h; x < w; x += gap) d += pp([[x, h], [x + t, h], [x + t + h, 0], [x + h, 0]].map(([a, b]) => [Math.max(0, Math.min(w, a!)), b!] as Pt).filter(() => true));
  return d;
}
/** Concentric arcs from a corner (quarter rings) — pattern for card backs. */
export function arcsD(cx: number, cy: number, n: number, gap: number, t: number, a0: number, a1: number): string {
  let d = '';
  for (let i = 1; i <= n; i++) { const R = i * gap; d += pp([...ellPts(cx, cy, R, R, 0, 40, a0, a1), ...ellPts(cx, cy, R - t, R - t, 0, 40, a0, a1).reverse()]); }
  return d;
}
/** Terrazzo chips. */
export function terrazzo(w: number, h: number, r: () => number, n: number, smin: number, smax: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const cx = r() * w, cy = r() * h, s = smin + r() * (smax - smin), k = 3 + Math.floor(r() * 3), a0 = r() * Math.PI;
    const pts: Pt[] = Array.from({ length: k }, (_, j) => { const a = a0 + (j * 2 * Math.PI) / k + (r() - 0.5) * 0.6, rr = s * (0.6 + r() * 0.4); return [Math.max(0, Math.min(w, cx + Math.cos(a) * rr)), Math.max(0, Math.min(h, cy + Math.sin(a) * rr))] as Pt; });
    d += pp(pts);
  }
  return d;
}
export const fmt = f;
