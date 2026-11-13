/**
 * W6-C helpers (NOT a layout module, never spread into LAYOUTS): own premium colour themes + type styles, theme
 * resolution, fitted text shorthands, chips, gradient-mesh / ribbon / grain art, charts, and the deck/document motion
 * pass (`motion6`). Re-uses W5-H text helpers and W5-A animation/frame helpers read-only. All geometry is original.
 */
import type { Fill, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import type { Palette } from '../palettes.ts';
import { T, vs, vmid, hr, vr, mix, withAlpha, contrast, read, onColor, faceOf, pp, rrect, hole, ellPts, arrow, type Pt } from './w5h-kit.ts';
import { E, an, loop, done, frame } from './w5a-kit.ts';

export { T, vs, vmid, hr, vr, mix, withAlpha, contrast, read, onColor, faceOf, pp, rrect, hole, ellPts, arrow, E, an, loop, done, frame };
export type { Pt };

export const r2 = (v: number) => Math.round(v * 100) / 100;
export const n1 = (v: number) => String(Math.round(v * 10) / 10);
export const lab = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const parts = (s: string | undefined, sep = '|') => (s ?? '').split(sep).map((x) => x.trim());
export const bot = (o: Obj) => o.y + o.h;

/* ---------------- themes ---------------- */
export interface Theme6 { id: string; bg: string; ink: string; mut: string; acc: string; onAcc?: string; acc2: string; acc3: string; pal: string; colours: string[]; mood: string }
export const THEMES6: Theme6[] = [
  { id: 'onyx-gold', bg: '#0f0f10', ink: '#f5f1e8', mut: '#bdb6a8', acc: '#c9a24b', acc2: '#7a6440', acc3: '#232325', pal: 'midnight', colours: ['black', 'gold'], mood: 'luxurious' },
  { id: 'porcelain', bg: '#f7f5f0', ink: '#141414', mut: '#55524c', acc: '#1f3d36', acc2: '#d8c3a5', acc3: '#b5523b', pal: 'ivory', colours: ['off white', 'deep green', 'beige'], mood: 'refined' },
  { id: 'aurora', bg: '#0b1026', ink: '#eef1ff', mut: '#aab3d6', acc: '#8b6dff', acc2: '#2ee6c5', acc3: '#ff6fb5', pal: 'dusk', colours: ['midnight blue', 'violet', 'aqua'], mood: 'futuristic' },
  { id: 'champagne', bg: '#f3ebe1', ink: '#2b211b', mut: '#68584b', acc: '#8a5a3b', acc2: '#c9a98a', acc3: '#3d4a3f', pal: 'paper', colours: ['champagne', 'beige', 'brown'], mood: 'elegant' },
  { id: 'cobalt-swiss', bg: '#ffffff', ink: '#0a0a0a', mut: '#4d4d4d', acc: '#1846ff', acc2: '#ff4f1f', acc3: '#eeeeee', pal: 'sky', colours: ['white', 'cobalt blue', 'orange'], mood: 'crisp' },
  { id: 'sage-linen', bg: '#eef0e8', ink: '#1e2a22', mut: '#4c584f', acc: '#4f6b52', acc2: '#c7a77a', acc3: '#dcd3bf', pal: 'mint', colours: ['sage green', 'linen', 'tan'], mood: 'calm' },
  { id: 'terracotta', bg: '#f6e9dc', ink: '#2c1a12', mut: '#6b4c3d', acc: '#c4552d', acc2: '#e9a23b', acc3: '#2f4a46', pal: 'terracotta', colours: ['terracotta', 'sand', 'mustard'], mood: 'warm' },
  { id: 'deep-teal', bg: '#0e2e2f', ink: '#eef7f4', mut: '#a9c7c0', acc: '#f2b880', acc2: '#3fa69a', acc3: '#174546', pal: 'forest', colours: ['dark teal', 'apricot'], mood: 'grounded' },
  { id: 'blush-noir', bg: '#f7e9e6', ink: '#24161a', mut: '#6a4f55', acc: '#a8324f', acc2: '#24161a', acc3: '#e7c4bb', pal: 'blush', colours: ['blush pink', 'black', 'wine'], mood: 'chic' },
  { id: 'acid-lime', bg: '#111111', ink: '#f7f7f2', mut: '#b8b8b0', acc: '#d7ff3a', acc2: '#8a6dff', acc3: '#262626', pal: 'lime', colours: ['black', 'lime green', 'violet'], mood: 'bold' },
  { id: 'arctic', bg: '#f2f6fa', ink: '#0f1d2e', mut: '#475a70', acc: '#1d63c8', acc2: '#7fc4ff', acc3: '#ffd36b', pal: 'sky', colours: ['ice blue', 'blue', 'white'], mood: 'trustworthy' },
  { id: 'plum-velvet', bg: '#2a1430', ink: '#fbefff', mut: '#d6bfdc', acc: '#ff9e7a', acc2: '#c25bff', acc3: '#3c2044', pal: 'royal', colours: ['plum', 'purple', 'peach'], mood: 'rich' },
  { id: 'forest-cream', bg: '#f8f4ea', ink: '#13261f', mut: '#4b5a50', acc: '#1e4d3a', acc2: '#d9a441', acc3: '#cfdccf', pal: 'forest', colours: ['cream', 'forest green', 'gold'], mood: 'natural' },
  { id: 'navy-brass', bg: '#0f1d33', ink: '#f4efe4', mut: '#b9c1cf', acc: '#c8a15a', acc2: '#3b6ea8', acc3: '#18294a', pal: 'midnight', colours: ['navy', 'brass', 'gold'], mood: 'authoritative' },
  { id: 'coral-reef', bg: '#fff4ef', ink: '#1f2340', mut: '#545a7a', acc: '#e8473b', acc2: '#2b3a8f', acc3: '#ffc7b5', pal: 'coral', colours: ['coral', 'navy', 'peach'], mood: 'energetic' },
  { id: 'mono-paper', bg: '#f4f3ef', ink: '#111111', mut: '#525252', acc: '#111111', acc2: '#e23d28', acc3: '#dcdad3', pal: 'mono', colours: ['black and white', 'red'], mood: 'brutalist' },
  { id: 'ultraviolet', bg: '#f3f0ff', ink: '#1a1240', mut: '#4b4380', acc: '#5b2df0', acc2: '#ff7ac6', acc3: '#b8f1e0', pal: 'lavender', colours: ['lavender', 'ultraviolet', 'pink'], mood: 'playful' },
  { id: 'sandstone', bg: '#e9e1d3', ink: '#2a2620', mut: '#5b5347', acc: '#7b5e3b', acc2: '#2e4b5b', acc3: '#cdbd9f', pal: 'stone', colours: ['sandstone', 'brown', 'slate blue'], mood: 'earthy' },
  { id: 'crimson-ink', bg: '#faf7f2', ink: '#1b1b1f', mut: '#55555c', acc: '#b3121f', acc2: '#1b1b1f', acc3: '#ece6dc', pal: 'crimson', colours: ['ivory', 'crimson red', 'black'], mood: 'striking' },
  { id: 'ocean-glass', bg: '#062a3a', ink: '#effaff', mut: '#a6cbd8', acc: '#46d3c6', acc2: '#ffb46b', acc3: '#0d4a63', pal: 'ocean', colours: ['deep blue', 'aqua', 'orange'], mood: 'fresh' },
  { id: 'sunset', bg: '#fff3e6', ink: '#2a1238', mut: '#5e4466', acc: '#e8552c', acc2: '#ffb547', acc3: '#b8326f', pal: 'dusk', colours: ['peach', 'orange', 'magenta'], mood: 'vibrant' },
  { id: 'olive-grove', bg: '#24281c', ink: '#f2efe2', mut: '#c3c2ad', acc: '#c8d36b', acc2: '#e48f5a', acc3: '#353b2a', pal: 'forest', colours: ['olive', 'dark green', 'chartreuse'], mood: 'organic' },
  { id: 'rose-quartz', bg: '#fdf2f4', ink: '#3b1a26', mut: '#70485a', acc: '#c63e66', acc2: '#f4b6c8', acc3: '#8b5cf6', pal: 'blush', colours: ['rose pink', 'pink', 'berry'], mood: 'soft' },
  { id: 'graphite-mint', bg: '#1b1e22', ink: '#f1f4f2', mut: '#b0b7b3', acc: '#5cf2b0', acc2: '#6aa7ff', acc3: '#2a2f34', pal: 'slate', colours: ['charcoal', 'mint', 'blue'], mood: 'techy' },
  { id: 'ivory-emerald', bg: '#fbf8f1', ink: '#10261f', mut: '#4a5a52', acc: '#0f5c45', acc2: '#c9a24b', acc3: '#e3ece6', pal: 'emerald', colours: ['ivory', 'emerald green', 'gold'], mood: 'premium' },
  { id: 'cherry-cream', bg: '#fff8ee', ink: '#2d0d12', mut: '#6e3a42', acc: '#d7263d', acc2: '#ffb000', acc3: '#f5dcc4', pal: 'crimson', colours: ['cream', 'cherry red', 'yellow'], mood: 'retro' },
  { id: 'steel-orange', bg: '#e8eaed', ink: '#16191d', mut: '#4a5058', acc: '#f05a1a', acc2: '#16191d', acc3: '#cfd3d8', pal: 'slate', colours: ['steel grey', 'orange', 'black'], mood: 'industrial' },
  { id: 'indigo-night', bg: '#151a3d', ink: '#f2f3ff', mut: '#b4b9e0', acc: '#ffcf5c', acc2: '#5d7cff', acc3: '#222a5c', pal: 'midnight', colours: ['indigo', 'navy', 'yellow'], mood: 'confident' },
];
export const theme6 = (id: string) => THEMES6.find((t) => t.id === id) ?? THEMES6[1]!;

/* ---------------- type styles ---------------- */
export interface Style6 { id: string; hf: string; hw: number; bf: string; lf: string; lw: number; nf?: string; nw?: number; it?: boolean; up?: boolean; style: string; pair: string }
export const STYLES6: Style6[] = [
  { id: 'garamond', hf: 'eb-garamond', hw: 500, bf: 'manrope', lf: 'manrope', lw: 700, style: 'editorial serif', pair: 'cinzel-garamond' },
  { id: 'cormorant', hf: 'cormorant-garamond', hw: 700, bf: 'jost', lf: 'jost', lw: 500, style: 'luxury serif', pair: 'cormorant-vibes' },
  { id: 'bodoni', hf: 'bodoni-moda', hw: 500, bf: 'figtree', lf: 'figtree', lw: 700, style: 'fashion serif', pair: 'playfair-lato' },
  { id: 'playfair', hf: 'playfair-display', hw: 900, bf: 'inter', lf: 'inter', lw: 700, nf: 'playfair-display', style: 'high contrast serif', pair: 'playfair-lato' },
  { id: 'source', hf: 'source-serif-4', hw: 700, bf: 'source-sans-3', lf: 'source-sans-3', lw: 700, style: 'book serif', pair: 'notoserif-playfair' },
  { id: 'lora', hf: 'lora', hw: 700, bf: 'nunito-sans', lf: 'nunito-sans', lw: 800, style: 'warm serif', pair: 'dmserif-dmsans' },
  { id: 'vollkorn', hf: 'vollkorn', hw: 700, bf: 'karla', lf: 'karla', lw: 700, style: 'classic serif', pair: 'notoserif-playfair' },
  { id: 'dmserif', hf: 'dm-serif-display', hw: 400, bf: 'dm-sans', lf: 'dm-sans', lw: 700, style: 'display serif', pair: 'dmserif-dmsans' },
  { id: 'sora', hf: 'sora', hw: 800, bf: 'inter', lf: 'sora', lw: 700, style: 'geometric sans', pair: 'jakarta-jakarta' },
  { id: 'jakarta', hf: 'plus-jakarta-sans', hw: 800, bf: 'plus-jakarta-sans', lf: 'plus-jakarta-sans', lw: 700, style: 'modern sans', pair: 'jakarta-jakarta' },
  { id: 'urbanist', hf: 'urbanist', hw: 900, bf: 'urbanist', lf: 'urbanist', lw: 700, style: 'clean geometric', pair: 'poppins-dmsans' },
  { id: 'grotesk', hf: 'space-grotesk', hw: 700, bf: 'ibm-plex-sans', lf: 'space-mono', lw: 700, style: 'tech grotesk', pair: 'grotesk-plex' },
  { id: 'archivo', hf: 'archivo', hw: 900, bf: 'archivo', lf: 'archivo', lw: 700, style: 'heavy grotesk', pair: 'montserrat-opensans' },
  { id: 'condensed', hf: 'barlow-condensed', hw: 900, bf: 'barlow', lf: 'barlow', lw: 700, up: true, style: 'condensed sans', pair: 'oswald-sourcesans' },
  { id: 'redhat', hf: 'red-hat-display', hw: 900, bf: 'red-hat-display', lf: 'red-hat-display', lw: 700, style: 'bold sans', pair: 'jakarta-jakarta' },
  { id: 'franklin', hf: 'libre-franklin', hw: 900, bf: 'libre-franklin', lf: 'libre-franklin', lw: 700, style: 'swiss sans', pair: 'montserrat-opensans' },
  { id: 'mono', hf: 'jetbrains-mono', hw: 800, bf: 'ibm-plex-sans', lf: 'jetbrains-mono', lw: 500, style: 'monospace', pair: 'grotesk-plex' },
  { id: 'outfit', hf: 'outfit', hw: 900, bf: 'outfit', lf: 'outfit', lw: 700, style: 'rounded geometric', pair: 'poppins-dmsans' },
  { id: 'abril', hf: 'abril-fatface', hw: 400, bf: 'lato', lf: 'lato', lw: 900, style: 'fat face serif', pair: 'playfair-lato' },
  { id: 'spectral', hf: 'spectral', hw: 700, bf: 'public-sans', lf: 'public-sans', lw: 700, style: 'literary serif', pair: 'dmserif-dmsans' },
  { id: 'cinzel', hf: 'cinzel', hw: 700, bf: 'eb-garamond', lf: 'cinzel', lw: 700, style: 'classical caps', pair: 'cinzel-garamond' },
  { id: 'montserrat', hf: 'montserrat', hw: 900, bf: 'montserrat', lf: 'montserrat', lw: 700, style: 'strong sans', pair: 'montserrat-opensans' },
  { id: 'figtree', hf: 'figtree', hw: 900, bf: 'figtree', lf: 'figtree', lw: 700, style: 'friendly sans', pair: 'poppins-dmsans' },
  { id: 'vietnam', hf: 'be-vietnam-pro', hw: 900, bf: 'be-vietnam-pro', lf: 'be-vietnam-pro', lw: 700, style: 'confident sans', pair: 'jakarta-jakarta' },
  { id: 'italic', hf: 'playfair-display', hw: 500, it: true, bf: 'dm-sans', lf: 'dm-sans', lw: 700, nf: 'playfair-display', nw: 700, style: 'italic serif', pair: 'playfair-lato' },
  { id: 'fraunces', hf: 'alegreya', hw: 800, bf: 'work-sans', lf: 'work-sans', lw: 700, style: 'soft serif', pair: 'dmserif-dmsans' },
];
export const style6 = (id: string) => STYLES6.find((s) => s.id === id) ?? STYLES6[0]!;

/* ---------------- resolved theme ---------------- */
export interface Th {
  bg: string; ink: string; mut: string; acc: string; accT: string; onAcc: string; acc2: string; onAcc2: string; acc3: string;
  soft: string; surf: string; line: string; dark: boolean;
  hf: Face; bf: Face; bb: Face; lf: Face; nf: Face; up: boolean;
}
export function th(c: Ctx, k: Copy, bgOverride?: string): Th {
  const t = theme6(lab(k, 'th', 'porcelain'));
  const s = style6(lab(k, 'st', 'garamond'));
  const bg = bgOverride ?? t.bg;
  const dark = contrast('#ffffff', bg) > contrast('#111111', bg);
  const ink = contrast(t.ink, bg) >= 4.8 ? t.ink : onColor(bg);
  const mut = contrast(t.mut, bg) >= 4.8 ? t.mut : read(mix(ink, bg, 0.3), bg, 4.8);
  const soft = mix(t.acc, bg, dark ? 0.84 : 0.88);
  const surf = dark ? mix(bg, '#ffffff', 0.07) : mix(bg, '#ffffff', 0.72);
  const serif = /garamond|bodoni|playfair|serif|lora|vollkorn|spectral|cinzel|alegreya|abril/.test(s.hf);
  const hf = faceOf(s.hf, s.hw, { lineH: s.up ? 0.98 : serif ? 1.08 : 1.06, ...(s.it ? { italic: true } : {}), ...(s.up ? { upper: true } : {}) });
  const bf = faceOf(s.bf, 400, { lineH: 1.45 });
  const bb = faceOf(s.bf, 700, { lineH: 1.28 });
  const lf = faceOf(s.lf, s.lw, { ls: 0.16, upper: true, lineH: 1.25 });
  const nf = faceOf(s.nf ?? s.hf, s.nw ?? s.hw, { lineH: 1.0 });
  const onAcc = t.onAcc && contrast(t.onAcc, t.acc) >= 4.6 ? t.onAcc : onColor(t.acc);
  const r: Th = { bg, ink, mut, acc: t.acc, accT: read(t.acc, bg, 5.4), onAcc, acc2: t.acc2, onAcc2: onColor(t.acc2), acc3: t.acc3, soft, surf, line: mix(ink, bg, 0.8), dark, hf, bf, bb, lf, nf, up: !!s.up };
  const pal: Palette = { id: t.id, name: t.id, dark, bg: t.bg, bg2: mix(t.bg, t.ink, 0.05), surface: surf, ink, muted: mut, accent: t.acc, onAccent: onAcc, accent2: t.acc2, onAccent2: r.onAcc2, deco: soft, tags: [] };
  (c as unknown as { pal: Palette }).pal = pal;
  if (!bgOverride && !c.page.objects.length) c.page.bg = { t: 'solid', c: bg };
  return r;
}
/** Same theme re-derived for text set on a panel colour. */
export function on(t: Th, bg: string): Th {
  const dark = contrast('#ffffff', bg) > contrast('#111111', bg);
  const cands = [t.ink, t.bg, t.onAcc, t.onAcc2, '#ffffff', '#121212'];
  const ink = cands.find((x) => contrast(x, bg) >= 4.9) ?? cands.reduce((a, x) => (contrast(x, bg) > contrast(a, bg) ? x : a));
  const m0 = mix(ink, bg, 0.24);
  const mut = contrast(m0, bg) >= 4.9 ? m0 : ink;
  return { ...t, bg, ink, mut, dark, accT: read(t.acc, bg, 4.8), line: mix(ink, bg, 0.78), surf: dark ? mix(bg, '#ffffff', 0.08) : mix(bg, '#ffffff', 0.6), soft: mix(t.acc, bg, dark ? 0.8 : 0.85) };
}
export const inkOn = (bg: string, a = '#ffffff', b = '#141414') => (contrast(a, bg) >= contrast(b, bg) ? a : b);

/* ---------------- text shorthands (sizes in px) ---------------- */
type Al = 'left' | 'center' | 'right' | 'justify';
export interface TOpt { lines?: number; align?: Al; name?: string; face?: Face; maxH?: number }
export const H = (c: Ctx, t: Th, s: string | undefined, x: number, y: number, w: number, size: number, col = t.ink, o: TOpt = {}) =>
  T(c, s, x, y, w, size, col, { face: o.face ?? t.hf, lines: o.lines ?? 3, align: o.align ?? 'left', name: o.name ?? 'Heading', ...(o.maxH ? { maxH: o.maxH } : {}) });
export const B = (c: Ctx, t: Th, s: string | undefined, x: number, y: number, w: number, size: number, col = t.mut, o: TOpt = {}) =>
  T(c, s, x, y, w, size, col, { face: o.face ?? t.bf, lines: o.lines ?? 6, align: o.align ?? 'left', name: o.name ?? 'Body', ...(o.maxH ? { maxH: o.maxH } : {}) });
export const BB = (c: Ctx, t: Th, s: string | undefined, x: number, y: number, w: number, size: number, col = t.ink, o: TOpt = {}) =>
  T(c, s, x, y, w, size, col, { face: o.face ?? t.bb, lines: o.lines ?? 2, align: o.align ?? 'left', name: o.name ?? 'Subheading', ...(o.maxH ? { maxH: o.maxH } : {}) });
export const L = (c: Ctx, t: Th, s: string | undefined, x: number, y: number, w: number, size: number, col = t.accT, o: TOpt = {}) =>
  T(c, s, x, y, w, size, col, { face: o.face ?? t.lf, lines: o.lines ?? 1, align: o.align ?? 'left', name: o.name ?? 'Label' });
export const N = (c: Ctx, t: Th, s: string | undefined, x: number, y: number, w: number, size: number, col = t.ink, o: TOpt = {}) =>
  T(c, s, x, y, w, size, col, { face: o.face ?? t.nf, lines: o.lines ?? 1, align: o.align ?? 'left', name: o.name ?? 'Number' });

/** Pill / chip with text (hugged). anchor = x is left/centre/right edge. Returns [shape, text]. */
export function chip(c: Ctx, t: Th, s: string, x: number, y: number, size: number, bg: string, col: string, o: { anchor?: 'left' | 'center' | 'right'; face?: Face; name?: string; stroke?: string; padX?: number } = {}): Obj[] {
  const px = (o.padX ?? 0.9) * size, py = size * 0.5;
  const tx = T(c, s, x, y + py, c.W, size, col, { face: o.face ?? t.lf, lines: 1, name: o.name ?? 'Chip label' });
  c.hug(tx, 2);
  const w = tx.w + 2 * px, h = tx.h + 2 * py;
  const x0 = o.anchor === 'center' ? x - w / 2 : o.anchor === 'right' ? x - w : x;
  tx.x = r2(x0 + px);
  c.drop(tx);
  const sh = c.rect(x0, y, w, h, o.stroke ? { t: 'none' } : bg, 'Chip', { radius: h / 2, ...(o.stroke ? { stroke: { c: o.stroke, w: Math.max(2, size * 0.08) } } : {}) });
  c.add(tx);
  return [sh, tx];
}

/* ---------------- shapes ---------------- */
export const rr = (c: Ctx, x: number, y: number, w: number, h: number, fill: string | Fill, name: string, radius = 0, extra: Partial<ShapeObj> = {}) =>
  c.rect(x, y, w, h, fill, name, { ...(radius ? { radius } : {}), ...extra });
export const ring = (c: Ctx, cx: number, cy: number, r: number, col: string, sw: number, name = 'Ring', extra: Partial<ShapeObj> = {}) =>
  c.ellipse(cx - r, cy - r, 2 * r, 2 * r, { t: 'none' }, name, { stroke: { c: col, w: sw }, ...extra });
export const softShadow = (c: Ctx, a = 0.12, d = 1): Partial<ShapeObj> => ({ shadow: { c: withAlpha('#0b1020', a), x: 0, y: 0.7 * c.u * d, blur: 3 * c.u * d } });
export const lin = (angle: number, ...cs: string[]): Fill => ({ t: 'linear', angle, stops: cs.map((x, i) => ({ o: cs.length === 1 ? 0 : i / (cs.length - 1), c: x })) });
export const radial = (cx: number, cy: number, r: number, ...cs: string[]): Fill => ({ t: 'radial', cx, cy, r, stops: cs.map((x, i) => ({ o: i / (cs.length - 1), c: x })) });

/** Gradient mesh: soft radial colour blooms over a region (named "Bg glow" so the motion pass keeps them still). */
export function mesh(c: Ctx, x: number, y: number, w: number, h: number, cols: string[], o: { k?: number; a?: number; seed?: number; dim?: string; dimK?: number } = {}) {
  const k = o.k ?? 0.9, a = o.a ?? 0.85;
  const spots: [number, number, number][] = [[0.15, 0.2, 0.75], [0.85, 0.15, 0.7], [0.75, 0.85, 0.8], [0.2, 0.9, 0.65], [0.5, 0.5, 0.55]];
  const out: Obj[] = [];
  cols.forEach((col0, i) => {
    const col = o.dim ? mix(col0, o.dim, o.dimK ?? 0.42) : col0;
    const [sx, sy, sr] = spots[(i + (o.seed ?? 0)) % spots.length]!;
    const R = Math.max(w, h) * sr * k;
    out.push(c.ellipse(x + sx * w - R, y + sy * h - R, 2 * R, 2 * R, radial(0.5, 0.5, 0.5, withAlpha(col, a), withAlpha(col, 0)), 'Bg glow'));
  });
  return out;
}
/** Flowing ribbon band (two offset sine curves) in a w×h box. */
export function ribbonD(w: number, h: number, th: number, amp: number, ph = 0, k = 1): string {
  const top: Pt[] = [], btm: Pt[] = [];
  for (let s = 0; s <= 48; s++) {
    const x = (w * s) / 48, a = (x / w) * Math.PI * 2 * k + ph;
    const y = h / 2 + Math.sin(a) * amp;
    top.push([x, y - th / 2 - Math.cos(a) * th * 0.15]);
    btm.push([x, y + th / 2 + Math.cos(a) * th * 0.15]);
  }
  return pp([...top, ...btm.reverse()]);
}
/** Arc band (donut segment) from a0 to a1 (degrees, 0 = top, clockwise) inside a 2R box. */
export function arcD(R: number, t: number, a0: number, a1: number): string {
  const pts = (r: number, from: number, to: number, n: number) => Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) - 90) * Math.PI / 180;
    return [R + r * Math.cos(a), R + r * Math.sin(a)] as Pt;
  });
  const n = Math.max(6, Math.round(Math.abs(a1 - a0) / 4));
  return pp([...pts(R, a0, a1, n), ...pts(R - t, a1, a0, n)]);
}
export const archD = (w: number, h: number) => `M0 ${n1(h)}V${n1(w / 2)}A${n1(w / 2)} ${n1(w / 2)} 0 0 1 ${n1(w)} ${n1(w / 2)}V${n1(h)}Z`;
export const halfD = (w: number, h: number) => `M0 ${n1(h)}A${n1(w / 2)} ${n1(h)} 0 0 1 ${n1(w)} ${n1(h)}Z`;
export const quarterD = (s: number, at: 'tl' | 'tr' | 'bl' | 'br') => ({ tl: `M0 0H${s}A${s} ${s} 0 0 1 0 ${s}Z`, tr: `M${s} 0V${s}A${s} ${s} 0 0 1 0 0Z`, bl: `M0 ${s}V0A${s} ${s} 0 0 1 ${s} ${s}Z`, br: `M${s} ${s}H0A${s} ${s} 0 0 1 ${s} 0Z` })[at];
export const triD = (w: number, h: number) => `M0 ${n1(h)}L${n1(w / 2)} 0L${n1(w)} ${n1(h)}Z`;
/** Dot grid as one path. */
export function dotsD(w: number, h: number, step: number, r: number): string {
  let d = '';
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) d += `M${n1(x - r)} ${n1(y)}a${n1(r)} ${n1(r)} 0 1 0 ${n1(2 * r)} 0a${n1(r)} ${n1(r)} 0 1 0 ${n1(-2 * r)} 0Z`;
  return d;
}
/** Concentric rings (stroke-free bands) for sunburst/target art. */
export function ringsD(R: number, n: number, t: number): string {
  let d = '';
  for (let i = 0; i < n; i++) { const r = R - i * (R / n); if (r - t <= 0) break; d += pp(ellPts(R, R, r, r, 0, 72)) + hole(ellPts(R, R, r - t, r - t, 0, 72)); }
  return d;
}
/** Sun rays fan from the bottom centre of a w×h box. */
export function raysD(w: number, h: number, n: number, k = 0.5): string {
  let d = '';
  const cx = w / 2, cy = h, R = Math.hypot(w, h);
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + (Math.PI * i) / n, a1 = a0 + (Math.PI / n) * k;
    d += pp([[cx, cy], [cx + Math.cos(a0) * R, cy + Math.sin(a0) * R], [cx + Math.cos(a1) * R, cy + Math.sin(a1) * R]]);
  }
  return d;
}
/** Stepped "isometric" bars skyline for covers (front faces), values 0..1. */
export function stairsD(w: number, h: number, vals: number[], gap = 0.18): string {
  const n = vals.length, bw = w / (n + (n - 1) * gap);
  return vals.map((v, i) => { const x = i * bw * (1 + gap), bh = Math.max(4, v * h); return `M${n1(x)} ${n1(h)}V${n1(h - bh)}H${n1(x + bw)}V${n1(h)}Z`; }).join('');
}
/** Contour-free wave stack: n filled bands across a w×h box (bottom-anchored hills). */
export function hillsD(w: number, h: number, amp: number, ph: number, k = 1.2): string {
  const pts: Pt[] = [];
  for (let s = 0; s <= 40; s++) { const x = (w * s) / 40; pts.push([x, amp + Math.sin((x / w) * Math.PI * 2 * k + ph) * amp]); }
  return pp([...pts, [w, h], [0, h]]);
}
export function blobD(w: number, h: number, r: () => number, n = 8, j = 0.18): string {
  const pts: Pt[] = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2; return [w / 2 + (Math.cos(a) * w * k) / 2, h / 2 + (Math.sin(a) * h * k) / 2]; });
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]!, p1 = pts[i]!, p2 = pts[(i + 1) % n]!, p3 = pts[(i + 2) % n]!;
    if (!i) d += `M${n1(p1[0])} ${n1(p1[1])}`;
    d += `C${n1(p1[0] + (p2[0] - p0[0]) / 6)} ${n1(p1[1] + (p2[1] - p0[1]) / 6)} ${n1(p2[0] - (p3[0] - p1[0]) / 6)} ${n1(p2[1] - (p3[1] - p1[1]) / 6)} ${n1(p2[0])} ${n1(p2[1])}`;
  }
  return d + 'Z';
}
export const initials = (s: string) => s.replace(/^(Dr|Mr|Ms|Mrs)\.?\s+/i, '').split(/\s+/).filter(Boolean).map((w) => w[0]!.toUpperCase()).slice(0, 2).join('');

/* ---------------- charts ---------------- */
export function donut(c: Ctx, t: Th, cx: number, cy: number, R: number, frac: number, col: string, label: string, o: { track?: string; th?: number; size?: number; ink?: string } = {}) {
  const tk = o.th ?? R * 0.2;
  const tr = c.path(cx - R, cy - R, 2 * R, 2 * R, arcD(R, tk, 0, 359.9), o.track ?? t.line, 'Gauge track');
  const v = c.path(cx - R, cy - R, 2 * R, 2 * R, arcD(R, tk, 0, Math.max(4, Math.min(359.9, frac * 360))), col, 'Gauge value');
  const tx = vmid(N(c, t, label, cx - R + tk, 0, 2 * (R - tk), o.size ?? R * 0.46, o.ink ?? t.ink, { align: 'center', name: 'Gauge label' }), cy);
  return [tr, v, tx];
}
/** Multi-segment donut (pie ring) with given fractions and colours. */
export function pieRing(c: Ctx, cx: number, cy: number, R: number, t: number, fr: number[], cols: string[], gapDeg = 2) {
  let a = 0;
  const out: Obj[] = [];
  const sum = fr.reduce((s, x) => s + x, 0);
  fr.forEach((f, i) => { const span = (f / sum) * 360; out.push(c.path(cx - R, cy - R, 2 * R, 2 * R, arcD(R, t, a + gapDeg / 2, a + span - gapDeg / 2), cols[i % cols.length]!, 'Chart segment')); a += span; });
  return out;
}
export function bars(c: Ctx, t: Th, x: number, y: number, w: number, h: number, vals: number[], cats: string[], o: { col?: string; dim?: string; hi?: number; size?: number; fmt?: (v: number) => string; radius?: number; gap?: number; ink?: string; mut?: string } = {}) {
  const u = c.u, n = vals.length, max = Math.max(...vals) * 1.06;
  const size = o.size ?? 2.4 * u, labH = size * 1.7, valH = size * 1.6, gap = o.gap ?? 0.5;
  const bw = w / (n + (n - 1) * gap), base = y + h - labH;
  const out: Obj[] = [hr(c, x, base, w, o.mut ?? t.line, Math.max(2, 0.14 * u), 'Chart axis')];
  vals.forEach((v, i) => {
    const bx = x + i * bw * (1 + gap), bh = Math.max(0.6 * u, ((base - y - valH) * v) / max);
    const hi = o.hi === undefined || o.hi === i;
    out.push(c.rect(bx, base - bh, bw, bh, hi ? (o.col ?? t.acc) : (o.dim ?? mix(o.col ?? t.acc, t.bg, 0.62)), 'Chart bar', { radius: o.radius ?? Math.min(bw * 0.16, 0.8 * u) }));
    out.push(T(c, o.fmt ? o.fmt(v) : String(v), bx - bw * 0.3, base - bh - valH, bw * 1.6, size, o.ink ?? t.ink, { face: t.bb, lines: 1, align: 'center', name: 'Bar value' }));
    out.push(T(c, cats[i] ?? '', bx - bw * 0.3, base + size * 0.4, bw * 1.6, size, o.mut ?? t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Bar label' }));
  });
  return out;
}
export function hbars(c: Ctx, t: Th, x: number, y: number, w: number, rows: [string, number][], o: { col?: string; size?: number; rowH?: number; track?: string; labelW?: number; fmt?: (v: number) => string; max?: number } = {}) {
  const u = c.u, size = o.size ?? 2.4 * u, rh = o.rowH ?? size * 2.8, lw = o.labelW ?? w * 0.32;
  const max = o.max ?? Math.max(...rows.map((r) => r[1]));
  const out: Obj[] = [];
  rows.forEach(([l, v], i) => {
    const yy = y + i * rh, bw = w - lw - size * 3.4;
    out.push(vmid(T(c, l, x, yy, lw - u, size, t.ink, { face: t.bf, lines: 1, name: 'Bar label' }), yy + rh / 2));
    out.push(c.rect(x + lw, yy + rh * 0.32, bw, rh * 0.36, o.track ?? t.line, 'Bar track', { radius: rh * 0.18 }));
    out.push(c.rect(x + lw, yy + rh * 0.32, Math.max(rh * 0.36, (bw * v) / max), rh * 0.36, o.col ?? t.acc, 'Bar', { radius: rh * 0.18 }));
    out.push(vmid(T(c, o.fmt ? o.fmt(v) : String(v), x + w - size * 3.2, yy, size * 3.2, size, t.ink, { face: t.bb, lines: 1, align: 'right', name: 'Bar value' }), yy + rh / 2));
  });
  return out;
}
export function lineChart(c: Ctx, x: number, y: number, w: number, h: number, vals: number[], col: string, o: { area?: boolean; dots?: boolean; sw?: number; dotFill?: string; min?: number } = {}) {
  const max = Math.max(...vals), min = o.min ?? Math.min(...vals) * 0.8;
  const pts = vals.map((v, i) => [(w * i) / (vals.length - 1), h - ((v - min) / (max - min || 1)) * h * 0.92] as Pt);
  const out: Obj[] = [];
  if (o.area !== false) out.push(c.path(x, y, w, h, pp([...pts, [w, h], [0, h]]), lin(180, withAlpha(col, 0.32), withAlpha(col, 0.02)), 'Chart area'));
  out.push(c.path(x, y, w, h, pts.map((p, i) => `${i ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`).join(''), { t: 'none' }, 'Chart line', { stroke: { c: col, w: o.sw ?? 0.45 * c.u, cap: 'round', join: 'round' } }));
  if (o.dots !== false) pts.forEach((p) => out.push(c.circle(x + p[0], y + p[1], 0.75 * c.u, o.dotFill ?? col, 'Chart dot', { stroke: { c: col, w: Math.max(2, 0.25 * c.u) } })));
  return { objs: out, pts: pts.map((p) => [x + p[0], y + p[1]] as Pt) };
}

/* ---------------- motion ---------------- */
const TR6 = ['dissolve', 'slide', 'push', 'zoom', 'wipe'];
export interface MotionOpt { tr?: string | string[]; cover?: number; ms?: number; head?: string; still?: RegExp; pulse?: RegExp; photo?: string }
/**
 * Choreographed entrances per page: page-covering layers and "Bg …" decoration stay still; headings enter first
 * (system preset), then everything else in reading bands (labels/body fade, numbers pop, bars rise, photos fade or
 * pan, cards rise). Everything settles by 45 % of the page; pages after the first get a 700 ms transition.
 */
export function motion6(c: Ctx, o: MotionOpt = {}) {
  const u = c.u;
  c.pages.forEach((p, pi) => {
    const D = pi === 0 ? o.cover ?? 5500 : o.ms ?? 7000;
    p.durationMs = D;
    if (pi > 0) p.transition = { type: Array.isArray(o.tr) ? o.tr[pi % o.tr.length]! : o.tr ?? TR6[pi % TR6.length]!, ms: 700 };
    const t0 = pi > 0 ? 450 : 200;
    const still = (ob: Obj) => (ob.w >= c.W * 0.92 && ob.h >= c.H * 0.92) || /^Bg\b/.test(ob.name ?? '') || !!(o.still && o.still.test(ob.name ?? ''));
    const movers = p.objects.filter((ob) => !still(ob));
    const isHead = (ob: Obj) => ob.type === 'text' && /Heading|Title|Statement/.test(ob.name ?? '');
    const band = (ob: Obj) => (isHead(ob) ? -1 : Math.round(ob.y / (10 * u)) * 100 + Math.round(ob.x / (14 * u)));
    const keys = [...new Set(movers.map(band))].sort((a, b) => a - b);
    const end = D * 0.45;
    const step = keys.length > 1 ? Math.min(240, (end - t0 - 800) / (keys.length - 1)) : 0;
    for (const ob of movers) {
      const nm = ob.name ?? '';
      const type = isHead(ob) ? (o.head ?? 'rise')
        : /Chart bar|^Bar$|Column/.test(nm) ? 'rise'
        : /Number|value|Gauge|Big figure/i.test(nm) ? 'pop'
        : ob.type === 'image' || /Frame|Photo/.test(nm) ? (o.photo ?? (pi % 2 ? 'pan-right' : 'fade'))
        : /Chart line|Rule|Connector|Arrow|Track/.test(nm) ? 'wipe'
        : /Card|Panel|Tile/.test(nm) ? 'rise'
        : /Icon|Badge|Dot|Chip/.test(nm) ? 'pop' : 'fade';
      const ms = type === 'pop' ? 550 : type === 'fade' ? 650 : 780;
      const i = keys.indexOf(band(ob));
      const emph = o.pulse && o.pulse.test(nm) ? loop('breathe', 2600) : undefined;
      an(ob, E(type, Math.max(0, Math.min(end - ms, t0 + i * step)), ms), emph);
    }
  });
  done(c);
}
