/**
 * W6-H helpers (invitations, wedding suites, save the dates, greeting cards). NOT a layout module: never spread into
 * LAYOUTS. Re-uses the W6-A kit read-only (text block, buttons, grain, motion `end()`, drop-in frames) and adds an
 * occasion design system: stationery themes (labels.th) with foil / wash / leaf colours, type systems (labels.ty) with
 * script + numeral faces, and original vector art (botanicals, paper edges, seals, ribbons, frames, party props).
 * Every theme, drawing and composition is original work for ShobFree Art.
 */
import type { Fill, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { F, T, an as an0, E, withAlpha, mix, contrast, circ, circH, poly, rr, push, type Pt } from './w6a-kit.ts';

export * from './w6a-kit.ts';

export const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
type AnimArgs = Parameters<typeof an0> extends [unknown, ...infer R] ? R : never;
/** Animate one object or a list (nulls skipped). Returns the input. */
export function an<X extends Obj | (Obj | null | undefined)[] | null | undefined>(o: X, ...a: AnimArgs): X {
  if (Array.isArray(o)) an0(o.filter((x): x is Obj => !!x), ...a);
  else if (o) an0(o as Obj, ...a);
  return o;
}


/* ---------------- themes ---------------- */
export interface HTheme {
  dark: boolean;
  bg: string; bg2: string; surface: string;
  ink: string; muted: string;
  accent: string; onAccent: string; accent2: string;
  line: string;
  /** metallic foil stops (dark, light, dark) */ foil: [string, string, string];
  /** watercolour wash colours */ wash: string[];
  /** botanical line / leaf colour */ leaf: string;
}
const th = (dark: boolean, bg: string, bg2: string, surface: string, ink: string, muted: string, accent: string, onAccent: string, accent2: string, foil: [string, string, string], wash: string[], leaf: string): HTheme =>
  ({ dark, bg, bg2, surface, ink, muted, accent, onAccent, accent2, line: withAlpha(ink, dark ? 0.3 : 0.22), foil, wash, leaf });
const GOLD: [string, string, string] = ['#9c7a3c', '#ecd9a4', '#a5803f'];
const ROSE: [string, string, string] = ['#a8706a', '#f2cfc4', '#9c625c'];
const SILVER: [string, string, string] = ['#7d8590', '#eef1f4', '#7a828c'];
const COPPER: [string, string, string] = ['#9a5a34', '#f0c29a', '#8e4f2b'];

/** Stationery themes. `pal` = nearest shared palette id (palette swatches); words = colour search words. */
export const THEMES: Record<string, { t: HTheme; pal: string; words: string[]; mood: string }> = {
  blush: { t: th(false, '#f7ece8', '#f0dcd5', '#fffaf8', '#3b2326', '#6b484c', '#9c4c58', '#ffffff', '#e3b7ae', ROSE, ['#f0c3bb', '#ead6cc', '#d6dfcb', '#f6d9cf'], '#7f9274'), pal: 'blush', words: ['blush pink', 'rose', 'pink'], mood: 'romantic' },
  champagne: { t: th(false, '#f6f0e4', '#ece2cf', '#fffcf5', '#2e2a22', '#5d5444', '#86642a', '#ffffff', '#d9c49b', GOLD, ['#ecdcb9', '#f3e6cf', '#e1d3b8', '#f1e1c9'], '#8b8a62'), pal: 'ivory', words: ['champagne', 'cream', 'gold'], mood: 'elegant' },
  sage: { t: th(false, '#eef1e8', '#dfe5d6', '#fbfcf8', '#22301f', '#4a5946', '#55704d', '#ffffff', '#b9c8ad', GOLD, ['#cad7bd', '#dfe7d4', '#e8e2cf', '#c3d2c4'], '#5f7a56'), pal: 'mint', words: ['sage green', 'green', 'botanical'], mood: 'calm' },
  dusty: { t: th(false, '#eaf0f4', '#d7e2ea', '#fafcfd', '#1c2c3c', '#45596b', '#46678a', '#ffffff', '#a9bfd2', SILVER, ['#c9d8e6', '#dce5ee', '#e7e3ea', '#cfdde0'], '#6c8291'), pal: 'sky', words: ['dusty blue', 'blue', 'grey blue'], mood: 'serene' },
  terra: { t: th(false, '#f4e7dc', '#ebd3c1', '#fdf8f3', '#3a1f14', '#694232', '#a84e2c', '#ffffff', '#e3a07e', COPPER, ['#eebfa2', '#f2d7c4', '#e7cbb0', '#d9b79c'], '#8c7a52'), pal: 'terracotta', words: ['terracotta', 'rust', 'burnt orange'], mood: 'earthy' },
  lavender: { t: th(false, '#f0ecf6', '#e2daf0', '#fcfbfe', '#2a2140', '#564b6d', '#6a5599', '#ffffff', '#c9b9e6', SILVER, ['#d8cdee', '#e8e0f3', '#e2d9e9', '#d3dbee'], '#7b8a6e'), pal: 'lavender', words: ['lavender', 'lilac', 'purple'], mood: 'dreamy' },
  ivory: { t: th(false, '#fbf8f1', '#f1ebdd', '#ffffff', '#1f2433', '#4f5568', '#2f3b5c', '#ffffff', '#cdb88e', GOLD, ['#ece3cf', '#e4e7ee', '#efe6d8', '#e6dccb'], '#7b8466'), pal: 'ivory', words: ['ivory', 'navy', 'gold'], mood: 'classic' },
  linen: { t: th(false, '#ece6dc', '#e0d7c8', '#f9f6f0', '#2b2721', '#59514a', '#6f604c', '#ffffff', '#c8baa4', GOLD, ['#ddd2c0', '#e8e0d2', '#d6cdbd', '#e2d8c6'], '#7a7458'), pal: 'paper', words: ['linen', 'beige', 'neutral'], mood: 'natural' },
  citrus: { t: th(false, '#fdf6e3', '#fbe7b4', '#fffdf6', '#2f2a12', '#5c532f', '#b8501a', '#ffffff', '#f2c14e', GOLD, ['#fbe0a0', '#f9d2b0', '#e6ecc0', '#fde7c1'], '#5f7d3a'), pal: 'sunshine', words: ['lemon yellow', 'orange', 'citrus'], mood: 'sunny' },
  mint: { t: th(false, '#e8f5ef', '#d3ece0', '#f8fcfa', '#123327', '#3f5c50', '#1d7656', '#ffffff', '#8fd3b4', SILVER, ['#c3e8d6', '#dcefe5', '#e5f0d8', '#cde6e5'], '#3f7a5c'), pal: 'mint', words: ['mint', 'green', 'fresh'], mood: 'fresh' },
  peach: { t: th(false, '#fde8dc', '#fbd5c1', '#fff7f2', '#3a1d10', '#6a4030', '#b6482a', '#ffffff', '#f6b392', COPPER, ['#f9c9b0', '#fbddcc', '#f3d6c2', '#f7e2c8'], '#7f8a5c'), pal: 'coral', words: ['peach', 'coral', 'apricot'], mood: 'warm' },
  sky: { t: th(false, '#e6f1fb', '#cfe3f6', '#f7fbff', '#10274a', '#3a5272', '#2058c0', '#ffffff', '#ffd34d', SILVER, ['#c4dcf4', '#dde9f7', '#fbe8b0', '#d5e7f0'], '#4b7a8a'), pal: 'sky', words: ['sky blue', 'blue', 'yellow'], mood: 'cheerful' },
  candy: { t: th(false, '#ffe9f1', '#ffd3e3', '#fff8fb', '#3d1028', '#6b3a55', '#c42a63', '#ffffff', '#8fd3ff', ROSE, ['#ffc9dc', '#ffe0ea', '#cdeaff', '#fff0c4'], '#6d9a7c'), pal: 'candy', words: ['bubblegum pink', 'pink', 'baby blue'], mood: 'playful' },
  butter: { t: th(false, '#fbf3cf', '#f6e7a6', '#fffbea', '#2c2a10', '#585433', '#3d6b3a', '#ffffff', '#e8c55a', GOLD, ['#f6e3a0', '#eef0c8', '#f8ecc2', '#e3ecc0'], '#4f7a3e'), pal: 'sunshine', words: ['butter yellow', 'yellow', 'green'], mood: 'sunny' },
  paper: { t: th(false, '#ffffff', '#f3f1ec', '#f6f5f1', '#111111', '#555555', '#111111', '#ffffff', '#d9d4c8', SILVER, ['#ecebe7', '#f1efe9', '#e4e2dc', '#ededed'], '#6b6b6b'), pal: 'mono', words: ['white', 'black and white', 'monochrome'], mood: 'minimal' },
  stone: { t: th(false, '#e6e2da', '#d8d2c6', '#f2efe9', '#1d1c19', '#4a4740', '#1d1c19', '#ffffff', '#a49d8f', SILVER, ['#d6d0c4', '#ddd8cf', '#cfc9bc', '#e2ddd3'], '#6f6a5c'), pal: 'stone', words: ['stone', 'grey', 'taupe'], mood: 'understated' },
  groovy: { t: th(false, '#f6e6c8', '#efd6a8', '#fcf4e4', '#3a2316', '#664532', '#b9481f', '#ffffff', '#e3a336', COPPER, ['#f0c48a', '#e9a37c', '#c9c98c', '#f3d7a8'], '#6f7d3c'), pal: 'terracotta', words: ['mustard', 'orange', 'retro brown'], mood: 'groovy' },
  emerald: { t: th(true, '#0f3a2e', '#145040', '#134636', '#f6efe0', '#c8d6c9', '#d9b56c', '#0f3a2e', '#2e6b55', GOLD, ['#1b5a47', '#24624d', '#174a3b', '#2a6a54'], '#8fb59e'), pal: 'forest', words: ['emerald green', 'dark green', 'gold'], mood: 'luxurious' },
  midnight: { t: th(true, '#121a33', '#1c2649', '#18213f', '#f3eee4', '#bfc6d8', '#d8b36a', '#121a33', '#33406a', GOLD, ['#24305a', '#2b2f55', '#1d2a4d', '#33396a'], '#8a97b8'), pal: 'midnight', words: ['midnight blue', 'navy', 'gold'], mood: 'glamorous' },
  noir: { t: th(true, '#141414', '#1f1f1f', '#1c1c1c', '#f4efe6', '#bdb6aa', '#cfae6c', '#141414', '#3a3a3a', GOLD, ['#2a2a2a', '#262321', '#2e2b27', '#222222'], '#8d8a80'), pal: 'mono', words: ['black', 'gold', 'black tie'], mood: 'formal' },
  wine: { t: th(true, '#4a1222', '#5c1a2d', '#561729', '#fbeee8', '#e6c3c8', '#e3bf86', '#4a1222', '#7a2b40', GOLD, ['#6a2237', '#5e1d31', '#742a40', '#55182b'], '#c7a5a0'), pal: 'crimson', words: ['burgundy', 'wine red', 'gold'], mood: 'rich' },
  plum: { t: th(true, '#2e1630', '#3f1f42', '#3a1c3d', '#fbeefa', '#e2c6e0', '#f0a8c8', '#2e1630', '#6b3a6e', ROSE, ['#4a2a4d', '#563157', '#432444', '#5a3359'], '#c4a7c4'), pal: 'candy', words: ['plum', 'purple', 'pink'], mood: 'moody' },
  navy: { t: th(true, '#0f2340', '#163055', '#15294b', '#f5f1e8', '#c0c9d8', '#e0b872', '#0f2340', '#2f4a72', GOLD, ['#1e3a63', '#203658', '#1a3156', '#29436b'], '#9fb0c4'), pal: 'royal', words: ['navy', 'blue', 'gold'], mood: 'timeless' },
  forest: { t: th(true, '#1f3326', '#283f30', '#253b2d', '#f3efe2', '#c6d0c0', '#e9c37b', '#1f3326', '#3f5c47', GOLD, ['#2e4a37', '#35503c', '#2a4433', '#3a5641'], '#a5b99a'), pal: 'forest', words: ['forest green', 'olive', 'gold'], mood: 'woodland' },
  clay: { t: th(true, '#8f3f22', '#a14a29', '#99462a', '#fff3e8', '#ffe0cc', '#f6d7b0', '#3b1a0c', '#b8643f', COPPER, ['#a5532f', '#b25e37', '#9a4a2a', '#ad5a35'], '#f0c8a8'), pal: 'terracotta', words: ['terracotta', 'clay', 'rust'], mood: 'warm' },
  cobalt: { t: th(true, '#1d3bd8', '#2846e0', '#2644dc', '#ffffff', '#e1e6ff', '#ffd84a', '#111111', '#7d8cff', SILVER, ['#3a55e6', '#2f4be0', '#4560ea', '#2440d8'], '#c9d2ff'), pal: 'sky', words: ['cobalt blue', 'electric blue', 'yellow'], mood: 'bold' },
  acid: { t: th(true, '#111111', '#1c1c1c', '#1a1a1a', '#f2f2f2', '#b0b0b0', '#d4ff3a', '#111111', '#7a5cff', SILVER, ['#222222', '#1f1f1f', '#262626', '#2a2a2a'], '#9a9a9a'), pal: 'lime', words: ['black', 'lime green', 'neon'], mood: 'energetic' },
  electric: { t: th(true, '#2a1060', '#3a1478', '#35126d', '#ffffff', '#ecdcff', '#ffd23f', '#2a1060', '#ff5fb0', SILVER, ['#4b1d8f', '#6a1f8a', '#3a2a9a', '#7a2a8f'], '#d9c2ff'), pal: 'dusk', words: ['purple', 'magenta', 'yellow'], mood: 'vibrant' },
  tangerine: { t: th(false, '#ff6a2b', '#ff7a40', '#ffe0d0', '#1a0a03', '#3a1606', '#1a0a03', '#ff6a2b', '#ffd0b8', COPPER, ['#ff8a55', '#ff9b6b', '#ffb38c', '#ff7a40'], '#3a1606'), pal: 'coral', words: ['orange', 'tangerine', 'black'], mood: 'loud' },
};
export function theme(c: Ctx, k: Copy): HTheme {
  const id = k.labels?.th;
  if (id && THEMES[id]) return THEMES[id]!.t;
  const p = c.pal;
  return th(p.dark, p.bg, p.bg2, p.surface, p.ink, p.muted, p.accent, p.onAccent, p.accent2, GOLD, [p.bg2, p.deco], p.accent2);
}

/* ---------------- type systems ---------------- */
export interface HType { h: Face; b: Face; l: Face; i: Face; s: Face; n: Face; pair: string; word: string }
const ty = (h: Face, b: Face, l: Face, i: Face, s: Face, n: Face, pair: string, word: string): HType => ({ h, b, l, i, s, n, pair, word });
const lab = (font: string, weight: number, ls = 0.2): Face => ({ font, weight, ls, upper: true, lineH: 1.35 });
export const TYPES: Record<string, HType> = {
  vows: ty(F('cormorant-garamond', 500, { lineH: 1.02, scale: 1.12 }), F('eb-garamond', 400, { lineH: 1.45 }), lab('cinzel', 500, 0.22), F('cormorant-garamond', 500, { italic: true, lineH: 1.04, scale: 1.12 }), F('great-vibes', 400, { lineH: 1.12, scale: 1.3 }), F('cormorant-garamond', 500, { lineH: 0.9, scale: 1.12 }), 'cormorant-vibes', 'classic serif and script'),
  pinyon: ty(F('bodoni-moda', 400, { lineH: 1.04 }), F('lato', 400, { lineH: 1.5 }), lab('lato', 700, 0.24), F('bodoni-moda', 400, { italic: true, lineH: 1.04 }), F('pinyon-script', 400, { lineH: 1.15, scale: 1.3 }), F('bodoni-moda', 400, { lineH: 0.9 }), 'playfair-lato', 'didone serif and calligraphy'),
  paris: ty(F('playfair-display', 400, { lineH: 1.06 }), F('montserrat', 400, { lineH: 1.5 }), lab('montserrat', 500, 0.26), F('playfair-display', 400, { italic: true, lineH: 1.06 }), F('parisienne', 400, { lineH: 1.15, scale: 1.25 }), F('playfair-display', 400, { lineH: 0.92 }), 'playfair-lato', 'romantic serif'),
  allura: ty(F('prata', 400, { lineH: 1.1 }), F('figtree', 400, { lineH: 1.5 }), lab('figtree', 700, 0.22), F('playfair-display', 400, { italic: true, lineH: 1.08 }), F('allura', 400, { lineH: 1.1, scale: 1.35 }), F('prata', 400, { lineH: 0.95 }), 'playfair-lato', 'refined serif and script'),
  alex: ty(F('yeseva-one', 400, { lineH: 1.06 }), F('karla', 400, { lineH: 1.5 }), lab('karla', 700, 0.2), F('playfair-display', 400, { italic: true, lineH: 1.08 }), F('alex-brush', 400, { lineH: 1.1, scale: 1.35 }), F('yeseva-one', 400, { lineH: 0.95 }), 'playfair-lato', 'display serif and brush script'),
  tangerine: ty(F('spectral', 500, { lineH: 1.08 }), F('public-sans', 400, { lineH: 1.5 }), lab('public-sans', 700, 0.2), F('spectral', 400, { italic: true, lineH: 1.1 }), F('tangerine', 700, { lineH: 1.0, scale: 1.6 }), F('spectral', 500, { lineH: 0.95 }), 'notoserif-playfair', 'literary serif'),
  sacra: ty(F('dm-serif-display', 400, { lineH: 1.04 }), F('dm-sans', 400, { lineH: 1.5 }), lab('dm-sans', 700, 0.2), F('dm-serif-display', 400, { italic: true, lineH: 1.04 }), F('sacramento', 400, { lineH: 1.1, scale: 1.45 }), F('dm-serif-display', 400, { lineH: 0.92 }), 'dmserif-dmsans', 'editorial serif and script'),
  cinzel: ty(F('cinzel', 500, { lineH: 1.12, ls: 0.06 }), F('eb-garamond', 400, { lineH: 1.45, scale: 1.06 }), lab('cinzel', 500, 0.2), F('eb-garamond', 400, { italic: true, lineH: 1.1, scale: 1.1 }), F('great-vibes', 400, { lineH: 1.12, scale: 1.3 }), F('cinzel', 400, { lineH: 0.95 }), 'cinzel-garamond', 'roman capitals'),
  deco: ty(F('poiret-one', 400, { lineH: 1.08, ls: 0.06 }), F('josefin-sans', 400, { lineH: 1.5 }), lab('josefin-sans', 700, 0.26), F('playfair-display', 400, { italic: true, lineH: 1.08 }), F('tangerine', 700, { lineH: 1.0, scale: 1.6 }), F('poiret-one', 400, { lineH: 0.92 }), 'montserrat-opensans', 'art deco'),
  jost: ty(F('jost', 400, { lineH: 1.04, ls: 0.01 }), F('jost', 400, { lineH: 1.5 }), lab('jost', 500, 0.3), F('cormorant-garamond', 500, { italic: true, lineH: 1.04, scale: 1.12 }), F('homemade-apple', 400, { lineH: 1.4, scale: 0.9 }), F('jost', 400, { lineH: 0.92 }), 'jakarta-jakarta', 'modern minimal sans'),
  swiss: ty(F('inter', 900, { lineH: 0.96, ls: -0.04 }), F('inter', 400, { lineH: 1.5 }), lab('inter', 700, 0.12), F('inter', 500, { italic: true, lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), F('inter', 900, { lineH: 0.86, ls: -0.05 }), 'poppins-dmsans', 'swiss sans'),
  grotesk: ty(F('space-grotesk', 700, { lineH: 1.0, ls: -0.03 }), F('ibm-plex-sans', 400, { lineH: 1.5 }), lab('ibm-plex-mono', 500, 0.1), F('space-grotesk', 400, { lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), F('space-grotesk', 700, { lineH: 0.88, ls: -0.04 }), 'grotesk-plex', 'tech grotesk'),
  bodoni: ty(F('bodoni-moda', 500, { lineH: 0.98, ls: -0.01 }), F('manrope', 400, { lineH: 1.5 }), lab('manrope', 700, 0.24), F('bodoni-moda', 400, { italic: true, lineH: 1.0 }), F('allura', 400, { lineH: 1.1, scale: 1.3 }), F('bodoni-moda', 500, { lineH: 0.86 }), 'playfair-lato', 'high contrast editorial'),
  groovy: ty(F('shrikhand', 400, { lineH: 1.08 }), F('work-sans', 400, { lineH: 1.5 }), lab('work-sans', 700, 0.18), F('shrikhand', 400, { lineH: 1.08 }), F('pacifico', 400, { lineH: 1.25 }), F('shrikhand', 400, { lineH: 0.95 }), 'alfa-worksans', 'retro groovy'),
  kids: ty(F('fredoka', 700, { lineH: 1.02 }), F('nunito', 400, { lineH: 1.5 }), lab('nunito', 800, 0.14), F('fredoka', 500, { lineH: 1.05 }), F('pacifico', 400, { lineH: 1.25 }), F('fredoka', 700, { lineH: 0.88 }), 'fredoka-nunito', 'rounded playful'),
  chunky: ty(F('lilita-one', 400, { lineH: 1.02 }), F('quicksand', 500, { lineH: 1.5 }), lab('quicksand', 700, 0.16), F('lilita-one', 400, { lineH: 1.02 }), F('courgette', 400, { lineH: 1.2 }), F('lilita-one', 400, { lineH: 0.88 }), 'fredoka-nunito', 'chunky display'),
  abril: ty(F('abril-fatface', 400, { lineH: 1.02 }), F('work-sans', 400, { lineH: 1.5 }), lab('work-sans', 700, 0.18), F('playfair-display', 400, { italic: true, lineH: 1.08 }), F('playball', 400, { lineH: 1.2, scale: 1.1 }), F('abril-fatface', 400, { lineH: 0.9 }), 'alfa-worksans', 'fat face serif'),
  y2k: ty(F('lexend', 900, { lineH: 0.98, ls: -0.03 }), F('lexend', 400, { lineH: 1.5 }), lab('lexend', 700, 0.14), F('lexend', 500, { lineH: 1.1 }), F('yellowtail', 400, { lineH: 1.15, scale: 1.15 }), F('lexend', 900, { lineH: 0.86, ls: -0.04 }), 'jakarta-jakarta', 'y2k sans'),
  cond: ty(F('barlow-condensed', 800, { lineH: 0.92, scale: 1.12 }), F('barlow', 400, { lineH: 1.5 }), lab('barlow', 700, 0.16), F('barlow', 500, { italic: true, lineH: 1.1 }), F('kaushan-script', 400, { lineH: 1.15 }), F('barlow-condensed', 800, { lineH: 0.84, scale: 1.12 }), 'oswald-sourcesans', 'condensed sans'),
  archivo2: ty(F('archivo-black', 400, { lineH: 0.92, ls: -0.02 }), F('archivo', 400, { lineH: 1.5 }), lab('dm-mono', 500, 0.08), F('archivo', 500, { italic: true, lineH: 1.1 }), F('permanent-marker', 400, { lineH: 1.05 }), F('archivo-black', 400, { lineH: 0.86 }), 'grotesk-plex', 'bold grotesk'),
  mono: ty(F('space-mono', 700, { lineH: 1.08, ls: -0.02 }), F('space-grotesk', 400, { lineH: 1.45 }), lab('space-mono', 700, 0.08), F('space-mono', 400, { italic: true, lineH: 1.2 }), F('homemade-apple', 400, { lineH: 1.4, scale: 0.9 }), F('space-mono', 700, { lineH: 0.9 }), 'grotesk-plex', 'monospace'),
  lora: ty(F('lora', 500, { lineH: 1.08 }), F('nunito-sans', 400, { lineH: 1.5 }), lab('nunito-sans', 800, 0.18), F('lora', 400, { italic: true, lineH: 1.1 }), F('satisfy', 400, { lineH: 1.2, scale: 1.15 }), F('lora', 500, { lineH: 0.92 }), 'notoserif-playfair', 'warm book serif'),
  hand: ty(F('kalam', 700, { lineH: 1.1 }), F('patrick-hand', 400, { lineH: 1.4, scale: 1.08 }), lab('nunito', 800, 0.14), F('kalam', 400, { lineH: 1.15 }), F('caveat', 700, { lineH: 1.0, scale: 1.3 }), F('kalam', 700, { lineH: 0.95 }), 'fredoka-nunito', 'handwritten'),
  urban: ty(F('urbanist', 900, { lineH: 0.96, ls: -0.03 }), F('urbanist', 500, { lineH: 1.45 }), lab('urbanist', 800, 0.18), F('urbanist', 500, { italic: true, lineH: 1.1 }), F('yellowtail', 400, { lineH: 1.15, scale: 1.15 }), F('urbanist', 900, { lineH: 0.86, ls: -0.04 }), 'montserrat-opensans', 'modern sans'),
  vollkorn: ty(F('vollkorn', 500, { lineH: 1.06 }), F('source-sans-3', 400, { lineH: 1.5 }), lab('source-sans-3', 700, 0.18), F('vollkorn', 400, { italic: true, lineH: 1.1 }), F('dancing-script', 700, { lineH: 1.1 }), F('vollkorn', 500, { lineH: 0.92 }), 'notoserif-playfair', 'book serif'),
};
export function types(k: Copy): HType { return TYPES[k.labels?.ty ?? ''] ?? TYPES.vows!; }

/** Resolved style: theme colours, faces, motion flag (compatible with the W6-A `St`). */
export interface HSt { t: HTheme; y: HType; anim: boolean }
export function hs(c: Ctx, k: Copy): HSt { return { t: theme(c, k), y: types(k), anim: k.labels?.anim === '1' }; }

/* ---------------- colour ---------------- */
/** Metallic foil fill (linear, three stops + soft sheen). */
export const foil = (t: HTheme, angle = 120): Fill => ({ t: 'linear', angle, stops: [{ o: 0, c: t.foil[0] }, { o: 0.45, c: t.foil[1] }, { o: 0.55, c: mix(t.foil[1], t.foil[2], 0.3) }, { o: 1, c: t.foil[2] }] });
/** Foil fill for text (light stop first so contrast reads against dark grounds). */
export const foilText = (t: HTheme): Fill => ({ t: 'linear', angle: 90, stops: [{ o: 0, c: t.foil[1] }, { o: 0.5, c: mix(t.foil[1], '#ffffff', 0.35) }, { o: 1, c: t.foil[1] }] });
/** Readable text colour of `pref` on bg (pushed to min contrast). */
export const rd = (pref: string, bg: string, min = 4.5) => push(pref, bg, min);
/** Large-text readable accent (3:1). */
export const rdL = (pref: string, bg: string) => push(pref, bg, 3.1);

/* ---------------- text ---------------- */
export interface TO { x: number; y: number; w: number; size: number; face: Face; color: string; name: string; align?: TextObj['align']; lines?: number; maxH?: number; ls?: number; extra?: Partial<TextObj>; min?: number }
/** Text with size in u (null if empty). */
export function tx(c: Ctx, s: string | undefined | null, o: TO): TextObj | null {
  if (!s) return null;
  return T(c, s, { x: o.x, y: o.y, w: o.w, size: o.size * c.u, face: o.face, color: o.color, name: o.name, align: o.align ?? 'center', maxLines: o.lines ?? 3, ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.extra ? { extra: o.extra } : {}), ...(o.min ? { minSize: o.min * c.u } : {}) });
}
/** Split couple names "A & B" -> [A, B] (single title -> [title]). */
export const split2 = (s?: string) => (s ?? '').split(/\s*(?:&|\+| and )\s*/).map((x) => x.trim()).filter(Boolean);

export interface Spec { s?: string | null; size: number; face: Face; color: string; name: string; lines?: number; gap?: number; min?: number; enter?: string; ls?: number }
/**
 * Fitted vertical stack (centred by default) inside [y0, y1]: rebuilds smaller until it fits.
 * Returns the objects in order + top / bottom. Animated in reading order when `anim`.
 */
export function col(c: Ctx, x: number, w: number, y0: number, y1: number, specs: Spec[], o: { align?: TextObj['align']; anchor?: 'top' | 'middle' | 'bottom'; delay?: number; step?: number; anim?: boolean } = {}) {
  const u = c.u;
  const live = specs.filter((sp) => sp.s);
  const made: TextObj[] = [];
  const res = c.fitStack((k) => {
    made.length = 0;
    return live.map((sp) => {
      const t = T(c, sp.s!, { x, y: 0, w, size: sp.size * u * Math.max(k, sp.min ?? 0.62), face: sp.face, color: sp.color, name: sp.name, align: o.align ?? 'center', maxLines: sp.lines ?? 3, ...(sp.ls !== undefined ? { ls: sp.ls } : {}) });
      made.push(t);
      return t;
    });
  }, { y0, y1, gap: () => live.slice(0, -1).map((sp) => (sp.gap ?? 2) * u), anchor: o.anchor ?? 'middle' });
  if (o.anim !== false) live.forEach((sp, i) => an(made[i]!, E(sp.enter ?? (i === 1 ? 'rise' : 'fade'), (o.delay ?? 300) + i * (o.step ?? 260), 700)));
  return { ...res, objs: [...made] };
}

/** Couple names in two script lines joined by a small ampersand (or one line when there is no pair). */
export function couple(c: Ctx, s: HSt, names: string | undefined, x: number, w: number, y: number, o: { size?: number; color?: string; amp?: string; face?: Face; ampFace?: Face; inline?: boolean; align?: TextObj['align']; delay?: number; lines?: number } = {}): { objs: TextObj[]; bottom: number } {
  const u = c.u, [a, b] = split2(names);
  const face = o.face ?? s.y.s, size = o.size ?? 9, col = o.color ?? s.t.ink;
  const objs: TextObj[] = [];
  if (!a) return { objs, bottom: y };
  if (!b || o.inline) {
    const t = tx(c, b ? `${a} & ${b}` : a, { x, y, w, size, face, color: col, name: 'Names', align: o.align ?? 'center', lines: o.lines ?? 2 })!;
    an(t, E('rise', o.delay ?? 400, 900));
    return { objs: [t], bottom: t.y + t.h };
  }
  const t1 = tx(c, a, { x, y, w, size, face, color: col, name: 'Name one', align: o.align ?? 'center', lines: 1 })!;
  const amp = tx(c, '&', { x, y: t1.y + t1.h - size * 0.12 * u, w, size: size * 0.55, face: o.ampFace ?? s.y.i, color: o.amp ?? s.t.accent, name: 'Ampersand', align: o.align ?? 'center', lines: 1 })!;
  const t2 = tx(c, b, { x, y: amp.y + amp.h - size * 0.1 * u, w, size, face, color: col, name: 'Name two', align: o.align ?? 'center', lines: 1 })!;
  const k = Math.min(t1.size, t2.size);
  t1.size = t2.size = k; c.remeasure(t1); c.remeasure(t2);
  amp.y = Math.round((t1.y + t1.h - size * 0.12 * u) * 100) / 100;
  t2.y = Math.round((amp.y + amp.h - size * 0.1 * u) * 100) / 100;
  const d = o.delay ?? 400;
  an(t1, E('rise', d, 800)); an(amp, E('pop', d + 350, 500)); an(t2, E('rise', d + 550, 800));
  objs.push(t1, amp, t2);
  c.overlapOk.add(amp.id);
  return { objs, bottom: t2.y + t2.h };
}

/** Shift a set of objects vertically. */
export const shift = (objs: (Obj | null | undefined)[], dy: number) => { for (const o of objs) if (o) o.y = Math.round((o.y + dy) * 100) / 100; };
/** Bottom of a set of objects. */
export const bottom = (objs: (Obj | null | undefined)[]) => Math.max(...objs.filter(Boolean).map((o) => o!.y + o!.h));

/* ---------------- art: paper ---------------- */
/** Deckled (hand-torn) rectangle edge: jittered outline in a w x h box. */
export function deckle(w: number, h: number, r: () => number, j: number, step: number): string {
  const pts: Pt[] = [];
  const side = (x0: number, y0: number, x1: number, y1: number) => {
    const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / step));
    const nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
    for (let i = 0; i < n; i++) { const a = i / n, o = (r() - 0.5) * j; pts.push([x0 + (x1 - x0) * a + nx * o, y0 + (y1 - y0) * a + ny * o]); }
  };
  const m = j / 2;
  side(m, m, w - m, m); side(w - m, m, w - m, h - m); side(w - m, h - m, m, h - m); side(m, h - m, m, m);
  return poly(pts);
}
/** Torn strip edge along the top of a w x h box (fills down to h). */
export function tornTop(w: number, h: number, r: () => number, amp: number, step: number): string {
  const pts: Pt[] = [[0, h]];
  for (let x = 0; x <= w + step; x += step) pts.push([Math.min(x, w), amp * (0.5 + (r() - 0.5))]);
  pts.push([w, h]);
  return poly(pts);
}
/** Scalloped lace edge band with eyelet holes, along the top of a w box (height h). */
export function lace(w: number, h: number, n: number): string {
  const s = w / n, R = s / 2;
  let d = `M0 ${n1(h)}V${n1(R)}`;
  for (let i = 0; i < n; i++) d += `A${n1(R)} ${n1(R)} 0 0 1 ${n1((i + 1) * s)} ${n1(R)}`;
  d += `V${n1(h)}Z`;
  for (let i = 0; i < n; i++) d += circH(i * s + R, R * 1.05, R * 0.32);
  for (let i = 0; i < n * 2; i++) d += circH((i + 0.5) * (s / 2), R * 1.95, R * 0.12);
  return d;
}
/** Wavy (scalloped-sine) rounded frame outline ring of thickness t. */
export function wavyRing(w: number, h: number, amp: number, n: number, t: number): string {
  const shape = (inset: number, rev: boolean) => {
    const pts: Pt[] = [];
    const W2 = w - 2 * inset, H2 = h - 2 * inset;
    const per = 2 * (W2 + H2), N = 360;
    for (let i = 0; i < N; i++) {
      const s0 = (i / N) * per;
      let x: number, y: number, nx: number, ny: number;
      if (s0 < W2) { x = s0; y = 0; nx = 0; ny = -1; }
      else if (s0 < W2 + H2) { x = W2; y = s0 - W2; nx = 1; ny = 0; }
      else if (s0 < 2 * W2 + H2) { x = W2 - (s0 - W2 - H2); y = H2; nx = 0; ny = 1; }
      else { x = 0; y = H2 - (s0 - 2 * W2 - H2); nx = -1; ny = 0; }
      const o = Math.sin((s0 / per) * Math.PI * 2 * n) * amp;
      pts.push([inset + x + nx * o, inset + y + ny * o]);
    }
    return poly(rev ? pts.reverse() : pts);
  };
  return shape(amp, false) + shape(amp + t, true);
}

/* ---------------- art: botanicals ---------------- */
const leaf = (bx: number, by: number, ang: number, L: number, wd: number): string => {
  const ca = Math.cos(ang), sa = Math.sin(ang), p = (u0: number, v0: number): Pt => [bx + u0 * ca - v0 * sa, by + u0 * sa + v0 * ca];
  const tip = p(L, 0), c1 = p(L * 0.35, wd), c2 = p(L * 0.75, wd * 0.8), c3 = p(L * 0.75, -wd * 0.8), c4 = p(L * 0.35, -wd);
  return `M${n1(bx)} ${n1(by)}C${n1(c1[0])} ${n1(c1[1])} ${n1(c2[0])} ${n1(c2[1])} ${n1(tip[0])} ${n1(tip[1])}C${n1(c3[0])} ${n1(c3[1])} ${n1(c4[0])} ${n1(c4[1])} ${n1(bx)} ${n1(by)}Z`;
};
/** A curved stem as a thin filled ribbon along points (width t). */
export function stem(pts: Pt[], t: number): string {
  const L: Pt[] = [], R: Pt[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)]!, b = pts[Math.min(pts.length - 1, i + 1)]!;
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, k = t * (1 - (i / pts.length) * 0.6) / 2;
    L.push([pts[i]![0] - (dy / l) * k, pts[i]![1] + (dx / l) * k]);
    R.push([pts[i]![0] + (dy / l) * k, pts[i]![1] - (dx / l) * k]);
  }
  return poly([...L, ...R.reverse()]);
}
/** Quadratic curve points. */
export function qpts(p0: Pt, q: Pt, p1: Pt, n = 24): Pt[] {
  const o: Pt[] = [];
  for (let i = 0; i <= n; i++) { const a = i / n, b = 1 - a; o.push([b * b * p0[0] + 2 * a * b * q[0] + a * a * p1[0], b * b * p0[1] + 2 * a * b * q[1] + a * a * p1[1]]); }
  return o;
}
/**
 * Branch with leaves along a curved stem from p0 to p1 (bend q). kind: 'euca' round pairs, 'olive' slim pairs,
 * 'fern' many narrow, 'willow' long drooping. Returns path data in page coords (draw in a full-page box).
 */
export function branch(p0: Pt, q: Pt, p1: Pt, kind: 'euca' | 'olive' | 'fern' | 'willow' | 'bay', s: number, r: () => number): string {
  const pts = qpts(p0, q, p1, 40);
  let d = stem(pts, s * 0.07);
  const n = kind === 'fern' ? 18 : kind === 'euca' ? 9 : kind === 'willow' ? 8 : 11;
  for (let i = 1; i <= n; i++) {
    const idx = Math.min(pts.length - 2, Math.round((i / (n + 0.6)) * (pts.length - 1)));
    const a = pts[idx]!, b = pts[idx + 1]!;
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const g = 1 - (i / n) * 0.45;
    for (const side of [-1, 1]) {
      if (kind === 'olive' && (i + (side > 0 ? 1 : 0)) % 2) continue;
      const off = side * (kind === 'euca' ? 0.95 : kind === 'fern' ? 1.15 : kind === 'willow' ? 0.5 : 0.75) + (r() - 0.5) * 0.25;
      const L = s * g * (kind === 'euca' ? 0.62 : kind === 'olive' ? 1.0 : kind === 'fern' ? 0.75 : kind === 'willow' ? 1.35 : 0.85);
      const wd = L * (kind === 'euca' ? 0.62 : kind === 'olive' ? 0.17 : kind === 'fern' ? 0.16 : kind === 'willow' ? 0.14 : 0.3);
      d += leaf(a[0], a[1], ang + off, L, wd);
    }
  }
  if (kind !== 'fern') { const e = pts[pts.length - 1]!, f = pts[pts.length - 3]!; d += leaf(e[0], e[1], Math.atan2(e[1] - f[1], e[0] - f[0]), s * 0.7, s * (kind === 'euca' ? 0.4 : 0.14)); }
  return d;
}
/** Layered bloom (peony / rose-like) in a D box: [outer petals, inner petals, centre]. */
export function bloom(D: number, r: () => number, petals = 7): [string, string, string] {
  const c0 = D / 2;
  const ring = (R: number, n: number, k: number, rot: number) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = rot + (i / n) * Math.PI * 2, a1 = a - Math.PI / n * 1.05, a2 = a + Math.PI / n * 1.05;
      const Rr = R * (0.9 + r() * 0.14);
      const p1: Pt = [c0 + Math.cos(a1) * R * k, c0 + Math.sin(a1) * R * k], p2: Pt = [c0 + Math.cos(a2) * R * k, c0 + Math.sin(a2) * R * k];
      const t1: Pt = [c0 + Math.cos(a - 0.3) * Rr * 1.08, c0 + Math.sin(a - 0.3) * Rr * 1.08], t2: Pt = [c0 + Math.cos(a + 0.3) * Rr * 1.08, c0 + Math.sin(a + 0.3) * Rr * 1.08];
      d += `M${n1(c0)} ${n1(c0)}L${n1(p1[0])} ${n1(p1[1])}C${n1(t1[0])} ${n1(t1[1])} ${n1(t2[0])} ${n1(t2[1])} ${n1(p2[0])} ${n1(p2[1])}Z`;
    }
    return d;
  };
  return [ring(D / 2, petals, 0.5, r()), ring(D * 0.33, petals - 1, 0.45, r() + 0.4) + ring(D * 0.22, 5, 0.4, r()), circ(c0, c0, D * 0.07)];
}
/** Simple five-petal blossom (small flowers / filler) in a D box. */
export function blossom(D: number, n = 5): string {
  let d = '';
  const c0 = D / 2;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 - Math.PI / 2; d += circ(c0 + Math.cos(a) * D * 0.24, c0 + Math.sin(a) * D * 0.24, D * 0.22); }
  return d;
}
/** Feathery pampas plume in a w x h box (filled strands). */
export function pampas(w: number, h: number, r: () => number): string {
  const base: Pt = [w * 0.5, h];
  let d = stem(qpts(base, [w * 0.52, h * 0.5], [w * 0.62, 0], 30), w * 0.035);
  for (let i = 0; i < 46; i++) {
    const a = 0.08 + (i / 46) * 0.62, p = qpts(base, [w * 0.52, h * 0.5], [w * 0.62, 0], 30)[Math.round(a * 30)]!;
    const side = i % 2 ? 1 : -1, L = w * (0.22 + r() * 0.24) * (1 - a * 0.5);
    d += leaf(p[0], p[1], -Math.PI / 2 + side * (0.5 + r() * 0.5), L, L * 0.08);
  }
  return d;
}
/** Palm frond (fan of slender leaflets) pointing up in a w x h box. */
export function palm(w: number, h: number): string {
  const b: Pt = [w / 2, h];
  let d = stem(qpts(b, [w * 0.52, h * 0.6], [w / 2, h * 0.2], 20), w * 0.04);
  const n = 15;
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI + (i / (n - 1)) * Math.PI;
    d += leaf(w / 2, h * 0.22, ang - 0.05, Math.min(w, h) * (0.42 - Math.abs(i - (n - 1) / 2) * 0.012), Math.min(w, h) * 0.035);
  }
  return d;
}
/** Single tulip / lily line stem for sympathy & quiet cards (filled shapes). */
export function lily(w: number, h: number): [string, string] {
  const st = stem(qpts([w * 0.5, h], [w * 0.46, h * 0.6], [w * 0.52, h * 0.3], 24), w * 0.03);
  const lv = leaf(w * 0.49, h * 0.78, -Math.PI * 0.72, h * 0.3, h * 0.05) + leaf(w * 0.5, h * 0.66, -Math.PI * 0.26, h * 0.24, h * 0.04);
  const cx = w * 0.52, cy = h * 0.3;
  const flower = leaf(cx, cy, -Math.PI / 2, h * 0.24, h * 0.07) + leaf(cx, cy, -Math.PI / 2 - 0.55, h * 0.22, h * 0.06) + leaf(cx, cy, -Math.PI / 2 + 0.55, h * 0.22, h * 0.06);
  return [st + lv, flower];
}

/* ---------------- art: watercolour + texture ---------------- */
/** Watercolour wash: several translucent organic blobs in a box (each its own layer for depth). */
export function wash(c: Ctx, x: number, y: number, w: number, h: number, cols: string[], n = 4, a = 0.55, name = 'Watercolour wash'): ShapeObj[] {
  const out: ShapeObj[] = [];
  for (let i = 0; i < n; i++) {
    const bw = w * (0.55 + c.r() * 0.45), bh = h * (0.55 + c.r() * 0.45);
    const bx = x + c.r() * (w - bw), by = y + c.r() * (h - bh);
    let d = '';
    const pts: Pt[] = [];
    const N = 11;
    for (let j = 0; j < N; j++) { const ang = (j / N) * Math.PI * 2, k = 0.72 + c.r() * 0.28; pts.push([bw / 2 + Math.cos(ang) * bw * k / 2, bh / 2 + Math.sin(ang) * bh * k / 2]); }
    for (let j = 0; j < N; j++) {
      const p0 = pts[(j - 1 + N) % N]!, p1 = pts[j]!, p2 = pts[(j + 1) % N]!, p3 = pts[(j + 2) % N]!;
      if (!j) d += `M${n1(p1[0])} ${n1(p1[1])}`;
      d += `C${n1(p1[0] + (p2[0] - p0[0]) / 6)} ${n1(p1[1] + (p2[1] - p0[1]) / 6)} ${n1(p2[0] - (p3[0] - p1[0]) / 6)} ${n1(p2[1] - (p3[1] - p1[1]) / 6)} ${n1(p2[0])} ${n1(p2[1])}`;
    }
    const col = cols[i % cols.length]!;
    out.push(c.path(bx, by, bw, bh, d + 'Z', { t: 'radial', cx: 0.5, cy: 0.5, r: 0.62, stops: [{ o: 0, c: withAlpha(col, a) }, { o: 0.7, c: withAlpha(col, a * 0.75) }, { o: 1, c: withAlpha(col, a * 0.25) }] }, `${name} ${i + 1}`));
  }
  return out;
}
/** Terrazzo chips (random small polygons) across a box. */
export function terrazzo(c: Ctx, w: number, h: number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const cx = c.r() * w, cy = c.r() * h, R = s * (0.35 + c.r() * 0.9), k = 3 + Math.floor(c.r() * 4);
    const pts: Pt[] = [];
    for (let j = 0; j < k; j++) { const a = (j / k) * Math.PI * 2 + c.r(); pts.push([cx + Math.cos(a) * R * (0.6 + c.r() * 0.5), cy + Math.sin(a) * R * (0.6 + c.r() * 0.5)]); }
    d += poly(pts);
  }
  return d;
}
/** Confetti pieces (rects + dots) scattered in a box, avoiding an optional rectangle. */
export function confetti(c: Ctx, w: number, h: number, n: number, s: number, avoid?: { x: number; y: number; w: number; h: number }): string {
  let d = '';
  for (let i = 0, k = 0; i < n && k < n * 6; k++) {
    const x = c.r() * w, y = c.r() * h;
    if (avoid && x > avoid.x - s && x < avoid.x + avoid.w + s && y > avoid.y - s && y < avoid.y + avoid.h + s) continue;
    i++;
    if (c.r() < 0.45) d += circ(x, y, s * (0.25 + c.r() * 0.25));
    else {
      const a = c.r() * Math.PI, L = s * (0.6 + c.r() * 0.6), W2 = s * 0.22, ca = Math.cos(a), sa = Math.sin(a);
      d += poly([[x - ca * L / 2 - sa * W2, y - sa * L / 2 + ca * W2], [x + ca * L / 2 - sa * W2, y + sa * L / 2 + ca * W2], [x + ca * L / 2 + sa * W2, y + sa * L / 2 - ca * W2], [x - ca * L / 2 + sa * W2, y - sa * L / 2 - ca * W2]]);
    }
  }
  return d;
}

/* ---------------- art: frames, seals, ribbons ---------------- */
/** Octagon (cut-corner) ring outline in a w x h box. */
export function octRing(w: number, h: number, k: number, t: number): string {
  const o = (i: number, rev: boolean) => {
    const pts: Pt[] = [[k + i, i], [w - k - i, i], [w - i, k + i], [w - i, h - k - i], [w - k - i, h - i], [k + i, h - i], [i, h - k - i], [i, k + i]];
    return poly(rev ? pts.reverse() : pts);
  };
  return o(0, false) + o(t, true);
}
/** Pointed (gothic) arch path in a w x h box, spring line at `sp` (0..1 of h). */
export function pointed(w: number, h: number, sp = 0.4): string {
  const y = h * sp;
  return `M0 ${n1(h)}V${n1(y)}C0 ${n1(y * 0.45)} ${n1(w * 0.3)} ${n1(y * 0.12)} ${n1(w / 2)} 0C${n1(w * 0.7)} ${n1(y * 0.12)} ${n1(w)} ${n1(y * 0.45)} ${n1(w)} ${n1(y)}V${n1(h)}Z`;
}
/** Unit-space (0..1) mask version of `pointed`. */
export const pointedM = (sp = 0.4) => pointed(1, 1, sp);
/** Cartouche: rounded rect with concave (scooped) corners, ring of thickness t. */
export function cartouche(w: number, h: number, R: number, t: number): string {
  const shape = (i: number, rev: boolean) => {
    const r = R - i;
    const x0 = i, y0 = i, x1 = w - i, y1 = h - i;
    let d = `M${n1(x0 + r)} ${n1(y0)}H${n1(x1 - r)}A${n1(r)} ${n1(r)} 0 0 0 ${n1(x1)} ${n1(y0 + r)}V${n1(y1 - r)}A${n1(r)} ${n1(r)} 0 0 0 ${n1(x1 - r)} ${n1(y1)}H${n1(x0 + r)}A${n1(r)} ${n1(r)} 0 0 0 ${n1(x0)} ${n1(y1 - r)}V${n1(y0 + r)}A${n1(r)} ${n1(r)} 0 0 0 ${n1(x0 + r)} ${n1(y0)}Z`;
    if (rev) d = `M${n1(x0 + r)} ${n1(y0)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(x0)} ${n1(y0 + r)}V${n1(y1 - r)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(x0 + r)} ${n1(y1)}H${n1(x1 - r)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(x1)} ${n1(y1 - r)}V${n1(y0 + r)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(x1 - r)} ${n1(y0)}Z`;
    return d;
  };
  return shape(0, false) + shape(t, true);
}
/** Wax seal: wobbly disc with an inner ring (D box). */
export function waxSeal(D: number, r: () => number): [string, string] {
  const c0 = D / 2, pts: Pt[] = [];
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2, R = c0 * (0.9 + r() * 0.1); pts.push([c0 + Math.cos(a) * R, c0 + Math.sin(a) * R]); }
  return [poly(pts), circ(c0, c0, c0 * 0.72) + circH(c0, c0, c0 * 0.66)];
}
/** Ribbon bow (two loops + tails) in a w x h box. */
export function bow(w: number, h: number): string {
  const cx = w / 2, cy = h * 0.38;
  const loop = (s: number) => `M${n1(cx)} ${n1(cy)}C${n1(cx + s * w * 0.18)} ${n1(cy - h * 0.42)} ${n1(cx + s * w * 0.5)} ${n1(cy - h * 0.3)} ${n1(cx + s * w * 0.46)} ${n1(cy)}C${n1(cx + s * w * 0.5)} ${n1(cy + h * 0.3)} ${n1(cx + s * w * 0.18)} ${n1(cy + h * 0.2)} ${n1(cx)} ${n1(cy)}Z`;
  const tail = (s: number) => poly([[cx, cy], [cx + s * w * 0.1, cy], [cx + s * w * 0.3, h], [cx + s * w * 0.2, h * 0.92], [cx + s * w * 0.12, h]]);
  return loop(1) + loop(-1) + tail(1) + tail(-1) + rr(cx - w * 0.06, cy - h * 0.1, w * 0.12, h * 0.2, w * 0.03);
}
/** Laurel half-wreath arc as leaves along a circle (centre cx, cy, radius R) from a0 to a1 radians. */
export function laurel(cx: number, cy: number, R: number, a0: number, a1: number, n: number, L: number): string {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, tang = a + (a1 > a0 ? Math.PI / 2 : -Math.PI / 2);
    d += leaf(x, y, tang - 0.55, L, L * 0.28) + leaf(x, y, tang + 0.55 - Math.PI * 0, L * 0.9, L * 0.25);
  }
  return d;
}
/** Sun rays (alternating wedges) from the centre bottom of a w x h box. */
export function rays(w: number, h: number, n: number): string {
  let d = '';
  const cx = w / 2, cy = h, R = Math.hypot(w, h);
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + (i / n) * Math.PI, a1 = Math.PI + ((i + 0.5) / n) * Math.PI;
    d += poly([[cx, cy], [cx + Math.cos(a0) * R, cy + Math.sin(a0) * R], [cx + Math.cos(a1) * R, cy + Math.sin(a1) * R]]);
  }
  return d;
}
/** Half rainbow arch bands (n concentric half rings, thickness t, gap g) in a w x h box (bottom centre). */
export function rainbowBand(w: number, i: number, t: number, g: number): string {
  const R = w / 2 - i * (t + g), r0 = R - t;
  if (r0 <= 0) return '';
  return `M${n1(w / 2 - R)} ${n1(w / 2)}A${n1(R)} ${n1(R)} 0 0 1 ${n1(w / 2 + R)} ${n1(w / 2)}H${n1(w / 2 + r0)}A${n1(r0)} ${n1(r0)} 0 0 0 ${n1(w / 2 - r0)} ${n1(w / 2)}Z`;
}

/* ---------------- art: party props ---------------- */
/** Balloon (oval + knot) in a w x h box, string not included. */
export const balloonD = (w: number, h: number) => `M${n1(w / 2)} 0C${n1(w * 1.02)} 0 ${n1(w * 1.02)} ${n1(h * 0.62)} ${n1(w / 2)} ${n1(h * 0.88)}C${n1(-w * 0.02)} ${n1(h * 0.62)} ${n1(-w * 0.02)} 0 ${n1(w / 2)} 0Z` + poly([[w * 0.44, h], [w * 0.5, h * 0.86], [w * 0.56, h]]);
/** Champagne coupe (bowl + stem + foot) filled silhouette in a w x h box. */
export const coupeD = (w: number, h: number) => `M0 0H${n1(w)}C${n1(w)} ${n1(h * 0.34)} ${n1(w * 0.68)} ${n1(h * 0.42)} ${n1(w * 0.53)} ${n1(h * 0.43)}V${n1(h * 0.9)}C${n1(w * 0.7)} ${n1(h * 0.92)} ${n1(w * 0.8)} ${n1(h * 0.95)} ${n1(w * 0.8)} ${n1(h)}H${n1(w * 0.2)}C${n1(w * 0.2)} ${n1(h * 0.95)} ${n1(w * 0.3)} ${n1(h * 0.92)} ${n1(w * 0.47)} ${n1(h * 0.9)}V${n1(h * 0.43)}C${n1(w * 0.32)} ${n1(h * 0.42)} 0 ${n1(h * 0.34)} 0 0Z`;
/** Bunting: triangle flags hanging from a sagging line between x0..x1 at y (page coords). Returns [line, flags...] path data per colour index. */
export function bunting(x0: number, x1: number, y: number, sag: number, n: number, fw: number, fh: number, cols: number): { wire: string; flags: string[] } {
  const pts = qpts([x0, y], [(x0 + x1) / 2, y + sag * 2], [x1, y], 60);
  const flags = Array.from({ length: cols }, () => '');
  for (let i = 0; i < n; i++) {
    const p = pts[Math.round(((i + 0.5) / n) * 60)]!;
    flags[i % cols] += poly([[p[0] - fw / 2, p[1]], [p[0] + fw / 2, p[1]], [p[0], p[1] + fh]]);
  }
  return { wire: stem(pts, Math.max(2, fw * 0.04)), flags };
}
/** String lights: sagging wire + bulb centres (page coords). */
export function lights(x0: number, x1: number, y: number, sag: number, n: number): { wire: Pt[]; bulbs: Pt[] } {
  const wire = qpts([x0, y], [(x0 + x1) / 2, y + sag * 2], [x1, y], 60);
  return { wire, bulbs: Array.from({ length: n }, (_, i) => wire[Math.round(((i + 0.5) / n) * 60)]!) };
}
/** Graduation cap (board + crown) in a w x h box. */
export const capD = (w: number, h: number) => poly([[w / 2, 0], [w, h * 0.3], [w / 2, h * 0.6], [0, h * 0.3]]) + `M${n1(w * 0.22)} ${n1(h * 0.42)}V${n1(h * 0.78)}C${n1(w * 0.32)} ${n1(h * 0.95)} ${n1(w * 0.68)} ${n1(h * 0.95)} ${n1(w * 0.78)} ${n1(h * 0.78)}V${n1(h * 0.42)}L${n1(w / 2)} ${n1(h * 0.6)}Z`;
/** Simple house outline (roof + body + door hole) in a w x h box. */
export const houseD = (w: number, h: number) => poly([[w / 2, 0], [w, h * 0.42], [w * 0.88, h * 0.42], [w * 0.88, h], [w * 0.12, h], [w * 0.12, h * 0.42], [0, h * 0.42]]) + `M${n1(w * 0.42)} ${n1(h)}H${n1(w * 0.58)}V${n1(h * 0.64)}H${n1(w * 0.42)}Z`;
/** Teacup with handle + saucer in a w x h box. */
export const cupD = (w: number, h: number) => `M${n1(w * 0.12)} ${n1(h * 0.2)}H${n1(w * 0.74)}C${n1(w * 0.74)} ${n1(h * 0.62)} ${n1(w * 0.6)} ${n1(h * 0.8)} ${n1(w * 0.43)} ${n1(h * 0.8)}C${n1(w * 0.26)} ${n1(h * 0.8)} ${n1(w * 0.12)} ${n1(h * 0.62)} ${n1(w * 0.12)} ${n1(h * 0.2)}Z` +
  `M${n1(w * 0.72)} ${n1(h * 0.28)}C${n1(w * 0.95)} ${n1(h * 0.24)} ${n1(w * 0.95)} ${n1(h * 0.56)} ${n1(w * 0.66)} ${n1(h * 0.6)}L${n1(w * 0.68)} ${n1(h * 0.52)}C${n1(w * 0.84)} ${n1(h * 0.48)} ${n1(w * 0.84)} ${n1(h * 0.34)} ${n1(w * 0.72)} ${n1(h * 0.36)}Z` +
  rr(0, h * 0.86, w * 0.86, h * 0.08, h * 0.04);
/** Crescent moon in a D box. */
export const moonD = (D: number) => circ(D / 2, D / 2, D / 2) + `M${n1(D * 0.78)} ${n1(D * 0.36)}A${n1(D * 0.4)} ${n1(D * 0.4)} 0 1 0 ${n1(D * 0.78)} ${n1(D * 0.3601)}Z`;
/** Cloud puff in a w x h box. */
export const cloudD = (w: number, h: number) => circ(w * 0.3, h * 0.62, h * 0.36) + circ(w * 0.52, h * 0.42, h * 0.42) + circ(w * 0.74, h * 0.6, h * 0.34) + rr(w * 0.12, h * 0.6, w * 0.76, h * 0.38, h * 0.19);
/** Citrus slice (rind ring + segments) in a D box: [rind, flesh segments]. */
export function citrus(D: number, n = 8): [string, string] {
  const c0 = D / 2;
  let seg = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 + 0.06, a1 = ((i + 1) / n) * Math.PI * 2 - 0.06, R = c0 * 0.78;
    seg += `M${n1(c0 + Math.cos(a0) * c0 * 0.1)} ${n1(c0 + Math.sin(a0) * c0 * 0.1)}L${n1(c0 + Math.cos(a0) * R)} ${n1(c0 + Math.sin(a0) * R)}A${n1(R)} ${n1(R)} 0 0 1 ${n1(c0 + Math.cos(a1) * R)} ${n1(c0 + Math.sin(a1) * R)}Z`;
  }
  return [circ(c0, c0, c0) + circH(c0, c0, c0 * 0.84), seg];
}
/** Gingham check (two alpha layers of stripes) for a box: returns [horizontal, vertical] stripe paths. */
export function gingham(w: number, h: number, s: number): [string, string] {
  let a = '', b = '';
  for (let y = 0; y < h; y += 2 * s) a += `M0 ${n1(y)}H${n1(w)}V${n1(Math.min(h, y + s))}H0Z`;
  for (let x = 0; x < w; x += 2 * s) b += `M${n1(x)} 0H${n1(Math.min(w, x + s))}V${n1(h)}H${n1(x)}Z`;
  return [a, b];
}
/** Plate setting seen from above: plate rings in a D box (fork/knife drawn separately). */
export const plateD = (D: number) => circ(D / 2, D / 2, D / 2) + circH(D / 2, D / 2, D * 0.47) + circ(D / 2, D / 2, D * 0.36) + circH(D / 2, D / 2, D * 0.345);
export const forkD = (w: number, h: number) => rr(w * 0.4, h * 0.3, w * 0.2, h * 0.7, w * 0.1) + rr(0, 0, w, h * 0.32, w * 0.3) + [0.2, 0.47, 0.73].map((x) => `M${n1(w * x)} 0H${n1(w * (x + 0.07))}V${n1(h * 0.18)}H${n1(w * x)}Z`).join('');
export const knifeD = (w: number, h: number) => `M${n1(w * 0.3)} 0C${n1(w)} ${n1(h * 0.08)} ${n1(w)} ${n1(h * 0.4)} ${n1(w * 0.7)} ${n1(h * 0.5)}V${n1(h)}H${n1(w * 0.3)}Z`;

/* ---------------- small builders ---------------- */
/** Thin ornamental divider: two hairlines + centre diamond (or dot), centred at cx. */
export function divider(c: Ctx, cx: number, y: number, w: number, col: string, o: { kind?: 'diamond' | 'dot' | 'heart' | 'leaf'; name?: string } = {}): ShapeObj[] {
  const u = c.u, t = Math.max(1.5, 0.14 * u), g = 1.8 * u;
  const L = c.rect(cx - w / 2, y - t / 2, w / 2 - g, t, col, 'Divider left');
  const R = c.rect(cx + g, y - t / 2, w / 2 - g, t, col, 'Divider right');
  const s = 1.3 * u;
  const d = o.kind === 'dot' ? circ(s, s, s * 0.45) : o.kind === 'heart' ? `M${n1(s)} ${n1(s * 1.8)}C${n1(-s * 0.2)} ${n1(s)} ${n1(s * 0.2)} 0 ${n1(s)} ${n1(s * 0.6)}C${n1(s * 1.8)} 0 ${n1(s * 2.2)} ${n1(s)} ${n1(s)} ${n1(s * 1.8)}Z` : o.kind === 'leaf' ? leaf(0, s, 0, 2 * s, s * 0.5) : poly([[s, 0], [2 * s, s], [s, 2 * s], [0, s]]);
  const M = c.path(cx - s, y - s, 2 * s, 2 * s, d, col, o.name ?? 'Divider ornament');
  return [L, R, M];
}
/** Detail rows "LABEL | value" (label small caps above value), centred, stacked; returns bottom. */
export function details(c: Ctx, s: HSt, rows: [string, string | undefined][], x: number, w: number, y: number, o: { col?: string; lab?: string; size?: number; gap?: number; delay?: number; align?: TextObj['align'] } = {}): number {
  const u = c.u;
  let yy = y;
  rows.filter((r) => r[1]).forEach(([l, v], i) => {
    const a = tx(c, l, { x, y: yy, w, size: 2.2, face: s.y.l, color: o.lab ?? s.t.accent, name: `${l} label`, align: o.align ?? 'center', lines: 1 })!;
    const b = tx(c, v, { x, y: a.y + a.h + 0.5 * u, w, size: o.size ?? 2.9, face: s.y.b, color: o.col ?? s.t.ink, name: `${l} text`, align: o.align ?? 'center', lines: 2 })!;
    an([a, b], E('fade', (o.delay ?? 1600) + i * 180, 500));
    yy = b.y + b.h + (o.gap ?? 2.6) * u;
  });
  return yy;
}
/** Hanging string from (x, y0) to (x, y1) as a thin rect. */
export const cord = (c: Ctx, x: number, y0: number, y1: number, col: string, name = 'String') => c.rect(x - Math.max(1, 0.08 * c.u), y0, Math.max(2, 0.16 * c.u), y1 - y0, col, name);
void rr; void contrast;

/* ---------------- invitation text system ---------------- */
/** Names as one text: "A" / small accent "&" / "B" (stacked) or "A & B" inline; single titles stay as they are. */
export function namesT(c: Ctx, s: HSt, names: string | undefined, o: { x: number; y: number; w: number; size: number; face?: Face; color?: string; amp?: string; ampFace?: Face; ampK?: number; stacked?: boolean; align?: TextObj['align']; lines?: number; name?: string }): TextObj | null {
  if (!names) return null;
  const [a, b] = split2(names);
  const face = o.face ?? s.y.s;
  const af = o.ampFace ?? s.y.i;
  const base = o.size * c.u * (face.scale ?? 1);
  const ampRun = { text: '&', font: af.font, size: Math.round(base * (o.ampK ?? 0.5) * (af.scale ?? 1) * 10) / 10, italic: !!af.italic, weight: af.weight, fill: o.amp ?? s.t.accent };
  const stacked = o.stacked !== false;
  const runs = b && !/&|\+| and /.test(a ?? '') ? (stacked ? [{ text: `${a}\n` }, ampRun, { text: `\n${b}` }] : [{ text: `${a} ` }, ampRun, { text: ` ${b}` }]) : [{ text: names }];
  return T(c, names, { x: o.x, y: o.y, w: o.w, size: o.size * c.u, face, color: o.color ?? s.t.ink, name: o.name ?? 'Names', align: o.align ?? 'center', maxLines: o.lines ?? (b && stacked ? 3 : 2), runs });
}
export interface CardOpt {
  x: number; w: number; y0: number; y1: number;
  align?: TextObj['align']; anchor?: 'top' | 'middle' | 'bottom';
  /** name size (u) */ ns: number; nameFace?: Face; stacked?: boolean; ampK?: number;
  ink?: string; muted?: string; acc?: string; bg?: string; nameCol?: string;
  divider?: 'diamond' | 'dot' | 'heart' | 'leaf' | false;
  /** body size (u) */ bs?: number;
  dateFace?: Face; dateSize?: number;
  delay?: number; nameLines?: number;
  /** put the date block before the request line */ dateFirst?: boolean;
  skip?: (keyof Copy)[];
  /** multiply detail text sizes */ scale?: number;
}
/**
 * The classic invitation column (kicker, names, second line, request line, divider, date, time, venue, note, reply
 * line), fitted into [y0, y1] and animated in reading order. Colours default to the theme, pushed to readable contrast on `bg`.
 */
export function card(c: Ctx, s: HSt, k: Copy, o: CardOpt) {
  const u = c.u, bg = o.bg ?? s.t.bg;
  const ink = rd(o.ink ?? s.t.ink, bg), mut = rd(o.muted ?? s.t.muted, bg), acc = rd(o.acc ?? s.t.accent, bg);
  const al = o.align ?? 'center';
  const sk = new Set(o.skip ?? []);
  const g = (key: keyof Copy) => (sk.has(key) ? undefined : (k[key] as string | undefined));
  let made: (Obj | Obj[])[] = [];
  const res = c.fitStack((kk) => {
    const m = (v: number, min = 2.15) => Math.max(min, v * (o.scale ?? 1) * Math.max(kk, 0.62));
    const kick = tx(c, g('kicker'), { x: o.x, y: 0, w: o.w, size: m(2.3, 2.1), face: s.y.l, color: acc, name: 'Invitation line', align: al, lines: 3 });
    const nm = namesT(c, s, g('head'), { x: o.x, y: 0, w: o.w, size: o.ns * kk, color: o.nameCol ?? ink, amp: acc, ...(o.nameFace ? { face: o.nameFace } : {}), ...(o.stacked !== undefined ? { stacked: o.stacked } : {}), ...(o.ampK ? { ampK: o.ampK } : {}), align: al, ...(o.nameLines ? { lines: o.nameLines } : {}) });
    const h2 = tx(c, g('head2'), { x: o.x, y: 0, w: o.w, size: m(3.4), face: s.y.i, color: mut, name: 'Second line', align: al, lines: 2 });
    const sub = tx(c, g('sub'), { x: o.x, y: 0, w: o.w, size: m(o.bs ?? 2.8), face: s.y.b, color: mut, name: 'Request line', align: al, lines: 4 });
    const dv = o.divider === false ? null : divider(c, al === 'center' ? o.x + o.w / 2 : al === 'left' ? o.x + 9 * u : o.x + o.w - 9 * u, 0, 18 * u, acc, { kind: o.divider || 'diamond' });
    const date = tx(c, g('date'), { x: o.x, y: 0, w: o.w, size: m(o.dateSize ?? 3.2, 2.2), face: o.dateFace ?? s.y.l, color: ink, name: 'Date', align: al, lines: 2 });
    const time = tx(c, g('time'), { x: o.x, y: 0, w: o.w, size: m(2.7), face: s.y.b, color: mut, name: 'Time', align: al, lines: 2 });
    const place = tx(c, g('place'), { x: o.x, y: 0, w: o.w, size: m(2.8), face: s.y.b, color: ink, name: 'Venue', align: al, lines: 3 });
    const note = tx(c, g('note'), { x: o.x, y: 0, w: o.w, size: m(3.0, 2.2), face: s.y.i, color: mut, name: 'Note', align: al, lines: 2 });
    const cta = tx(c, g('cta'), { x: o.x, y: 0, w: o.w, size: m(2.2, 2.1), face: s.y.l, color: acc, name: 'Reply line', align: al, lines: 2 });
    const seq = o.dateFirst ? [kick, nm, h2, dv, date, time, sub, place, note, cta] : [kick, nm, h2, sub, dv, date, time, place, note, cta];
    made = seq.filter((x) => !!x) as (Obj | Obj[])[];
    return made;
  }, { y0: o.y0, y1: o.y1, gap: (kk) => made.slice(0, -1).map((g0, i) => {
    const a = Array.isArray(g0) ? g0[0]! : g0, nx = made[i + 1]!;
    const b = Array.isArray(nx) ? nx[0]! : nx;
    const big = a.name === 'Names' || b.name === 'Names' ? 3.4 : a.name?.startsWith('Divider') || b.name?.startsWith('Divider') ? 3.0 : 1.4;
    return big * u * Math.max(kk, 0.7);
  }), anchor: o.anchor ?? 'middle' });
  const d = o.delay ?? 300;
  made.forEach((g0, i) => {
    const first = Array.isArray(g0) ? g0[0]! : g0;
    an(g0, E(first.name === 'Names' ? 'rise' : first.name === 'Reply line' ? 'pop' : first.name?.startsWith('Divider') ? 'wipe' : 'fade', d + i * 220, first.name === 'Names' ? 900 : 600));
  });
  return { ...res, objs: made.flat() };
}
