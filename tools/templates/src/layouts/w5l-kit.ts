/**
 * W5-L helpers for the w5l-* occasion top-up layouts (Halloween, Thanksgiving, Eid, Ramadan, Valentine's, Christmas,
 * New Year, anniversary, Mother's/Father's Day). NOT a layout module (never spread into LAYOUTS).
 * Every layout animates its objects; `fin()` keeps the motion only for entries flagged `labels.anim = '1'` (and then
 * applies the 50 % rule through w5b-kit `done()`), otherwise it strips every `anim` so the template is static.
 * Text blocks reuse the staged stack from w5e-kit. Art helpers here are small, original geometry.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  an, E, X, LP, ONE, done, T, col, cta, on, mix, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkle, sparkles, star, dots, rays,
  ringD, dashRing, heartD, blob, waveTop, lab, parts, pick, isDark, seal, laurel, faceOf, read, contrast, checkD, thick,
  SF, lf, st, inv, joinD, asp, by, dk, lt, lc, crescent, star8, star8Field, pointArch, roundArch, burst, wirePts, rectP, qpts, rotAll, sparkAt,
  type Pt, type SL,
} from './w5e-kit.ts';
import { frame } from './w4m-kit.ts';
import './w5l-fonts.ts';

export {
  an, E, X, LP, ONE, done, T, col, cta, on, mix, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkle, sparkles, star, dots, rays,
  ringD, dashRing, heartD, blob, waveTop, lab, parts, pick, isDark, seal, laurel, faceOf, read, contrast, checkD, thick,
  SF, lf, st, inv, joinD, asp, by, dk, lt, lc, crescent, star8, star8Field, pointArch, roundArch, burst, wirePts, rectP, qpts, rotAll, sparkAt, frame,
};
export type { Pt, SL };

/* ---------------- animation switch ---------------- */
export const isA = (k: Copy) => k.labels?.anim === '1';
/** Finish the template: animated entries get page timing + the 50 % rule, static ones lose every anim. */
export function fin(c: Ctx, k: Copy, ms = 7000) {
  if (isA(k)) { for (const p of c.pages) done(c, ms, undefined, p); return; }
  for (const p of c.pages) {
    delete p.durationMs; delete p.transition;
    for (const o of p.objects) delete o.anim;
  }
}

/* ---------------- faces ---------------- */
export const G = {
  luck: () => faceOf('luckiest-guy', 400, { lineH: 1.08 }),
  bang: () => faceOf('bangers', 400, { lineH: 1.0, ls: 0.03, scale: 1.1 }),
  shrik: () => faceOf('shrikhand', 400, { lineH: 1.12 }),
  vibes: () => faceOf('great-vibes', 400, { lineH: 1.12, scale: 1.3 }),
  sacr: () => faceOf('sacramento', 400, { lineH: 1.1, scale: 1.45 }),
  caveat: () => faceOf('caveat', 700, { lineH: 1.1, scale: 1.2 }),
  kalam: () => faceOf('kalam', 700, { lineH: 1.25 }),
  marker: () => faceOf('permanent-marker', 400, { lineH: 1.12 }),
  yellow: () => faceOf('yellowtail', 400, { lineH: 1.15, scale: 1.15 }),
  apple: () => faceOf('homemade-apple', 400, { lineH: 1.45, scale: 0.85 }),
  arch: () => faceOf('architects-daughter', 400, { lineH: 1.3 }),
  shadow: () => faceOf('shadows-into-light', 400, { lineH: 1.2, scale: 1.15 }),
  slab: () => faceOf('alfa-slab-one', 400, { lineH: 1.05 }),
  black: () => faceOf('archivo-black', 400, { lineH: 1.0, ls: -0.01 }),
  dms: () => faceOf('dm-serif-display', 400, { lineH: 1.05 }),
  dmsI: () => faceOf('dm-serif-display', 400, { lineH: 1.08, italic: true }),
  fjalla: () => faceOf('fjalla-one', 400, { lineH: 1.05 }),
  passion: () => faceOf('passion-one', 700, { lineH: 0.95 }),
  stat: () => faceOf('staatliches', 400, { lineH: 0.98, scale: 1.1 }),
  urban: () => faceOf('urbanist', 900, { lineH: 0.98, ls: -0.02 }),
  outfit: () => faceOf('outfit', 900, { lineH: 1.0, ls: -0.02 }),
  outfitM: () => faceOf('outfit', 500, { lineH: 1.25 }),
  sora: () => faceOf('sora', 800, { lineH: 1.05, ls: -0.02 }),
  arvo: () => faceOf('arvo', 700, { lineH: 1.12 }),
  bitter: () => faceOf('bitter', 900, { lineH: 1.05 }),
  zilla: () => faceOf('zilla-slab', 700, { lineH: 1.08 }),
  voll: () => faceOf('vollkorn', 700, { lineH: 1.08 }),
  vollI: () => faceOf('vollkorn', 400, { lineH: 1.15, italic: true }),
  aleg: () => faceOf('alegreya', 700, { lineH: 1.08 }),
  alegI: () => faceOf('alegreya', 400, { lineH: 1.15, italic: true }),
  domine: () => faceOf('domine', 700, { lineH: 1.1 }),
  elite: () => faceOf('special-elite', 400, { lineH: 1.3 }),
  lora: () => faceOf('lora', 700, { lineH: 1.1 }),
  loraI: () => faceOf('lora', 400, { lineH: 1.2, italic: true }),
  fred: () => faceOf('fredoka', 700, { lineH: 1.05 }),
  quick: () => faceOf('quicksand', 700, { lineH: 1.15 }),
  nunito: () => faceOf('nunito', 900, { lineH: 1.05 }),
  merri: () => faceOf('merriweather', 900, { lineH: 1.1 }),
  crimI: () => faceOf('crimson-text', 400, { lineH: 1.2, italic: true }),
  russo: () => faceOf('russo-one', 400, { lineH: 1.05 }),
} satisfies Record<string, () => Face>;
/** Face by label key: a G key, an SF key or a manifest family id. */
export function gf(k: Copy, key: string, d: () => Face): Face {
  const v = k.labels?.[key];
  if (v && (G as Record<string, () => Face>)[v]) return (G as Record<string, () => Face>)[v]!();
  return lf(k, key, d);
}

/* ---------------- text block ---------------- */
export interface TB {
  x: number; w: number; y0: number; y1: number; ink: string; muted: string; acc: string;
  head: Face; hs: number; h2?: Face; h2s?: number; kf?: Face; align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom';
  t0?: number; step?: number; cta?: boolean; ctaBg?: string; ctaFg?: string; scale?: number; detail?: Face; fx?: string;
}
/** Kicker → head → head2 → sub → date/time → place → note (→ CTA), staged in reading order. */
export function tb(c: Ctx, k: Copy, o: TB) {
  return inv(c, k, {
    x: o.x, w: o.w, y0: o.y0, y1: o.y1, ink: o.ink, muted: o.muted, acc: o.acc, head: o.head, hs: o.hs, h2: o.h2, h2s: o.h2s, kf: o.kf,
    align: o.align, anchor: o.anchor, t0: o.t0 ?? 700, step: o.step, noCta: !o.cta, ctaBg: o.ctaBg, ctaFg: o.ctaFg, scale: o.scale ?? 1.1, detailFace: o.detail, fx: o.fx,
  });
}

/* ---------------- small helpers ---------------- */
/** Translate path data. */
export const mv = (d: string, dx: number, dy: number) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round((Number(a) + dx) * 10) / 10} ${Math.round((Number(b) + dy) * 10) / 10}`);
/** Scale path data about the origin. */
export const sc = (d: string, s: number) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round(Number(a) * s * 10) / 10} ${Math.round(Number(b) * s * 10) / 10}`);
/** Rounded rect path. */
export const rr = (x: number, y: number, w: number, h: number, r: number) => pp(rrect(x, y, w, h, r));
/** Stroke-like outline of a polygon (band of thickness t inside the outline). */
export const ringP = (pts: Pt[], inner: Pt[]) => pp(pts) + hole(inner);
/** Readable ink + muted on a background colour. */
export const inks = (c: Ctx, bg: string | string[]) => ({ ink: on(c.pal.ink, bg), muted: on(c.pal.muted, bg), acc: on(c.pal.accent, bg, 3) });
/** Light ink pair for dark scenes. */
export const LIGHT = { ink: '#fffaf0', muted: '#e6e0d4' };
/** Object list helper: animate a list together. */
export const grp = (list: (Obj | null | undefined)[], ...a: Parameters<typeof an>[1][]) => an(list.filter(Boolean) as Obj[], a[0], undefined);
/** Centre a text vertically on cy. */
export const vc = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };
/** Wavy line (thick) across w at mid height h/2. */
export function wave(w: number, h: number, waves: number, t: number, phase = 0): string {
  const pts: Pt[] = Array.from({ length: 49 }, (_, i) => [(i / 48) * w, h / 2 + Math.sin((i / 48) * waves * Math.PI * 2 + phase) * (h / 2 - t)] as Pt);
  return thick(pts, t, false);
}
/** Regular polygon points. */
export const poly = (cx: number, cy: number, r: number, n: number, a0 = -Math.PI / 2): Pt[] => Array.from({ length: n }, (_, i) => [cx + Math.cos(a0 + (i / n) * Math.PI * 2) * r, cy + Math.sin(a0 + (i / n) * Math.PI * 2) * r] as Pt);
/** Scatter n small discs (dots field) avoiding a box. */
export function dotField(w: number, h: number, r: () => number, n: number, s0: number, s1: number, avoid?: { x: number; y: number; w: number; h: number }): string {
  let d = '';
  for (let i = 0, tries = 0; i < n && tries < n * 10; tries++) {
    const s = s0 + r() * (s1 - s0), x = r() * w, y = r() * h;
    if (avoid && x > avoid.x - s && x < avoid.x + avoid.w + s && y > avoid.y - s && y < avoid.y + avoid.h + s) continue;
    d += disc(x, y, s / 2, 12); i++;
  }
  return d;
}
