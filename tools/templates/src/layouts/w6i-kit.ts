/**
 * W6-I helpers (sale posts, display ads, product images, coupons, price lists). NOT a layout module: never spread into
 * LAYOUTS. Re-uses the W6-A kit read-only (themes, motion `E/an/loop/end`, text block, button, lockup, grain, mesh) and
 * adds: extra curated themes + WP25 type systems (new font families), `sty6()`, a pixel-based display-ad grid `adz()`,
 * ad text helpers that never go under the preset minimum, `fin6()` (loop-friendly ad exits), and original drawings
 * (hang tag, receipt edge, awning, podium, ribbon, ticket notches, stitched frame, barcode, wax seal, foil leaf).
 * Every theme, drawing and composition is original work for ShobFree Art.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { THEMES as T6A, TYPES as Y6A, type Theme, type Type, type St, E, an, loop, T, F, withAlpha, contrast, mix, rr, circ, poly, push, end, NONE, type Pt } from './w6a-kit.ts';

export * from './w6a-kit.ts';

export const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const th = (dark: boolean, bg: string, bg2: string, surface: string, ink: string, muted: string, accent: string, onAccent: string, accent2: string): Theme =>
  ({ dark, bg, bg2, surface, ink, muted, accent, onAccent, accent2, line: withAlpha(ink, dark ? 0.28 : 0.22) });

/* ---------------- themes (W6-A set + W6-I additions) ---------------- */
export const THEMES6: Record<string, { t: Theme; pal: string; words: string[]; mood: string }> = {
  ...T6A,
  cherry: { t: th(false, '#fbe9e7', '#f6d6d2', '#fff7f5', '#2a0d0d', '#5e2a28', '#c8102e', '#ffffff', '#f2a7a0'), pal: 'crimson', words: ['cherry red', 'blush', 'red'], mood: 'passionate' },
  blackred: { t: th(true, '#0c0c0c', '#161616', '#1b1b1b', '#ffffff', '#c9c9c9', '#ff3b30', '#ffffff', '#3a3a3a'), pal: 'midnight', words: ['black', 'red'], mood: 'urgent' },
  citrus: { t: th(false, '#fff3c4', '#ffe58a', '#fffaf0', '#1f1a05', '#4d4210', '#e2471b', '#ffffff', '#ffd23f'), pal: 'sunshine', words: ['lemon yellow', 'orange'], mood: 'zesty' },
  lime: { t: th(false, '#e9ff8a', '#d8f55c', '#f6ffd1', '#111a00', '#3a4510', '#111a00', '#e9ff8a', '#b6e02a'), pal: 'lime', words: ['lime', 'neon green', 'black'], mood: 'electric' },
  emerald: { t: th(true, '#0b3d2e', '#0f4d3a', '#125a44', '#f2f7f2', '#b9d3c6', '#f4d58d', '#0b3d2e', '#2f7a5e'), pal: 'forest', words: ['emerald', 'green', 'gold'], mood: 'luxurious' },
  espresso: { t: th(true, '#241812', '#2f2019', '#35251c', '#f7efe6', '#cdbcae', '#d9a066', '#241812', '#5b4334'), pal: 'terracotta', words: ['espresso', 'brown', 'caramel'], mood: 'rich' },
  paper: { t: th(false, '#f5f0e6', '#ece4d4', '#fffdf8', '#1b1a17', '#55504a', '#2f4bd8', '#ffffff', '#d7cdb8'), pal: 'paper', words: ['off white', 'paper', 'blue'], mood: 'crafted' },
  flamingo: { t: th(false, '#ffd6e3', '#ffc1d5', '#fff1f6', '#33071a', '#6b2442', '#d6246e', '#ffffff', '#ff8fb6'), pal: 'candy', words: ['flamingo pink', 'hot pink'], mood: 'playful' },
  denim: { t: th(true, '#1c2c4c', '#22365c', '#283f6a', '#f4f6fb', '#bcc8de', '#ffb44c', '#1c2c4c', '#3d5a8f'), pal: 'royal', words: ['denim blue', 'navy', 'amber'], mood: 'casual' },
  aqua: { t: th(false, '#d9f7f5', '#bff0ec', '#f2fdfc', '#05302d', '#2b5a56', '#008577', '#ffffff', '#7fdcd3'), pal: 'ocean', words: ['aqua', 'turquoise'], mood: 'refreshing' },
  saffron: { t: th(false, '#fff0d6', '#ffe2b0', '#fff9ee', '#2a1700', '#5c3a0c', '#b45309', '#ffffff', '#f6b04a'), pal: 'sunshine', words: ['saffron', 'amber', 'orange'], mood: 'warm' },
  sunset: { t: th(true, '#2b1055', '#7a1e6c', '#3d1a66', '#fff4ec', '#f3d2e4', '#ff9e57', '#2b1055', '#ff5c8a'), pal: 'dusk', words: ['sunset', 'purple', 'orange'], mood: 'vibrant' },
  porcelain: { t: th(false, '#f1f3f6', '#e4e8ee', '#ffffff', '#141821', '#4a5160', '#3a4ee0', '#ffffff', '#c9d1e3'), pal: 'mono', words: ['porcelain', 'white', 'cool grey'], mood: 'clean' },
  bone: { t: th(false, '#ece6da', '#e1d8c8', '#f7f3eb', '#1e1b16', '#514a3f', '#6b4f2a', '#ffffff', '#b9a98c'), pal: 'stone', words: ['bone', 'taupe', 'neutral'], mood: 'quiet luxury' },
  violet: { t: th(true, '#1a1033', '#24164a', '#2a1b55', '#f6f2ff', '#c9bdf0', '#b8ff5c', '#1a1033', '#6b4bd6'), pal: 'lavender', words: ['violet', 'deep purple', 'lime'], mood: 'bold' },
};

/* ---------------- type systems (W6-A set + WP25 families) ---------------- */
const lab = (font: string, weight: number, ls = 0.2): Face => ({ font, weight, ls, upper: true, lineH: 1.3 });
const ty = (h: Face, b: Face, l: Face, i: Face, s: Face, pair: string, word: string): Type => ({ h, b, l, i, s, pair, word });
export const TYPES6: Record<string, Type> = {
  ...Y6A,
  syne: ty(F('syne', 800, { lineH: 1.0, ls: -0.02 }), F('hanken-grotesk', 400, { lineH: 1.5 }), lab('hanken-grotesk', 700, 0.16), F('syne', 500, { lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'syne-hanken', 'artsy grotesk'),
  unbounded: ty(F('unbounded', 700, { lineH: 1.06, ls: -0.01, scale: 0.88 }), F('onest', 400, { lineH: 1.5 }), lab('onest', 700, 0.16), F('unbounded', 500, { lineH: 1.1, scale: 0.88 }), F('yellowtail', 400, { lineH: 1.15, scale: 1.15 }), 'unbounded-onest', 'wide display'),
  bricolage: ty(F('bricolage-grotesque', 800, { lineH: 1.0, ls: -0.02 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 700, 0.16), F('bricolage-grotesque', 500, { lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'bricolage-instrument', 'quirky grotesk'),
  tight: ty(F('inter-tight', 900, { lineH: 0.98, ls: -0.03 }), F('golos-text', 400, { lineH: 1.5 }), lab('golos-text', 700, 0.14), F('inter-tight', 500, { lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'intertight-golos', 'tight sans'),
  funnel: ty(F('funnel-display', 800, { lineH: 1.0, ls: -0.02 }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('funnel-display', 500, { lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'funnel-albert', 'friendly display'),
  dela: ty(F('dela-gothic-one', 400, { lineH: 1.04, scale: 0.92 }), F('atkinson-hyperlegible', 400, { lineH: 1.5 }), lab('atkinson-hyperlegible', 700, 0.14), F('atkinson-hyperlegible', 700, { lineH: 1.2 }), F('permanent-marker', 400, { lineH: 1.05 }), 'dela-atkinson', 'heavy gothic'),
  bowlby: ty(F('bowlby-one', 400, { lineH: 1.0, scale: 0.92 }), F('hanken-grotesk', 400, { lineH: 1.5 }), lab('hanken-grotesk', 900, 0.14), F('hanken-grotesk', 500, { lineH: 1.2 }), F('permanent-marker', 400, { lineH: 1.05 }), 'bowlby-hanken', 'chunky display'),
  schibsted: ty(F('schibsted-grotesk', 900, { lineH: 1.0, ls: -0.02 }), F('readex-pro', 400, { lineH: 1.5 }), lab('readex-pro', 700, 0.14), F('schibsted-grotesk', 500, { lineH: 1.1 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'schibsted-readex', 'news grotesk'),
  league: ty(F('league-gothic', 400, { lineH: 0.95, ls: 0.01, scale: 1.3, upper: true }), F('readex-pro', 400, { lineH: 1.5 }), lab('readex-pro', 700, 0.16), F('readex-pro', 500, { lineH: 1.2 }), F('kaushan-script', 400, { lineH: 1.15 }), 'leaguegothic-readex', 'tall condensed'),
  antonio: ty(F('antonio', 700, { lineH: 1.0, scale: 1.2 }), F('schibsted-grotesk', 400, { lineH: 1.5 }), lab('schibsted-grotesk', 700, 0.16), F('antonio', 400, { lineH: 1.05, scale: 1.2 }), F('kaushan-script', 400, { lineH: 1.15 }), 'antonio-schibsted', 'condensed'),
  shoulders: ty(F('big-shoulders-display', 900, { lineH: 0.95, scale: 1.2, upper: true }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('big-shoulders-display', 500, { lineH: 1.0, scale: 1.2 }), F('permanent-marker', 400, { lineH: 1.05 }), 'bigshoulders-albert', 'industrial condensed'),
  smooch: ty(F('smooch-sans', 900, { lineH: 0.95, scale: 1.3 }), F('inter-tight', 400, { lineH: 1.5 }), lab('inter-tight', 700, 0.14), F('smooch-sans', 500, { lineH: 1.0, scale: 1.3 }), F('caveat', 700, { lineH: 1.0, scale: 1.25 }), 'smooch-intertight', 'narrow sans'),
  fraunces6: ty(F('fraunces', 700, { lineH: 1.04, ls: -0.01 }), F('epilogue', 400, { lineH: 1.5 }), lab('epilogue', 700, 0.18), F('fraunces', 400, { lineH: 1.06 }), F('allura', 400, { lineH: 1.1, scale: 1.3 }), 'fraunces-epilogue', 'soft serif'),
  caslon: ty(F('libre-caslon-display', 400, { lineH: 1.04, scale: 1.1 }), F('newsreader', 400, { lineH: 1.5, scale: 1.05 }), lab('newsreader', 700, 0.2), F('newsreader', 400, { lineH: 1.1, scale: 1.05 }), F('parisienne', 400, { lineH: 1.15, scale: 1.25 }), 'caslon-newsreader', 'classic display serif'),
  gilda: ty(F('gilda-display', 400, { lineH: 1.08, ls: 0.01 }), F('golos-text', 400, { lineH: 1.5 }), lab('golos-text', 500, 0.24), F('gilda-display', 400, { lineH: 1.08 }), F('allison', 400, { lineH: 1.0, scale: 1.6 }), 'gilda-golos', 'fashion serif'),
  italiana: ty(F('italiana', 400, { lineH: 1.1, ls: 0.08, upper: true }), F('questrial', 400, { lineH: 1.5 }), lab('questrial', 400, 0.26), F('italiana', 400, { lineH: 1.1, ls: 0.04 }), F('allison', 400, { lineH: 1.0, scale: 1.6 }), 'italiana-allison', 'couture serif'),
  marcellus: ty(F('marcellus', 400, { lineH: 1.1, ls: 0.04 }), F('crimson-pro', 400, { lineH: 1.45, scale: 1.1 }), lab('crimson-pro', 700, 0.22), F('crimson-pro', 400, { lineH: 1.1, scale: 1.1 }), F('corinthia', 400, { lineH: 1.0, scale: 1.7 }), 'marcellus-corinthia', 'roman serif'),
  bellefair: ty(F('bellefair', 400, { lineH: 1.08, ls: 0.03 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 500, 0.24), F('bellefair', 400, { lineH: 1.08 }), F('monsieur-la-doulaise', 400, { lineH: 1.0, scale: 1.6 }), 'bellefair-monsieur', 'airy serif'),
  forum: ty(F('forum', 400, { lineH: 1.08, ls: 0.06, upper: true }), F('libre-caslon-text', 400, { lineH: 1.5 }), lab('libre-caslon-text', 700, 0.2), F('libre-caslon-text', 400, { lineH: 1.3 }), F('petit-formal-script', 400, { lineH: 1.2, scale: 1.1 }), 'forum-petitformal', 'engraved serif'),
  iserif: ty(F('instrument-serif', 400, { lineH: 1.0, ls: -0.01, scale: 1.12 }), F('inter-tight', 400, { lineH: 1.5 }), lab('inter-tight', 700, 0.16), F('instrument-serif', 400, { lineH: 1.0, scale: 1.12 }), F('allura', 400, { lineH: 1.1, scale: 1.3 }), 'instrumentserif-intertight', 'modern serif'),
  newsreader: ty(F('newsreader', 700, { lineH: 1.04, ls: -0.01 }), F('instrument-sans', 400, { lineH: 1.5 }), lab('instrument-sans', 700, 0.16), F('newsreader', 400, { lineH: 1.08 }), F('alex-brush', 400, { lineH: 1.1, scale: 1.35 }), 'newsreader-instrument', 'journal serif'),
  young: ty(F('young-serif', 400, { lineH: 1.04 }), F('host-grotesk', 400, { lineH: 1.5 }), lab('host-grotesk', 700, 0.16), F('young-serif', 400, { lineH: 1.06 }), F('pacifico', 400, { lineH: 1.25 }), 'youngserif-hostgrotesk', 'retro serif'),
  limelight: ty(F('limelight', 400, { lineH: 1.08 }), F('crimson-pro', 400, { lineH: 1.45, scale: 1.1 }), lab('crimson-pro', 700, 0.2), F('crimson-pro', 400, { lineH: 1.1, scale: 1.1 }), F('great-vibes', 400, { lineH: 1.12, scale: 1.3 }), 'limelight-crimson', 'art deco'),
  aleo: ty(F('aleo', 700, { lineH: 1.06 }), F('albert-sans', 400, { lineH: 1.5 }), lab('albert-sans', 700, 0.16), F('aleo', 400, { lineH: 1.1 }), F('kaushan-script', 400, { lineH: 1.15 }), 'aleo-albert', 'slab serif'),
  patua: ty(F('patua-one', 400, { lineH: 1.05 }), F('rokkitt', 400, { lineH: 1.4, scale: 1.1 }), lab('rokkitt', 700, 0.16), F('rokkitt', 500, { lineH: 1.2, scale: 1.1 }), F('kaushan-script', 400, { lineH: 1.15 }), 'patua-rokkitt', 'friendly slab'),
  michroma: ty(F('michroma', 400, { lineH: 1.15, ls: 0.02, scale: 0.85 }), F('azeret-mono', 400, { lineH: 1.55, scale: 0.92 }), lab('azeret-mono', 500, 0.08), F('azeret-mono', 400, { lineH: 1.4, scale: 0.92 }), F('permanent-marker', 400, { lineH: 1.05 }), 'michroma-azeret', 'tech wide'),
};

/** Resolved style: theme colours, faces, motion flag (labels.th / labels.ty / labels.anim). */
export function sty6(c: Ctx, k: Copy): St {
  const id = k.labels?.th;
  const p = c.pal;
  const t = id && THEMES6[id] ? THEMES6[id]!.t : th(p.dark, p.bg, p.bg2, p.surface, p.ink, p.muted, p.accent, p.onAccent, p.accent2);
  return { t, y: TYPES6[k.labels?.ty ?? ''] ?? TYPES6.manrope!, anim: k.labels?.anim === '1' };
}
/** Readable colour on bg from candidates (first reaching min, else best). */
export function rd6(bg: string, cands: string[], min = 4.5): string {
  for (const x of cands) if (contrast(x, bg) >= min) return x;
  return cands.reduce((a, b) => (contrast(b, bg) > contrast(a, bg) ? b : a), cands[0]!);
}
export const inkOn = (bg: string, s: St, min = 4.5) => rd6(bg, [s.t.ink, s.t.bg, '#ffffff', '#141210'], min);

/* ---------------- display-ad grid (pixels) ---------------- */
export type AdF = 'box' | 'lb' | 'sky' | 'half' | 'bill';
export interface Bx { x: number; y: number; w: number; h: number }
export interface AdZ {
  f: AdF; W: number; H: number; P: number;
  brand: Bx; art: Bx | null; copy: Bx; cta: Bx;
  /** px sizes */ hs: number; ks: number; ss: number; cs: number; ps: number;
  sub: boolean; lines: number; row: boolean;
}
export function adKind(c: Ctx): AdF {
  const a = c.W / c.H;
  return a > 6 ? 'lb' : a > 3 ? 'bill' : a < 0.3 ? 'sky' : a < 0.6 ? 'half' : 'box';
}
/**
 * Per-size grid (drawn for each IAB size). v: 'split' art beside the copy (art first on narrow formats), 'stack' art
 * on top, 'full' art behind everything (copy over a card / scrim), 'type' no art. flip mirrors split.
 */
export function adz(c: Ctx, v: 'split' | 'stack' | 'full' | 'type', flip = false, ctaW = 120): AdZ {
  const f = adKind(c), W = c.W, H = c.H;
  const B = (x: number, y: number, w: number, h: number): Bx => ({ x, y, w, h });
  switch (f) {
    case 'lb': {
      const P = 12, bw = 112, cw = Math.max(110, Math.min(190, ctaW));
      const base = { f, W, H, P, hs: 24, ks: 14, ss: 14, cs: 14, ps: 26, sub: false, lines: 2, row: true };
      const cta = B(W - P - cw, 0, cw, H);
      if (v === 'type' || v === 'full') return { ...base, brand: B(P, 0, bw, H), art: v === 'full' ? B(0, 0, W, H) : null, copy: B(P + bw + 16, 6, cta.x - (P + bw + 16) - 16, H - 12), cta };
      const aw = 176;
      if (flip) { const ax = cta.x - 16 - aw; return { ...base, brand: B(P, 0, bw, H), art: B(ax, 0, aw, H), copy: B(P + bw + 14, 6, ax - (P + bw + 14) - 14, H - 12), cta }; }
      const ax = P + bw + 8;
      return { ...base, brand: B(P, 0, bw, H), art: B(ax, 0, aw, H), copy: B(ax + aw + 18, 6, cta.x - (ax + aw + 18) - 16, H - 12), cta };
    }
    case 'bill': {
      const P = 28;
      const base = { f, W, H, P, hs: 44, ks: 16, ss: 18, cs: 17, ps: 42, sub: true, lines: 2, row: false };
      if (v === 'type' || v === 'full') return { ...base, brand: B(P, 22, 300, 28), art: v === 'full' ? B(0, 0, W, H) : null, copy: B(P, 60, W * 0.56, H - 60 - 72), cta: B(P, H - P - 42, 280, 42) };
      const aw = Math.round(W * 0.4), ax = flip ? 0 : W - aw, tx = flip ? aw + P : P, tw = W - aw - 2 * P;
      return { ...base, brand: B(tx, 22, 300, 28), art: B(ax, 0, aw, H), copy: B(tx, 60, tw, H - 60 - 72), cta: B(tx, H - P - 42, 280, 42) };
    }
    case 'sky': {
      const P = 12;
      const base = { f, W, H, P, hs: 26, ks: 14, ss: 14, cs: 14, ps: 32, sub: true, lines: 5, row: false };
      const cta = B(P, H - P - 40, W - 2 * P, 40);
      if (v === 'type') return { ...base, brand: B(P, P + 4, W - 2 * P, 26), art: null, copy: B(P, 58, W - 2 * P, cta.y - 58 - 14), cta };
      if (v === 'full') return { ...base, brand: B(P, P + 4, W - 2 * P, 26), art: B(0, 0, W, H), copy: B(P, H * 0.46, W - 2 * P, cta.y - H * 0.46 - 14), cta, lines: 4 };
      if (v === 'stack') return { ...base, brand: B(P, P + 4, W - 2 * P, 26), art: B(0, 50, W, 236), copy: B(P, 300, W - 2 * P, cta.y - 300 - 14), cta, lines: 4 };
      return { ...base, brand: B(P, P + 4, W - 2 * P, 26), art: B(0, 312, W, 196), copy: B(P, 54, W - 2 * P, 312 - 54 - 12), cta, sub: false };
    }
    case 'half': {
      const P = 22;
      const base = { f, W, H, P, hs: 36, ks: 15, ss: 16, cs: 16, ps: 42, sub: true, lines: 4, row: false };
      const cta = B(P, H - P - 46, W - 2 * P, 46);
      if (v === 'type') return { ...base, brand: B(P, P, W - 2 * P, 28), art: null, copy: B(P, 70, W - 2 * P, cta.y - 70 - 20), cta, lines: 5 };
      if (v === 'full') return { ...base, brand: B(P, P, W - 2 * P, 28), art: B(0, 0, W, H), copy: B(P, H * 0.42, W - 2 * P, cta.y - H * 0.42 - 18), cta, lines: 3 };
      if (v === 'stack') return { ...base, brand: B(P, P, W - 2 * P, 28), art: B(0, 64, W, 262), copy: B(P, 344, W - 2 * P, cta.y - 344 - 16), cta, lines: 3 };
      return { ...base, brand: B(P, P, W - 2 * P, 28), art: B(0, 316, W, 200), copy: B(P, 66, W - 2 * P, 316 - 66 - 14), cta, lines: 3, sub: true };
    }
    default: {
      const P = 16;
      const base = { f, W, H, P, hs: 24, ks: 14, ss: 14, cs: 14, ps: 28, sub: false, lines: 3, row: false };
      const cta = B(P, H - P - 32, 170, 32);
      if (v === 'type') return { ...base, brand: B(P, P, W - 2 * P, 22), art: null, copy: B(P, 46, W - 2 * P, cta.y - 46 - 10), cta, sub: true };
      if (v === 'full') return { ...base, brand: B(P, P, W - 2 * P, 22), art: B(0, 0, W, H), copy: B(P, 70, W * 0.8, cta.y - 70 - 10), cta, lines: 2 };
      if (v === 'stack') return { ...base, brand: B(P, 118 + 8, W - 2 * P, 0), art: B(0, 0, W, 112), copy: B(P, 122, W - 2 * P, cta.y - 122 - 8), cta, lines: 2, hs: 22 };
      const aw = Math.round(W * 0.44);
      const ax = flip ? 0 : W - aw, tx = flip ? aw + P : P;
      return { ...base, brand: B(tx, P, W - aw - 2 * P, 22), art: B(ax, 0, aw, H), copy: B(tx, 44, W - aw - 2 * P, cta.y - 44 - 10), cta: { ...cta, x: tx, w: W - aw - 2 * P }, hs: 22, lines: 4 };
    }
  }
}

/** Ad text in px (size clamps to the preset minimum by the kit). */
export function at(c: Ctx, s: string | undefined | null, x: number, y: number, w: number, size: number, face: Face, color: string, name: string, o: { align?: TextObj['align']; lines?: number; maxH?: number; extra?: Partial<TextObj> } = {}): TextObj | null {
  if (!s) return null;
  return T(c, s, { x, y, w, size, face, color, name, align: o.align ?? 'left', maxLines: o.lines ?? 2, ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.extra ? { extra: o.extra } : {}) });
}
/** Ad copy stack (kicker, headline, sub, price) fitted into a box; returns objects + bottom. */
export function adCopy6(c: Ctx, z: AdZ, k: Copy, s: St, o: { box?: Bx; ink?: string; muted?: string; kcol?: string; align?: TextObj['align']; anchor?: 'top' | 'middle' | 'bottom'; hFace?: Face; price?: boolean; sub?: boolean; hs?: number; delay?: number; lines?: number; kicker?: boolean; pcol?: string } = {}) {
  const b = o.box ?? z.copy;
  const ink = o.ink ?? s.t.ink, muted = o.muted ?? s.t.muted, kcol = o.kcol ?? s.t.accent;
  const d = o.delay ?? 250;
  const hs = o.hs ?? z.hs;
  const out: Record<string, TextObj> = {};
  const res = c.fitStack((kk) => {
    const g: (Obj | Obj[])[] = [];
    const mk = (key: string, t: TextObj | null) => { if (t) { out[key] = t; g.push(t); } };
    if (o.kicker !== false) mk('kick', at(c, k.kicker, b.x, 0, b.w, z.ks, s.y.l, kcol, 'Kicker', { align: o.align ?? 'left', lines: z.f === 'lb' ? 1 : 2 }));
    mk('head', at(c, k.head, b.x, 0, b.w, Math.max(c.minFont, hs * kk), o.hFace ?? s.y.h, ink, 'Headline', { align: o.align ?? 'left', lines: o.lines ?? z.lines }));
    if (o.sub ?? z.sub) mk('sub', at(c, k.sub, b.x, 0, b.w, z.ss, s.y.b, muted, 'Subheading', { align: o.align ?? 'left', lines: z.f === 'sky' ? 4 : 2 }));
    if (o.price && k.price) {
      const row: Obj[] = [];
      const pr = at(c, k.price, b.x, 0, b.w, Math.max(c.minFont * 1.4, z.ps * kk), s.y.h, o.pcol ?? ink, 'Price', { lines: 1 })!;
      c.hug(pr); row.push(pr); out.price = pr;
      if (k.old) {
        const ol = at(c, k.old, pr.x + pr.w + 6, 0, Math.max(40, b.w - pr.w - 8), c.minFont, s.y.b, muted, 'Old price', { lines: 1, extra: { strike: true } })!;
        c.hug(ol); ol.y = Math.round((pr.h * 0.62 - ol.h / 2) * 100) / 100; row.push(ol); out.old = ol;
      }
      if ((o.align ?? 'left') === 'center') { const wAll = Math.max(...row.map((q) => q.x + q.w)) - b.x; for (const q of row) q.x = Math.round((q.x + (b.w - wAll) / 2) * 100) / 100; }
      g.push(row);
    }
    return g;
  }, { y0: b.y, y1: b.y + b.h, gap: () => (z.f === 'lb' ? 0 : z.f === 'bill' ? 6 : 5), anchor: o.anchor ?? (z.f === 'lb' ? 'middle' : 'middle') });
  an(out.kick, E('fade', d, 500));
  an(out.head, E('rise', d + 150, 650));
  an(out.sub, E('fade', d + 500, 550));
  an([out.price, out.old].filter(Boolean) as Obj[], E('stomp', d + 800, 500));
  return { ...res, o: out };
}
/** Ad button (px). anchor: where x is. Returns [shape, text]; pop + optional pulse. */
export function abtn(c: Ctx, s: St, label: string | undefined, x: number, y: number, size: number, bg: string, o: { fg?: string; anchor?: 'left' | 'center' | 'right'; radius?: number; outline?: boolean; arrow?: boolean; delay?: number; pulse?: boolean; maxW?: number; h?: number } = {}): Obj[] {
  if (!label) return [];
  const fg = o.fg ?? (o.outline ? bg : rd6(bg, [s.t.onAccent, '#ffffff', '#111111']));
  const narrow = (o.maxW ?? c.W) < 170;
  const t = T(c, o.arrow && !narrow ? `${label} →` : label, { x: 0, y: 0, w: (o.maxW ?? c.W * 0.8) - (narrow ? 12 : 0), size, face: { ...s.y.l, ls: Math.min(s.y.l.ls ?? 0.1, narrow ? 0.04 : 0.12) }, color: fg, name: 'Button text', align: 'center', maxLines: 1 });
  c.hug(t);
  const padX = narrow ? 6 : Math.max(10, size * 1.0), h = o.h ?? Math.round(t.h + size * 1.0);
  const w = Math.min(t.w + padX * 2, o.maxW ?? c.W);
  const x0 = o.anchor === 'center' ? x - w / 2 : o.anchor === 'right' ? x - w : x;
  const r = c.rect(x0, y, w, h, o.outline ? NONE : bg, 'Button', { radius: o.radius ?? h / 2, ...(o.outline ? { stroke: { c: bg, w: Math.max(1.5, size * 0.1) } } : {}) });
  t.x = Math.round((x0 + (w - t.w) / 2) * 100) / 100;
  t.y = Math.round((y + (h - t.h) / 2) * 100) / 100;
  c.front(t);
  return an([r, t], E('pop', o.delay ?? 1300, 500), o.pulse === false ? undefined : loop('pulse', 1800));
}
/** Ad CTA placed in z.cta (lb: vertically centred at the right; others: left or centred). */
export function adCta6(c: Ctx, z: AdZ, k: Copy, s: St, bg: string, o: { fg?: string; radius?: number; outline?: boolean; arrow?: boolean; center?: boolean; delay?: number } = {}): Obj[] {
  if (!k.cta) return [];
  const b = z.cta;
  const h = z.f === 'lb' ? 40 : z.f === 'bill' ? 46 : z.f === 'half' ? 44 : 34;
  const y = z.f === 'lb' ? (z.H - h) / 2 : b.y + (b.h - h);
  const center = o.center ?? (z.f === 'sky');
  const x = z.f === 'lb' ? b.x + b.w : center ? b.x + b.w / 2 : b.x;
  return abtn(c, sty6Cache(s), k.cta, x, y, z.cs, bg, { ...o, h, anchor: z.f === 'lb' ? 'right' : center ? 'center' : 'left', maxW: z.f === 'lb' ? b.w : b.w });
}
const sty6Cache = (s: St) => s;
/** Fictional brand mark + name in a box (px). mark: disc | square | ring | none. */
export function abrand(c: Ctx, k: Copy, b: Bx, s: St, ink: string, accent: string, o: { mark?: 'disc' | 'square' | 'ring' | 'none'; align?: 'left' | 'center' | 'right'; size?: number; delay?: number } = {}): Obj[] {
  if (!k.brand || b.h <= 0) return [];
  const strip = c.W / c.H > 6;
  const size = o.size ?? c.minFont, D = Math.round(size * 1.35), mk = strip ? 'none' : o.mark ?? 'disc';
  const face = { ...s.y.l, ls: Math.min(s.y.l.ls ?? 0.1, 0.06) };
  const t = T(c, k.brand, { x: 0, y: 0, w: b.w - (mk === 'none' ? 0 : D + 6), size, face, color: ink, name: 'Brand', maxLines: 2 });
  c.hug(t, 1);
  const total = (mk === 'none' ? 0 : D + 6) + t.w;
  const x0 = o.align === 'center' ? b.x + (b.w - total) / 2 : o.align === 'right' ? b.x + b.w - total : b.x;
  const cy = b.y + b.h / 2;
  const out: Obj[] = [];
  if (mk !== 'none') {
    out.push(mk === 'ring' ? c.ellipse(x0, cy - D / 2, D, D, NONE, 'Brand mark', { stroke: { c: accent, w: Math.max(2, D * 0.18) } }) : c.rect(x0, cy - D / 2, D, D, accent, 'Brand mark', { radius: mk === 'disc' ? D / 2 : D * 0.24 }));
  }
  t.x = Math.round((x0 + (mk === 'none' ? 0 : D + 6)) * 100) / 100;
  t.y = Math.round((cy - t.h / 2) * 100) / 100;
  c.front(t);
  out.push(t);
  return an(out, E('fade', o.delay ?? 100, 500));
}

/**
 * Finish an ad: end() (static strip or 50 % rule) and, when animated, loop-friendly fades on the last page (every
 * animated object fades out in the last 0.45 s so the banner restarts cleanly).
 */
export function fin6(c: Ctx, k: Copy, ms: number, tr?: { type: string; ms: number }) {
  end(c, k, ms, tr);
  if (k.labels?.anim !== '1') return;
  const last = c.pages[c.pages.length - 1]!;
  for (const o of last.objects) if (o.anim?.enter && !o.anim.exit) o.anim.exit = { type: 'fade', ms: 450, delayMs: 0 };
}

/* ---------------- drawings (box coordinates) ---------------- */
/** Hang tag with a rounded body, cut corners at the top and an eyelet hole (fill rule: hole wound the other way). */
export function tagD(w: number, h: number, hole = 0.09): string {
  const k = w * 0.28, r = w * 0.06;
  const body = `M${n1(k)} 0H${n1(w - k)}L${n1(w)} ${n1(k)}V${n1(h - r)}Q${n1(w)} ${n1(h)} ${n1(w - r)} ${n1(h)}H${n1(r)}Q0 ${n1(h)} 0 ${n1(h - r)}V${n1(k)}Z`;
  const hr = w * hole, cy = k * 0.9;
  return body + `M${n1(w / 2 - hr)} ${n1(cy)}A${n1(hr)} ${n1(hr)} 0 1 0 ${n1(w / 2 + hr)} ${n1(cy)}A${n1(hr)} ${n1(hr)} 0 1 0 ${n1(w / 2 - hr)} ${n1(cy)}Z`;
}
/** Paper with a zig-zag (torn receipt) bottom edge. */
export function receiptD(w: number, h: number, n = 18, t = 0.025): string {
  const z = w / n, a = h * t;
  let d = `M0 0H${n1(w)}V${n1(h - a)}`;
  for (let i = n; i > 0; i--) d += `L${n1(i * z - z / 2)} ${n1(h)}L${n1((i - 1) * z)} ${n1(h - a)}`;
  return d + 'Z';
}
/** Shop awning: scalloped stripes band (returns [stripes, scallop edge]). */
export function awningD(w: number, h: number, n = 8): [string, string] {
  const sw = w / n, sh = h * 0.72;
  let st = '', ed = '';
  for (let i = 0; i < n; i++) {
    const x = i * sw;
    if (i % 2 === 0) st += `M${n1(x)} 0H${n1(x + sw)}V${n1(sh)}H${n1(x)}Z`;
    ed += `M${n1(x)} ${n1(sh)}A${n1(sw / 2)} ${n1(h - sh)} 0 0 0 ${n1(x + sw)} ${n1(sh)}Z`;
  }
  return [st, ed];
}
/** Stepped podium (two cylinders seen slightly from above): [tops, sides]. */
export function podiumD(w: number, h: number): [string, string] {
  const e = h * 0.16;
  const lo = { x: 0, w, y: h * 0.42 }, hi = { x: w * 0.16, w: w * 0.68, y: 0 };
  const cyl = (x: number, ww: number, y: number, hh: number) => `M${n1(x)} ${n1(y + e / 2)}V${n1(y + hh - e / 2)}A${n1(ww / 2)} ${n1(e / 2)} 0 0 0 ${n1(x + ww)} ${n1(y + hh - e / 2)}V${n1(y + e / 2)}Z`;
  const top = (x: number, ww: number, y: number) => `M${n1(x)} ${n1(y + e / 2)}A${n1(ww / 2)} ${n1(e / 2)} 0 1 1 ${n1(x + ww)} ${n1(y + e / 2)}A${n1(ww / 2)} ${n1(e / 2)} 0 1 1 ${n1(x)} ${n1(y + e / 2)}Z`;
  return [top(lo.x, lo.w, lo.y) + top(hi.x, hi.w, hi.y), cyl(lo.x, lo.w, lo.y, h - lo.y) + cyl(hi.x, hi.w, hi.y, lo.y - hi.y + e)];
}
/** Barcode bars from a seed string (w x h). */
export function barcodeD(w: number, h: number, seed: string): string {
  let d = '', x = 0, i = 0;
  while (x < w - 2) {
    const code = seed.charCodeAt(i % seed.length) + i * 7;
    const bw = (1 + (code % 3)) * (w / 95), gap = (1 + ((code >> 2) % 2)) * (w / 95);
    if (x + bw > w) break;
    d += `M${n1(x)} 0H${n1(x + bw)}V${n1(h)}H${n1(x)}Z`;
    x += bw + gap; i++;
  }
  return d;
}
/** Ticket outline with half-circle notches on both long sides at notch fraction (clockwise). */
export function notchD(w: number, h: number, r: number, at = 0.68, rad = 0): string {
  const x = w * at;
  return `M${n1(rad)} 0H${n1(x - r)}A${n1(r)} ${n1(r)} 0 0 0 ${n1(x + r)} 0H${n1(w - rad)}Q${n1(w)} 0 ${n1(w)} ${n1(rad)}V${n1(h - rad)}Q${n1(w)} ${n1(h)} ${n1(w - rad)} ${n1(h)}H${n1(x + r)}A${n1(r)} ${n1(r)} 0 0 0 ${n1(x - r)} ${n1(h)}H${n1(rad)}Q0 ${n1(h)} 0 ${n1(h - rad)}V${n1(rad)}Q0 0 ${n1(rad)} 0Z`;
}
/** Dashed vertical line (dash segments) as a path. */
export function vdash(h: number, t: number, dl: number, g: number): string {
  let d = '';
  for (let y = 0; y < h; y += dl + g) d += `M0 ${n1(y)}H${n1(t)}V${n1(Math.min(h, y + dl))}H0Z`;
  return d;
}
/** Dashed horizontal line. */
export function hdash(w: number, t: number, dl: number, g: number): string {
  let d = '';
  for (let x = 0; x < w; x += dl + g) d += `M${n1(x)} 0H${n1(Math.min(w, x + dl))}V${n1(t)}H${n1(x)}Z`;
  return d;
}
/** Stitched frame: dashes along a rounded rectangle inset (approximation with straight dashes). */
export function stitchD(w: number, h: number, t: number, dl: number, g: number): string {
  let d = '';
  for (let x = 0; x < w; x += dl + g) { const x1 = Math.min(w, x + dl); d += `M${n1(x)} 0H${n1(x1)}V${n1(t)}H${n1(x)}Z M${n1(x)} ${n1(h - t)}H${n1(x1)}V${n1(h)}H${n1(x)}Z`; }
  for (let y = dl + g; y < h - dl; y += dl + g) { const y1 = Math.min(h - t, y + dl); d += `M0 ${n1(y)}H${n1(t)}V${n1(y1)}H0Z M${n1(w - t)} ${n1(y)}H${n1(w)}V${n1(y1)}H${n1(w - t)}Z`; }
  return d;
}
/** Wax seal blob (wavy circle). */
export function waxD(D: number, n = 14, j = 0.06): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 4; i++) { const a = (i / (n * 4)) * Math.PI * 2, r = D / 2 * (1 - j + j * Math.cos(a * n)); pts.push([D / 2 + Math.cos(a) * r, D / 2 + Math.sin(a) * r]); }
  return poly(pts);
}
/** Laurel-free foil leaf (simple pointed leaf) w x h. */
export const leaf6 = (w: number, h: number) => `M${n1(w / 2)} 0C${n1(w * 1.05)} ${n1(h * 0.35)} ${n1(w * 0.8)} ${n1(h * 0.85)} ${n1(w / 2)} ${n1(h)}C${n1(w * 0.2)} ${n1(h * 0.85)} ${n1(-w * 0.05)} ${n1(h * 0.35)} ${n1(w / 2)} 0Z`;
/** Diagonal stripes clipped to a w x h box (n stripes, k = stripe width ratio). */
export function stripes(w: number, h: number, n: number, k = 0.5, slope = 1): string {
  const step = (w + h * slope) / n;
  let d = '';
  for (let i = 0; i < n + 1; i++) {
    const x0 = i * step - h * slope, x1 = x0 + step * k;
    const pts: Pt[] = [[x0, h], [x1, h], [x1 + h * slope, 0], [x0 + h * slope, 0]];
    const cl = pts.map(([x, y]) => [Math.max(0, Math.min(w, x)), y] as Pt);
    if (cl.some(([x], j) => x !== pts[j]![0])) {
      // clip by intersecting with box via simple sampling of the parallelogram edges
      const seg: Pt[] = [];
      const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      const edges: [Pt, Pt][] = [[pts[0]!, pts[1]!], [pts[1]!, pts[2]!], [pts[2]!, pts[3]!], [pts[3]!, pts[0]!]];
      for (const [a, b] of edges) for (let s = 0; s <= 12; s++) { const p = lerp(a, b, s / 12); seg.push([Math.max(0, Math.min(w, p[0])), p[1]]); }
      d += poly(seg);
    } else d += poly(pts);
  }
  return d;
}
/** Small star-burst sticker. */
export function burst6(D: number, n = 20, k = 0.86): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = (i % 2 ? k : 1) * D / 2; pts.push([D / 2 + Math.cos(a) * r, D / 2 + Math.sin(a) * r]); }
  return poly(pts);
}
/** Rounded rect outline ring (outer clockwise, inner counter-clockwise). */
export function ringRR(w: number, h: number, r: number, t: number): string {
  const inner = (x: number, y: number, ww: number, hh: number, rr0: number) => `M${n1(x + rr0)} ${n1(y)}Q${n1(x)} ${n1(y)} ${n1(x)} ${n1(y + rr0)}V${n1(y + hh - rr0)}Q${n1(x)} ${n1(y + hh)} ${n1(x + rr0)} ${n1(y + hh)}H${n1(x + ww - rr0)}Q${n1(x + ww)} ${n1(y + hh)} ${n1(x + ww)} ${n1(y + hh - rr0)}V${n1(y + rr0)}Q${n1(x + ww)} ${n1(y)} ${n1(x + ww - rr0)} ${n1(y)}Z`;
  return rr(0, 0, w, h, r) + inner(t, t, w - 2 * t, h - 2 * t, Math.max(0, r - t));
}
/** Split "a|b" rows. */
export const pairs = (items: string[] | undefined): [string, string, string][] => (items ?? []).map((s) => { const [a, b, x] = s.split('|'); return [(a ?? '').trim(), (b ?? '').trim(), (x ?? '').trim()]; });
/** Shadow helper scaled to u. */
export const soft = (c: Ctx, a = 0.18, y = 1.2, blur = 4) => ({ c: withAlpha('#000000', a), x: 0, y: y * c.u, blur: blur * c.u });
export { mix, circ, rr, poly, push, withAlpha, contrast };
export type { ShapeObj };
