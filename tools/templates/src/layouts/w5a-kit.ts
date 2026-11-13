/**
 * W5-A helpers for the animated 9:16 reel layouts (w5a-*.ts). NOT a layout module: not spread into LAYOUTS.
 * Animation rule kept by every layout (and enforced here by `done()`): every entrance finishes and no exit starts
 * before the middle of its page, page transitions take at most half the page, so the static thumbnail equals
 * the frame at 50 %. All drawings are original geometry written for ShobFree Art.
 */
import type { AnimSpec, Fill, ImageObj, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx, TextOpts } from '../kit.ts';
import type { Face } from '../fonts.ts';
import { mix, withAlpha, contrast } from '../color.ts';

export { mix, withAlpha, contrast };

/* ---------------- animation ---------------- */
const DEF: Record<string, number> = { fade: 600, rise: 700, drop: 700, pan: 800, 'pan-right': 800, pop: 550, wipe: 800, typewriter: 1200, bounce: 1000, tumble: 900, stomp: 500, neon: 900 };
type Enter = NonNullable<AnimSpec['enter']>;
type Exit = NonNullable<AnimSpec['exit']>;
type Emph = NonNullable<AnimSpec['emphasis']>;
/** Entrance spec: preset, start delay, duration. */
export const E = (type: string, delayMs = 0, ms?: number, easing?: string): Enter => ({ type, ms: Math.round(ms ?? DEF[type] ?? 700), delayMs: Math.round(delayMs), ...(easing ? { easing } : {}) });
/** Exit spec: preset, gap before the page end, duration. */
export const X = (type: string, endGap = 0, ms?: number): Exit => ({ type, ms: Math.round(ms ?? DEF[type] ?? 600), delayMs: Math.round(endGap) });
export const loop = (type: string, ms: number): Emph => ({ type, ms, loop: true });
export const once = (type: string, ms: number): Emph => ({ type, ms });

/** Attach animation to one object (or several: same spec for each). Returns the input. */
export function an<T extends Obj | Obj[] | null | undefined>(o: T, enter?: Enter, emphasis?: Emph, exit?: Exit): T {
  if (!o) return o;
  for (const x of Array.isArray(o) ? o : [o]) x.anim = { ...(enter ? { enter } : {}), ...(emphasis ? { emphasis } : {}), ...(exit ? { exit } : {}) };
  return o;
}
/** Page duration and optional transition (from the previous page). */
export function timing(c: Ctx, ms: number, tr?: { type: string; ms: number }) {
  c.page.durationMs = ms;
  if (tr) c.page.transition = tr;
  else delete c.page.transition;
}
/**
 * Final guard for every layout: pages get a duration (default 5 s) and every top-level object's entrance must end
 * by 50 % and exits must start after it. Violations are clamped AND reported (generator warning) so they get fixed.
 */
export function done(c: Ctx) {
  for (const p of c.pages) {
    const D = (p.durationMs ??= 5000);
    const half = D / 2;
    if (p.transition && p.transition.ms > half) { p.transition.ms = Math.floor(half); c.problems.push({ id: p.id, msg: 'transition clamped' }); }
    for (const o of p.objects) {
      const a = o.anim;
      if (!a) continue;
      if (a.enter) {
        const end = (a.enter.delayMs ?? 0) + a.enter.ms;
        if (end > half) {
          c.problems.push({ id: o.id, msg: `${p.name ?? p.id} "${o.name}" entrance ends at ${end} > ${half}` });
          a.enter.ms = Math.min(a.enter.ms, Math.floor(half));
          a.enter.delayMs = Math.max(0, Math.floor(half - a.enter.ms));
        }
      }
      if (a.exit) {
        const start = D - (a.exit.delayMs ?? 0) - a.exit.ms;
        if (start < half) { c.problems.push({ id: o.id, msg: `"${o.name}" exit starts before 50 %` }); a.exit.delayMs = 0; a.exit.ms = Math.min(a.exit.ms, Math.floor(half)); }
      }
    }
  }
}
/** Stagger: delay of item i. */
export const st = (base: number, step: number) => (i: number) => base + i * step;

/* ---------------- geometry ---------------- */
export interface R { M: number; w: number; W: number; H: number; u: number; safeB: number; safeT: number }
/** Reel frame: margin, text width, safe zones (platform UI covers ~ the top 7 % and bottom 14 % of a 9:16 reel). */
export function rf(c: Ctx, m = 8): R {
  const M = m * c.u;
  return { M, w: c.W - 2 * M, W: c.W, H: c.H, u: c.u, safeT: c.H * 0.07, safeB: c.H * 0.86 };
}
const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
export type Pt = [number, number];
export const poly = (pts: Pt[], close = true) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join('') + (close ? 'Z' : '');
/** Rounded rect path (clockwise). */
export function rr(x: number, y: number, w: number, h: number, r: number): string {
  r = Math.min(r, w / 2, h / 2);
  return `M${n1(x + r)} ${n1(y)}H${n1(x + w - r)}Q${n1(x + w)} ${n1(y)} ${n1(x + w)} ${n1(y + r)}V${n1(y + h - r)}Q${n1(x + w)} ${n1(y + h)} ${n1(x + w - r)} ${n1(y + h)}H${n1(x + r)}Q${n1(x)} ${n1(y + h)} ${n1(x)} ${n1(y + h - r)}V${n1(y + r)}Q${n1(x)} ${n1(y)} ${n1(x + r)} ${n1(y)}Z`;
}
/** Circle path (clockwise) and counter-clockwise (hole). */
export const circ = (cx: number, cy: number, r: number) => `M${n1(cx - r)} ${n1(cy)}A${n1(r)} ${n1(r)} 0 1 1 ${n1(cx + r)} ${n1(cy)}A${n1(r)} ${n1(r)} 0 1 1 ${n1(cx - r)} ${n1(cy)}Z`;
export const circH = (cx: number, cy: number, r: number) => `M${n1(cx - r)} ${n1(cy)}A${n1(r)} ${n1(r)} 0 1 0 ${n1(cx + r)} ${n1(cy)}A${n1(r)} ${n1(r)} 0 1 0 ${n1(cx - r)} ${n1(cy)}Z`;
/** Star with n points in a w x h box. */
export function star(w: number, h: number, n = 5, k = 0.45): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? k : 1;
    pts.push([w / 2 + (Math.cos(a) * r * w) / 2, h / 2 + (Math.sin(a) * r * h) / 2 + (n === 5 ? h * 0.04 : 0)]);
  }
  return poly(pts);
}
/** Burst / seal with n points, inner ratio k. */
export function burst(D: number, n = 18, k = 0.84): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = (i % 2 ? k : 1) * D / 2;
    pts.push([D / 2 + Math.cos(a) * r, D / 2 + Math.sin(a) * r]);
  }
  return poly(pts);
}
/** Arc band (ring segment) from a0 to a1 (degrees, 0 = top, clockwise) with thickness t, in a D x D box. */
export function arcBand(D: number, t: number, a0: number, a1: number): string {
  const R = D / 2, r = R - t, cx = R, cy = R;
  const p = (rad: number, a: number): Pt => [cx + Math.sin((a * Math.PI) / 180) * rad, cy - Math.cos((a * Math.PI) / 180) * rad];
  const big = a1 - a0 > 180 ? 1 : 0;
  const [x0, y0] = p(R, a0), [x1, y1] = p(R, a1), [x2, y2] = p(r, a1), [x3, y3] = p(r, a0);
  return `M${n1(x0)} ${n1(y0)}A${n1(R)} ${n1(R)} 0 ${big} 1 ${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}A${n1(r)} ${n1(r)} 0 ${big} 0 ${n1(x3)} ${n1(y3)}Z`;
}
/** Check mark (stroke-free filled) in a w x h box. */
export const checkD = (w: number, h: number) => poly([[0.08 * w, 0.52 * h], [0.22 * w, 0.38 * h], [0.4 * w, 0.58 * h], [0.78 * w, 0.14 * h], [0.92 * w, 0.28 * h], [0.4 * w, 0.86 * h]]);
/** X cross. */
export const crossD = (w: number, h: number) => poly([[0.2 * w, 0.06 * h], [0.5 * w, 0.36 * h], [0.8 * w, 0.06 * h], [0.94 * w, 0.2 * h], [0.64 * w, 0.5 * h], [0.94 * w, 0.8 * h], [0.8 * w, 0.94 * h], [0.5 * w, 0.64 * h], [0.2 * w, 0.94 * h], [0.06 * w, 0.8 * h], [0.36 * w, 0.5 * h], [0.06 * w, 0.2 * h]]);
/** Lightning bolt. */
export const boltD = (w: number, h: number) => poly([[0.62 * w, 0], [0.12 * w, 0.58 * h], [0.46 * w, 0.58 * h], [0.32 * w, h], [0.88 * w, 0.38 * h], [0.54 * w, 0.38 * h]]);
/** Right-pointing arrow. */
export const arrowD = (w: number, h: number) => poly([[0, 0.36 * h], [0.6 * w, 0.36 * h], [0.6 * w, 0.08 * h], [w, 0.5 * h], [0.6 * w, 0.92 * h], [0.6 * w, 0.64 * h], [0, 0.64 * h]]);
/** Play triangle. */
export const playD = (w: number, h: number) => poly([[0.1 * w, 0], [w, 0.5 * h], [0.1 * w, h]]);
/** Heart. */
export function heartD(w: number, h: number): string {
  return `M${n1(w / 2)} ${n1(h * 0.95)}C${n1(w * 0.12)} ${n1(h * 0.66)} ${n1(-w * 0.02)} ${n1(h * 0.36)} ${n1(w * 0.12)} ${n1(h * 0.16)}C${n1(w * 0.26)} ${n1(-h * 0.02)} ${n1(w * 0.46)} ${n1(h * 0.04)} ${n1(w / 2)} ${n1(h * 0.22)}C${n1(w * 0.54)} ${n1(h * 0.04)} ${n1(w * 0.74)} ${n1(-h * 0.02)} ${n1(w * 0.88)} ${n1(h * 0.16)}C${n1(w * 1.02)} ${n1(h * 0.36)} ${n1(w * 0.88)} ${n1(h * 0.66)} ${n1(w / 2)} ${n1(h * 0.95)}Z`;
}
/** Price / gift tag pointing left with a punched hole. */
export function tagD(w: number, h: number): string {
  const n = h * 0.5;
  return poly([[0, h / 2], [n, 0], [w, 0], [w, h], [n, h]]) + circH(n * 0.72, h / 2, h * 0.09);
}
/** Speech bubble (tail bottom-left or bottom-right). */
export function bubbleD(w: number, h: number, right = false): string {
  const t = h * 0.18, bh = h - t, r = Math.min(bh * 0.3, w * 0.12);
  const body = rr(0, 0, w, bh, r);
  const tx = right ? w * 0.78 : w * 0.14;
  const tail = right ? poly([[tx - w * 0.08, bh - 1], [tx + w * 0.06, h], [tx + w * 0.02, bh - 1]]) : poly([[tx - w * 0.02, bh - 1], [tx - w * 0.06, h], [tx + w * 0.08, bh - 1]]);
  return body + tail;
}
/** Hand-drawn marker underline / swoosh (filled). */
export function swoosh(w: number, h: number): string {
  return `M0 ${n1(h * 0.62)}C${n1(w * 0.3)} ${n1(h * 0.18)} ${n1(w * 0.7)} ${n1(h * 0.1)} ${n1(w)} ${n1(h * 0.3)}L${n1(w * 0.98)} ${n1(h * 0.62)}C${n1(w * 0.7)} ${n1(h * 0.42)} ${n1(w * 0.3)} ${n1(h * 0.52)} ${n1(w * 0.02)} ${n1(h)}Z`;
}
/** Squiggle line (filled band). */
export function squiggle(w: number, h: number, n = 6, t = 0.28): string {
  const top: Pt[] = [], bot: Pt[] = [];
  const steps = n * 8;
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * w, y = h / 2 + Math.sin((i / steps) * n * Math.PI * 2) * h * (0.5 - t / 2);
    top.push([x, y - (h * t) / 2]);
    bot.push([x, y + (h * t) / 2]);
  }
  return poly([...top, ...bot.reverse()]);
}
/** Sound-wave bars (n bars, heights from rng) in a w x h box. */
export function bars(w: number, h: number, n: number, r: () => number, minH = 0.18): string {
  const bw = w / (n * 1.7);
  let d = '';
  for (let i = 0; i < n; i++) {
    const bh = h * (minH + (1 - minH) * Math.abs(Math.sin(i * 0.9 + r() * 2)) * (0.55 + r() * 0.45));
    d += rr(i * bw * 1.7, (h - bh) / 2, bw, bh, bw / 2);
  }
  return d;
}
/** Film-strip holes (rows of small rounded rects) along both sides of a w x h strip. */
export function sprockets(w: number, h: number, n: number, s: number): string {
  let d = '';
  const gap = h / n;
  for (let i = 0; i < n; i++) {
    const y = i * gap + (gap - s) / 2;
    d += rr(s * 0.5, y, s * 1.2, s, s * 0.25) + rr(w - s * 1.7, y, s * 1.2, s, s * 0.25);
  }
  return d;
}
/** Dashed path along a polyline (filled dashes of length dl, gap g, thickness t). */
export function dashes(pts: Pt[], dl: number, g: number, t: number): string {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]!, [x1, y1] = pts[i + 1]!;
    const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy * t / 2, ny = ux * t / 2;
    for (let s = 0; s < L; s += dl + g) {
      const e = Math.min(L, s + dl);
      const a: Pt = [x0 + ux * s, y0 + uy * s], b: Pt = [x0 + ux * e, y0 + uy * e];
      d += poly([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]);
    }
  }
  return d;
}
/** Quadratic-curve sample points from p0 via control q to p1. */
export function curvePts(p0: Pt, q: Pt, p1: Pt, n = 24): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, d = t * t;
    out.push([a * p0[0] + b * q[0] + d * p1[0], a * p0[1] + b * q[1] + d * p1[1]]);
  }
  return out;
}
/** Diagonal stripe band texture inside w x h (n stripes). */
export function slashes(w: number, h: number, n: number, ratio = 0.45): string {
  const step = (w + h) / n;
  let d = '';
  for (let i = -1; i < n + 1; i++) {
    const x = i * step;
    d += poly(([[x, h], [x + h, 0], [x + h + step * ratio, 0], [x + step * ratio, h]] as Pt[]).map(([px, py]) => [Math.max(-h, Math.min(w + h, px)), py] as Pt));
  }
  return d;
}
/** Grid of dots. */
export function dots(w: number, h: number, cols: number, rows: number, r: number): string {
  let d = '';
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) d += circ(((i + 0.5) / cols) * w, ((j + 0.5) / rows) * h, r);
  return d;
}
/** Concentric rings. */
export function rings(D: number, n: number, t: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const R = D / 2 - i * (D / 2 / n);
    if (R - t <= 0) break;
    d += circ(D / 2, D / 2, R) + circH(D / 2, D / 2, R - t);
  }
  return d;
}
/** Plus / sparkle cross. */
export const plusD = (s: number, t = 0.28) => poly([[s * (0.5 - t / 2), 0], [s * (0.5 + t / 2), 0], [s * (0.5 + t / 2), s * (0.5 - t / 2)], [s, s * (0.5 - t / 2)], [s, s * (0.5 + t / 2)], [s * (0.5 + t / 2), s * (0.5 + t / 2)], [s * (0.5 + t / 2), s], [s * (0.5 - t / 2), s], [s * (0.5 - t / 2), s * (0.5 + t / 2)], [0, s * (0.5 + t / 2)], [0, s * (0.5 - t / 2)], [s * (0.5 - t / 2), s * (0.5 - t / 2)]]);
/** Four-point twinkle. */
export function twinkle(s: number, k = 0.16): string {
  const c = s / 2, i = s * k;
  return `M${n1(c)} 0Q${n1(c + i)} ${n1(c - i)} ${n1(s)} ${n1(c)}Q${n1(c + i)} ${n1(c + i)} ${n1(c)} ${n1(s)}Q${n1(c - i)} ${n1(c + i)} 0 ${n1(c)}Q${n1(c - i)} ${n1(c - i)} ${n1(c)} 0Z`;
}
/** Map pin. */
export function pinD(w: number, h: number): string {
  const r = w / 2;
  return `M${n1(r)} ${n1(h)}C${n1(r * 0.6)} ${n1(h * 0.72)} 0 ${n1(r * 1.35)} 0 ${n1(r)}A${n1(r)} ${n1(r)} 0 1 1 ${n1(w)} ${n1(r)}C${n1(w)} ${n1(r * 1.35)} ${n1(r * 1.4)} ${n1(h * 0.72)} ${n1(r)} ${n1(h)}Z` + circH(r, r, r * 0.4);
}
/** Paper plane (side view). */
export const planeD = (w: number, h: number) => poly([[0, 0.45 * h], [w, 0], [0.42 * w, h], [0.34 * w, 0.62 * h]]) + poly([[0.34 * w, 0.62 * h], [w, 0], [0.24 * w, 0.92 * h]]);
/** Tape piece. */
export const tapeD = (w: number, h: number) => poly([[0, 0.1 * h], [0.06 * w, 0], [0.12 * w, 0.12 * h], [0.2 * w, 0], [0.8 * w, 0.06 * h], [0.88 * w, 0], [0.94 * w, 0.1 * h], [w, 0.02 * h], [0.97 * w, h], [0.9 * w, 0.88 * h], [0.84 * w, h], [0.14 * w, 0.94 * h], [0.06 * w, h], [0.02 * w, 0.9 * h]]);

/* ---------------- faces ---------------- */
export const F = (font: string, weight: number, o: Partial<Face> = {}): Face => ({ font, weight, ...o });
/** Extra display faces (manifest families) used through labels.hf / layout choice. */
export const FX: Record<string, () => Face> = {
  anton: () => F('anton', 400, { lineH: 1.0, scale: 1.08 }),
  bebas: () => F('bebas-neue', 400, { lineH: 0.92, ls: 0.01, scale: 1.25 }),
  archivo: () => F('archivo', 900, { lineH: 0.95, ls: -0.02 }),
  inter: () => F('inter', 900, { lineH: 0.96, ls: -0.035 }),
  grotesk: () => F('space-grotesk', 700, { lineH: 1.0, ls: -0.02 }),
  syne: () => F('sora', 800, { lineH: 1.0, ls: -0.02 }),
  outfit: () => F('outfit', 900, { lineH: 0.98, ls: -0.02 }),
  unbounded: () => F('lexend', 900, { lineH: 1.0, ls: -0.02 }),
  bodoni: () => F('bodoni-moda', 700, { lineH: 1.0 }),
  bodoniIt: () => F('bodoni-moda', 400, { italic: true, lineH: 1.06 }),
  playIt: () => F('playfair-display', 400, { italic: true, lineH: 1.08 }),
  play: () => F('playfair-display', 900, { lineH: 1.0, ls: -0.01 }),
  dmIt: () => F('dm-serif-display', 400, { italic: true, lineH: 1.04 }),
  dm: () => F('dm-serif-display', 400, { lineH: 1.02 }),
  garIt: () => F('cormorant-garamond', 500, { italic: true, lineH: 1.05, scale: 1.12 }),
  fraunces: () => F('yeseva-one', 400, { lineH: 1.05 }),
  abril: () => F('abril-fatface', 400, { lineH: 1.0 }),
  shrikhand: () => F('shrikhand', 400, { lineH: 1.08 }),
  marker: () => F('permanent-marker', 400, { lineH: 1.05 }),
  caveat: () => F('caveat', 700, { lineH: 1.0, scale: 1.25 }),
  kalam: () => F('kalam', 700, { lineH: 1.12 }),
  pacifico: () => F('pacifico', 400, { lineH: 1.25 }),
  yellowtail: () => F('yellowtail', 400, { lineH: 1.15, scale: 1.15 }),
  vibes: () => F('great-vibes', 400, { lineH: 1.12, scale: 1.3 }),
  mono: () => F('space-mono', 700, { lineH: 1.2 }),
  monoR: () => F('ibm-plex-mono', 500, { lineH: 1.35 }),
  cond: () => F('barlow-condensed', 900, { lineH: 0.92, scale: 1.12 }),
  condB: () => F('barlow-condensed', 700, { lineH: 1.0, ls: 0.04, scale: 1.1 }),
  oswald: () => F('oswald', 700, { lineH: 1.0, scale: 1.08 }),
  teko: () => F('teko', 700, { lineH: 0.9, scale: 1.25 }),
  bungee: () => F('bungee', 400, { lineH: 1.05, scale: 0.92 }),
  lilita: () => F('lilita-one', 400, { lineH: 1.05 }),
  fredoka: () => F('fredoka', 700, { lineH: 1.04 }),
  righteous: () => F('righteous', 400, { lineH: 1.05 }),
  monoton: () => F('monoton', 400, { lineH: 1.15, scale: 0.9 }),
  staat: () => F('staatliches', 400, { lineH: 0.98, scale: 1.1 }),
  poiret: () => F('poiret-one', 400, { lineH: 1.1, ls: 0.12 }),
  cinzel: () => F('cinzel', 700, { lineH: 1.08, ls: 0.08 }),
  jakarta: () => F('plus-jakarta-sans', 800, { lineH: 1.02, ls: -0.02 }),
  urban: () => F('urbanist', 900, { lineH: 0.98, ls: -0.02 }),
  russo: () => F('russo-one', 400, { lineH: 1.02 }),
  orbit: () => F('orbitron', 900, { lineH: 1.05, ls: 0.02, scale: 0.92 }),
};
/** Head face: labels.hf (FX key or manifest id) or the pair's head face. */
export function hf(c: Ctx, name: string | undefined, fb?: string): Face {
  const n = name ?? fb;
  if (!n) return c.fp.head;
  return FX[n] ? FX[n]!() : F(n, 700);
}
/** Body / label faces of the pair. */
export const bodyF = (c: Ctx) => c.fp.body;
export const labelF = (c: Ctx): Face => c.fp.label ?? { ...c.fp.body, weight: 700, ls: 0.14, upper: true };

/* ---------------- text + shapes ---------------- */
/** Text with a face (shorthand). */
export function T(c: Ctx, s: string | undefined, o: Omit<TextOpts, 'face'> & { face?: Face }): TextObj {
  return c.text(s, o as TextOpts);
}
/** Chip / button: rounded rect hugging its text; both returned (animate both the same way). */
export function chip(c: Ctx, s: string, o: { x: number; y: number; size: number; bg: string | Fill; color: string; anchor?: 'left' | 'center' | 'right'; face?: Face; padX?: number; padY?: number; radius?: number; name?: string; stroke?: string; maxW?: number; role?: TextOpts['role'] }): [ShapeObj, TextObj] {
  const padX = o.padX ?? o.size * 0.95, padY = o.padY ?? o.size * 0.55;
  const t = c.text(s, { x: 0, y: 0, w: o.maxW ?? c.W * 0.84, size: o.size, role: o.role ?? 'label', name: o.name ?? 'Button text', color: o.color, align: 'center', maxLines: 1, ...(o.face ? { face: o.face } : {}) });
  c.hug(t);
  const w = t.w + padX * 2, h = t.h + padY * 2;
  const x = o.anchor === 'center' ? o.x - w / 2 : o.anchor === 'right' ? o.x - w : o.x;
  const r = c.rect(x, o.y, w, h, o.stroke ? { t: 'none' } : o.bg, (o.name ?? 'Button') + ' shape', { radius: o.radius ?? h / 2, ...(o.stroke ? { stroke: { c: o.stroke, w: Math.max(2, o.size * 0.09) } } : {}) });
  t.x = Math.round((x + padX) * 100) / 100;
  t.y = Math.round((o.y + padY) * 100) / 100;
  c.front(t);
  return [r, t];
}
/** Vertical gradient scrim (transparent -> dark) from y0 to y1; `up` reverses. */
export function scrim(c: Ctx, y0: number, y1: number, a = 0.82, up = false, col = '#000000'): ShapeObj {
  const stops = [{ o: 0, c: withAlpha(col, 0) }, { o: 0.45, c: withAlpha(col, a * 0.75) }, { o: 1, c: withAlpha(col, a) }];
  return c.rect(0, y0, c.W, y1 - y0, { t: 'linear', angle: up ? 0 : 180, stops }, 'Scrim');
}
/**
 * Drop-in photo frame (WP14 convention `app: { kind: 'frame', frame }`). With a matching CC0 photo (hint/tags) it is an
 * image; with hint 'none' (people, products the user brings) it is an empty diagonal-stripe frame tinted to the palette.
 */
export function frame(c: Ctx, x: number, y: number, w: number, h: number, shape = 'rect', hint?: string, o: { radius?: number; rot?: number; stroke?: { c: string; w: number }; name?: string; shadow?: boolean } = {}): ShapeObj | ImageObj {
  const engineFrame = shape === 'rect' ? 'none' : shape;
  const extra: Partial<ShapeObj> = { ...(o.rot ? { rot: o.rot } : {}), ...(o.stroke ? { stroke: o.stroke } : {}), ...(o.shadow ? { shadow: { c: withAlpha('#000000', 0.28), x: 0, y: c.u * 0.8, blur: c.u * 3 } } : {}) };
  const obj = c.photo(x, y, w, h, engineFrame, undefined, extra, hint);
  if (obj.type === 'shape') {
    if (c.lastPhotoArt) { c.drop(c.lastPhotoArt); c.lastPhotoArt = undefined; }
    const base = c.pal.dark ? mix(c.pal.surface, '#ffffff', 0.14) : mix(c.pal.deco, '#ffffff', 0.35);
    obj.fill = { t: 'pattern', id: 'diagonal', c1: mix(base, c.pal.dark ? '#ffffff' : mix(c.pal.accent, c.pal.ink, 0.3), 0.28), c2: base, scale: Math.max(1, Math.round((Math.min(w, h) / 140) * 100) / 100) };
    obj.name = o.name ?? 'Frame';
  } else if (o.name) obj.name = o.name;
  if (o.radius && shape === 'rect') (obj as ShapeObj).radius = Math.round(o.radius);
  (obj as Obj).app = { kind: 'frame', frame: shape === 'rect' && o.radius ? 'rounded' : shape };
  return obj;
}
/** Full-bleed photo (or a soft gradient fallback) + returns it. */
export function bleed(c: Ctx, hint?: string, y = 0, h = c.H): Obj {
  const p = c.photoBg(0, y, c.W, h, hint);
  if (p) return p;
  return frame(c, 0, y, c.W, h, 'rect', 'none', { name: 'Background frame' });
}
/** Readable text colour on a fill colour. */
export const onC = (bg: string, a = '#ffffff', b = '#111111') => (contrast(a, bg) >= contrast(b, bg) ? a : b);
/** Brand / handle line near the bottom safe line. */
export function brandLine(c: Ctx, s: string | undefined, o: { y?: number; color?: string; align?: 'left' | 'center' | 'right'; delay?: number; face?: Face; size?: number } = {}): TextObj | null {
  if (!s) return null;
  const g = rf(c);
  return an(T(c, s, { x: g.M, y: o.y ?? g.safeB - 1 * c.u, w: g.w, size: o.size ?? 2.7 * c.u, role: 'label', name: 'Brand', color: o.color ?? c.pal.muted, align: o.align ?? 'center', maxLines: 1, ...(o.face ? { face: o.face } : {}) }), E('fade', o.delay ?? 1500));
}
/** Small progress dots for multi-page reels (page i of n). */
export function progress(c: Ctx, i: number, n: number, y: number, color: string, dim: string) {
  const s = 1.1 * c.u, gap = 1.2 * c.u, wa = 5 * c.u;
  const total = (n - 1) * (s + gap) + wa;
  let x = c.W / 2 - total / 2;
  for (let k = 0; k < n; k++) {
    const w = k === i ? wa : s;
    c.rect(x, y, w, s, k === i ? color : dim, `Progress ${k + 1}`, { radius: s / 2 });
    x += w + gap;
  }
}
