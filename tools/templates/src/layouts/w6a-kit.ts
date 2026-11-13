/**
 * W6-A helpers (premium / professional / modern Instagram + Facebook posts and carousels). NOT a layout module: never
 * spread into LAYOUTS. Re-uses the W5-O / W5-G kits read-only (geometry `geo/by`, motion `E/an/loop/done`, text stack)
 * and adds: a curated theme system (labels.th) richer than the shared palettes, type systems (labels.ty), texture and
 * gradient-mesh helpers, a brand lockup, carousel chrome and `end()` which keeps or strips motion (labels.anim).
 * Every theme, drawing and composition is original work for ShobFree Art.
 */
import type { Fill, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { E, an, done, T, F, withAlpha, contrast, rr, circ, poly, frame, push, type Pt } from './w5o-kit.ts';
import { stack, line1 } from './w5g-kit.ts';

export * from './w5o-kit.ts';
export { stack, line1 };

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
export const NONE: Fill = { t: 'none' };

/* ---------------- themes ---------------- */
export interface Theme {
  dark: boolean;
  bg: string; bg2: string; surface: string;
  ink: string; muted: string;
  accent: string; onAccent: string; accent2: string;
  line: string;
}
const th = (dark: boolean, bg: string, bg2: string, surface: string, ink: string, muted: string, accent: string, onAccent: string, accent2: string): Theme =>
  ({ dark, bg, bg2, surface, ink, muted, accent, onAccent, accent2, line: withAlpha(ink, dark ? 0.28 : 0.22) });

/** Curated themes. `pal` = nearest shared palette (for the template's palette swatches); words = colour search words. */
export const THEMES: Record<string, { t: Theme; pal: string; words: string[]; mood: string }> = {
  sand: { t: th(false, '#efe8dd', '#e5dccd', '#f8f4ee', '#23201c', '#5a5146', '#8a5634', '#ffffff', '#c9b79c'), pal: 'paper', words: ['beige', 'sand', 'brown'], mood: 'warm' },
  noir: { t: th(true, '#121212', '#1d1d1d', '#1f1f1f', '#f5f1ea', '#bdb6aa', '#c9a96a', '#121212', '#3a3a3a'), pal: 'lime', words: ['black', 'gold'], mood: 'luxurious' },
  sage: { t: th(false, '#e2e7da', '#d5dccb', '#f3f5ef', '#1d281d', '#465544', '#4c6847', '#ffffff', '#a9b89c'), pal: 'mint', words: ['sage green', 'olive'], mood: 'calm' },
  rose: { t: th(false, '#f4e4df', '#ecd5ce', '#fbf3f0', '#3a1f1d', '#6a4640', '#a3505a', '#ffffff', '#d9a7a0'), pal: 'blush', words: ['dusty rose', 'pink'], mood: 'soft' },
  navy: { t: th(true, '#0f1e33', '#162a46', '#1a2f4f', '#f4f1ea', '#b8c3d3', '#d6b26e', '#0f1e33', '#2f4a72'), pal: 'royal', words: ['navy', 'gold'], mood: 'premium' },
  cobalt: { t: th(true, '#1f3cff', '#2b46ff', '#3550ff', '#ffffff', '#dfe3ff', '#ffe14d', '#111111', '#7d8cff'), pal: 'sky', words: ['cobalt blue', 'yellow'], mood: 'bold' },
  swiss: { t: th(false, '#f2efe8', '#e8e4da', '#ffffff', '#111111', '#4a4a4a', '#d9301a', '#ffffff', '#111111'), pal: 'boishakh', words: ['cream', 'red', 'black'], mood: 'graphic' },
  clay: { t: th(true, '#a94c25', '#9a4320', '#b5582f', '#fff6ee', '#ffe9dc', '#f6e2c4', '#3b1a0c', '#7f3418'), pal: 'terracotta', words: ['terracotta', 'burnt orange'], mood: 'earthy' },
  forest: { t: th(true, '#1d3a2f', '#234536', '#264a3b', '#f3efe4', '#c2d2c5', '#e3b873', '#1d3a2f', '#3f6b57'), pal: 'forest', words: ['dark green', 'gold'], mood: 'natural' },
  lilac: { t: th(false, '#e9e4f5', '#ddd5ef', '#f7f5fc', '#261b3f', '#554873', '#6343c0', '#ffffff', '#c6b6ee'), pal: 'lavender', words: ['lilac', 'purple'], mood: 'dreamy' },
  peach: { t: th(false, '#fde3cf', '#fbd3b6', '#fff4ec', '#3a1d0e', '#6b3d24', '#b5421d', '#ffffff', '#f4a582'), pal: 'coral', words: ['peach', 'orange'], mood: 'friendly' },
  ice: { t: th(false, '#e8eef3', '#dbe4ec', '#f7f9fb', '#13212e', '#44576a', '#2b5d8a', '#ffffff', '#a9c1d6'), pal: 'sky', words: ['ice blue', 'grey blue'], mood: 'clean' },
  mocha: { t: th(true, '#3b2a22', '#47332a', '#4b372d', '#f6ece2', '#d6c3b3', '#e0a96d', '#2a1b14', '#6b4c3b'), pal: 'terracotta', words: ['brown', 'mocha', 'caramel'], mood: 'cosy' },
  acid: { t: th(true, '#0d0d0d', '#171717', '#1a1a1a', '#f2f2f2', '#ababab', '#c6ff3d', '#0d0d0d', '#7a5cff'), pal: 'lime', words: ['black', 'lime green'], mood: 'energetic' },
  electric: { t: th(true, '#2a0f5c', '#6a1270', '#3a1873', '#ffffff', '#f1dcff', '#ffd23f', '#2a0f5c', '#ff4fa3'), pal: 'dusk', words: ['purple', 'magenta', 'yellow'], mood: 'vibrant' },
  white: { t: th(false, '#ffffff', '#f3f3f1', '#f5f5f3', '#111111', '#545454', '#111111', '#ffffff', '#e6e1d6'), pal: 'mono', words: ['white', 'black and white'], mood: 'minimal' },
  teal: { t: th(true, '#0e3b3f', '#124a4f', '#15494d', '#eef6f4', '#acccc7', '#f2a65a', '#0e3b3f', '#2f6d70'), pal: 'ocean', words: ['teal', 'dark teal', 'orange'], mood: 'refined' },
  butter: { t: th(false, '#f7e9b7', '#f2df9c', '#fdf7e3', '#2b2410', '#5a4f27', '#1e4d3b', '#ffffff', '#e2c25c'), pal: 'sunshine', words: ['butter yellow', 'green'], mood: 'sunny' },
  wine: { t: th(true, '#4a1424', '#5a1a2d', '#5c1c2f', '#fbeee8', '#e6c3c8', '#e7c38f', '#4a1424', '#7a2b40'), pal: 'crimson', words: ['burgundy', 'wine', 'gold'], mood: 'rich' },
  stone: { t: th(false, '#dcd8d0', '#cfcac0', '#eeece7', '#1c1b19', '#47443e', '#1c1b19', '#ffffff', '#9c968a'), pal: 'stone', words: ['stone grey', 'neutral'], mood: 'understated' },
  pastel: { t: th(false, '#dff3ea', '#f6e3f0', '#ffffff', '#16302a', '#3f5a52', '#0f7a5c', '#ffffff', '#f4b7d6'), pal: 'mint', words: ['pastel', 'mint', 'pink'], mood: 'fresh' },
  chrome: { t: th(false, '#d7dde9', '#efd9ef', '#f6f4fb', '#1b1530', '#433a60', '#5323d1', '#ffffff', '#ff7ad9'), pal: 'lavender', words: ['silver', 'lilac', 'pink'], mood: 'futuristic' },
  corp: { t: th(false, '#ffffff', '#f1f4f9', '#f1f4f9', '#0d1b2a', '#46566a', '#0a55e8', '#ffffff', '#dbe6ff'), pal: 'sky', words: ['blue', 'white'], mood: 'trustworthy' },
  graphite: { t: th(true, '#1e2530', '#262e3b', '#2a3340', '#f1f4f8', '#adb7c6', '#4fd1c5', '#10171f', '#3a4656'), pal: 'midnight', words: ['graphite', 'charcoal', 'aqua'], mood: 'professional' },
  tangerine: { t: th(false, '#ff5a1f', '#ff6a33', '#ffd9c7', '#160a04', '#3a1405', '#160a04', '#ff5a1f', '#ffd0b8'), pal: 'coral', words: ['orange', 'tangerine', 'black'], mood: 'loud' },
  olive: { t: th(true, '#4e5232', '#585c39', '#5d623d', '#f7f3e3', '#dcdcc4', '#f0c66b', '#2c2e17', '#767b4f'), pal: 'forest', words: ['olive', 'khaki', 'mustard'], mood: 'earthy' },
  ivory: { t: th(false, '#faf6ee', '#f2ead9', '#ffffff', '#1f2a3d', '#4c566a', '#7d5c22', '#ffffff', '#d8c49a'), pal: 'ivory', words: ['ivory', 'navy', 'gold'], mood: 'elegant' },
  berry: { t: th(true, '#2b0f2a', '#3c1539', '#41183d', '#fff1f8', '#e9c6dc', '#ff8fc4', '#2b0f2a', '#7d2f6f'), pal: 'candy', words: ['plum', 'berry', 'pink'], mood: 'glamorous' },
  sky: { t: th(false, '#dbeafe', '#c7dcfb', '#f3f8ff', '#0b2545', '#33506e', '#1747c8', '#ffffff', '#93b7f3'), pal: 'sky', words: ['sky blue', 'blue'], mood: 'optimistic' },
  mint: { t: th(false, '#d4f1e4', '#c1e9d6', '#f2fbf6', '#0b3327', '#355a4d', '#0a7654', '#ffffff', '#86d7b2'), pal: 'mint', words: ['mint', 'green'], mood: 'fresh' },
};
export function theme(c: Ctx, k: Copy): Theme {
  const id = k.labels?.th;
  if (id && THEMES[id]) return THEMES[id]!.t;
  const p = c.pal;
  return th(p.dark, p.bg, p.bg2, p.surface, p.ink, p.muted, p.accent, p.onAccent, p.accent2);
}

/* ---------------- type systems ---------------- */
export interface Type { h: Face; b: Face; l: Face; i: Face; s: Face; pair: string; word: string }
const ty = (h: Face, b: Face, l: Face, i: Face, s: Face, pair: string, word: string): Type => ({ h, b, l, i, s, pair, word });
const lab = (font: string, weight: number, ls = 0.2): Face => ({ font, weight, ls, upper: true, lineH: 1.3 });
export const TYPES: Record<string, Type> = {
  bodoni: ty(F('bodoni-moda', 500, { lineH: 1.02 }), F('manrope', 400, { lineH: 1.5 }), lab('manrope', 700, 0.24), F('bodoni-moda', 400, { italic: true, lineH: 1.04 }), F('allura', 400, { lineH: 1.1, scale: 1.3 }), 'playfair-lato', 'didone serif'),
  corm: ty(F('cormorant-garamond', 500, { lineH: 1.0, scale: 1.12 }), F('jost', 400, { lineH: 1.5 }), lab('jost', 500, 0.28), F('cormorant-garamond', 500, { italic: true, lineH: 1.02, scale: 1.12 }), F('parisienne', 400, { lineH: 1.15, scale: 1.25 }), 'cormorant-vibes', 'classic serif'),
  dm: ty(F('dm-serif-display', 400, { lineH: 1.04 }), F('dm-sans', 400, { lineH: 1.5 }), lab('dm-sans', 700, 0.18), F('dm-serif-display', 400, { italic: true, lineH: 1.04 }), F('sacramento', 400, { lineH: 1.1, scale: 1.4 }), 'dmserif-dmsans', 'editorial serif'),
  prata: ty(F('prata', 400, { lineH: 1.1 }), F('figtree', 400, { lineH: 1.5 }), lab('figtree', 700, 0.22), F('playfair-display', 400, { italic: true, lineH: 1.08 }), F('alex-brush', 400, { lineH: 1.1, scale: 1.35 }), 'playfair-lato', 'refined serif'),
  spectral: ty(F('spectral', 500, { lineH: 1.08 }), F('public-sans', 400, { lineH: 1.5 }), lab('public-sans', 700, 0.18), F('spectral', 400, { italic: true, lineH: 1.1 }), F('tangerine', 700, { lineH: 1.0, scale: 1.6 }), 'notoserif-playfair', 'literary serif'),
  yeseva: ty(F('yeseva-one', 400, { lineH: 1.06 }), F('karla', 400, { lineH: 1.5 }), lab('karla', 700, 0.2), F('playfair-display', 400, { italic: true, lineH: 1.08 }), F('allura', 400, { lineH: 1.1, scale: 1.3 }), 'playfair-lato', 'display serif'),
  grotesk: ty(F('space-grotesk', 700, { lineH: 1.02, ls: -0.02 }), F('ibm-plex-sans', 400, { lineH: 1.5 }), lab('ibm-plex-mono', 500, 0.1), F('space-grotesk', 400, { lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'grotesk-plex', 'tech grotesk'),
  manrope: ty(F('manrope', 800, { lineH: 1.04, ls: -0.02 }), F('manrope', 400, { lineH: 1.5 }), lab('manrope', 700, 0.16), F('manrope', 500, { lineH: 1.2 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'jakarta-jakarta', 'clean sans'),
  jakarta: ty(F('plus-jakarta-sans', 800, { lineH: 1.04, ls: -0.02 }), F('inter', 400, { lineH: 1.5 }), lab('inter', 700, 0.14), F('plus-jakarta-sans', 500, { italic: true, lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'jakarta-jakarta', 'geometric sans'),
  inter: ty(F('inter', 900, { lineH: 0.96, ls: -0.04 }), F('inter', 400, { lineH: 1.5 }), lab('inter', 700, 0.12), F('inter', 500, { italic: true, lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'poppins-dmsans', 'swiss sans'),
  archivo: ty(F('archivo', 900, { lineH: 0.94, ls: -0.03 }), F('archivo', 400, { lineH: 1.5 }), lab('dm-mono', 500, 0.08), F('archivo', 500, { italic: true, lineH: 1.1 }), F('permanent-marker', 400, { lineH: 1.05 }), 'grotesk-plex', 'bold grotesk'),
  sora: ty(F('sora', 800, { lineH: 1.02, ls: -0.03 }), F('be-vietnam-pro', 400, { lineH: 1.5 }), lab('be-vietnam-pro', 700, 0.16), F('sora', 400, { lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'jakarta-jakarta', 'modern sans'),
  urban: ty(F('urbanist', 900, { lineH: 0.96, ls: -0.03 }), F('urbanist', 500, { lineH: 1.45 }), lab('urbanist', 800, 0.18), F('urbanist', 500, { italic: true, lineH: 1.1 }), F('yellowtail', 400, { lineH: 1.15, scale: 1.15 }), 'montserrat-opensans', 'modern sans'),
  redhat: ty(F('red-hat-display', 900, { lineH: 0.98, ls: -0.03 }), F('red-hat-display', 400, { lineH: 1.5 }), lab('red-hat-display', 700, 0.18), F('red-hat-display', 500, { italic: true, lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'montserrat-opensans', 'bold sans'),
  mono: ty(F('space-mono', 700, { lineH: 1.08, ls: -0.02 }), F('space-grotesk', 400, { lineH: 1.45 }), lab('space-mono', 700, 0.08), F('space-mono', 400, { italic: true, lineH: 1.2 }), F('permanent-marker', 400, { lineH: 1.05 }), 'grotesk-plex', 'monospace'),
  cond: ty(F('barlow-condensed', 800, { lineH: 0.9, scale: 1.12 }), F('barlow', 400, { lineH: 1.5 }), lab('barlow', 700, 0.16), F('barlow', 500, { italic: true, lineH: 1.1 }), F('kaushan-script', 400, { lineH: 1.15 }), 'oswald-sourcesans', 'condensed sans'),
  outfit: ty(F('outfit', 800, { lineH: 0.98, ls: -0.03 }), F('outfit', 400, { lineH: 1.5 }), lab('outfit', 700, 0.16), F('outfit', 400, { lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'poppins-dmsans', 'rounded geometric'),
  lexend: ty(F('lexend', 900, { lineH: 1.0, ls: -0.03 }), F('lexend', 400, { lineH: 1.5 }), lab('lexend', 700, 0.14), F('lexend', 500, { lineH: 1.1 }), F('yellowtail', 400, { lineH: 1.15, scale: 1.15 }), 'jakarta-jakarta', 'y2k sans'),
  abril: ty(F('abril-fatface', 400, { lineH: 1.02 }), F('work-sans', 400, { lineH: 1.5 }), lab('work-sans', 700, 0.18), F('playfair-display', 400, { italic: true, lineH: 1.08 }), F('pacifico', 400, { lineH: 1.25 }), 'alfa-worksans', 'fat face serif'),
  vollkorn: ty(F('vollkorn', 700, { lineH: 1.06 }), F('source-sans-3', 400, { lineH: 1.5 }), lab('source-sans-3', 700, 0.16), F('vollkorn', 400, { italic: true, lineH: 1.1 }), F('dancing-script', 700, { lineH: 1.1 }), 'notoserif-playfair', 'book serif'),
  libre: ty(F('libre-franklin', 900, { lineH: 0.98, ls: -0.02 }), F('libre-franklin', 400, { lineH: 1.5 }), lab('libre-franklin', 700, 0.16), F('libre-baskerville', 400, { italic: true, lineH: 1.2 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'oswald-sourcesans', 'newsy sans'),
  fraunces: ty(F('crimson-text', 700, { lineH: 1.02 }), F('nunito-sans', 400, { lineH: 1.5 }), lab('nunito-sans', 800, 0.18), F('crimson-text', 400, { italic: true, lineH: 1.04 }), F('homemade-apple', 400, { lineH: 1.4, scale: 0.9 }), 'notoserif-playfair', 'old style serif'),
};
export function types(k: Copy): Type { return TYPES[k.labels?.ty ?? ''] ?? TYPES.manrope!; }

/** Resolved style for a layout: theme colours, faces, format geometry flags. */
export interface St { t: Theme; y: Type; anim: boolean }
export function sty(c: Ctx, k: Copy): St { return { t: theme(c, k), y: types(k), anim: k.labels?.anim === '1' }; }

/* ---------------- colour helpers ---------------- */
/** Text colour on a fill: preferred if it reaches min contrast, else whichever of light / dark ink is better. */
export function on(bg: string, pref: string, min = 4.5, light = '#ffffff', dark = '#141210'): string {
  if (contrast(pref, bg) >= min) return pref;
  return contrast(light, bg) >= contrast(dark, bg) ? light : dark;
}
/** Two-stop linear background. */
export const grad = (a: string, b: string, angle = 160): Fill => ({ t: 'linear', angle, stops: [{ o: 0, c: a }, { o: 1, c: b }] });

/* ---------------- texture + art ---------------- */
/** Fine paper grain: many tiny dots (one path) at low opacity over the whole page. */
export function grain(c: Ctx, col: string, n = 900, a = 0.07, box = { x: 0, y: 0, w: c.W, h: c.H }): ShapeObj {
  let d = '';
  for (let i = 0; i < n; i++) d += circ(c.r() * box.w, c.r() * box.h, (0.05 + c.r() * 0.12) * c.u);
  return c.path(box.x, box.y, box.w, box.h, d, withAlpha(col, a), 'Grain texture');
}
/** Gradient mesh: soft radial blobs layered on the page background. */
export function mesh(c: Ctx, cols: string[], spots: [number, number, number][] = [[0.15, 0.2, 0.75], [0.85, 0.3, 0.7], [0.5, 0.95, 0.8], [0.9, 0.9, 0.5]]): ShapeObj[] {
  return spots.map(([x, y, r], i) => {
    const col = cols[i % cols.length]!;
    const R = r * Math.max(c.W, c.H);
    return c.ellipse(x * c.W - R, y * c.H - R, 2 * R, 2 * R, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(col, 0.95) }, { o: 0.55, c: withAlpha(col, 0.35) }, { o: 1, c: withAlpha(col, 0) }] }, `Mesh glow ${i + 1}`);
  });
}
/** Hairline rule. */
export const hair = (c: Ctx, x: number, y: number, w: number, col: string, name = 'Rule', t = 0.16) => c.rect(x, y, w, Math.max(1.5, t * c.u), col, name);
/** Vertical hairline. */
export const vhair = (c: Ctx, x: number, y: number, h: number, col: string, name = 'Rule', t = 0.16) => c.rect(x, y, Math.max(1.5, t * c.u), h, col, name);
/** Unit-space (0..1) arch mask path. */
export const ARCH = 'M0 1V.5A.5 .5 0 0 1 1 .5V1Z';
/** Unit-space rounded-top tab (soft arch) mask. */
export const TAB = 'M0 1V.18Q0 0 .18 0H.82Q1 0 1 .18V1Z';
/** Line-art leaf sprig (stem + paired leaves), w x h box, pointing up. */
export function sprig(w: number, h: number, n = 6): string {
  let d = rr(w / 2 - w * 0.012, h * 0.08, w * 0.024, h * 0.92, w * 0.01);
  for (let i = 0; i < n; i++) {
    const y = h * (0.14 + (i / n) * 0.74), s = h * (0.16 - i * 0.008);
    for (const side of [-1, 1]) {
      const bx = w / 2, tip: Pt = [bx + side * s * 0.95, y - s * 0.55];
      d += `M${n1(bx)} ${n1(y)}Q${n1(bx + side * s * 0.15)} ${n1(y - s * 0.6)} ${n1(tip[0])} ${n1(tip[1])}Q${n1(bx + side * s * 0.75)} ${n1(y + s * 0.02)} ${n1(bx)} ${n1(y)}Z`;
    }
  }
  d += `M${n1(w / 2)} 0Q${n1(w / 2 + h * 0.06)} ${n1(h * 0.06)} ${n1(w / 2)} ${n1(h * 0.14)}Q${n1(w / 2 - h * 0.06)} ${n1(h * 0.06)} ${n1(w / 2)} 0Z`;
  return d;
}
/** Sparkle (four-point star) path in an s box. */
export function spark(s: number, k = 0.14): string {
  const c0 = s / 2, a = s * k;
  return `M${n1(c0)} 0Q${n1(c0 + a * 0.35)} ${n1(c0 - a * 0.35)} ${n1(s)} ${n1(c0)}Q${n1(c0 + a * 0.35)} ${n1(c0 + a * 0.35)} ${n1(c0)} ${n1(s)}Q${n1(c0 - a * 0.35)} ${n1(c0 + a * 0.35)} 0 ${n1(c0)}Q${n1(c0 - a * 0.35)} ${n1(c0 - a * 0.35)} ${n1(c0)} 0Z`;
}
/** Concentric rings path (outlines of thickness t) centred in a D box. */
export function orbit(D: number, n: number, t: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const r = D / 2 - (i * (D / 2)) / n;
    d += circ(D / 2, D / 2, r) + `M${n1(D / 2 - r + t)} ${n1(D / 2)}A${n1(r - t)} ${n1(r - t)} 0 1 0 ${n1(D / 2 + r - t)} ${n1(D / 2)}A${n1(r - t)} ${n1(r - t)} 0 1 0 ${n1(D / 2 - r + t)} ${n1(D / 2)}Z`;
  }
  return d;
}
/** Regular star / burst polygon path for a price seal. */
export function seal(D: number, n = 24, k = 0.9): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = (i % 2 ? k : 1) * D / 2;
    pts.push([D / 2 + Math.cos(a) * r, D / 2 + Math.sin(a) * r]);
  }
  return poly(pts);
}

/* ---------------- text ---------------- */
export interface TOpt { x: number; y: number; w: number; size: number; face: Face; color: string; name: string; align?: TextObj['align']; lines?: number; maxH?: number; ls?: number; extra?: Partial<TextObj> }
/** Text in u units with a face (null when s is empty). */
export function tt(c: Ctx, s: string | undefined | null, o: TOpt): TextObj | null {
  if (!s) return null;
  return T(c, s, { x: o.x, y: o.y, w: o.w, size: o.size * c.u, face: o.face, color: o.color, name: o.name, align: o.align ?? 'left', maxLines: o.lines ?? 3, ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.extra ? { extra: o.extra } : {}) });
}
/** Brand lockup: small monogram disc + wordmark. Returns objects (left anchored at x, or right when align = right). */
export function lockup(c: Ctx, brand: string | undefined, x: number, y: number, col: string, s: St, o: { size?: number; align?: 'left' | 'right' | 'center'; disc?: string; name?: string } = {}): Obj[] {
  if (!brand) return [];
  const u = c.u, size = o.size ?? 2.5;
  const D = size * 1.9 * u;
  const t = T(c, brand, { x: 0, y: 0, w: c.W * 0.6, size: size * u, face: s.y.l, color: col, name: o.name ?? 'Brand', maxLines: 1 });
  c.hug(t);
  const total = D + 1.2 * u + t.w;
  const x0 = o.align === 'right' ? x - total : o.align === 'center' ? x - total / 2 : x;
  const disc = c.ellipse(x0, y, D, D, NONE, 'Brand mark', { stroke: { c: o.disc ?? col, w: Math.max(2, 0.22 * u) } });
  const ini = T(c, brand.replace(/[^A-Za-z]/g, '').slice(0, 1).toUpperCase() || 'A', { x: x0, y: 0, w: D, size: size * 0.95 * u, face: s.y.h, color: o.disc ?? col, name: 'Brand initial', align: 'center', maxLines: 1 });
  ini.y = Math.round((y + (D - ini.h) / 2) * 100) / 100;
  t.x = Math.round((x0 + D + 1.2 * u) * 100) / 100;
  t.y = Math.round((y + (D - t.h) / 2) * 100) / 100;
  c.front(t);
  return [disc, ini, t];
}
/** Kicker + headline + sub (+ optional note) block fitted into [y0, y1]. Animated (headline rise, rest fade). */
export function block(c: Ctx, s: St, k: { kicker?: string; head?: string; sub?: string; note?: string }, o: { x: number; w: number; y0: number; y1: number; align?: TextObj['align']; anchor?: 'top' | 'middle' | 'bottom'; hs: number; ss?: number; ks?: number; hFace?: Face; bg?: string; kColor?: string; hColor?: string; sColor?: string; lines?: number; delay?: number; gap?: number; italicHead?: boolean }) {
  const d = o.delay ?? 200;
  return stack(c, o.x, o.w, o.y0, o.y1, [
    { s: k.kicker, size: o.ks ?? 2.6, face: s.y.l, color: o.kColor ?? ak(s, o.bg), name: 'Kicker', lines: 2, gap: 2.2, enter: 'fade', delay: d, min: 1 },
    { s: k.head, size: o.hs, face: o.hFace ?? (o.italicHead ? s.y.i : s.y.h), color: o.hColor ?? s.t.ink, name: 'Headline', lines: o.lines ?? 4, gap: o.gap ?? 2.4, enter: 'rise', delay: d + 250 },
    { s: k.sub, size: o.ss ?? 3, face: s.y.b, color: o.sColor ?? s.t.muted, name: 'Subheading', lines: 4, gap: 2, enter: 'fade', delay: d + 700, min: 0.8 },
    { s: k.note, size: 2.4, face: s.y.l, color: o.sColor ?? s.t.muted, name: 'Note', lines: 2, enter: 'fade', delay: d + 1000, min: 1 },
  ], { align: o.align ?? 'left', anchor: o.anchor ?? 'top', animate: true });
}
/** Button: rounded rect + label (pop), fill or outline. */
export function btn(c: Ctx, s: St, label: string | undefined, x: number, y: number, o: { bg?: string; color?: string; anchor?: 'left' | 'center' | 'right'; outline?: boolean; size?: number; delay?: number; radius?: number } = {}): Obj[] {
  if (!label) return [];
  const u = c.u, size = o.size ?? 2.5;
  const bg = o.bg ?? s.t.accent;
  const col = o.color ?? (o.outline ? bg : on(bg, s.t.onAccent));
  const t = T(c, label, { x: 0, y: 0, w: c.W * 0.8, size: size * u, face: s.y.l, color: col, name: 'Button text', align: 'center', maxLines: 1 });
  c.hug(t);
  const padX = size * 1.3 * u, padY = size * 0.75 * u;
  const w = t.w + padX * 2, h = t.h + padY * 2;
  const x0 = o.anchor === 'center' ? x - w / 2 : o.anchor === 'right' ? x - w : x;
  const r = c.rect(x0, y, w, h, o.outline ? NONE : bg, 'Button', { radius: o.radius ?? h / 2, ...(o.outline ? { stroke: { c: bg, w: Math.max(2, 0.22 * u) } } : {}) });
  t.x = Math.round((x0 + padX) * 100) / 100;
  t.y = Math.round((y + padY) * 100) / 100;
  c.front(t);
  return an([r, t], E('pop', o.delay ?? 1500, 550));
}

/* ---------------- motion ---------------- */
/**
 * Finish a layout. Animated (labels.anim = '1'): every page gets a duration (+ a transition from page 2 when `tr`),
 * at least 55 % of top-level objects move (small still objects get a quick fade), 50 % rule via `done()`.
 * Static: all motion is removed.
 */
export function end(c: Ctx, k: Copy, ms = 7000, tr?: { type: string; ms: number }) {
  if (k.labels?.anim !== '1') {
    for (const p of c.pages) { delete p.durationMs; delete p.transition; for (const o of p.objects) delete o.anim; }
    return;
  }
  c.pages.forEach((p, i) => {
    p.durationMs = ms;
    if (tr && i > 0) p.transition = { ...tr }; else delete p.transition;
    const objs = p.objects;
    const need = Math.ceil(objs.length * 0.55);
    let have = objs.filter((o) => o.anim).length;
    if (have < need) {
      const area = (o: Obj) => o.w * o.h;
      const rest = objs.filter((o) => !o.anim && area(o) < c.W * c.H * 0.6).sort((a, b) => area(a) - area(b));
      for (const o of rest) { if (have >= need) break; o.anim = { enter: E('fade', 0, 500) }; have++; }
    }
  });
  done(c);
}

/* ---------------- carousel chrome ---------------- */
/** Slide counter "02 / 07" + progress hairline at the top; swipe cue on the right when not last. */
export function chrome6(c: Ctx, s: St, i: number, n: number, o: { col?: string; brand?: string; y?: number; arrow?: boolean } = {}) {
  const u = c.u, M = 6 * u, col = o.col ?? s.t.muted;
  const y = o.y ?? M;
  const num = T(c, `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`, { x: c.W - M - 24 * u, y, w: 24 * u, size: 2.3 * u, face: s.y.l, color: col, name: 'Slide number', align: 'right', maxLines: 1 });
  if (o.brand) T(c, o.brand, { x: M, y, w: c.W * 0.5, size: 2.3 * u, face: s.y.l, color: col, name: 'Brand', maxLines: 1 });
  const bw = c.W - 2 * M, by0 = y + num.h + 1.6 * u;
  c.rect(M, by0, bw, Math.max(2, 0.2 * u), withAlpha(col, 0.3), 'Progress track');
  c.rect(M, by0, (bw * (i + 1)) / n, Math.max(2, 0.2 * u), col, 'Progress');
  return by0 + 2 * u;
}
/** Small "swipe" arrow cue at bottom right. */
export function swipe6(c: Ctx, s: St, label: string, col: string, y?: number) {
  const u = c.u, M = 6 * u;
  const t = T(c, label, { x: c.W - M - 40 * u, y: y ?? c.H - M - 3 * u, w: 34 * u, size: 2.3 * u, face: s.y.l, color: col, name: 'Swipe cue', align: 'right', maxLines: 1 });
  const ar = c.path(c.W - M - 4.5 * u, t.y + t.h / 2 - 1.2 * u, 4.5 * u, 2.4 * u, `M0 ${n1(1.05 * u)}H${n1(3.3 * u)}V0L${n1(4.5 * u)} ${n1(1.2 * u)}L${n1(3.3 * u)} ${n1(2.4 * u)}V${n1(1.35 * u)}H0Z`, col, 'Swipe arrow');
  return [t, ar];
}

/** Photo hint i from labels.ph (comma list; falls back to the first, then to the template tags). */
export function ph(k: Copy, i = 0): string | undefined {
  const l = k.labels?.ph?.split(',').map((x) => x.trim()).filter(Boolean);
  if (!l?.length) return undefined;
  return l[i] ?? l[0];
}
/** Photo (or drop-in frame) with an optional custom unit-space mask. */
export function pic(c: Ctx, k: Copy, i: number, x: number, y: number, w: number, h: number, o: { mask?: string; frame?: string; radius?: number; name?: string; shadow?: boolean; stroke?: { c: string; w: number } } = {}): Obj {
  const shape = o.frame ?? 'rect';
  const obj = frame(c, x, y, w, h, shape, ph(k, i), { ...(o.radius ? { radius: o.radius } : {}), ...(o.name ? { name: o.name } : {}), ...(o.shadow ? { shadow: true } : {}), ...(o.stroke ? { stroke: o.stroke } : {}) });
  if (o.mask) obj.mask = { d: o.mask };
  if (o.radius && obj.type === 'image') (obj as { radius?: number }).radius = Math.round(o.radius);
  return obj;
}
/** Box-space arch (circular top) path. */
export const archD = (w: number, h: number) => `M0 ${n1(h)}V${n1(w / 2)}A${n1(w / 2)} ${n1(w / 2)} 0 0 1 ${n1(w)} ${n1(w / 2)}V${n1(h)}Z`;
/** Unit-space arch mask with a circular top for a w x h box. */
export const archM = (w: number, h: number) => { const ry = Math.round(((w / 2) / h) * 1000) / 1000; return `M0 1V${ry}A.5 ${ry} 0 0 1 1 ${ry}V1Z`; };

/** Accent pushed to small-text contrast (4.5) on bg (default theme bg). */
export const ak = (s: St, bg?: string, min = 4.5) => push(s.t.accent, bg ?? s.t.bg, min);
