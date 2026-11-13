/**
 * W5-E helpers + original vector art for the w5e-* animated occasion layouts (video invitations and animated
 * greetings). NOT a layout module (never spread into LAYOUTS). Animation helpers (`an`, `E`, `LP`, `done` with the
 * 50 % rule) come from w5b-kit; `st()` is a staged text stack that animates its lines in reading order.
 * Every drawing below is original geometry written for ShobFree Art (no traced artwork, no characters, no logos).
 */
import type { AnimSpec, Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  an, E, X, LP, ONE, done, T, col, cta, F, on, mix, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkle, sparkles, star, dots, rays,
  ringD, dashRing, heartD, blob, waveTop, lab, parts, pick, isDark, seal, laurel, faceOf, read, contrast, checkD, type Ln, type Item, type Pt,
} from './w5b-kit.ts';
import { thick } from './w4a-kit.ts';
import './w5e-fonts.ts';

export {
  an, E, X, LP, ONE, done, T, col, cta, F, on, mix, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkle, sparkles, star, dots, rays,
  ringD, dashRing, heartD, blob, waveTop, lab, parts, pick, isDark, seal, laurel, faceOf, read, contrast, checkD, thick,
};
export type { Ln, Item, Pt };

type Emph = NonNullable<AnimSpec['emphasis']>;

/* ---------------- aspect ---------------- */
/** 'tall' = 9:16, 'port' = 4:5 / 5:7, 'sq' = 1:1. */
export const asp = (c: Ctx): 'tall' | 'port' | 'sq' => { const a = c.H / c.W; return a > 1.55 ? 'tall' : a > 1.1 ? 'port' : 'sq'; };
/** Value by aspect. */
export const by = <V>(c: Ctx, tall: V, port: V, sq: V): V => { const a = asp(c); return a === 'tall' ? tall : a === 'port' ? port : sq; };

/* ---------------- faces ---------------- */
export const SF = {
  allura: () => faceOf('allura', 400, { lineH: 1.05 }),
  parisienne: () => faceOf('parisienne', 400, { lineH: 1.1 }),
  pinyon: () => faceOf('pinyon-script', 400, { lineH: 1.1 }),
  alex: () => faceOf('alex-brush', 400, { lineH: 1.05 }),
  tangerine: () => faceOf('tangerine', 700, { lineH: 0.95 }),
  playball: () => faceOf('playball', 400, { lineH: 1.1 }),
  pacifico: () => faceOf('pacifico', 400, { lineH: 1.25 }),
  lobster: () => faceOf('lobster', 400, { lineH: 1.1 }),
  dancing: () => faceOf('dancing-script', 700, { lineH: 1.1 }),
  kaushan: () => faceOf('kaushan-script', 400, { lineH: 1.15 }),
  marck: () => faceOf('marck-script', 400, { lineH: 1.1 }),
  satisfy: () => faceOf('satisfy', 400, { lineH: 1.15 }),
  cookie: () => faceOf('cookie', 400, { lineH: 1.05 }),
  courgette: () => faceOf('courgette', 400, { lineH: 1.15 }),
  damion: () => faceOf('damion', 400, { lineH: 1.1 }),
  handlee: () => faceOf('handlee', 400, { lineH: 1.25 }),
  patrick: () => faceOf('patrick-hand', 400, { lineH: 1.2 }),
  amatic: () => faceOf('amatic-sc', 700, { lineH: 1.0, scale: 1.3 }),
  cinzel: () => faceOf('cinzel', 700, { lineH: 1.12, ls: 0.06 }),
  cinzelR: () => faceOf('cinzel', 400, { lineH: 1.15, ls: 0.12 }),
  prata: () => faceOf('prata', 400, { lineH: 1.1 }),
  poiret: () => faceOf('poiret-one', 400, { lineH: 1.1, ls: 0.06 }),
  yeseva: () => faceOf('yeseva-one', 400, { lineH: 1.08 }),
  corm: () => faceOf('cormorant-garamond', 500, { lineH: 1.1, italic: true, scale: 1.12 }),
  cormB: () => faceOf('cormorant-garamond', 700, { lineH: 1.05, scale: 1.08 }),
  garaI: () => faceOf('eb-garamond', 400, { lineH: 1.2, italic: true }),
  bodoni: () => faceOf('bodoni-moda', 700, { lineH: 1.02 }),
  bodoniI: () => faceOf('bodoni-moda', 400, { lineH: 1.08, italic: true }),
  playI: () => faceOf('playfair-display', 400, { lineH: 1.12, italic: true }),
  play9: () => faceOf('playfair-display', 900, { lineH: 1.0 }),
  baskI: () => faceOf('libre-baskerville', 400, { lineH: 1.3, italic: true }),
  chewy: () => faceOf('chewy', 400, { lineH: 1.05 }),
  concert: () => faceOf('concert-one', 400, { lineH: 1.05 }),
  paytone: () => faceOf('paytone-one', 400, { lineH: 1.02 }),
  lilita: () => faceOf('lilita-one', 400, { lineH: 1.02 }),
  titan: () => faceOf('titan-one', 400, { lineH: 1.05 }),
  ultra: () => faceOf('ultra', 400, { lineH: 1.08 }),
  righteous: () => faceOf('righteous', 400, { lineH: 1.08 }),
  comfortaa: () => faceOf('comfortaa', 700, { lineH: 1.1 }),
  varela: () => faceOf('varela-round', 400, { lineH: 1.2 }),
  jost: (w = 700) => faceOf('jost', w, { lineH: 1.08 }),
  raleway: () => faceOf('raleway', 900, { lineH: 1.0, ls: -0.01 }),
  ralewayL: () => faceOf('raleway', 400, { lineH: 1.2, ls: 0.18, upper: true }),
  josefin: () => faceOf('josefin-sans', 400, { lineH: 1.2, ls: 0.22, upper: true }),
  mont: () => faceOf('montserrat', 900, { lineH: 0.98, ls: -0.01 }),
  montL: () => faceOf('montserrat', 500, { lineH: 1.2, ls: 0.2, upper: true }),
  abril: () => faceOf('abril-fatface', 400, { lineH: 1.02 }),
  monoton: () => faceOf('monoton', 400, { lineH: 1.1 }),
  bungee: () => faceOf('bungee', 400, { lineH: 1.05 }),
  audio: () => faceOf('audiowide', 400, { lineH: 1.1 }),
  bebas: () => faceOf('bebas-neue', 400, { lineH: 0.9, ls: 0.02 }),
  anton: () => faceOf('anton', 400, { lineH: 1.0 }),
  mono: () => faceOf('dm-mono', 500, { lineH: 1.3, ls: 0.06 }),
} satisfies Record<string, (w?: number) => Face>;
/** Face from a label key (`labels[key]` = an SF key or a manifest family id), else the default. */
export function lf(k: Copy, key: string, d: () => Face): Face {
  const v = k.labels?.[key];
  if (!v) return d();
  const f = (SF as Record<string, (w?: number) => Face>)[v];
  if (f) return f();
  return faceOf(v, Number(k.labels?.[key + 'w'] ?? 700));
}

/* ---------------- staged text ---------------- */
export interface SL extends Ln { fx?: string; fxMs?: number; emph?: Emph }
/**
 * Fitted vertical stack (shrinks until it fits [y0, y1]) whose lines enter one after another in reading order.
 * Returns col()'s result plus `t` = the next free delay.
 */
export function st(c: Ctx, x: number, w: number, y0: number, y1: number, items: (SL | ((k: number) => Obj[]) | null | false | undefined | '')[], o: { align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom'; gap?: number; t0?: number; step?: number; fx?: string } = {}) {
  const res = col(c, x, w, y0, y1, items as Item[], o);
  let t = o.t0 ?? 300;
  for (const it of items) {
    if (!it || typeof it === 'function' || !it.s) continue;
    const ob = res.o[it.name];
    if (!ob) continue;
    an(ob, E(it.fx ?? o.fx ?? 'rise', t, it.fxMs), it.emph);
    t += o.step ?? 220;
  }
  return { ...res, t };
}
/** "date · time" style detail line. */
export const joinD = (...a: (string | undefined)[]) => a.filter(Boolean).join('  ·  ');

/* ---------------- colour ---------------- */
export const dk = (c: string, t = 0.2) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
/** Text colour for a background: the palette ink if it passes, else black/white. */
export const inkFor = (c: Ctx, bg: string | string[]) => on(c.pal.ink, bg, 4.6);
/** A colour from labels (hex) or default. */
export const lc = (k: Copy, key: string, d: string) => { const v = k.labels?.[key]; return v && /^#[0-9a-f]{6}$/i.test(v) ? v : d; };

/* ---------------- art (original) ---------------- */
const f1 = (v: number) => Math.round(v * 10) / 10;
const rotP = (p: Pt, a: number, q: Pt): Pt => { const s = Math.sin(a), co = Math.cos(a), dx = p[0] - q[0], dy = p[1] - q[1]; return [q[0] + dx * co - dy * s, q[1] + dx * s + dy * co]; };
export const rotAll = (pts: Pt[], a: number, q: Pt) => pts.map((p) => rotP(p, a, q));
export const rectP = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const qpts = (a: Pt, b: Pt, ctl: Pt, n = 24): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, m = 1 - t; return [m * m * a[0] + 2 * m * t * ctl[0] + t * t * b[0], m * m * a[1] + 2 * m * t * ctl[1] + t * t * b[1]] as Pt; });

/** Crescent in an s x s box: outer disc minus a disc offset to the right by `off` (fraction of s), inner radius ratio k. */
export function crescent(s: number, k = 0.82, off = 0.26, tilt = -0.35): string {
  const R = s / 2, r = R * k, d = s * off, cx = R, cy = R;
  const xi = (R * R - r * r + d * d) / (2 * d), yi = Math.sqrt(Math.max(0, R * R - xi * xi));
  const th = Math.atan2(yi, xi);
  const pts: Pt[] = [];
  for (let i = 0; i <= 40; i++) { const a = th + (i / 40) * (Math.PI * 2 - 2 * th); pts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); }
  const p0 = Math.atan2(-yi, xi - d), p1 = Math.atan2(yi, xi - d) - Math.PI * 2;
  for (let i = 1; i < 40; i++) { const a = p0 + (i / 40) * (p1 - p0); pts.push([cx + d + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  return pp(rotAll(pts, tilt, [cx, cy]));
}
/** Eight-point star (two overlapping squares) centred in an s x s box; `t` > 0 makes it an outline of width t. */
export function star8(s: number, t = 0, x = 0, y = 0): string {
  const R = s / 2, P = (r: number) => Array.from({ length: 16 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 8, k = i % 2 ? 0.7654 : 1; return [x + R + Math.cos(a) * r * k, y + R + Math.sin(a) * r * k] as Pt; });
  return t ? pp(P(R)) + hole(P(R - t * 1.6)) : pp(P(R));
}
/** Tiled eight-point star outlines over w x h (cell size). */
export function star8Field(w: number, h: number, cell: number, t: number): string {
  let d = '';
  for (let y = 0, j = 0; y < h + cell; y += cell * 0.9, j++) for (let x = (j % 2) * cell * 0.5 - cell * 0.5; x < w + cell; x += cell) {
    if (x < -cell * 0.2 || y + cell * 0.8 > h + cell * 0.2 || x + cell * 0.8 > w + cell * 0.2) continue;
    d += star8(cell * 0.8, t, x + cell * 0.1, y);
  }
  return d;
}
/** Pointed arch (window / doorway) w x h; `t` > 0 = outline only. */
export function pointArch(w: number, h: number, t = 0, shoulder = 0.42): string {
  const P = (x0: number, y0: number, ww: number, hh: number): Pt[] => {
    const sy = y0 + hh * shoulder;
    const left = qpts([x0, sy], [x0 + ww / 2, y0], [x0, y0 + hh * shoulder * 0.25], 20);
    const right = qpts([x0 + ww / 2, y0], [x0 + ww, sy], [x0 + ww, y0 + hh * shoulder * 0.25], 20).slice(1);
    return [[x0, y0 + hh], ...left, ...right, [x0 + ww, y0 + hh]];
  };
  return t ? pp(P(0, 0, w, h)) + hole(P(t, t * 1.8, w - 2 * t, h - t * 1.8)) : pp(P(0, 0, w, h));
}
/** Round-top arch w x h (outline when t > 0). */
export function roundArch(w: number, h: number, t = 0): string {
  const P = (x0: number, y0: number, ww: number, hh: number): Pt[] => [[x0, y0 + hh], ...ellPts(x0 + ww / 2, y0 + ww / 2, ww / 2, ww / 2, 0, 30, Math.PI, Math.PI * 2), [x0 + ww, y0 + hh]];
  return t ? pp(P(0, 0, w, h)) + hole(P(t, t, w - 2 * t, h - t)) : pp(P(0, 0, w, h));
}
/** Firework burst: n spokes from r0 to R with a dot at each tip, in a 2R x 2R box. */
export function burst(R: number, n: number, t: number, r0 = 0.3): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const p0: Pt = [R + Math.cos(a) * R * r0, R + Math.sin(a) * R * r0], p1: Pt = [R + Math.cos(a) * R * 0.86, R + Math.sin(a) * R * 0.86];
    d += thick([p0, p1], t, true) + disc(R + Math.cos(a) * R * 0.95, R + Math.sin(a) * R * 0.95, t * 0.9, 10);
  }
  return d;
}
/** Sagging wire through (0,0)..(w,0) with sag `s`: points. */
export const wirePts = (w: number, s: number, n = 40): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [t * w, Math.sin(t * Math.PI) * s] as Pt; });
/** Light bulb hanging down at (x, y) (cap at top), size s. */
export function bulb(x: number, y: number, s: number, a = 0): string {
  const cap = rotAll(rectP(x - s * 0.18, y, s * 0.36, s * 0.3), a, [x, y]);
  const glass = rotAll([...ellPts(x, y + s * 0.78, s * 0.32, s * 0.48, 0, 24, -Math.PI * 0.15, Math.PI * 1.15)], a, [x, y]);
  return pp(cap) + pp(glass.concat([rotP([x - s * 0.14, y + s * 0.28], a, [x, y]), rotP([x + s * 0.14, y + s * 0.28], a, [x, y])].reverse()));
}
/** Gift box: { box, lid, ribbon, bow } in w x h (lid on top). */
export function gift(w: number, h: number) {
  const lh = h * 0.2, by0 = h * 0.38;
  const bowL = pp(ellPts(w * 0.36, by0 - h * 0.12, w * 0.15, h * 0.08, 0.5, 24)) + hole(ellPts(w * 0.38, by0 - h * 0.12, w * 0.06, h * 0.03, 0.5, 16));
  const bowR = pp(ellPts(w * 0.64, by0 - h * 0.12, w * 0.15, h * 0.08, -0.5, 24)) + hole(ellPts(w * 0.62, by0 - h * 0.12, w * 0.06, h * 0.03, -0.5, 16));
  return {
    box: pp(rectP(w * 0.06, by0 + lh, w * 0.88, h - by0 - lh)),
    lid: pp(rrect(0, by0, w, lh, w * 0.02)),
    ribbon: pp(rectP(w * 0.45, by0, w * 0.1, h - by0)),
    bow: bowL + bowR + disc(w / 2, by0 - h * 0.05, w * 0.05),
  };
}
/** Theatre curtain panel (left side; mirror with `right`): { cloth, folds } in w x h. */
export function curtain(w: number, h: number, right = false, folds = 5) {
  const M = (p: Pt): Pt => (right ? [w - p[0], p[1]] : p);
  const edge: Pt[] = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40; edge.push([w * (1 - 0.32 * Math.sin(t * Math.PI * 0.5) ** 2) - Math.sin(t * Math.PI * 7) * w * 0.012, t * h]); }
  const cloth = pp(([[0, 0], ...edge, [0, h]] as Pt[]).map(M));
  let fd = '';
  for (let i = 1; i <= folds; i++) {
    const x0 = (i / (folds + 1)) * w * 0.86;
    const pts: Pt[] = Array.from({ length: 21 }, (_, j) => { const t = j / 20; return [x0 * (1 - 0.3 * Math.sin(t * Math.PI * 0.5) ** 2), t * h] as Pt; });
    fd += thick(pts.map(M), w * 0.035, false);
  }
  return { cloth, folds: fd };
}
/** Valance (scalloped pelmet) across w, depth h. */
export function valance(w: number, h: number, n = 7): string {
  const pts: Pt[] = [[0, 0], [w, 0]];
  const bot: Pt[] = [];
  for (let i = 0; i <= n * 12; i++) { const t = i / (n * 12), x = w - t * w; bot.push([x, h * 0.55 + Math.abs(Math.sin(t * n * Math.PI)) * h * 0.45]); }
  return pp([...pts, ...bot]);
}
/** Snow globe: { glass, base, shine } in w x h. */
export function globe(w: number, h: number) {
  const r = w / 2, cy = r;
  return {
    glass: disc(r, cy, r, 64),
    base: pp([[w * 0.14, h * 0.82], [w * 0.86, h * 0.82], [w * 0.96, h], [w * 0.04, h]]) + pp(rrect(w * 0.18, h * 0.76, w * 0.64, h * 0.08, h * 0.02)),
    shine: pp(ellPts(r * 0.58, cy * 0.52, r * 0.1, r * 0.26, 0.6, 20)),
  };
}
/** Window frame (outer w x h, 4 panes) as a frame with holes; t = bar width. */
export function windowFrame(w: number, h: number, t: number): string {
  const iw = (w - 3 * t) / 2, ih = (h - 3 * t) / 2;
  let d = pp(rectP(0, 0, w, h));
  for (const [px, py] of [[t, t], [2 * t + iw, t], [t, 2 * t + ih], [2 * t + iw, 2 * t + ih]] as Pt[]) d += hole(rectP(px, py, iw, ih));
  return d;
}
/** Heartbeat line across w (thickness t), peak in the middle. */
export function ecg(w: number, h: number, t: number): string {
  const m = h / 2;
  const pts: Pt[] = [[0, m], [w * 0.3, m], [w * 0.34, m - h * 0.12], [w * 0.38, m], [w * 0.42, m], [w * 0.46, m + h * 0.2], [w * 0.5, 0], [w * 0.54, h], [w * 0.58, m], [w * 0.62, m], [w * 0.66, m - h * 0.16], [w * 0.7, m], [w, m]];
  return thick(pts, t, false);
}
/** Vinyl record: { disc, grooves, label } in s x s (label hole included). */
export function vinyl(s: number) {
  const R = s / 2;
  let g = '';
  for (let i = 0; i < 5; i++) { const r = R * (0.5 + i * 0.09); g += pp(ellPts(R, R, r + s * 0.004, r + s * 0.004, 0, 64)) + hole(ellPts(R, R, r - s * 0.004, r - s * 0.004, 0, 64)); }
  return { disc: disc(R, R, R, 72) + hole(ellPts(R, R, R * 0.03, R * 0.03, 0, 12)), grooves: g, label: pp(ellPts(R, R, R * 0.34, R * 0.34, 0, 48)) + hole(ellPts(R, R, R * 0.03, R * 0.03, 0, 12)) };
}
/** Toy block in s x s: { front, top, side } (isometric-ish). */
export function blockD(s: number) {
  const d = s * 0.18;
  return {
    front: pp(rrect(0, d, s - d, s - d, s * 0.06)),
    top: pp([[s * 0.04, d], [d + s * 0.02, 0], [s, 0], [s - d, d]]),
    side: pp([[s - d, d], [s, 0], [s, s - d], [s - d, s]]),
  };
}
/** Art-deco fan: alternating wedges of a half circle (radius R) + arcs. Returns [wedgesA, wedgesB, arcs] in 2R x R. */
export function decoFan(R: number, n = 12, t = 2): [string, string, string] {
  let A = '', B = '';
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + (i / n) * Math.PI, a1 = Math.PI + ((i + 1) / n) * Math.PI;
    const w = pp([[R, R], ...ellPts(R, R, R, R, 0, 6, a0, a1)]);
    if (i % 2) A += w; else B += w;
  }
  let arcs = '';
  for (const k of [0.38, 0.62, 0.84]) arcs += pp(ellPts(R, R, R * k + t / 2, R * k + t / 2, 0, 40, Math.PI, Math.PI * 2)) + hole(ellPts(R, R, R * k - t / 2, R * k - t / 2, 0, 40, Math.PI, Math.PI * 2));
  return [A, B, arcs];
}
/** Pennant flags along a sagging string: one path per colour index (n flags, `cols` colours). */
export function pennants(w: number, sag: number, n: number, fh: number, cols: number): string[] {
  const out = Array.from({ length: cols }, () => '');
  const P = (x: number) => Math.sin((x / w) * Math.PI) * sag;
  const fw = w / n;
  for (let i = 0; i < n; i++) {
    const x0 = i * fw + fw * 0.08, x1 = (i + 1) * fw - fw * 0.08, xm = (x0 + x1) / 2;
    out[i % cols] += pp([[x0, P(x0)], [x1, P(x1)], [xm, (P(x0) + P(x1)) / 2 + fh]]);
  }
  return out;
}
/** Sprinkles (rounded rods) scattered in w x h; avoid an optional box. */
export function sprinkles(w: number, h: number, r: () => number, n: number, s: number, avoid?: { x: number; y: number; w: number; h: number }): string {
  let d = '';
  for (let i = 0, tries = 0; i < n && tries < n * 10; tries++) {
    const x = r() * w, y = r() * h;
    if (avoid && x > avoid.x - s && x < avoid.x + avoid.w + s && y > avoid.y - s && y < avoid.y + avoid.h + s) continue;
    const a = r() * Math.PI;
    d += pp(rotAll(rrect(x - s / 2, y - s * 0.14, s, s * 0.28, s * 0.14), a, [x, y]));
    i++;
  }
  return d;
}
/** Rising bubbles: rings (outline discs) scattered in w x h. */
export function bubbles(w: number, h: number, r: () => number, n: number, smin: number, smax: number): string {
  let d = '';
  for (let i = 0; i < n; i++) { const s = smin + r() * (smax - smin), x = r() * w, y = r() * h, t = Math.max(1, s * 0.12); d += pp(ellPts(x, y, s / 2, s / 2, 0, 20)) + hole(ellPts(x, y, s / 2 - t, s / 2 - t, 0, 20)); }
  return d;
}
/** Single stem flower (stem + two leaves + bloom) in w x h: { stem, leaves, petals, centre }. */
export function stemFlower(w: number, h: number, petals = 6, lean = 0) {
  const cx = w / 2 + lean * w * 0.2, top = w * 0.42;
  const stemPts = qpts([w / 2, h], [cx, top], [w / 2 - lean * w * 0.25, h * 0.55]);
  const L = (y: number, side: number) => { const p = stemPts[Math.round((1 - y) * 24)]!; const a = -Math.PI / 2 + side * 0.9; const len = w * 0.36, wid = w * 0.14; const pts: Pt[] = []; for (let i = 0; i <= 14; i++) { const t = i / 14, hw = Math.sin(Math.PI * t) * wid / 2; pts.push([t * len, -hw]); } for (let i = 13; i > 0; i--) { const t = i / 14, hw = Math.sin(Math.PI * t) * wid / 2; pts.push([t * len, hw]); } return pp(pts.map(([px, py]) => [p[0] + px * Math.cos(a) - py * Math.sin(a), p[1] + px * Math.sin(a) + py * Math.cos(a)] as Pt)); };
  let pet = '';
  const r = w * 0.36;
  for (let i = 0; i < petals; i++) { const a = (i / petals) * Math.PI * 2; pet += pp(ellPts(cx + Math.cos(a) * r * 0.5, top + Math.sin(a) * r * 0.5, r * 0.5, r * 0.32, a, 24)); }
  return { stem: thick(stemPts, Math.max(1.5, w * 0.035), false), leaves: L(0.35, -1) + L(0.55, 1), petals: pet, centre: disc(cx, top, r * 0.26) };
}
/** Hanging strings from the top edge (x positions, lengths) as one path of thin rects. */
export function strings(xs: number[], lens: number[], t: number): string {
  return xs.map((x, i) => pp(rectP(x - t / 2, 0, t, lens[i] ?? 0))).join('');
}
/** Wavy ribbon banner (w x h) with folded tails: [band, tails]. */
export function ribbonBanner(w: number, h: number): [string, string] {
  const tw = h * 0.9, bx = tw * 0.6;
  const band = pp([[bx, h * 0.1], [w - bx, h * 0.1], [w - bx, h * 0.9], [bx, h * 0.9]]);
  const tails = pp([[0, h * 0.3], [bx + tw * 0.2, h * 0.3], [bx + tw * 0.2, h], [0, h], [tw * 0.35, h * 0.65]]) + pp([[w, h * 0.3], [w - bx - tw * 0.2, h * 0.3], [w - bx - tw * 0.2, h], [w, h], [w - tw * 0.35, h * 0.65]]);
  return [band, tails];
}
/** Big rounded "speech" plaque with a notch (for stickers): rounded rect path. */
export const plaque = (w: number, h: number, r: number) => pp(rrect(0, 0, w, h, r));
/** Sparkle at absolute position. */
export const sparkAt = (x: number, y: number, s: number) => sparkle(s).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${f1(Number(a) + x - s / 2)} ${f1(Number(b) + y - s / 2)}`);
/** Clouds row along the bottom (w x h). */
export function cloudBank(w: number, h: number, r: () => number, n = 7): string {
  let d = pp(rectP(0, h * 0.6, w, h * 0.4));
  for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * w, rr = h * (0.3 + r() * 0.25); d += disc(x, h * 0.62, rr, 24); }
  return d;
}
/** Cake tiers: [tiers, icing, candles, flames] in w x h with n candles. */
export function tiers(w: number, h: number, n: number) {
  const t1 = rrect(w * 0.08, h * 0.62, w * 0.84, h * 0.38, w * 0.03), t2 = rrect(w * 0.2, h * 0.36, w * 0.6, h * 0.28, w * 0.03);
  const drip = (x0: number, y: number, ww: number) => { const pts: Pt[] = [[x0, y]]; const k = 7; for (let i = 0; i <= k * 6; i++) { const t = i / (k * 6); pts.push([x0 + t * ww, y + h * 0.03 + Math.max(0, Math.sin(t * k * Math.PI)) * h * 0.035]); } pts.push([x0 + ww, y]); return pp(pts); };
  let cand = '', fl = '';
  for (let i = 0; i < n; i++) {
    const x = w * 0.3 + (n === 1 ? w * 0.2 : (i / (n - 1)) * w * 0.4);
    cand += pp(rrect(x - w * 0.018, h * 0.18, w * 0.036, h * 0.18, w * 0.01));
    fl += pp([...ellPts(x, h * 0.13, w * 0.022, h * 0.04, 0, 16, 0, Math.PI), [x, h * 0.04]]);
  }
  return { tiers: pp(t1) + pp(t2), icing: drip(w * 0.08, h * 0.62, w * 0.84) + drip(w * 0.2, h * 0.36, w * 0.6), candles: cand, flames: fl };
}

/* ---------------- shared text block ---------------- */
export interface IB {
  x: number; w: number; y0: number; y1: number; align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom';
  ink: string; muted: string; acc: string; head: Face; hs: number; h2?: Face; h2s?: number; kf?: Face; t0?: number; step?: number;
  ctaBg?: string; ctaFg?: string; noCta?: boolean; detailFace?: Face; scale?: number; fx?: string;
}
/** Kicker → head → head2 → sub → date/time → place → note → CTA, staged. */
export function inv(c: Ctx, k: Copy, o: IB) {
  const u = c.u, s = (o.scale ?? 1) * by(c, 1.3, 1.2, 1), al = o.align ?? 'center';
  const items: (SL | ((kk: number) => Obj[]) | null)[] = [
    { s: k.kicker, size: 2.9 * u * s, color: o.acc, face: o.kf, role: 'label', name: 'Kicker', lines: 2, fx: 'fade' },
    { s: k.head, size: o.hs * u * s, color: o.ink, face: o.head, name: 'Headline', lines: 3, gap: 1.4 },
    { s: k.head2, size: (o.h2s ?? o.hs * 0.6) * u * s, color: o.acc, face: o.h2 ?? o.head, name: 'Headline 2', lines: 2, gap: 0.6 },
    { s: k.sub, size: 3.1 * u * s, color: o.muted, name: 'Invitation line', lines: 3, gap: 2.4, fx: 'fade' },
    { s: joinD(k.date, k.time), size: 3.4 * u * s, color: o.ink, face: o.detailFace, role: 'label', name: 'Date and time', lines: 2, gap: 3 },
    { s: k.place, size: 3.1 * u * s, color: o.ink, name: 'Venue', lines: 2, gap: 1 },
    { s: k.note, size: 2.6 * u * s, color: o.muted, name: 'Note', lines: 2, gap: 1, fx: 'fade' },
    !o.noCta && k.cta ? (kk: number) => {
      const ax = al === 'center' ? o.x + o.w / 2 : al === 'right' ? o.x + o.w : o.x;
      return cta(c, k.cta, ax, 0, 2.8 * u * s * kk, o.ctaBg ?? o.acc, o.ctaFg ?? on('#ffffff', o.ctaBg ?? o.acc), al);
    } : null,
  ];
  const res = st(c, o.x, o.w, o.y0, o.y1, items, { align: al, anchor: o.anchor ?? 'middle', t0: o.t0 ?? 500, step: o.step ?? 260, gap: 1.2, fx: o.fx });
  const ctaObjs = res.all.filter((x) => x.name?.startsWith('Call to action'));
  if (ctaObjs.length) an(ctaObjs, E('pop', res.t + 100), LP('pulse', 1600));
  return res;
}
