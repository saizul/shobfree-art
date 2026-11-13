/**
 * W6-E helpers (premium logos, letterheads, invoices, email headers). NOT a layout module: never spread into LAYOUTS.
 * Re-uses the W6-A kit read-only (themes / type systems / text / motion) and adds: extra brand themes (labels.th),
 * extra brand type systems (labels.ty), an original constructed mark library `mark6()` (two-tone marks per industry),
 * a few text helpers for lockups, invoice maths and paper helpers for documents.
 * Every mark, theme and composition is original work for ShobFree Art (no real brand marks imitated).
 */
import type { Fill, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { THEMES, TYPES, F, T, withAlpha, contrast, circ, circH, rr, poly, push, mix, type Theme, type Type, type St, type Pt } from './w6a-kit.ts';
import { arcText } from './w4e-kit.ts';

export * from './w6a-kit.ts';
export { arcText };

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const r2 = (v: number) => Math.round(v * 100) / 100;

/* ---------------- extra themes ---------------- */
const th = (dark: boolean, bg: string, bg2: string, surface: string, ink: string, muted: string, accent: string, onAccent: string, accent2: string): Theme =>
  ({ dark, bg, bg2, surface, ink, muted, accent, onAccent, accent2, line: withAlpha(ink, dark ? 0.28 : 0.22) });
/** Brand themes added by W6-E (same shape as W6-A THEMES; `pal` = nearest shared palette for swatch metadata). */
export const THEMES6: Record<string, { t: Theme; pal: string; words: string[]; mood: string }> = {
  champagne: { t: th(true, '#14231d', '#1b2e26', '#1f342b', '#f4ecd8', '#cbbf9f', '#d9b97a', '#14231d', '#8c7442'), pal: 'forest', words: ['deep green', 'champagne gold'], mood: 'luxurious' },
  oxblood: { t: th(true, '#3d0f14', '#4b151b', '#521a20', '#f8ebe3', '#e2c1b9', '#e6b98a', '#3d0f14', '#8d3a3f'), pal: 'crimson', words: ['oxblood', 'maroon', 'gold'], mood: 'rich' },
  porcelain: { t: th(false, '#f6f3ee', '#ece6dc', '#ffffff', '#1d2433', '#4d5466', '#9b7a46', '#ffffff', '#c9b48c'), pal: 'ivory', words: ['porcelain white', 'ink blue', 'gold'], mood: 'refined' },
  emerald: { t: th(true, '#0b3d32', '#0f4a3d', '#125244', '#eef7f2', '#b3d4c7', '#7fe0b5', '#0b3d32', '#1f6d5a'), pal: 'emerald', words: ['emerald', 'green', 'mint'], mood: 'fresh' },
  copper: { t: th(true, '#1b1d24', '#23262f', '#272a34', '#f3eee8', '#bdb4aa', '#d98a5b', '#1b1d24', '#5a4034'), pal: 'midnight', words: ['charcoal', 'copper'], mood: 'crafted' },
  lagoon: { t: th(false, '#e3f2f1', '#cfe8e6', '#f6fbfb', '#0d3134', '#3c5d60', '#0f7c80', '#ffffff', '#7cc6c4'), pal: 'ocean', words: ['aqua', 'teal', 'lagoon'], mood: 'calm' },
  apricot: { t: th(false, '#fbeee2', '#f6dcc5', '#fff8f2', '#3a2016', '#6b4a3b', '#c2502a', '#ffffff', '#efb48d'), pal: 'coral', words: ['apricot', 'peach', 'rust'], mood: 'warm' },
  inkwell: { t: th(true, '#101827', '#172236', '#1c2940', '#eef2f8', '#aab6c9', '#7aa2ff', '#101827', '#33476e'), pal: 'midnight', words: ['ink blue', 'navy', 'periwinkle'], mood: 'professional' },
  linen: { t: th(false, '#ede6da', '#e2d8c8', '#f7f3ec', '#2a2620', '#5c544a', '#4f5d3a', '#ffffff', '#b5a88f'), pal: 'paper', words: ['linen', 'beige', 'olive'], mood: 'natural' },
  plumgold: { t: th(true, '#2a1533', '#371c42', '#3d2049', '#f8eefb', '#d8c2df', '#e9c27a', '#2a1533', '#6b3d7c'), pal: 'dusk', words: ['plum', 'purple', 'gold'], mood: 'glamorous' },
  sorbet: { t: th(false, '#ffe9e2', '#ffd9cf', '#fff6f2', '#3b1420', '#6e3a48', '#d23a63', '#ffffff', '#ffb38f'), pal: 'candy', words: ['sorbet pink', 'coral', 'raspberry'], mood: 'playful' },
  steel: { t: th(false, '#e9ecef', '#dde1e6', '#f8f9fa', '#16202a', '#4a5560', '#264d73', '#ffffff', '#9fb2c6'), pal: 'slate', words: ['steel grey', 'blue'], mood: 'dependable' },
  ember: { t: th(true, '#1a1210', '#251916', '#2b1e1a', '#fbefe6', '#d6bfb2', '#ff7a3d', '#1a1210', '#7a3a22'), pal: 'midnight', words: ['black', 'ember orange'], mood: 'fiery' },
  matcha: { t: th(false, '#e6ecd9', '#d8e1c6', '#f5f8ee', '#1f2a16', '#4a5a3a', '#4f7a2a', '#ffffff', '#a9c08a'), pal: 'mint', words: ['matcha', 'green', 'sage'], mood: 'calm' },
  cream: { t: th(false, '#fbf6ea', '#f3eadb', '#ffffff', '#2b1d12', '#5d4a3a', '#a4472b', '#ffffff', '#e2b77e'), pal: 'paper', words: ['cream', 'brown', 'brick red'], mood: 'heritage' },
  neon: { t: th(true, '#0b0b14', '#14142a', '#171730', '#f5f5ff', '#b3b3d6', '#7cf7d4', '#0b0b14', '#ff5cc8'), pal: 'midnight', words: ['black', 'neon mint', 'hot pink'], mood: 'electric' },
};
export const TH6: Record<string, { t: Theme; pal: string; words: string[]; mood: string }> = { ...THEMES, ...THEMES6 };
export function theme6(c: Ctx, k: Copy): Theme {
  const id = k.labels?.th;
  if (id && TH6[id]) return TH6[id]!.t;
  const p = c.pal;
  return th(p.dark, p.bg, p.bg2, p.surface, p.ink, p.muted, p.accent, p.onAccent, p.accent2);
}

/* ---------------- extra type systems ---------------- */
const ty = (h: Face, b: Face, l: Face, i: Face, s: Face, pair: string, word: string): Type => ({ h, b, l, i, s, pair, word });
const lab = (font: string, weight: number, ls = 0.2): Face => ({ font, weight, ls, upper: true, lineH: 1.3 });
export const TYPES6: Record<string, Type> = {
  cinzel: ty(F('cinzel', 700, { lineH: 1.08, ls: 0.08 }), F('eb-garamond', 400, { lineH: 1.5, scale: 1.08 }), lab('cinzel', 700, 0.24), F('eb-garamond', 400, { italic: true, lineH: 1.1, scale: 1.1 }), F('pinyon-script', 400, { lineH: 1.1, scale: 1.3 }), 'cinzel-garamond', 'roman capitals'),
  bebas: ty(F('bebas-neue', 400, { lineH: 0.92, ls: 0.02, scale: 1.25 }), F('inter', 400, { lineH: 1.5 }), lab('inter', 700, 0.22), F('inter', 500, { italic: true, lineH: 1.1 }), F('kaushan-script', 400, { lineH: 1.15 }), 'bebas-inter', 'condensed caps'),
  josefin: ty(F('josefin-sans', 700, { lineH: 1.0, ls: 0.06 }), F('josefin-sans', 400, { lineH: 1.5 }), lab('josefin-sans', 700, 0.3), F('josefin-sans', 400, { italic: true, lineH: 1.1 }), F('great-vibes', 400, { lineH: 1.1, scale: 1.3 }), 'montserrat-opensans', 'geometric caps'),
  poiret: ty(F('poiret-one', 400, { lineH: 1.04, ls: 0.06 }), F('raleway', 400, { lineH: 1.5 }), lab('raleway', 700, 0.3), F('raleway', 400, { italic: true, lineH: 1.1 }), F('parisienne', 400, { lineH: 1.15, scale: 1.25 }), 'montserrat-opensans', 'art deco'),
  playfair: ty(F('playfair-display', 700, { lineH: 1.04 }), F('lato', 400, { lineH: 1.5 }), lab('lato', 700, 0.24), F('playfair-display', 400, { italic: true, lineH: 1.06 }), F('great-vibes', 400, { lineH: 1.1, scale: 1.3 }), 'playfair-lato', 'high contrast serif'),
  orbitron: ty(F('orbitron', 700, { lineH: 1.05, ls: 0.04 }), F('exo-2', 400, { lineH: 1.5 }), lab('exo-2', 700, 0.22), F('exo-2', 500, { italic: true, lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'grotesk-plex', 'futuristic'),
  righteous: ty(F('righteous', 400, { lineH: 1.04 }), F('nunito', 400, { lineH: 1.5 }), lab('nunito', 800, 0.2), F('nunito', 500, { italic: true, lineH: 1.1 }), F('pacifico', 400, { lineH: 1.25 }), 'fredoka-nunito', 'retro rounded'),
  ultra: ty(F('ultra', 400, { lineH: 1.04 }), F('source-sans-3', 400, { lineH: 1.5 }), lab('source-sans-3', 700, 0.2), F('vollkorn', 400, { italic: true, lineH: 1.1 }), F('dancing-script', 700, { lineH: 1.1 }), 'alfa-worksans', 'heavy slab serif'),
  comfortaa: ty(F('comfortaa', 700, { lineH: 1.04 }), F('quicksand', 500, { lineH: 1.5 }), lab('quicksand', 700, 0.2), F('quicksand', 500, { lineH: 1.1 }), F('satisfy', 400, { lineH: 1.15, scale: 1.2 }), 'fredoka-nunito', 'soft rounded'),
  syncope: ty(F('kanit', 700, { lineH: 1.0, ls: -0.01 }), F('kanit', 400, { lineH: 1.5 }), lab('kanit', 500, 0.22), F('kanit', 400, { italic: true, lineH: 1.1 }), F('yellowtail', 400, { lineH: 1.15, scale: 1.15 }), 'poppins-dmsans', 'sporty sans'),
  staat: ty(F('staatliches', 400, { lineH: 0.96, ls: 0.04, scale: 1.12 }), F('work-sans', 400, { lineH: 1.5 }), lab('work-sans', 700, 0.22), F('work-sans', 500, { italic: true, lineH: 1.1 }), F('permanent-marker', 400, { lineH: 1.05 }), 'oswald-sourcesans', 'stencil caps'),
  shrik: ty(F('shrikhand', 400, { lineH: 1.08 }), F('karla', 400, { lineH: 1.5 }), lab('karla', 700, 0.2), F('karla', 500, { italic: true, lineH: 1.1 }), F('cookie', 400, { lineH: 1.1, scale: 1.3 }), 'alfa-worksans', 'groovy display'),
  domine: ty(F('domine', 700, { lineH: 1.06 }), F('public-sans', 400, { lineH: 1.5 }), lab('public-sans', 700, 0.2), F('libre-baskerville', 400, { italic: true, lineH: 1.15 }), F('alex-brush', 400, { lineH: 1.1, scale: 1.35 }), 'notoserif-playfair', 'sturdy serif'),
  titillium: ty(F('titillium-web', 700, { lineH: 1.0, ls: 0.01 }), F('titillium-web', 400, { lineH: 1.5 }), lab('titillium-web', 600, 0.24), F('titillium-web', 400, { italic: true, lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'grotesk-plex', 'technical sans'),
};
export const TY6: Record<string, Type> = { ...TYPES, ...TYPES6 };
export function sty6(c: Ctx, k: Copy): St { return { t: theme6(c, k), y: TY6[k.labels?.ty ?? ''] ?? TYPES.manrope!, anim: k.labels?.anim === '1' }; }

/* ---------------- labels ---------------- */
export const L = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const initials = (s: string, n = 2) => s.replace(/&/g, ' ').split(/\s+/).filter((w) => /^[A-Za-z]/.test(w) && !/^(of|and|the|co\.?)$/i.test(w)).slice(0, n).map((w) => w[0]!.toUpperCase()).join('') || 'A';

/* ---------------- text helpers ---------------- */
/** Single text (size in px), hugged, placed with its horizontal anchor at x (left / center / right). */
export function word(c: Ctx, s: string | undefined, x: number, y: number, maxW: number, size: number, face: Face, color: string, name: string, o: { anchor?: 'left' | 'center' | 'right'; lines?: number; ls?: number; lineH?: number; extra?: Partial<TextObj> } = {}): TextObj | null {
  if (!s) return null;
  const a = o.anchor ?? 'center';
  if ((o.lines ?? 1) > 1) {
    // prefer one line (down to 62 % of the size) before wrapping
    const n0 = c.problems.length;
    const t1 = T(c, s, { x: 0, y, w: maxW, size, face: o.lineH ? { ...face, lineH: o.lineH } : face, color, name, align: a, maxLines: 1, minSize: Math.max(c.minFont, size * 0.84), ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.extra ? { extra: o.extra } : {}) });
    if (c.problems.length === n0) {
      c.hug(t1, 2);
      t1.x = r2(a === 'center' ? x - t1.w / 2 : a === 'right' ? x - t1.w : x);
      return t1;
    }
    c.problems.length = n0;
    c.drop(t1);
  }
  const t = T(c, s, { x: 0, y, w: maxW, size, face: o.lineH ? { ...face, lineH: o.lineH } : face, color, name, align: a, maxLines: o.lines ?? 1, ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.extra ? { extra: o.extra } : {}) });
  c.hug(t, 2);
  t.x = r2(a === 'center' ? x - t.w / 2 : a === 'right' ? x - t.w : x);
  return t;
}
/** Vertically centre an object on cy. */
export const vmid = <O extends Obj | null>(o: O, cy: number): O => { if (o) o.y = r2(cy - o.h / 2); return o; };
/** Set top. */
export const at = <O extends Obj | null>(o: O, y: number): O => { if (o) o.y = r2(y); return o; };
/** Bottom of an object list. */
export const bottom = (os: (Obj | null | undefined)[]) => Math.max(...os.filter(Boolean).map((o) => o!.y + o!.h));
/** Move a list of objects so that their joint box is centred vertically in [y0, y1] (gap-preserving). */
export function centerV(os: (Obj | null | undefined)[], y0: number, y1: number) {
  const l = os.filter(Boolean) as Obj[];
  if (!l.length) return;
  const top = Math.min(...l.map((o) => o.y)), bot = Math.max(...l.map((o) => o.y + o.h));
  const dy = (y0 + y1) / 2 - (top + bot) / 2;
  for (const o of l) o.y = r2(o.y + dy);
}
export function centerH(os: (Obj | null | undefined)[], x0: number, x1: number) {
  const l = os.filter(Boolean) as Obj[];
  if (!l.length) return;
  const lf = Math.min(...l.map((o) => o.x)), rt = Math.max(...l.map((o) => o.x + o.w));
  const dx = (x0 + x1) / 2 - (lf + rt) / 2;
  for (const o of l) o.x = r2(o.x + dx);
}
/** Centre all page objects (except full-page textures / grids named in `skip`) vertically in [y0, y1]. */
export function centerAll(c: Ctx, y0: number, y1: number, skip: RegExp = /^(Grain texture|Grid line|Crosshair|Mesh glow)/) {
  centerV(c.objs.filter((o) => !skip.test(o.name ?? '')), y0, y1);
}
/** Laurel-style wreath: thin stem arc + alternating lens leaves, angles in deg (0 = top, clockwise). */
export function wreathD(cx: number, cy: number, R: number, a0: number, a1: number, n: number, len: number, t: number): string {
  const p = (r: number, deg: number): Pt => { const a = (deg * Math.PI) / 180; return [cx + Math.sin(a) * r, cy - Math.cos(a) * r]; };
  let d = '';
  const steps = 24;
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) pts.push(p(R, a0 + ((a1 - a0) * i) / steps));
  d += band(pts, t);
  for (let i = 0; i < n; i++) {
    const deg = a0 + ((a1 - a0) * (i + 0.6)) / n;
    const [bx, by] = p(R, deg);
    const dir = a1 > a0 ? 1 : -1;
    for (const side of [-1, 1]) {
      const tipDeg = deg + dir * 9, tipR = R + side * len * 0.75;
      const [tx, ty] = p(tipR, tipDeg);
      d += lens(bx, by, tx, ty, 0.3);
    }
  }
  const [ex, ey] = p(R, a1);
  return d + lens(ex, ey, ...p(R, a1 + (a1 > a0 ? 1 : -1) * 12), 0.3);
}
/** Stack objects top-down from y with gaps (u). Returns bottom. */
export function flow(c: Ctx, os: (Obj | null | undefined)[], y: number, gaps: number | number[]): number {
  let cur = y, i = 0;
  for (const o of os) {
    if (!o) { i++; continue; }
    o.y = r2(cur);
    cur += o.h + (Array.isArray(gaps) ? gaps[i] ?? gaps[gaps.length - 1]! : gaps) * c.u;
    i++;
  }
  return cur;
}
/** Readable text colour on bg. */
export function rd(bg: string, pref: string, min = 4.5): string {
  if (contrast(pref, bg) >= min) return pref;
  const p = push(pref, bg, min);
  if (contrast(p, bg) >= min) return p;
  return contrast('#ffffff', bg) >= contrast('#141210', bg) ? '#ffffff' : '#141210';
}
export const NOF: Fill = { t: 'none' };
export const gold = (a: string, angle = 125): Fill => ({ t: 'linear', angle, stops: [{ o: 0, c: mix(a, '#ffffff', 0.25) }, { o: 0.45, c: a }, { o: 0.7, c: mix(a, '#000000', 0.18) }, { o: 1, c: mix(a, '#ffffff', 0.12) }] });

/* ---------------- geometry ---------------- */
const rot = ([x, y]: Pt, a: number, cx: number, cy: number): Pt => { const s = Math.sin(a), co = Math.cos(a); return [cx + (x - cx) * co - (y - cy) * s, cy + (x - cx) * s + (y - cy) * co]; };
const rev = (pts: Pt[]) => [...pts].reverse();
/** Lens (vesica) petal from (x0,y0) to (x1,y1) with half-width k * length. */
export function lens(x0: number, y0: number, x1: number, y1: number, k = 0.32): string {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L0 = Math.hypot(dx, dy), nx = -dy / L0, ny = dx / L0, w = L0 * k;
  return `M${n1(x0)} ${n1(y0)}Q${n1(mx + nx * w * 2)} ${n1(my + ny * w * 2)} ${n1(x1)} ${n1(y1)}Q${n1(mx - nx * w * 2)} ${n1(my - ny * w * 2)} ${n1(x0)} ${n1(y0)}Z`;
}
/** Thick polyline as a polygon band (open path stroked with t), as fill-able outline (miter-free, round-ish joints via caps). */
export function band(pts: Pt[], t: number): string {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]!, [x1, y1] = pts[i + 1]!;
    const L0 = Math.hypot(x1 - x0, y1 - y0) || 1, nx = (-(y1 - y0) / L0) * t / 2, ny = ((x1 - x0) / L0) * t / 2;
    d += poly([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]);
    d += circ(x1, y1, t / 2);
  }
  return d + circ(pts[0]![0], pts[0]![1], t / 2);
}
/** Ring arc band between angles (deg, 0 = right, clockwise) as a filled shape. */
export function arcBandD(cx: number, cy: number, R: number, t: number, a0: number, a1: number): string {
  const p = (r: number, a: number): Pt => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const [ox0, oy0] = p(R, a0), [ox1, oy1] = p(R, a1), [ix1, iy1] = p(R - t, a1), [ix0, iy0] = p(R - t, a0);
  return `M${n1(ox0)} ${n1(oy0)}A${n1(R)} ${n1(R)} 0 ${large} 1 ${n1(ox1)} ${n1(oy1)}L${n1(ix1)} ${n1(iy1)}A${n1(R - t)} ${n1(R - t)} 0 ${large} 0 ${n1(ix0)} ${n1(iy0)}Z`;
}
/** Ring (filled outline circle). */
export const ring = (cx: number, cy: number, R: number, t: number) => circ(cx, cy, R) + circH(cx, cy, R - t);
/** Arch shape (flat bottom, semicircle top) in box x,y,w,h — clockwise; `hole` gives the counter-clockwise version. */
export function archP(x: number, y: number, w: number, h: number, hole = false): string {
  const r = w / 2;
  return hole
    ? `M${n1(x + w)} ${n1(y + h)}V${n1(y + r)}A${n1(r)} ${n1(r)} 0 0 0 ${n1(x)} ${n1(y + r)}V${n1(y + h)}Z`
    : `M${n1(x)} ${n1(y + h)}V${n1(y + r)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(x + w)} ${n1(y + r)}V${n1(y + h)}Z`;
}
/** Arch outline band (outer arch minus inner arch). */
export function archRing(x: number, y: number, w: number, h: number, t: number): string {
  const r = w / 2, ri = r - t;
  const outer = `M${n1(x)} ${n1(y + h)}V${n1(y + r)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(x + w)} ${n1(y + r)}V${n1(y + h)}Z`;
  const inner = `M${n1(x + w - t)} ${n1(y + h)}V${n1(y + r)}A${n1(ri)} ${n1(ri)} 0 0 0 ${n1(x + t)} ${n1(y + r)}V${n1(y + h)}Z`;
  return outer + inner;
}
/** Hole version of a polygon (reverse winding). */
export const polyH = (pts: Pt[]) => poly(rev(pts));
/** Regular polygon points. */
export const ngon = (cx: number, cy: number, R: number, n: number, a0 = -90): Pt[] => Array.from({ length: n }, (_, i) => { const a = ((a0 + (i * 360) / n) * Math.PI) / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as Pt; });

/* ---------------- mark library ---------------- */
/** A constructed mark: primary (a), secondary (b) path layers in an s x s box; optional stroked layers. */
export interface Mark6 { a: string; b?: string; sa?: { d: string; w: number }; sb?: { d: string; w: number } }
export const MARKS6 = [
  'quarters', 'petals', 'fold', 'arches', 'sprout', 'aperture', 'stairs', 'keystone', 'sunrow', 'diamonds', 'notch', 'wavecup',
  'column', 'tooth', 'medic', 'paw', 'house', 'wheat', 'cup', 'needle', 'mortar', 'bolt', 'molecule', 'chevrons', 'lock',
  'peaks', 'waves', 'spark', 'bars', 'note', 'scales', 'dumbbell', 'book', 'pin', 'tree', 'heart', 'code', 'gear', 'key',
  'bag', 'lens', 'flame', 'globe', 'drop', 'anchor', 'feather', 'bloom', 'orbit', 'frame', 'bridge', 'hex', 'tri',
] as const;
export type MarkId = (typeof MARKS6)[number];

export function mark6(id: string, s: number): Mark6 {
  const q = s / 100;
  const P = (x: number, y: number): Pt => [x * q, y * q];
  const C = (x: number, y: number, r: number) => circ(x * q, y * q, r * q);
  const CH = (x: number, y: number, r: number) => circH(x * q, y * q, r * q);
  const R = (x: number, y: number, w: number, h: number, r = 0) => rr(x * q, y * q, w * q, h * q, r * q);
  const pts = (l: number[][]) => l.map(([x, y]) => P(x!, y!));
  switch (id) {
    case 'quarters': {
      const g = 4, h = 48;
      return {
        a: `M${n1(h * q)} ${n1(h * q)}H${n1(0)}A${n1(h * q)} ${n1(h * q)} 0 0 1 ${n1(h * q)} 0Z` + `M${n1((52) * q)} ${n1(52 * q)}H${n1(100 * q)}A${n1(h * q)} ${n1(h * q)} 0 0 1 ${n1(52 * q)} ${n1(100 * q)}Z`,
        b: C(76, 24, 24 - g / 2) + C(24, 76, 24 - g / 2),
      };
    }
    case 'petals': {
      let a = '', b = '';
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2, tip = rot(P(50, 2), ang, 50 * q, 50 * q);
        a += lens(50 * q, 50 * q, tip[0], tip[1], 0.27);
        const t2 = rot(P(50, 14), ang + Math.PI / 4, 50 * q, 50 * q);
        b += lens(50 * q, 50 * q, t2[0], t2[1], 0.24);
      }
      return { a, b };
    }
    case 'fold':
      return { a: poly(pts([[6, 8], [34, 8], [62, 92], [34, 92]])), b: poly(pts([[66, 8], [94, 8], [66, 92], [52, 50]])) };
    case 'arches':
      return { a: archRing(4 * q, 4 * q, 92 * q, 92 * q, 12 * q) + archRing(38 * q, 38 * q, 24 * q, 58 * q, 8 * q), b: archRing(20 * q, 20 * q, 60 * q, 76 * q, 8 * q) };
    case 'sprout':
      return { a: lens(50 * q, 92 * q, 8 * q, 34 * q, 0.3) + R(46.5, 50, 7, 46, 3.5), b: lens(50 * q, 78 * q, 92 * q, 18 * q, 0.3) };
    case 'aperture': {
      const hx = ngon(50 * q, 50 * q, 48 * q, 6, -90), cpt = (i: number) => rot(P(62, 50), (i * Math.PI) / 3, 50 * q, 50 * q);
      let a = '', b = '';
      for (let i = 0; i < 6; i++) { const d = poly([cpt(i), hx[i]!, hx[(i + 1) % 6]!]); if (i % 2) b += d; else a += d; }
      return { a, b };
    }
    case 'stairs':
      return { a: poly(pts([[0, 100], [0, 70], [24, 70], [24, 46], [48, 46], [48, 22], [72, 22], [72, 100]])), b: `M${n1(78 * q)} ${n1(100 * q)}V${n1(28 * q)}A${n1(72 * q)} ${n1(72 * q)} 0 0 1 ${n1(100 * q)} ${n1(31 * q)}V${n1(100 * q)}Z` + C(88, 10, 10) };
    case 'keystone':
      return { a: poly(pts([[16, 4], [84, 4], [70, 96], [30, 96]])) + CH(50, 40, 15), b: C(50, 40, 7) + R(46, 52, 8, 26, 2) };
    case 'sunrow':
      return { a: `M${n1(4 * q)} ${n1(58 * q)}A${n1(46 * q)} ${n1(46 * q)} 0 0 1 ${n1(96 * q)} ${n1(58 * q)}Z`, b: R(4, 68, 92, 9, 4.5) + R(18, 84, 64, 9, 4.5) };
    case 'diamonds': {
      const dm = (cx: number, cy: number, r: number) => poly(pts([[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]]));
      return { a: dm(50, 74, 22) + dm(26, 50, 22) + dm(74, 50, 22), b: dm(50, 26, 22) };
    }
    case 'notch':
      return { a: arcBandD(50 * q, 50 * q, 48 * q, 16 * q, -20, 250), b: C(84, 22, 11) };
    case 'wavecup': {
      // three wave bands inside a rounded square
      const w = (y: number) => `M${n1(8 * q)} ${n1(y * q)}C${n1(30 * q)} ${n1((y - 10) * q)} ${n1(40 * q)} ${n1((y + 10) * q)} ${n1(50 * q)} ${n1(y * q)}C${n1(60 * q)} ${n1((y - 10) * q)} ${n1(72 * q)} ${n1((y + 10) * q)} ${n1(92 * q)} ${n1(y * q)}`;
      return { a: R(0, 0, 100, 100, 26), sb: { d: w(34) + w(52) + w(70), w: 7 * q } };
    }
    case 'column':
      return { a: poly(pts([[50, 2], [96, 24], [4, 24]])) + R(10, 28, 80, 7, 1) + R(6, 88, 88, 10, 1), b: R(16, 39, 12, 45, 2) + R(44, 39, 12, 45, 2) + R(72, 39, 12, 45, 2) };
    case 'tooth':
      return { a: `M${n1(50 * q)} ${n1(18 * q)}C${n1(64 * q)} ${n1(6 * q)} ${n1(92 * q)} ${n1(8 * q)} ${n1(90 * q)} ${n1(38 * q)}C${n1(89 * q)} ${n1(56 * q)} ${n1(80 * q)} ${n1(66 * q)} ${n1(76 * q)} ${n1(96 * q)}C${n1(64 * q)} ${n1(98 * q)} ${n1(60 * q)} ${n1(66 * q)} ${n1(50 * q)} ${n1(64 * q)}C${n1(40 * q)} ${n1(66 * q)} ${n1(36 * q)} ${n1(98 * q)} ${n1(24 * q)} ${n1(96 * q)}C${n1(20 * q)} ${n1(66 * q)} ${n1(11 * q)} ${n1(56 * q)} ${n1(10 * q)} ${n1(38 * q)}C${n1(8 * q)} ${n1(8 * q)} ${n1(36 * q)} ${n1(6 * q)} ${n1(50 * q)} ${n1(18 * q)}Z`, b: lens(70 * q, 22 * q, 80 * q, 34 * q, 0.5) };
    case 'medic':
      return { a: R(34, 4, 32, 92, 10) + R(4, 34, 92, 32, 10), b: C(50, 50, 9) };
    case 'paw':
      return { a: `M${n1(50 * q)} ${n1(48 * q)}C${n1(70 * q)} ${n1(48 * q)} ${n1(86 * q)} ${n1(70 * q)} ${n1(80 * q)} ${n1(86 * q)}C${n1(74 * q)} ${n1(100 * q)} ${n1(58 * q)} ${n1(90 * q)} ${n1(50 * q)} ${n1(90 * q)}C${n1(42 * q)} ${n1(90 * q)} ${n1(26 * q)} ${n1(100 * q)} ${n1(20 * q)} ${n1(86 * q)}C${n1(14 * q)} ${n1(70 * q)} ${n1(30 * q)} ${n1(48 * q)} ${n1(50 * q)} ${n1(48 * q)}Z`, b: C(14, 40, 10) + C(34, 18, 11) + C(66, 18, 11) + C(86, 40, 10) };
    case 'house':
      return { a: poly(pts([[50, 4], [96, 44], [88, 44], [88, 96], [12, 96], [12, 44], [4, 44]])) + archP(38 * q, 56 * q, 24 * q, 40 * q, true), b: C(50, 34, 7) };
    case 'wheat': {
      let b = '';
      for (let i = 0; i < 4; i++) { const y = 18 + i * 17; b += lens(48 * q, (y + 12) * q, 20 * q, y * q, 0.3) + lens(52 * q, (y + 12) * q, 80 * q, y * q, 0.3); }
      return { a: R(47, 14, 6, 84, 3) + lens(50 * q, 22 * q, 50 * q, 0, 0.28), b };
    }
    case 'cup':
      return { a: `M${n1(10 * q)} ${n1(40 * q)}H${n1(76 * q)}V${n1(62 * q)}A${n1(26 * q)} ${n1(26 * q)} 0 0 1 ${n1(50 * q)} ${n1(88 * q)}H${n1(36 * q)}A${n1(26 * q)} ${n1(26 * q)} 0 0 1 ${n1(10 * q)} ${n1(62 * q)}Z` + ring(80 * q, 58 * q, 14 * q, 6 * q) + R(4, 92, 78, 6, 3), sb: { d: `M${n1(30 * q)} ${n1(32 * q)}C${n1(22 * q)} ${n1(22 * q)} ${n1(38 * q)} ${n1(16 * q)} ${n1(30 * q)} ${n1(4 * q)}M${n1(52 * q)} ${n1(32 * q)}C${n1(44 * q)} ${n1(22 * q)} ${n1(60 * q)} ${n1(16 * q)} ${n1(52 * q)} ${n1(4 * q)}`, w: 5 * q } };
    case 'needle':
      return { a: poly(pts([[82, 4], [90, 12], [20, 96], [12, 92]])) + C(84, 10, 3), sb: { d: `M${n1(84 * q)} ${n1(10 * q)}C${n1(40 * q)} ${n1(-4 * q)} ${n1(4 * q)} ${n1(30 * q)} ${n1(30 * q)} ${n1(50 * q)}C${n1(54 * q)} ${n1(68 * q)} ${n1(90 * q)} ${n1(52 * q)} ${n1(70 * q)} ${n1(88 * q)}`, w: 4 * q } };
    case 'mortar':
      return { a: poly(pts([[50, 14], [98, 36], [50, 58], [2, 36]])) + `M${n1(22 * q)} ${n1(50 * q)}V${n1(76 * q)}C${n1(36 * q)} ${n1(92 * q)} ${n1(64 * q)} ${n1(92 * q)} ${n1(78 * q)} ${n1(76 * q)}V${n1(50 * q)}L${n1(50 * q)} ${n1(64 * q)}Z`, b: R(86, 38, 4, 34, 2) + C(88, 76, 6) };
    case 'bolt':
      return { a: ring(50 * q, 50 * q, 48 * q, 9 * q), b: poly(pts([[58, 12], [24, 56], [48, 56], [40, 88], [76, 42], [52, 42]])) };
    case 'molecule':
      return { a: band(pts([[22, 70], [50, 26], [80, 70], [22, 70]]), 7 * q), b: C(50, 24, 14) + C(20, 72, 14) + C(80, 72, 14) };
    case 'chevrons': {
      const ch = (x: number) => poly(pts([[x, 10], [x + 22, 10], [x + 46, 50], [x + 22, 90], [x, 90], [x + 24, 50]]));
      return { a: ch(2) + ch(28), b: ch(54) };
    }
    case 'lock':
      return { a: R(10, 42, 80, 56, 14) + CH(50, 61, 7) + polyH(pts([[46.5, 70], [53.5, 70], [55.5, 85], [44.5, 85]])), b: arcBandD(50 * q, 42 * q, 30 * q, 10 * q, 180, 360) + R(20, 40, 10, 6) + R(70, 40, 10, 6) };
    case 'peaks':
      return { a: poly(pts([[0, 92], [36, 26], [56, 62], [66, 46], [100, 92]])), b: C(74, 20, 12) };
    case 'waves':
      return { sa: { d: `M${n1(6 * q)} ${n1(30 * q)}C${n1(26 * q)} ${n1(14 * q)} ${n1(40 * q)} ${n1(46 * q)} ${n1(60 * q)} ${n1(30 * q)}C${n1(74 * q)} ${n1(18 * q)} ${n1(86 * q)} ${n1(26 * q)} ${n1(94 * q)} ${n1(30 * q)}M${n1(6 * q)} ${n1(70 * q)}C${n1(26 * q)} ${n1(54 * q)} ${n1(40 * q)} ${n1(86 * q)} ${n1(60 * q)} ${n1(70 * q)}C${n1(74 * q)} ${n1(58 * q)} ${n1(86 * q)} ${n1(66 * q)} ${n1(94 * q)} ${n1(70 * q)}`, w: 10 * q }, sb: { d: `M${n1(6 * q)} ${n1(50 * q)}C${n1(26 * q)} ${n1(34 * q)} ${n1(40 * q)} ${n1(66 * q)} ${n1(60 * q)} ${n1(50 * q)}C${n1(74 * q)} ${n1(38 * q)} ${n1(86 * q)} ${n1(46 * q)} ${n1(94 * q)} ${n1(50 * q)}`, w: 10 * q }, a: '' };
    case 'spark': {
      const sp = (cx: number, cy: number, r: number, k = 0.16) => { const a = r * k; return `M${n1(cx * q)} ${n1((cy - r) * q)}Q${n1((cx + a) * q)} ${n1((cy - a) * q)} ${n1((cx + r) * q)} ${n1(cy * q)}Q${n1((cx + a) * q)} ${n1((cy + a) * q)} ${n1(cx * q)} ${n1((cy + r) * q)}Q${n1((cx - a) * q)} ${n1((cy + a) * q)} ${n1((cx - r) * q)} ${n1(cy * q)}Q${n1((cx - a) * q)} ${n1((cy - a) * q)} ${n1(cx * q)} ${n1((cy - r) * q)}Z`; };
      return { a: sp(42, 56, 42), b: sp(84, 16, 15, 0.2) };
    }
    case 'bars':
      return { a: R(4, 58, 22, 40, 6) + R(39, 36, 22, 62, 6), b: R(74, 8, 22, 90, 6) };
    case 'note':
      return { a: poly(pts([[30, 22], [92, 8], [92, 22], [30, 36]])) + R(30, 22, 8, 56) + R(84, 10, 8, 56), b: `M${n1(4 * q)} ${n1(80 * q)}A${n1(16 * q)} ${n1(12 * q)} 0 1 1 ${n1(36 * q)} ${n1(80 * q)}A${n1(16 * q)} ${n1(12 * q)} 0 1 1 ${n1(4 * q)} ${n1(80 * q)}Z` + `M${n1(60 * q)} ${n1(66 * q)}A${n1(16 * q)} ${n1(12 * q)} 0 1 1 ${n1(92 * q)} ${n1(66 * q)}A${n1(16 * q)} ${n1(12 * q)} 0 1 1 ${n1(60 * q)} ${n1(66 * q)}Z` };
    case 'scales':
      return { a: R(47, 8, 6, 84, 3) + R(10, 18, 80, 6, 3) + R(26, 90, 48, 8, 4) + C(50, 10, 6), b: `M${n1(0)} ${n1(56 * q)}H${n1(36 * q)}A${n1(18 * q)} ${n1(16 * q)} 0 0 1 ${n1(0)} ${n1(56 * q)}Z` + `M${n1(64 * q)} ${n1(56 * q)}H${n1(100 * q)}A${n1(18 * q)} ${n1(16 * q)} 0 0 1 ${n1(64 * q)} ${n1(56 * q)}Z`, sb: { d: `M${n1(18 * q)} ${n1(22 * q)}L${n1(4 * q)} ${n1(54 * q)}M${n1(18 * q)} ${n1(22 * q)}L${n1(32 * q)} ${n1(54 * q)}M${n1(82 * q)} ${n1(22 * q)}L${n1(68 * q)} ${n1(54 * q)}M${n1(82 * q)} ${n1(22 * q)}L${n1(96 * q)} ${n1(54 * q)}`, w: 2.4 * q } };
    case 'dumbbell':
      return { a: R(4, 26, 16, 48, 5) + R(80, 26, 16, 48, 5) + R(22, 34, 10, 32, 4) + R(68, 34, 10, 32, 4), b: R(32, 45, 36, 10, 3) };
    case 'book':
      return { a: `M${n1(48 * q)} ${n1(24 * q)}C${n1(36 * q)} ${n1(12 * q)} ${n1(18 * q)} ${n1(10 * q)} ${n1(2 * q)} ${n1(14 * q)}V${n1(84 * q)}C${n1(18 * q)} ${n1(80 * q)} ${n1(36 * q)} ${n1(82 * q)} ${n1(48 * q)} ${n1(94 * q)}Z`, b: `M${n1(52 * q)} ${n1(24 * q)}C${n1(64 * q)} ${n1(12 * q)} ${n1(82 * q)} ${n1(10 * q)} ${n1(98 * q)} ${n1(14 * q)}V${n1(84 * q)}C${n1(82 * q)} ${n1(80 * q)} ${n1(64 * q)} ${n1(82 * q)} ${n1(52 * q)} ${n1(94 * q)}Z` };
    case 'pin':
      return { a: `M${n1(50 * q)} ${n1(98 * q)}C${n1(30 * q)} ${n1(70 * q)} ${n1(12 * q)} ${n1(56 * q)} ${n1(12 * q)} ${n1(38 * q)}A${n1(38 * q)} ${n1(38 * q)} 0 0 1 ${n1(88 * q)} ${n1(38 * q)}C${n1(88 * q)} ${n1(56 * q)} ${n1(70 * q)} ${n1(70 * q)} ${n1(50 * q)} ${n1(98 * q)}Z` + CH(50, 38, 17), b: C(50, 38, 9) };
    case 'tree':
      return { a: C(50, 38, 36) + CH(50, 38, 12), b: R(45, 50, 10, 48, 3) + C(50, 38, 6) };
    case 'heart': {
      const hd = `M${n1(50 * q)} ${n1(92 * q)}C${n1(20 * q)} ${n1(70 * q)} ${n1(2 * q)} ${n1(52 * q)} ${n1(2 * q)} ${n1(32 * q)}C${n1(2 * q)} ${n1(14 * q)} ${n1(16 * q)} ${n1(4 * q)} ${n1(30 * q)} ${n1(4 * q)}C${n1(40 * q)} ${n1(4 * q)} ${n1(46 * q)} ${n1(10 * q)} ${n1(50 * q)} ${n1(18 * q)}C${n1(54 * q)} ${n1(10 * q)} ${n1(60 * q)} ${n1(4 * q)} ${n1(70 * q)} ${n1(4 * q)}C${n1(84 * q)} ${n1(4 * q)} ${n1(98 * q)} ${n1(14 * q)} ${n1(98 * q)} ${n1(32 * q)}C${n1(98 * q)} ${n1(52 * q)} ${n1(80 * q)} ${n1(70 * q)} ${n1(50 * q)} ${n1(92 * q)}Z`;
      return { a: hd, b: R(44, 30, 12, 36, 2) + R(32, 42, 36, 12, 2) };
    }
    case 'code':
      return { a: band(pts([[30, 22], [6, 50], [30, 78]]), 10 * q) + band(pts([[70, 22], [94, 50], [70, 78]]), 10 * q), b: poly(pts([[56, 10], [64, 12], [44, 90], [36, 88]])) };
    case 'gear': {
      const g: Pt[] = [];
      for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2, r = i % 4 < 2 ? 48 : 38; g.push(P(50 + r * Math.cos(a), 50 + r * Math.sin(a))); }
      return { a: poly(g) + CH(50, 50, 20), b: C(50, 50, 10) };
    }
    case 'key':
      return { a: ring(28 * q, 50 * q, 24 * q, 10 * q) + R(50, 45, 48, 10, 2) + R(76, 55, 8, 14, 1) + R(88, 55, 8, 10, 1), b: C(28, 50, 6) };
    case 'bag':
      return { a: poly(pts([[10, 34], [90, 34], [96, 96], [4, 96]])), sb: { d: `M${n1(32 * q)} ${n1(44 * q)}V${n1(28 * q)}A${n1(18 * q)} ${n1(18 * q)} 0 0 1 ${n1(68 * q)} ${n1(28 * q)}V${n1(44 * q)}`, w: 7 * q } };
    case 'lens':
      return { a: R(2, 22, 96, 70, 14) + CH(50, 57, 24) + R(30, 10, 30, 16, 4), b: C(50, 57, 15) + C(84, 34, 4) };
    case 'flame':
      return { a: `M${n1(50 * q)} ${n1(2 * q)}C${n1(64 * q)} ${n1(24 * q)} ${n1(92 * q)} ${n1(40 * q)} ${n1(90 * q)} ${n1(66 * q)}A${n1(40 * q)} ${n1(32 * q)} 0 0 1 ${n1(10 * q)} ${n1(66 * q)}C${n1(10 * q)} ${n1(46 * q)} ${n1(26 * q)} ${n1(36 * q)} ${n1(30 * q)} ${n1(20 * q)}C${n1(38 * q)} ${n1(30 * q)} ${n1(42 * q)} ${n1(36 * q)} ${n1(44 * q)} ${n1(42 * q)}C${n1(50 * q)} ${n1(30 * q)} ${n1(52 * q)} ${n1(16 * q)} ${n1(50 * q)} ${n1(2 * q)}Z`, b: `M${n1(50 * q)} ${n1(52 * q)}C${n1(58 * q)} ${n1(62 * q)} ${n1(70 * q)} ${n1(70 * q)} ${n1(68 * q)} ${n1(80 * q)}A${n1(18 * q)} ${n1(14 * q)} 0 0 1 ${n1(32 * q)} ${n1(80 * q)}C${n1(32 * q)} ${n1(70 * q)} ${n1(44 * q)} ${n1(62 * q)} ${n1(50 * q)} ${n1(52 * q)}Z` };
    case 'globe':
      return { a: ring(50 * q, 50 * q, 48 * q, 7 * q), sb: { d: `M${n1(50 * q)} ${n1(4 * q)}C${n1(26 * q)} ${n1(28 * q)} ${n1(26 * q)} ${n1(72 * q)} ${n1(50 * q)} ${n1(96 * q)}M${n1(50 * q)} ${n1(4 * q)}C${n1(74 * q)} ${n1(28 * q)} ${n1(74 * q)} ${n1(72 * q)} ${n1(50 * q)} ${n1(96 * q)}M${n1(6 * q)} ${n1(50 * q)}H${n1(94 * q)}M${n1(14 * q)} ${n1(28 * q)}H${n1(86 * q)}M${n1(14 * q)} ${n1(72 * q)}H${n1(86 * q)}`, w: 4.5 * q } };
    case 'drop':
      return { a: `M${n1(50 * q)} ${n1(2 * q)}C${n1(64 * q)} ${n1(26 * q)} ${n1(88 * q)} ${n1(44 * q)} ${n1(88 * q)} ${n1(64 * q)}A${n1(38 * q)} ${n1(34 * q)} 0 0 1 ${n1(12 * q)} ${n1(64 * q)}C${n1(12 * q)} ${n1(44 * q)} ${n1(36 * q)} ${n1(26 * q)} ${n1(50 * q)} ${n1(2 * q)}Z`, b: lens(36 * q, 82 * q, 66 * q, 48 * q, 0.28) };
    case 'anchor':
      return { a: ring(50 * q, 14 * q, 11 * q, 5 * q) + R(46, 24, 8, 66, 2) + R(30, 32, 40, 7, 3.5), b: arcBandD(50 * q, 54 * q, 42 * q, 8 * q, 20, 160) + poly(pts([[2, 62], [16, 52], [18, 68]])) + poly(pts([[98, 62], [84, 52], [82, 68]])) };
    case 'feather':
      return { a: `M${n1(86 * q)} ${n1(4 * q)}C${n1(40 * q)} ${n1(10 * q)} ${n1(14 * q)} ${n1(40 * q)} ${n1(20 * q)} ${n1(80 * q)}C${n1(56 * q)} ${n1(78 * q)} ${n1(84 * q)} ${n1(46 * q)} ${n1(86 * q)} ${n1(4 * q)}Z`, sb: { d: `M${n1(76 * q)} ${n1(16 * q)}L${n1(8 * q)} ${n1(96 * q)}`, w: 4 * q } };
    case 'bloom': {
      let a = '';
      for (let i = 0; i < 6; i++) { const t2 = rot(P(50, 4), (i * Math.PI) / 3, 50 * q, 50 * q); a += lens(50 * q, 50 * q, t2[0], t2[1], 0.3); }
      return { a, b: C(50, 50, 12) };
    }
    case 'orbit':
      return { a: C(50, 50, 22), sb: { d: `M${n1(4 * q)} ${n1(50 * q)}A${n1(46 * q)} ${n1(18 * q)} 0 1 1 ${n1(96 * q)} ${n1(50 * q)}A${n1(46 * q)} ${n1(18 * q)} 0 1 1 ${n1(4 * q)} ${n1(50 * q)}Z`, w: 4 * q }, b: C(88, 34, 6) };
    case 'frame':
      return { a: R(0, 0, 100, 100, 6) + polyH(pts([[14, 14], [86, 14], [86, 86], [14, 86]])), b: R(26, 26, 48, 48, 24) };
    case 'bridge':
      return { a: R(0, 70, 100, 8) + R(14, 30, 8, 66) + R(78, 30, 8, 66), sb: { d: `M${n1(2 * q)} ${n1(70 * q)}Q${n1(18 * q)} ${n1(30 * q)} ${n1(18 * q)} ${n1(30 * q)}Q${n1(50 * q)} ${n1(84 * q)} ${n1(82 * q)} ${n1(30 * q)}Q${n1(82 * q)} ${n1(30 * q)} ${n1(98 * q)} ${n1(70 * q)}`, w: 4 * q } };
    case 'hex':
      return { a: poly(ngon(50 * q, 50 * q, 48 * q, 6, -90)) + polyH(ngon(50 * q, 50 * q, 30 * q, 6, -90)), b: poly(ngon(50 * q, 50 * q, 16 * q, 6, -90)) };
    case 'tri':
    default:
      return { a: poly(pts([[50, 6], [96, 90], [4, 90]])) + polyH(pts([[50, 40], [70, 76], [30, 76]])), b: poly(pts([[50, 50], [62, 72], [38, 72]])) };
  }
}
/** Draw a mark6 at x,y (size s) with colours a / b. Returns the drawn layers. */
export function drawMark(c: Ctx, id: string, x: number, y: number, s: number, ca: string | Fill, cb: string | Fill, name = 'Logo mark'): ShapeObj[] {
  const m = mark6(id, s);
  const out: ShapeObj[] = [];
  const sc = (f: string | Fill) => (typeof f === 'string' ? f : (f as { stops?: { c: string }[] }).stops?.[1]?.c ?? '#000000');
  if (m.a) out.push(c.path(x, y, s, s, m.a, ca, name));
  if (m.sa) out.push(c.path(x, y, s, s, m.sa.d, NOF, `${name} lines`, { stroke: { c: sc(ca), w: r2(m.sa.w), cap: 'round', join: 'round' } }));
  if (m.b) out.push(c.path(x, y, s, s, m.b, cb, `${name} accent`));
  if (m.sb) out.push(c.path(x, y, s, s, m.sb.d, NOF, `${name} accent lines`, { stroke: { c: sc(cb), w: r2(m.sb.w), cap: 'round', join: 'round' } }));
  return out;
}
/** Mark or icon (copy: labels.mark = mark id; else k.icon; else initials text). */
export function symbol6(c: Ctx, k: Copy, x: number, y: number, s: number, ca: string | Fill, cb: string | Fill, s6: St, name = 'Logo mark'): Obj[] {
  const m = L(k, 'mark');
  if (m) return drawMark(c, m, x, y, s, ca, cb, name);
  if (k.icon) return [c.icon(k.icon, x, y, s, typeof ca === 'string' ? ca : '#000000', 'Logo icon')];
  const t = T(c, initials(k.brand ?? 'A'), { x, y, w: s, size: s * 0.6, face: s6.y.h, color: typeof ca === 'string' ? ca : '#000000', name: 'Initials', align: 'center', maxLines: 1 });
  vmid(t, y + s / 2);
  return [t];
}

/* ---------------- invoice maths ---------------- */
export interface Line6 { d: string; q: number; r: number; n?: string; amt: number }
export function lines6(k: Copy): Line6[] {
  return (k.items ?? []).map((s) => { const [d, q, r, n] = s.split('|'); const qq = Number(q ?? 1), rr0 = Number(r ?? 0); return { d: d!.trim(), q: qq, r: rr0, ...(n ? { n: n.trim() } : {}), amt: qq * rr0 }; });
}
export function money(v: number, cur = '$'): string {
  const s = Math.abs(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${v < 0 ? '−' : ''}${cur}${s}`;
}
export const qty = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
export function totals6(k: Copy) {
  const ls = lines6(k), sub = ls.reduce((s, l) => s + l.amt, 0);
  const discP = Number(L(k, 'disc', '0')), taxP = Number(L(k, 'tax', '0')), paid = Number(L(k, 'paid', '0'));
  const disc = (sub * discP) / 100, tax = ((sub - disc) * taxP) / 100, total = sub - disc + tax;
  return { ls, sub, disc, discP, tax, taxP, total, paid, due: total - paid, cur: L(k, 'cur', '$') };
}

/* ---------------- document helpers ---------------- */
/** Contact rows for documents: phone, email, web, place. */
export const contacts = (k: Copy) => [k.phone, k.email, k.web, k.place].filter(Boolean) as string[];
export { mix, withAlpha, contrast, push, circ, circH, rr, poly, F, T };
