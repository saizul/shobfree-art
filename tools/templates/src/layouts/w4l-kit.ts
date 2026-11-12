/**
 * W4-L helpers for the w4l-* "editorial style sets" (magazine typography, Swiss grids, gold-foil-look gradients,
 * duotone photo treatments on the existing CC0 photos, hand-drawn doodles we draw ourselves).
 * Not a layout module: NOT registered in LAYOUTS. Re-uses W4-A / W4-D / W4-G helpers read-only.
 * Every drawing is original geometry written for ShobFree Art.
 */
import type { Fill, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { mix, withAlpha, contrast } from '../color.ts';
import { tb, tx, vmid, pair, pp, hole, ellPts, disc, rrect, thick, rectP, read, onColor, dk, lt, faceOf, stack, ringD, arcBand, halftone, diagStripes, stampD, leader, grain, starPts, parts, soft, foot, type Box, type Item, type Pt } from './w4g-kit.ts';
import { photo, ARCH, OVAL, divider, frameRing, heartPts } from './w4d-kit.ts';
import { pill } from './common.ts';
import './w4l-fonts.ts';

export { tb, tx, vmid, pair, pp, hole, ellPts, disc, rrect, thick, rectP, read, onColor, dk, lt, faceOf, stack, ringD, arcBand, halftone, diagStripes, stampD, leader, grain, starPts, parts, soft, foot, photo, ARCH, OVAL, divider, frameRing, heartPts, pill, mix, withAlpha, contrast };
export type { Box, Item, Pt };

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- aspect ---------------- */
export interface Lf { W: number; H: number; u: number; M: number; a: number; ultra: boolean; wide: boolean; sq: boolean; port: boolean; tall: boolean; xtall: boolean }
/** Aspect classes: ultra (banners < 0.42), wide (< 0.85), sq, port (card / 4:5), tall (story), xtall (bookmark, roll-up). */
export function lf(c: Ctx, m = 7): Lf {
  const a = c.H / c.W;
  return { W: c.W, H: c.H, u: c.u, M: m * c.u, a, ultra: a < 0.42, wide: a < 0.85, sq: a >= 0.85 && a <= 1.12, port: a > 1.12 && a <= 1.62, tall: a > 1.62, xtall: a > 2.2 };
}

/* ---------------- faces ---------------- */
const F = (font: string, weight: number, o: Partial<Face> = {}): Face => faceOf(font, weight, o);
export const FX = {
  didone: () => F('bodoni-moda', 700, { lineH: 1.0 }),
  didoneBlack: () => F('bodoni-moda', 900, { lineH: 0.95, ls: -0.01 }),
  didoneIt: () => F('bodoni-moda', 400, { italic: true, lineH: 1.08 }),
  play: () => F('playfair-display', 900, { lineH: 1.0, ls: -0.01 }),
  playIt: () => F('playfair-display', 400, { italic: true, lineH: 1.1 }),
  garIt: () => F('cormorant-garamond', 500, { italic: true, lineH: 1.08, scale: 1.12 }),
  gar: () => F('cormorant-garamond', 700, { lineH: 1.04, scale: 1.08 }),
  serifBody: () => F('source-serif-4', 400, { lineH: 1.42 }),
  serifIt: () => F('spectral', 400, { italic: true, lineH: 1.35 }),
  dmIt: () => F('dm-serif-display', 400, { italic: true, lineH: 1.05 }),
  yeseva: () => F('yeseva-one', 400, { lineH: 1.05 }),
  swiss: () => F('inter', 900, { lineH: 0.94, ls: -0.035 }),
  swissB: () => F('inter', 700, { lineH: 1.12, ls: -0.01 }),
  swissR: () => F('inter', 400, { lineH: 1.4 }),
  grot: () => F('archivo', 900, { lineH: 0.95, ls: -0.02 }),
  mono: () => F('ibm-plex-mono', 400, { lineH: 1.35 }),
  monoB: () => F('ibm-plex-mono', 700, { lineH: 1.3, ls: 0.04 }),
  cinzel: () => F('cinzel', 700, { lineH: 1.08, ls: 0.1 }),
  cinzelB: () => F('cinzel', 900, { lineH: 1.05, ls: 0.06 }),
  poiret: () => F('poiret-one', 400, { lineH: 1.1, ls: 0.12 }),
  script: () => F('pinyon-script', 400, { lineH: 1.15, scale: 1.3 }),
  vibes: () => F('great-vibes', 400, { lineH: 1.15, scale: 1.3 }),
  hand: () => F('caveat', 700, { lineH: 1.0, scale: 1.25 }),
  handR: () => F('caveat', 400, { lineH: 1.05, scale: 1.25 }),
  kalam: () => F('kalam', 700, { lineH: 1.1, scale: 1.05 }),
  marker: () => F('permanent-marker', 400, { lineH: 1.05 }),
  print: () => F('patrick-hand', 400, { lineH: 1.2, scale: 1.08 }),
  orbit: () => F('orbitron', 900, { lineH: 1.05, ls: 0.02, scale: 0.92 }),
  pixel: () => F('press-start-2p', 400, { lineH: 1.4, scale: 0.62 }),
  russo: () => F('russo-one', 400, { lineH: 1.02 }),
  cond: () => F('barlow-condensed', 900, { lineH: 0.92, scale: 1.12 }),
  condB: () => F('barlow-condensed', 700, { lineH: 1.0, ls: 0.04, scale: 1.12 }),
  oswald: () => F('oswald', 700, { lineH: 1.0, scale: 1.08 }),
  franklin: () => F('libre-franklin', 900, { lineH: 0.98, ls: -0.02 }),
  abril: () => F('abril-fatface', 400, { lineH: 1.0 }),
};
/** Face by short name (labels.hf etc. may also give a manifest family id). */
export function fx(name: string | undefined, fallback: Face): Face {
  if (!name) return fallback;
  const k = name as keyof typeof FX;
  return FX[k] ? FX[k]() : faceOf(name, 700);
}

/* ---------------- foil (gold-look gradients) ---------------- */
export type Tone = 'gold' | 'rose' | 'silver' | 'copper';
const TONES: Record<Tone, { dark: string[]; light: string[] }> = {
  // stops for use on light grounds (first stop dark enough for text) and on dark grounds (first stop light)
  gold: { dark: ['#7a5a1e', '#b8913f', '#8a6726', '#c9a24f', '#6d4f17'], light: ['#e3c77d', '#fbefc4', '#c9a24f', '#f3dc9a', '#b8913f'] },
  rose: { dark: ['#8e4a50', '#c07f86', '#9a565c', '#d3999e', '#7d3f45'], light: ['#e9b8b3', '#fbe2dc', '#cf8f8a', '#f2cbc4', '#c47f7a'] },
  silver: { dark: ['#4b5058', '#8a9099', '#5b616a', '#a3a9b1', '#43484f'], light: ['#d7dbe0', '#ffffff', '#b8bec6', '#eef0f3', '#a9afb7'] },
  copper: { dark: ['#7c3a16', '#b8642f', '#8c461d', '#cf7d45', '#6b3112'], light: ['#eab08a', '#fbd9c2', '#d48a5a', '#f2c3a3', '#c47645'] },
};
/** Foil-look linear gradient. onDark = the foil sits on a dark ground (light metal). */
export function foil(tone: Tone = 'gold', onDark = false, angle = 115): Fill {
  const s = onDark ? TONES[tone].light : TONES[tone].dark;
  return { t: 'linear', angle, stops: s.map((c, i) => ({ o: i / (s.length - 1), c })) };
}
/** Solid colour representing the foil (for strokes / readable checks). */
export const foilSolid = (tone: Tone = 'gold', onDark = false) => (onDark ? TONES[tone].light[0]! : TONES[tone].dark[0]!);
/** Bright highlight colour of the foil (decor only). */
export const foilHi = (tone: Tone = 'gold') => TONES[tone].light[1]!;

/* ---------------- duotone photo ---------------- */
/**
 * Duotone treatment of an existing CC0 photo: grayscale image, a "screen" layer in the shadow colour and a
 * "multiply" layer in the highlight colour, so blacks map to `dark` and whites to `light`. Falls back to a
 * two-tone gradient + halftone when no photo matches. `mask` = unit-space SVG path (0..1).
 */
export function duo(c: Ctx, x: number, y: number, w: number, h: number, dark: string, light: string, hint?: string, o: { mask?: string; name?: string; contrast?: number } = {}): Obj[] {
  const mask = o.mask ? { mask: { d: o.mask } } : {};
  const im = c.photoBg(x, y, w, h, hint, { filters: { grayscale: true, contrast: o.contrast ?? 0.18 }, ...mask } as never);
  if (!im) {
    const a = c.rect(x, y, w, h, { t: 'linear', angle: 150, stops: [{ o: 0, c: light }, { o: 1, c: dark }] }, 'Duotone fallback', mask);
    const b = c.path(x, y, w, h, halftone(w, h, Math.max(w, h) / 34, 'radial', 0.42), withAlpha(dark, 0.35), 'Duotone halftone', mask);
    return [a, b];
  }
  const s = c.rect(x, y, w, h, dark, 'Duotone shadows', { blend: 'screen', ...mask });
  const m = c.rect(x, y, w, h, light, 'Duotone highlights', { blend: 'multiply', ...mask });
  return [im, s, m];
}

/* ---------------- hand-drawn doodles (stroked open paths) ---------------- */
const J = (r: () => number, a: number) => (r() - 0.5) * 2 * a;
/** Smooth path through points (Catmull-Rom -> cubic Béziers). */
export function smooth(pts: Pt[], closed = false): string {
  if (pts.length < 2) return '';
  const P = closed ? [pts[pts.length - 1]!, ...pts, pts[0]!, pts[1]!] : [pts[0]!, ...pts, pts[pts.length - 1]!];
  let d = `M${f1(P[1]![0])} ${f1(P[1]![1])}`;
  for (let i = 1; i < P.length - 2; i++) {
    const p0 = P[i - 1]!, p1 = P[i]!, p2 = P[i + 1]!, p3 = P[i + 2]!;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
/** Jitter points a little (hand-drawn wobble). */
export const wob = (pts: Pt[], r: () => number, a: number): Pt[] => pts.map(([x, y]) => [x + J(r, a), y + J(r, a)]);
/** Add a stroked doodle path (no fill). */
export function ink(c: Ctx, x: number, y: number, w: number, h: number, d: string, col: string, t: number, name: string, extra: Partial<ShapeObj> = {}): ShapeObj {
  return c.path(x, y, w, h, d, { t: 'none' }, name, { stroke: { c: col, w: t, cap: 'round', join: 'round' }, ...extra });
}
export const D = {
  /** Swoosh underline (two passes). */
  underline: (w: number, h: number, r: () => number) => {
    const a = wob([[0, h * 0.6], [w * 0.3, h * 0.45], [w * 0.65, h * 0.5], [w, h * 0.35]], r, h * 0.08);
    const b = wob([[w * 0.06, h * 0.9], [w * 0.4, h * 0.72], [w * 0.75, h * 0.78], [w * 0.95, h * 0.62]], r, h * 0.08);
    return smooth(a) + smooth(b);
  },
  /** Hand-drawn loop around something (1.15 turns). */
  loop: (w: number, h: number, r: () => number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 26; i++) { const a = -2.2 + (i / 26) * Math.PI * 2.3, k = 1 + J(r, 0.04) + i * 0.002; pts.push([w / 2 + Math.cos(a) * w * 0.48 * k, h / 2 + Math.sin(a) * h * 0.46 * k]); }
    return smooth(pts);
  },
  /** Outline star with wobble (closed). */
  star: (s: number, r: () => number) => 'M' + wob(starPts(s / 2, s / 2, s * 0.48, 5, 0.46), r, s * 0.02).map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z',
  /** Four-point sparkle (filled outline path). */
  sparkle: (s: number) => {
    const h = s / 2, k = s * 0.09;
    return `M${f1(h)} 0Q${f1(h + k)} ${f1(h - k)} ${f1(s)} ${f1(h)}Q${f1(h + k)} ${f1(h + k)} ${f1(h)} ${f1(s)}Q${f1(h - k)} ${f1(h + k)} 0 ${f1(h)}Q${f1(h - k)} ${f1(h - k)} ${f1(h)} 0Z`;
  },
  /** Wavy squiggle line. */
  squiggle: (w: number, h: number, n: number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= n * 4; i++) pts.push([(i / (n * 4)) * w, h / 2 + Math.sin((i / 4) * Math.PI * 2) * h * 0.42]);
    return smooth(pts);
  },
  /** Curved arrow with an open head; dir 1 = bends down, -1 = up. */
  arrow: (w: number, h: number, r: () => number, dir = 1) => {
    const a: Pt[] = wob([[0, h * (dir > 0 ? 0.2 : 0.8)], [w * 0.4, h * (dir > 0 ? 0.05 : 0.95)], [w * 0.75, h * 0.35], [w * 0.95, h * 0.7]], r, h * 0.03);
    const tip = a[a.length - 1]!;
    const head = `M${f1(tip[0] - w * 0.16)} ${f1(tip[1] - h * 0.02)}L${f1(tip[0])} ${f1(tip[1])}L${f1(tip[0] - w * 0.02)} ${f1(tip[1] - h * 0.3)}`;
    return smooth(a) + head;
  },
  /** Wobbly heart outline. */
  heart: (s: number, r: () => number) => smooth(wob(heartPts(s / 2, s / 2, s * 0.9, s * 0.85, 0, 22), r, s * 0.015), true),
  /** Spiral. */
  spiral: (s: number, turns = 2.6) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= turns * 14; i++) { const t = i / (turns * 14), a = t * turns * Math.PI * 2; pts.push([s / 2 + Math.cos(a) * s * 0.48 * t, s / 2 + Math.sin(a) * s * 0.48 * t]); }
    return smooth(pts);
  },
  /** Sun: circle + short rays. */
  sun: (s: number, r: () => number) => {
    const R = s * 0.24;
    let d = smooth(wob(ellPts(s / 2, s / 2, R, R, 0, 12), r, s * 0.01), true);
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + J(r, 0.06); d += `M${f1(s / 2 + Math.cos(a) * R * 1.4)} ${f1(s / 2 + Math.sin(a) * R * 1.4)}L${f1(s / 2 + Math.cos(a) * s * 0.48)} ${f1(s / 2 + Math.sin(a) * s * 0.48)}`; }
    return d;
  },
  /** Leaf with midrib. */
  leaf: (w: number, h: number) => `M${f1(w / 2)} ${f1(h)}C${f1(-w * 0.1)} ${f1(h * 0.6)} ${f1(w * 0.1)} ${f1(h * 0.1)} ${f1(w / 2)} 0C${f1(w * 0.9)} ${f1(h * 0.1)} ${f1(w * 1.1)} ${f1(h * 0.6)} ${f1(w / 2)} ${f1(h)}ZM${f1(w / 2)} ${f1(h)}L${f1(w / 2)} ${f1(h * 0.15)}`,
  /** Five-petal flower outline + centre. */
  flower: (s: number) => {
    let d = '';
    const c = s / 2, R = s * 0.28;
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; const px = c + Math.cos(a) * R, py = c + Math.sin(a) * R; d += smooth(ellPts(px, py, s * 0.2, s * 0.13, a, 10), true); }
    return d + smooth(ellPts(c, c, s * 0.09, s * 0.09, 0, 8), true);
  },
  /** Zig-zag scribble fill (marker hatch) inside w x h. */
  scribble: (w: number, h: number, n: number, r: () => number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= n; i++) pts.push([(i / n) * w + J(r, w * 0.01), i % 2 ? h * (0.92 + J(r, 0.04)) : h * (0.08 + J(r, 0.04))]);
    return 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L');
  },
  /** Wobbly rectangle frame (closed). */
  box: (w: number, h: number, r: () => number, a: number) => smooth(wob([[0, 0], [w / 2, 0], [w, 0], [w, h / 2], [w, h], [w / 2, h], [0, h], [0, h / 2]], r, a), true),
  /** Coffee cup with steam. */
  cup: (s: number) => `M${f1(s * 0.15)} ${f1(s * 0.42)}H${f1(s * 0.72)}V${f1(s * 0.7)}C${f1(s * 0.72)} ${f1(s * 0.86)} ${f1(s * 0.6)} ${f1(s * 0.94)} ${f1(s * 0.44)} ${f1(s * 0.94)}C${f1(s * 0.27)} ${f1(s * 0.94)} ${f1(s * 0.15)} ${f1(s * 0.86)} ${f1(s * 0.15)} ${f1(s * 0.7)}Z` +
    `M${f1(s * 0.72)} ${f1(s * 0.5)}C${f1(s * 0.92)} ${f1(s * 0.5)} ${f1(s * 0.92)} ${f1(s * 0.72)} ${f1(s * 0.72)} ${f1(s * 0.72)}` +
    `M${f1(s * 0.32)} ${f1(s * 0.32)}C${f1(s * 0.26)} ${f1(s * 0.22)} ${f1(s * 0.38)} ${f1(s * 0.16)} ${f1(s * 0.32)} ${f1(s * 0.05)}M${f1(s * 0.5)} ${f1(s * 0.32)}C${f1(s * 0.44)} ${f1(s * 0.22)} ${f1(s * 0.56)} ${f1(s * 0.16)} ${f1(s * 0.5)} ${f1(s * 0.05)}`,
  /** Open book. */
  book: (s: number) => `M${f1(s / 2)} ${f1(s * 0.3)}C${f1(s * 0.38)} ${f1(s * 0.2)} ${f1(s * 0.18)} ${f1(s * 0.2)} ${f1(s * 0.04)} ${f1(s * 0.26)}V${f1(s * 0.8)}C${f1(s * 0.18)} ${f1(s * 0.74)} ${f1(s * 0.38)} ${f1(s * 0.74)} ${f1(s / 2)} ${f1(s * 0.84)}C${f1(s * 0.62)} ${f1(s * 0.74)} ${f1(s * 0.82)} ${f1(s * 0.74)} ${f1(s * 0.96)} ${f1(s * 0.8)}V${f1(s * 0.26)}C${f1(s * 0.82)} ${f1(s * 0.2)} ${f1(s * 0.62)} ${f1(s * 0.2)} ${f1(s / 2)} ${f1(s * 0.3)}ZM${f1(s / 2)} ${f1(s * 0.3)}V${f1(s * 0.84)}`,
  /** Pine tree (zig-zag outline + trunk). */
  pine: (w: number, h: number) => `M${f1(w / 2)} 0L${f1(w * 0.2)} ${f1(h * 0.32)}H${f1(w * 0.36)}L${f1(w * 0.1)} ${f1(h * 0.6)}H${f1(w * 0.3)}L0 ${f1(h * 0.86)}H${f1(w)}L${f1(w * 0.7)} ${f1(h * 0.6)}H${f1(w * 0.9)}L${f1(w * 0.64)} ${f1(h * 0.32)}H${f1(w * 0.8)}ZM${f1(w / 2)} ${f1(h * 0.86)}V${f1(h)}`,
  /** Candle with flame. */
  candle: (w: number, h: number) => `M${f1(w * 0.25)} ${f1(h * 0.4)}H${f1(w * 0.75)}V${f1(h)}H${f1(w * 0.25)}ZM${f1(w / 2)} ${f1(h * 0.4)}V${f1(h * 0.32)}M${f1(w / 2)} ${f1(h * 0.3)}C${f1(w * 0.3)} ${f1(h * 0.2)} ${f1(w * 0.42)} ${f1(h * 0.1)} ${f1(w / 2)} 0C${f1(w * 0.58)} ${f1(h * 0.1)} ${f1(w * 0.7)} ${f1(h * 0.2)} ${f1(w / 2)} ${f1(h * 0.3)}Z`,
  /** Gift box with bow. */
  gift: (s: number) => `M${f1(s * 0.1)} ${f1(s * 0.42)}H${f1(s * 0.9)}V${f1(s * 0.95)}H${f1(s * 0.1)}ZM${f1(s * 0.04)} ${f1(s * 0.28)}H${f1(s * 0.96)}V${f1(s * 0.42)}H${f1(s * 0.04)}ZM${f1(s / 2)} ${f1(s * 0.28)}V${f1(s * 0.95)}` +
    `M${f1(s / 2)} ${f1(s * 0.28)}C${f1(s * 0.3)} ${f1(s * 0.05)} ${f1(s * 0.12)} ${f1(s * 0.2)} ${f1(s / 2)} ${f1(s * 0.28)}C${f1(s * 0.88)} ${f1(s * 0.2)} ${f1(s * 0.7)} ${f1(s * 0.05)} ${f1(s / 2)} ${f1(s * 0.28)}`,
  /** Paper plane. */
  plane: (s: number) => `M${f1(s * 0.02)} ${f1(s * 0.45)}L${f1(s * 0.98)} ${f1(s * 0.08)}L${f1(s * 0.62)} ${f1(s * 0.92)}L${f1(s * 0.45)} ${f1(s * 0.58)}ZM${f1(s * 0.45)} ${f1(s * 0.58)}L${f1(s * 0.98)} ${f1(s * 0.08)}`,
  /** Game controller outline with d-pad and buttons. */
  pad: (w: number, h: number) => smooth([[w * 0.2, h * 0.12], [w * 0.8, h * 0.12], [w * 0.97, h * 0.55], [w * 0.88, h * 0.95], [w * 0.7, h * 0.7], [w * 0.3, h * 0.7], [w * 0.12, h * 0.95], [w * 0.03, h * 0.55]], true) +
    `M${f1(w * 0.22)} ${f1(h * 0.42)}H${f1(w * 0.36)}M${f1(w * 0.29)} ${f1(h * 0.3)}V${f1(h * 0.54)}` + smooth(ellPts(w * 0.68, h * 0.36, w * 0.035, w * 0.035, 0, 8), true) + smooth(ellPts(w * 0.76, h * 0.5, w * 0.035, w * 0.035, 0, 8), true),
  /** Check mark in a box (ballot). */
  ballot: (s: number) => `M${f1(s * 0.08)} ${f1(s * 0.2)}H${f1(s * 0.8)}V${f1(s * 0.92)}H${f1(s * 0.08)}ZM${f1(s * 0.22)} ${f1(s * 0.55)}L${f1(s * 0.42)} ${f1(s * 0.75)}L${f1(s * 0.96)} ${f1(s * 0.05)}`,
  /** Pumpkin outline. */
  pumpkin: (w: number, h: number) => smooth(ellPts(w / 2, h * 0.58, w * 0.46, h * 0.4, 0, 14), true) + smooth(ellPts(w / 2, h * 0.58, w * 0.18, h * 0.4, 0, 12), true) + `M${f1(w / 2)} ${f1(h * 0.2)}C${f1(w * 0.5)} ${f1(h * 0.1)} ${f1(w * 0.56)} ${f1(h * 0.04)} ${f1(w * 0.62)} 0`,
  /** Wine/champagne glass. */
  glass: (w: number, h: number) => `M${f1(w * 0.1)} 0H${f1(w * 0.9)}L${f1(w * 0.6)} ${f1(h * 0.55)}H${f1(w * 0.4)}ZM${f1(w / 2)} ${f1(h * 0.55)}V${f1(h * 0.94)}M${f1(w * 0.22)} ${f1(h)}H${f1(w * 0.78)}`,
  /** House outline. */
  house: (s: number) => `M${f1(s * 0.06)} ${f1(s * 0.48)}L${f1(s / 2)} ${f1(s * 0.08)}L${f1(s * 0.94)} ${f1(s * 0.48)}M${f1(s * 0.16)} ${f1(s * 0.4)}V${f1(s * 0.94)}H${f1(s * 0.84)}V${f1(s * 0.4)}M${f1(s * 0.4)} ${f1(s * 0.94)}V${f1(s * 0.66)}H${f1(s * 0.6)}V${f1(s * 0.94)}`,
  /** Music note pair. */
  note: (s: number) => smooth(ellPts(s * 0.22, s * 0.8, s * 0.13, s * 0.1, -0.4, 10), true) + smooth(ellPts(s * 0.74, s * 0.7, s * 0.13, s * 0.1, -0.4, 10), true) + `M${f1(s * 0.34)} ${f1(s * 0.78)}V${f1(s * 0.12)}L${f1(s * 0.86)} ${f1(s * 0.02)}V${f1(s * 0.68)}M${f1(s * 0.34)} ${f1(s * 0.26)}L${f1(s * 0.86)} ${f1(s * 0.16)}`,
  /** Dove of peace (simple contour). */
  dove: (w: number, h: number) => smooth([[w * 0.02, h * 0.5], [w * 0.22, h * 0.36], [w * 0.36, h * 0.42], [w * 0.5, h * 0.05], [w * 0.62, h * 0.38], [w * 0.98, h * 0.3], [w * 0.7, h * 0.6], [w * 0.5, h * 0.8], [w * 0.24, h * 0.66]], true),
};

/* ---------------- Swiss grid ---------------- */
/** Hairline grid (cols × rows) inside a box, returned as one filled path (thin rects). */
export function gridD(w: number, h: number, cols: number, rows: number, t: number): string {
  let d = '';
  for (let i = 0; i <= cols; i++) d += pp(rectP((i / cols) * w - t / 2, 0, t, h));
  for (let j = 0; j <= rows; j++) d += pp(rectP(0, (j / rows) * h - t / 2, w, t));
  return d;
}

/* ---------------- editorial bits ---------------- */
/** Issue line between two hairlines ("Vol. 4 · No. 11 · November 2026"). Returns objects (rules + text). */
export function issueLine(c: Ctx, s: string, x: number, y: number, w: number, size: number, col: string, rule: string, face?: Face, align: 'left' | 'center' | 'right' = 'center'): Obj[] {
  const t = c.text(s, { x, y: y + size * 0.55, w, size, color: col, align, maxLines: 1, name: 'Issue line', ...(face ? { face } : { role: 'label' }) });
  const r1 = c.rect(x, y, w, Math.max(1.5, size * 0.07), rule, 'Rule');
  const r2 = c.rect(x, t.y + t.h + size * 0.45, w, Math.max(1.5, size * 0.07), rule, 'Rule');
  return [r1, t, r2];
}
/** Drop-cap paragraph: big initial + body text wrapped beside it (first lines) and below. */
export function dropCap(c: Ctx, s: string, x: number, y: number, w: number, size: number, col: string, capCol: string, capFace: Face, bodyFace: Face, maxH: number): Obj[] {
  const first = s.trim()[0] ?? '';
  const rest = s.trim().slice(1);
  const cs = size * 3.3;
  const cap = c.text(first, { x, y: y - size * 0.15, w: cs * 0.95, size: cs, face: capFace, color: capCol, name: 'Drop cap', maxLines: 1, lineH: 0.9 });
  c.hug(cap, 0);
  const body = c.text(rest, { x: cap.x + cap.w + size * 0.5, y, w: w - cap.w - size * 0.5, size, face: bodyFace, color: col, name: 'Body', maxH, lineH: bodyFace.lineH ?? 1.4 });
  return [cap, body];
}

/* ---------------- post / stationery bits ---------------- */
/** Postmark: double ring with text inside + wavy cancellation lines to the left. */
export function postmark(c: Ctx, cx: number, cy: number, r: number, col: string, top: string, mid: string, o: { waves?: boolean; face?: Face } = {}): Obj[] {
  const u = c.u, t = Math.max(1.5, r * 0.045);
  const out: Obj[] = [];
  out.push(c.path(cx - r, cy - r, 2 * r, 2 * r, ringD(r, r, r, t, 56) + ringD(r, r, r * 0.8, t * 0.7, 56), col, 'Postmark ring'));
  if (o.waves !== false) {
    let d = '';
    for (let i = 0; i < 4; i++) { const yy = r * 0.55 + i * r * 0.3; const pts: Pt[] = []; for (let s = 0; s <= 24; s++) pts.push([(s / 24) * r * 2.2, yy + Math.sin((s / 24) * Math.PI * 4) * r * 0.07]); d += thick(pts, t * 0.9, false); }
    out.push(c.path(cx - r * 3.3, cy - r, r * 2.2, r * 2, d, col, 'Postmark waves'));
  }
  const s1 = Math.max(r * 0.2, c.minFont);
  const a = c.text(top, { x: cx - r * 0.8, y: 0, w: r * 1.6, size: s1, role: 'body', weight: 700, color: col, align: 'center', maxLines: 1, name: 'Postmark text' });
  const b = c.text(mid, { x: cx - r * 0.8, y: 0, w: r * 1.6, size: Math.max(r * 0.26, c.minFont), color: col, align: 'center', maxLines: 1, name: 'Postmark date', ...(o.face ? { face: o.face } : { role: 'head' }) });
  a.y = cy - (a.h + b.h + 0.4 * u) / 2; b.y = a.y + a.h + 0.4 * u;
  out.push(a, b);
  return out;
}
/** Perforated postage stamp with an inner colour panel; returns inner box. */
export function stamp(c: Ctx, x: number, y: number, w: number, h: number, paper: string, inner: Fill | string, o: { rot?: number; shadow?: boolean } = {}): Box {
  const pr = Math.min(w, h) * 0.045;
  c.path(x, y, w, h, stampD(w, h, pr), paper, 'Stamp paper', { ...(o.rot ? { rot: o.rot } : {}), ...(o.shadow !== false ? { shadow: soft(c, 0.14) } : {}) });
  const p = pr * 2.4;
  c.rect(x + p, y + p, w - 2 * p, h - 2 * p, inner, 'Stamp panel', o.rot ? { rot: o.rot } : {});
  return { x: x + p, y: y + p, w: w - 2 * p, h: h - 2 * p };
}
/** Address lines (writing rules) with optional pre-filled text. */
export function addressLines(c: Ctx, x: number, y: number, w: number, n: number, gap: number, col: string, t: number): Obj {
  let d = '';
  for (let i = 0; i < n; i++) d += pp(rectP(0, i * gap, w, t));
  return c.path(x, y, w, (n - 1) * gap + t, d, col, 'Address lines');
}

/* ---------------- text helpers ---------------- */
/** Fitted text inside a box with explicit faces: [string, size, face, color, name, lines?, gapU?] rows. */
export type Row = [string | undefined, number, Face | 'label' | 'body', string, string, number?, number?];
export function rows(c: Ctx, b: Box, rs: Row[], o: { align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom'; gap?: number; extra?: Item[] } = {}) {
  const items: Item[] = rs.filter((r) => !!r[0]).map(([s, size, face, color, name, lines, gap]) => ({
    s, size, color, name, lines: lines ?? 3, ...(gap !== undefined ? { gap } : {}),
    ...(face === 'label' ? { role: 'label' as const } : face === 'body' ? { role: 'body' as const } : { face }),
  }));
  return stack(c, b.x, b.w, b.y, b.y + b.h, [...items, ...(o.extra ?? [])], { align: o.align ?? 'left', anchor: o.anchor ?? 'middle', gap: o.gap ?? 1.6 });
}
/** Brand mark dot + brand name (small), left aligned at x,y. */
export function brandLine(c: Ctx, k: Copy, x: number, y: number, w: number, size: number, col: string, align: 'left' | 'center' | 'right' = 'left', face?: Face): TextObj | undefined {
  if (!k.brand) return undefined;
  return c.text(k.brand, { x, y, w, size, color: col, align, maxLines: 1, name: 'Brand', ...(face ? { face } : { role: 'label' }) });
}
/** First word(s) before "|" in a label, with fallback. */
export const lab = (k: Copy, key: string, fb = '') => k.labels?.[key] ?? fb;
/** Number-ish label (e.g. "No. 12"). */
export const big = (k: Copy, fb: string) => k.labels?.num ?? fb;
/** Theme hint for photos (labels.photo) or fallback theme. */
export const ph = (k: Copy, fb?: string) => k.labels?.photo ?? fb;
/** Colour pair for duotone from labels.duo ("#dark|#light") or palette defaults. */
export function duoCols(c: Ctx, k: Copy): [string, string] {
  const [a, b] = parts(k.labels?.duo);
  if (a && b) return [a, b];
  return c.pal.dark ? [c.pal.bg, c.pal.accent] : [c.pal.ink, mix(c.pal.accent2, '#ffffff', 0.25)];
}
/** Text colour that reads on bg: prefer `want`, fall back to black/white. */
export const on = (bg: string, want: string, need = 4.6) => (contrast(want, bg) >= need ? want : onColor(bg));
/** Small solid rectangle helper (rules). */
export const rule = (c: Ctx, x: number, y: number, w: number, t: number, col: string, name = 'Rule') => c.rect(x, y, w, t, col, name);
/** Corner ticks (crop-mark style) around a box. */
export function ticks(c: Ctx, b: Box, len: number, t: number, col: string): Obj {
  const { x, y, w, h } = b;
  const L = (px: number, py: number, dx: number, dy: number) => pp(rectP(Math.min(px, px + dx * len), py - t / 2, len, t)) + pp(rectP(px - t / 2, Math.min(py, py + dy * len), t, len));
  return c.path(0, 0, c.W, c.H, L(x, y, 1, 1) + L(x + w, y, -1, 1) + L(x, y + h, 1, -1) + L(x + w, y + h, -1, -1), col, 'Corner ticks');
}
/** Laurel-free simple seal: scalloped disc + ring (foil). */
export function seal(c: Ctx, cx: number, cy: number, r: number, fill: Fill | string, ringCol: string, name = 'Seal'): Obj[] {
  let pts: Pt[] = [];
  const n = 36;
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, k = i % 2 ? 0.93 : 1; pts.push([r + Math.cos(a) * r * k, r + Math.sin(a) * r * k]); }
  pts = pts.map(([x, y]) => [x, y]);
  return [c.path(cx - r, cy - r, 2 * r, 2 * r, pp(pts), fill, name), c.path(cx - r, cy - r, 2 * r, 2 * r, ringD(r, r, r * 0.8, Math.max(1.5, r * 0.035), 56), ringCol, name + ' ring')];
}
/** Pill helper re-export with defaults. */
export const chip = (c: Ctx, s: string, x: number, y: number, size: number, bg: string, fg: string, anchor: 'left' | 'center' | 'right' = 'left', name = 'Chip') => pill(c, s, { x, y, size, bg, color: fg, anchor, name, radius: size * 0.2 });
/** Hollow outline text helper (for big decorative numerals). */
export function hollow(c: Ctx, s: string, x: number, y: number, w: number, size: number, col: string, face: Face, name: string, align: 'left' | 'center' | 'right' = 'left'): TextObj {
  const t = c.text(s, { x, y, w, size, face, color: col, name, align, maxLines: 1, lineH: 0.9 });
  t.hollow = true;
  t.stroke = { c: col, w: Math.max(2, size * 0.018) };
  return t;
}
