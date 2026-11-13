/**
 * W6-K helpers (certificates, newsletters, planners, worksheets, notices). NOT a layout module: never spread into
 * LAYOUTS. Re-uses the W6-A kit read-only (themes, type systems, text block, lockup, motion `end()`), and adds: extra
 * themes + type systems built on the WP25 fonts (labels.th / labels.ty), document chrome, ruled / grid / dot paths,
 * signature blocks, an engraved rosette seal, filigree corners, guilloche rings, a pseudo QR, checkbox rows.
 * Every drawing and composition is original work for ShobFree Art.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { THEMES, TYPES, NONE, T, F, withAlpha, contrast, mix, rr, circ, circH, poly, on, push, type Theme, type Type, type St, type Pt } from './w6a-kit.ts';

export * from './w6a-kit.ts';

export const n1 = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- themes ---------------- */
const th = (dark: boolean, bg: string, bg2: string, surface: string, ink: string, muted: string, accent: string, onAccent: string, accent2: string): Theme =>
  ({ dark, bg, bg2, surface, ink, muted, accent, onAccent, accent2, line: withAlpha(ink, dark ? 0.28 : 0.22) });

/** W6-K themes (plus every W6-A theme). */
export const K_THEMES: Record<string, { t: Theme; pal: string; words: string[]; mood: string }> = {
  ...THEMES,
  parchment: { t: th(false, '#f6efe0', '#ece1c8', '#fffaf0', '#2a2116', '#5b4c36', '#8c6a2f', '#ffffff', '#c8a96a'), pal: 'paper', words: ['parchment', 'cream', 'gold'], mood: 'classic' },
  emerald: { t: th(true, '#0f3b2e', '#134a3a', '#165040', '#f5efe0', '#c5d6cb', '#d9b56a', '#0f3b2e', '#2c6b57'), pal: 'forest', words: ['emerald', 'green', 'gold'], mood: 'distinguished' },
  midnight: { t: th(true, '#101626', '#18203a', '#1b2440', '#f2f0ea', '#b3b9cc', '#c8a45c', '#101626', '#2d3a63'), pal: 'midnight', words: ['midnight blue', 'gold'], mood: 'prestigious' },
  pearl: { t: th(false, '#fbfaf7', '#f1eee7', '#ffffff', '#1d2433', '#4f5869', '#9a7b3c', '#ffffff', '#d9cba8'), pal: 'ivory', words: ['white', 'pearl', 'gold'], mood: 'refined' },
  slate: { t: th(false, '#eef1f4', '#e1e6ec', '#ffffff', '#15202b', '#4a5765', '#2f5b8c', '#ffffff', '#b9c7d6'), pal: 'stone', words: ['slate', 'grey', 'blue'], mood: 'composed' },
  kraft: { t: th(false, '#e6d6bb', '#dccaa9', '#f3eadb', '#2b2014', '#56452f', '#8a3f1c', '#ffffff', '#b8996b'), pal: 'paper', words: ['kraft', 'brown paper', 'rust'], mood: 'handmade' },
  citrus: { t: th(false, '#fff7e0', '#ffeab3', '#ffffff', '#1f1a0b', '#54492a', '#e0571b', '#ffffff', '#ffc93c'), pal: 'sunshine', words: ['yellow', 'orange', 'citrus'], mood: 'cheerful' },
  ocean: { t: th(false, '#e6f3f5', '#d2e9ed', '#ffffff', '#0d2b33', '#3a5a62', '#0b6e83', '#ffffff', '#7cc4d2'), pal: 'ocean', words: ['ocean blue', 'aqua'], mood: 'calm' },
  plum: { t: th(true, '#2d1b3a', '#3a2449', '#3f284f', '#f7eefc', '#d5c3e0', '#f0b7d0', '#2d1b3a', '#5c3a75'), pal: 'dusk', words: ['plum', 'purple', 'pink'], mood: 'creative' },
  scarlet: { t: th(false, '#fbf3ee', '#f5e3d9', '#ffffff', '#1e1412', '#5a4540', '#c0281c', '#ffffff', '#f2b4a4'), pal: 'crimson', words: ['red', 'cream'], mood: 'urgent' },
  ink: { t: th(true, '#14171c', '#1d2128', '#22272f', '#f4f4f1', '#b6bac2', '#ffd43b', '#14171c', '#343a45'), pal: 'midnight', words: ['black', 'yellow'], mood: 'alert' },
  leaf: { t: th(false, '#f1f7ec', '#e1eed7', '#ffffff', '#142b12', '#43583f', '#2f7d32', '#ffffff', '#a8d39b'), pal: 'mint', words: ['green', 'leaf green'], mood: 'growing' },
  bubble: { t: th(false, '#fff4fa', '#ffe3f1', '#ffffff', '#2a1430', '#5c4262', '#7b2cbf', '#ffffff', '#ffb3d9'), pal: 'candy', words: ['pink', 'purple', 'pastel'], mood: 'playful' },
  sun: { t: th(false, '#fff9ec', '#fff0cc', '#ffffff', '#1b2440', '#4a5370', '#2a4bd7', '#ffffff', '#ffcf4a'), pal: 'sunshine', words: ['yellow', 'blue'], mood: 'bright' },
  coral: { t: th(false, '#fff1ec', '#ffe0d6', '#ffffff', '#2b1612', '#5e413a', '#d2452b', '#ffffff', '#ffa98f'), pal: 'coral', words: ['coral', 'peach'], mood: 'warm' },
  steel: { t: th(true, '#1c2a3a', '#243548', '#2a3c52', '#f1f5f9', '#b3c1d1', '#7cc7ff', '#0f1a26', '#3c5a7a'), pal: 'midnight', words: ['steel blue', 'navy'], mood: 'technical' },
};
const lab = (font: string, weight: number, ls = 0.2): Face => ({ font, weight, ls, upper: true, lineH: 1.3 });
const ty = (h: Face, b: Face, l: Face, i: Face, s: Face, pair: string, word: string): Type => ({ h, b, l, i, s, pair, word });
/** W6-K type systems (WP25 fonts first) plus every W6-A type system. */
export const K_TYPES: Record<string, Type> = {
  ...TYPES,
  caslon: ty(F('libre-caslon-display', 400, { lineH: 1.05, scale: 1.1 }), F('newsreader', 400, { lineH: 1.5, scale: 1.05 }), lab('newsreader', 700, 0.22), F('newsreader', 400, { italic: true, lineH: 1.1, scale: 1.05 }), F('pinyon-script', 400, { lineH: 1.2, scale: 1.25 }), 'caslon-newsreader', 'caslon serif'),
  fraunces: ty(F('fraunces', 700, { lineH: 1.05, ls: -0.01 }), F('epilogue', 400, { lineH: 1.5 }), lab('epilogue', 700, 0.16), F('fraunces', 400, { italic: true, lineH: 1.08 }), F('great-vibes', 400, { lineH: 1.15, scale: 1.3 }), 'fraunces-epilogue', 'soft serif'),
  gilda: ty(F('gilda-display', 400, { lineH: 1.08, ls: 0.01 }), F('golos-text', 400, { lineH: 1.5 }), lab('golos-text', 500, 0.22), F('cormorant-garamond', 500, { italic: true, lineH: 1.04, scale: 1.12 }), F('allison', 400, { lineH: 1.0, scale: 1.6 }), 'gilda-golos', 'display serif'),
  italiana: ty(F('italiana', 400, { lineH: 1.1, ls: 0.08, upper: true }), F('questrial', 400, { lineH: 1.5 }), lab('questrial', 400, 0.24), F('cormorant-garamond', 500, { italic: true, lineH: 1.04, scale: 1.12 }), F('allison', 400, { lineH: 1.0, scale: 1.6 }), 'italiana-allison', 'fashion serif'),
  marcellus: ty(F('marcellus', 400, { lineH: 1.1, ls: 0.04 }), F('crimson-pro', 400, { lineH: 1.45, scale: 1.1 }), lab('crimson-pro', 700, 0.2), F('crimson-pro', 400, { italic: true, lineH: 1.2, scale: 1.1 }), F('corinthia', 400, { lineH: 1.0, scale: 1.7 }), 'marcellus-corinthia', 'roman serif'),
  bellefair: ty(F('bellefair', 400, { lineH: 1.08, ls: 0.03 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 500, 0.24), F('instrument-serif', 400, { italic: true, lineH: 1.04, scale: 1.12 }), F('monsieur-la-doulaise', 400, { lineH: 1.1, scale: 1.5 }), 'bellefair-monsieur', 'luxury serif'),
  forum: ty(F('forum', 400, { lineH: 1.08, ls: 0.06, upper: true }), F('libre-caslon-text', 400, { lineH: 1.5 }), lab('libre-caslon-text', 700, 0.18), F('libre-caslon-text', 400, { italic: true, lineH: 1.3 }), F('petit-formal-script', 400, { lineH: 1.3, scale: 1.05 }), 'forum-petitformal', 'formal serif'),
  iserif: ty(F('instrument-serif', 400, { lineH: 1.0, ls: -0.01, scale: 1.12 }), F('inter-tight', 400, { lineH: 1.5 }), lab('inter-tight', 700, 0.16), F('instrument-serif', 400, { italic: true, lineH: 1.0, scale: 1.12 }), F('great-vibes', 400, { lineH: 1.15, scale: 1.3 }), 'instrumentserif-intertight', 'modern serif'),
  newsr: ty(F('newsreader', 700, { lineH: 1.05, ls: -0.01 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 700, 0.16), F('newsreader', 400, { italic: true, lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'newsreader-instrument', 'news serif'),
  young: ty(F('young-serif', 400, { lineH: 1.05 }), F('host-grotesk', 400, { lineH: 1.5 }), lab('host-grotesk', 700, 0.16), F('fraunces', 400, { italic: true, lineH: 1.08 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'youngserif-hostgrotesk', 'retro serif'),
  syne: ty(F('syne', 800, { lineH: 1.02, ls: -0.02 }), F('hanken-grotesk', 400, { lineH: 1.5 }), lab('hanken-grotesk', 700, 0.16), F('hanken-grotesk', 500, { italic: true, lineH: 1.2 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'syne-hanken', 'art school sans'),
  unbound: ty(F('unbounded', 700, { lineH: 1.08, ls: -0.01, scale: 0.88 }), F('onest', 400, { lineH: 1.5 }), lab('onest', 700, 0.16), F('onest', 500, { lineH: 1.2 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'unbounded-onest', 'wide sans'),
  brico: ty(F('bricolage-grotesque', 800, { lineH: 1.0, ls: -0.02 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 700, 0.16), F('instrument-serif', 400, { italic: true, lineH: 1.0, scale: 1.12 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'bricolage-instrument', 'quirky grotesk'),
  itight: ty(F('inter-tight', 900, { lineH: 1.0, ls: -0.03 }), F('golos-text', 400, { lineH: 1.5 }), lab('golos-text', 700, 0.14), F('inter-tight', 500, { italic: true, lineH: 1.2 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'intertight-golos', 'tight sans'),
  funnel: ty(F('funnel-display', 800, { lineH: 1.02, ls: -0.02 }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('albert-sans', 500, { italic: true, lineH: 1.2 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'funnel-albert', 'friendly sans'),
  schib: ty(F('schibsted-grotesk', 900, { lineH: 1.02, ls: -0.02 }), F('readex-pro', 400, { lineH: 1.5 }), lab('readex-pro', 700, 0.14), F('schibsted-grotesk', 500, { italic: true, lineH: 1.2 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'schibsted-readex', 'editorial grotesk'),
  league: ty(F('league-gothic', 400, { lineH: 0.95, ls: 0.01, scale: 1.3, upper: true }), F('readex-pro', 400, { lineH: 1.5 }), lab('readex-pro', 700, 0.16), F('readex-pro', 500, { lineH: 1.2 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'leaguegothic-readex', 'condensed gothic'),
  antonio: ty(F('antonio', 700, { lineH: 1.0, scale: 1.2 }), F('schibsted-grotesk', 400, { lineH: 1.5 }), lab('schibsted-grotesk', 700, 0.16), F('schibsted-grotesk', 500, { italic: true, lineH: 1.2 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'antonio-schibsted', 'condensed sans'),
  bigsh: ty(F('big-shoulders-display', 900, { lineH: 0.95, scale: 1.2, upper: true }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('albert-sans', 500, { italic: true, lineH: 1.2 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'bigshoulders-albert', 'industrial sans'),
  aleo: ty(F('aleo', 700, { lineH: 1.06 }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('aleo', 400, { italic: true, lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'aleo-albert', 'slab serif'),
  micro: ty(F('michroma', 400, { lineH: 1.15, ls: 0.02, scale: 0.85 }), F('azeret-mono', 400, { lineH: 1.55, scale: 0.92 }), lab('azeret-mono', 500, 0.08), F('azeret-mono', 400, { italic: true, lineH: 1.4, scale: 0.92 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'michroma-azeret', 'tech wide'),
  grand: ty(F('grandstander', 900, { lineH: 1.05 }), F('baloo-2', 400, { lineH: 1.45 }), lab('baloo-2', 700, 0.12), F('baloo-2', 500, { lineH: 1.3 }), F('gochi-hand', 400, { lineH: 1.2, scale: 1.2 }), 'grandstander-baloo', 'playful rounded'),
  rounded: ty(F('m-plus-rounded-1c', 900, { lineH: 1.08 }), F('zen-maru-gothic', 400, { lineH: 1.5 }), lab('m-plus-rounded-1c', 700, 0.12), F('zen-maru-gothic', 500, { lineH: 1.3 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'mplusrounded-zenmaru', 'soft rounded'),
  atkin: ty(F('lexend', 800, { lineH: 1.05, ls: -0.02 }), F('atkinson-hyperlegible', 400, { lineH: 1.5 }), lab('atkinson-hyperlegible', 700, 0.12), F('atkinson-hyperlegible', 400, { italic: true, lineH: 1.4 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'dela-atkinson', 'readable sans'),
};

/** Style (theme + type system + motion flag) from labels.th / labels.ty / labels.anim. */
export function sk(c: Ctx, k: Copy): St {
  const t = K_THEMES[k.labels?.th ?? '']?.t ?? (() => { const p = c.pal; return th(p.dark, p.bg, p.bg2, p.surface, p.ink, p.muted, p.accent, p.onAccent, p.accent2); })();
  const y = K_TYPES[k.labels?.ty ?? ''] ?? K_TYPES.manrope!;
  return { t, y, anim: k.labels?.anim === '1' };
}
/** labels value. */
export const L = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
/** "a|b" pairs. */
export const pairs = (xs: string[] | undefined): [string, string][] => (xs ?? []).map((s) => { const [a, ...b] = s.split('|'); return [a!.trim(), b.join('|').trim()]; });
/** ";"-list in a label. */
export const list = (k: Copy, key: string): string[] => (k.labels?.[key] ?? '').split(';').map((x) => x.trim()).filter(Boolean);

/* ---------------- paths ---------------- */
/** n horizontal rules (thin rects) as one path. */
export function rulesD(w: number, n: number, gap: number, t: number): string {
  let d = '';
  for (let i = 0; i < n; i++) d += rr(0, i * gap, w, t, 0);
  return d;
}
/** Dashed horizontal rule path. */
export function dashD(w: number, t: number, dash: number, gap: number, y = 0): string {
  let d = '';
  for (let x = 0; x < w - 0.5; x += dash + gap) d += rr(x, y, Math.min(dash, w - x), t, 0);
  return d;
}
/** Grid lines (cols x rows) path with thickness t, in a w x h box (outer border included). */
export function gridD(w: number, h: number, cols: number, rows: number, t: number): string {
  let d = '';
  for (let i = 0; i <= cols; i++) d += rr(Math.min(w - t, (i * w) / cols), 0, t, h, 0);
  for (let j = 0; j <= rows; j++) d += rr(0, Math.min(h - t, (j * h) / rows), w, t, 0);
  return d;
}
/** Dot grid path. */
export function dotsD(w: number, h: number, step: number, r: number): string {
  let d = '';
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) d += circ(x, y, r);
  return d;
}
/** Outline rect (band of thickness t) path. */
export const boxD = (w: number, h: number, t: number, r = 0) => rr(0, 0, w, h, r) + rrHole(t, t, w - 2 * t, h - 2 * t, Math.max(0, r - t));
export function rrHole(x: number, y: number, w: number, h: number, r: number): string {
  r = Math.min(r, w / 2, h / 2);
  return `M${n1(x + r)} ${n1(y)}Q${n1(x)} ${n1(y)} ${n1(x)} ${n1(y + r)}V${n1(y + h - r)}Q${n1(x)} ${n1(y + h)} ${n1(x + r)} ${n1(y + h)}H${n1(x + w - r)}Q${n1(x + w)} ${n1(y + h)} ${n1(x + w)} ${n1(y + h - r)}V${n1(y + r)}Q${n1(x + w)} ${n1(y)} ${n1(x + w - r)} ${n1(y)}Z`;
}
/** Ring path (outline circle) centred in a D box. */
export const ring = (D: number, t: number) => circ(D / 2, D / 2, D / 2) + circH(D / 2, D / 2, D / 2 - t);
/** Several checkbox outlines in a column: n boxes of size s, step gap. */
export function boxesD(n: number, s: number, gap: number, t: number, r = 0, horiz = false): string {
  let d = '';
  for (let i = 0; i < n; i++) { const x = horiz ? i * gap : 0, y = horiz ? 0 : i * gap; d += rr(x, y, s, s, r) + rrHole(x + t, y + t, s - 2 * t, s - 2 * t, Math.max(0, r - t)); }
  return d;
}
/** Several ring outlines in a row / column. */
export function ringsD(n: number, D: number, gap: number, t: number, horiz = true): string {
  let d = '';
  for (let i = 0; i < n; i++) { const x = horiz ? i * gap : 0, y = horiz ? 0 : i * gap; d += circ(x + D / 2, y + D / 2, D / 2) + circH(x + D / 2, y + D / 2, D / 2 - t); }
  return d;
}
/** Filigree corner: two scroll curls and a leaf, for the top-left corner of an s box (mirror by flipping the object). */
export function filigree(s: number): string {
  const t = s * 0.035;
  const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
    const pts: Pt[] = [], pts2: Pt[] = [];
    for (let i = 0; i <= 24; i++) {
      const a = a0 + ((a1 - a0) * i) / 24, rr0 = r * (1 - (i / 24) * 0.55);
      pts.push([cx + Math.cos(a) * (rr0 + t / 2), cy + Math.sin(a) * (rr0 + t / 2)]);
      pts2.push([cx + Math.cos(a) * (rr0 - t / 2), cy + Math.sin(a) * (rr0 - t / 2)]);
    }
    return poly([...pts, ...pts2.reverse()]);
  };
  let d = rr(0, 0, s, t, 0) + rr(0, 0, t, s, 0);
  d += arc(s * 0.36, s * 0.2, s * 0.16, Math.PI, Math.PI * 2.9);
  d += arc(s * 0.2, s * 0.36, s * 0.16, Math.PI * 1.5, Math.PI * 3.4);
  d += circ(s * 0.13, s * 0.13, s * 0.045);
  d += `M${n1(s * 0.5)} ${n1(s * 0.06)}Q${n1(s * 0.72)} ${n1(s * 0.02)} ${n1(s * 0.95)} ${n1(s * 0.07)}Q${n1(s * 0.72)} ${n1(s * 0.12)} ${n1(s * 0.5)} ${n1(s * 0.06)}Z`;
  d += `M${n1(s * 0.06)} ${n1(s * 0.5)}Q${n1(s * 0.12)} ${n1(s * 0.72)} ${n1(s * 0.07)} ${n1(s * 0.95)}Q${n1(s * 0.02)} ${n1(s * 0.72)} ${n1(s * 0.06)} ${n1(s * 0.5)}Z`;
  return d;
}
/** Guilloche rosette: n rotated thin ellipse outlines around the centre of a D box. */
export function guilloche(D: number, n: number, t: number, k = 0.42): string {
  let d = '';
  const c0 = D / 2, a = D / 2, b = D / 2 * k;
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI;
    const ring1: Pt[] = [], ring2: Pt[] = [];
    for (let j = 0; j <= 48; j++) {
      const s0 = (j / 48) * Math.PI * 2;
      const ex = Math.cos(s0), ey = Math.sin(s0);
      const p = (r: number): Pt => { const x = ex * (a - r), y = ey * (b - r); return [c0 + x * Math.cos(ang) - y * Math.sin(ang), c0 + x * Math.sin(ang) + y * Math.cos(ang)]; };
      ring1.push(p(0)); ring2.push(p(t));
    }
    d += poly(ring1) + poly(ring2.reverse());
  }
  return d;
}
/** Burst seal edge (n points). */
export function burstD(D: number, n = 36, k = 0.92): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = ((i % 2 ? k : 1) * D) / 2; pts.push([D / 2 + Math.cos(a) * r, D / 2 + Math.sin(a) * r]); }
  return poly(pts);
}
/** Ribbon tails under a seal (two notched strips) in a w x h box. */
export function tailsD(w: number, h: number): string {
  const a = poly([[w * 0.18, 0], [w * 0.46, 0], [w * 0.4, h], [w * 0.28, h * 0.84], [w * 0.12, h * 0.94]]);
  const b = poly([[w * 0.54, 0], [w * 0.82, 0], [w * 0.88, h * 0.94], [w * 0.72, h * 0.84], [w * 0.6, h]]);
  return a + b;
}
/** Laurel branch (left half of a wreath): stem bows out to the left from the bottom centre, leaves in pairs. Box w x h. */
export function laurelD(w: number, h: number, n = 9): string {
  const P = (t: number): Pt => [w * (1 - 0.85 * Math.sin(Math.PI * t * 0.85)), h * (0.97 - 0.9 * t)];
  const leaf = (cx: number, cy: number, L0: number, a: number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 16; i++) { const t = (i / 16) * Math.PI * 2; const lx = Math.sin(t) * L0 * 0.19, ly = -Math.cos(t) * L0 * 0.5; pts.push([cx + lx * Math.cos(a) - ly * Math.sin(a), cy + lx * Math.sin(a) + ly * Math.cos(a)]); }
    return poly(pts);
  };
  let d = '';
  for (let i = 0; i < n; i++) {
    const t = 0.08 + (i / (n - 1)) * 0.88;
    const [x, y] = P(t), [x2, y2] = P(t + 0.01);
    const tg = Math.atan2(y2 - y, x2 - x); // tangent direction (upward along the stem)
    const L0 = Math.min(w, h) * (0.3 - t * 0.1);
    for (const side of [-1, 1]) {
      const a = tg + side * 0.62;
      const cx = x + Math.cos(a) * L0 * 0.5, cy = y + Math.sin(a) * L0 * 0.5;
      d += leaf(cx, cy, L0, a + Math.PI / 2);
    }
  }
  d += leaf(...P(1.0), Math.min(w, h) * 0.18, Math.atan2(P(1)[1] - P(0.98)[1], P(1)[0] - P(0.98)[0]) + Math.PI / 2);
  const st: Pt[] = [], st2: Pt[] = [];
  const sw = Math.max(1.5, w * 0.012);
  for (let i = 0; i <= 24; i++) { const [x, y] = P(i / 24); st.push([x - sw, y]); st2.push([x + sw, y]); }
  d += poly([...st, ...st2.reverse()]);
  return d;
}
/** Deterministic pseudo QR (finder squares + seeded modules) path in an s box. */
export function qrD(s: number, seed: () => number, n = 21): string {
  const m = s / n;
  let d = '';
  const finder = (x: number, y: number) => rr(x * m, y * m, 7 * m, 7 * m, 0) + rrHole(x * m + m, y * m + m, 5 * m, 5 * m, 0) + rr(x * m + 2 * m, y * m + 2 * m, 3 * m, 3 * m, 0);
  d += finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    if ((i < 8 && j < 8) || (i > n - 9 && j < 8) || (i < 8 && j > n - 9)) continue;
    if (seed() < 0.46) d += rr(i * m, j * m, m, m, 0);
  }
  return d;
}

/* ---------------- objects ---------------- */
/** Thin outline rectangle (stroke only). */
export const outline = (c: Ctx, x: number, y: number, w: number, h: number, col: string, t: number, name: string, r = 0) => c.path(x, y, w, h, boxD(w, h, t, r), col, name);
/** Ruled lines object. */
export const rules = (c: Ctx, x: number, y: number, w: number, n: number, gap: number, col: string, name = 'Writing lines', t = 0.12) => (n > 0 ? c.path(x, y, w, (n - 1) * gap + Math.max(1.5, t * c.u), rulesD(w, n, gap, Math.max(1.5, t * c.u)), col, name) : null);
/** Text (u units) — like `tt` but always returns a TextObj (empty string allowed). */
export function tx(c: Ctx, s: string, o: { x: number; y: number; w: number; size: number; face: Face; color: string; name: string; align?: TextObj['align']; lines?: number; maxH?: number; ls?: number; extra?: Partial<TextObj> }): TextObj {
  return T(c, s, { x: o.x, y: o.y, w: o.w, size: o.size * c.u, face: o.face, color: o.color, name: o.name, align: o.align ?? 'left', maxLines: o.lines ?? 3, ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.extra ? { extra: o.extra } : {}) });
}
/** Centre a text vertically on y (sets t.y). */
export const vc = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };
/** Signature block: script signature (optional), rule, name, role. Anchored by its top-left; returns bottom y. */
export function sig(c: Ctx, s: St, x: number, y: number, w: number, name: string | undefined, role: string | undefined, o: { ink?: string; muted?: string; line?: string; align?: TextObj['align']; script?: boolean; size?: number } = {}): number {
  if (!name && !role) return y;
  const u = c.u, ink = o.ink ?? s.t.ink, muted = o.muted ?? s.t.muted, al = o.align ?? 'center', sz = o.size ?? 1;
  let yy = y;
  if (o.script !== false && name) {
    const sg = tx(c, name, { x, y: yy, w, size: 3.4 * sz, face: s.y.s, color: withAlpha(ink, 0.85), name: 'Signature', align: al, lines: 1 });
    c.overlapOk.add(sg.id);
    yy += sg.h * 0.82;
  }
  c.rect(x, yy, w, Math.max(2, 0.13 * u), o.line ?? withAlpha(ink, 0.55), 'Signature line');
  yy += 1.1 * u;
  if (name) { const t = tx(c, name, { x, y: yy, w, size: 1.75 * sz, face: { ...s.y.b, weight: 700 }, color: ink, name: 'Signer name', align: al, lines: 1 }); yy += t.h + 0.2 * u; }
  if (role) { const t = tx(c, role, { x, y: yy, w, size: 1.45 * sz, face: s.y.l, color: muted, name: 'Signer role', align: al, lines: 2 }); yy += t.h; }
  return yy;
}
/** Engraved rosette seal: burst edge, rings, centre text (up to 3 short lines), optional ribbon tails. */
export function rosette(c: Ctx, s: St, cx: number, cy: number, D: number, o: { fill: string; ink?: string; lines?: string[]; tails?: string; name?: string; burst?: boolean; ring?: string } = { fill: '#c8a45c' }): Obj[] {
  const out: Obj[] = [];
  if (o.tails) out.push(c.path(cx - D * 0.45, cy + D * 0.18, D * 0.9, D * 0.7, tailsD(D * 0.9, D * 0.7), o.tails, 'Seal ribbons'));
  if (o.burst !== false) out.push(c.path(cx - D / 2, cy - D / 2, D, D, burstD(D, 40, 0.93), o.fill, o.name ?? 'Seal'));
  else out.push(c.circle(cx, cy, D / 2, o.fill, o.name ?? 'Seal'));
  const ink = o.ink ?? on(o.fill, '#ffffff');
  const rc = o.ring ?? withAlpha(ink, 0.7);
  out.push(c.path(cx - D * 0.4, cy - D * 0.4, D * 0.8, D * 0.8, ring(D * 0.8, Math.max(2, D * 0.012)), rc, 'Seal ring'));
  out.push(c.path(cx - D * 0.36, cy - D * 0.36, D * 0.72, D * 0.72, ring(D * 0.72, Math.max(1.5, D * 0.006)), rc, 'Seal inner ring'));
  const ls = (o.lines ?? []).filter(Boolean);
  if (ls.length) {
    const ts = ls.map((l, i) => tx(c, l, { x: cx - D * 0.34, y: 0, w: D * 0.68, size: i === 1 && ls.length === 3 ? Math.max(1.5, D / c.u * 0.16) : Math.max(1.3, D / c.u * 0.085), face: i === 1 && ls.length === 3 ? s.y.h : s.y.l, color: ink, name: `Seal text ${i + 1}`, align: 'center', lines: 1 }));
    const tot = ts.reduce((a, t) => a + t.h, 0) + (ts.length - 1) * D * 0.02;
    let y = cy - tot / 2;
    for (const t of ts) { t.y = Math.round(y * 100) / 100; y += t.h + D * 0.02; }
    out.push(...ts);
  }
  return out;
}
/** Pseudo QR block with caption. */
export function qrBlock(c: Ctx, x: number, y: number, S: number, col: string, bg: string, cap?: string, capCol?: string, face?: Face): Obj[] {
  const out: Obj[] = [c.rect(x, y, S, S, bg, 'QR background', { radius: S * 0.04 })];
  out.push(c.path(x + S * 0.08, y + S * 0.08, S * 0.84, S * 0.84, qrD(S * 0.84, c.r), col, 'QR code (placeholder)'));
  if (cap) out.push(tx(c, cap, { x: x - S * 0.3, y: y + S + 0.8 * c.u, w: S * 1.6, size: 1.35, face: face ?? c.fp.body, color: capCol ?? col, name: 'QR caption', align: 'center', lines: 2 }));
  return out;
}
/** Label + write-in line ("Name: ______"). */
export function field(c: Ctx, s: St, label: string, x: number, y: number, w: number, o: { col?: string; line?: string; size?: number; value?: string } = {}): number {
  const u = c.u, sz = o.size ?? 1.5;
  const t = tx(c, label, { x, y, w: w * 0.5, size: sz, face: s.y.l, color: o.col ?? s.t.muted, name: `${label} label`, lines: 1 });
  c.hug(t);
  const lx = t.x + t.w + 1 * u;
  c.rect(lx, y + t.h - 0.1 * u, Math.max(2 * u, x + w - lx), Math.max(2, 0.12 * u), o.line ?? s.t.line, `${label} line`);
  if (o.value) tx(c, o.value, { x: lx + 0.5 * u, y: y + t.h - sz * 1.5 * u, w: x + w - lx - u, size: sz * 1.05, face: s.y.b, color: s.t.ink, name: `${label} value`, lines: 1 });
  return y + t.h;
}
/** Section heading: small label + rule to the right. Returns bottom. */
export function sect(c: Ctx, s: St, label: string, x: number, y: number, w: number, o: { col?: string; rule?: string; size?: number; face?: Face; bg?: string } = {}): number {
  const t = tx(c, label, { x, y, w, size: o.size ?? 1.6, face: o.face ?? s.y.l, color: o.col ?? push(s.t.accent, o.bg ?? s.t.bg, 4.5), name: `${label} heading`, lines: 1 });
  c.hug(t);
  const rx = t.x + t.w + 1.2 * c.u;
  if (x + w - rx > 2 * c.u) c.rect(rx, t.y + t.h / 2, x + w - rx, Math.max(1.5, 0.1 * c.u), o.rule ?? s.t.line, 'Heading rule');
  return t.y + t.h;
}
/** Pill with text (fill bg), anchored; returns [shape, text]. */
export function tag(c: Ctx, s: St, label: string, x: number, y: number, bg: string, o: { col?: string; size?: number; anchor?: 'left' | 'center' | 'right'; face?: Face; radius?: number; stroke?: string } = {}): [ShapeObj, TextObj] {
  const u = c.u, sz = o.size ?? 1.5;
  const t = tx(c, label, { x: 0, y: 0, w: c.W * 0.6, size: sz, face: o.face ?? s.y.l, color: o.col ?? on(bg, '#ffffff'), name: 'Tag text', align: 'center', lines: 1 });
  c.hug(t);
  const pw = t.w + sz * 1.6 * u, phh = t.h + sz * 0.8 * u;
  const x0 = o.anchor === 'center' ? x - pw / 2 : o.anchor === 'right' ? x - pw : x;
  const r = c.rect(x0, y, pw, phh, o.stroke ? NONE : bg, 'Tag', { radius: o.radius ?? phh / 2, ...(o.stroke ? { stroke: { c: o.stroke, w: Math.max(2, 0.12 * u) } } : {}) });
  t.x = Math.round((x0 + sz * 0.8 * u) * 100) / 100; t.y = Math.round((y + sz * 0.4 * u) * 100) / 100;
  c.front(t);
  return [r, t];
}
/** Readable text colour on a fill (prefers `pref`). */
export const onc = (bg: string, pref: string, min = 4.5) => on(bg.slice(0, 7), pref, min);
/** Mix helper re-export for content. */
export { mix, contrast };
