/**
 * W5-D helpers for the w5d-* video / logo-animation / stream layouts (NOT a layout module, never spread into LAYOUTS).
 * Re-uses the W5-B animation + text helpers read-only (`an`, `E`, `X`, `LP`, `done` with the 50 % rule, `T`, `col`, `cta`)
 * and adds 16:9 screen helpers and original geometry: video-card frames, play glyph, waveform, chevrons, corner brackets,
 * scanlines, hex grid, ticker band, laptop, shield, ribbon, per-letter wordmarks.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  an, E, X, LP, ONE, seq, done, tall, box, lab, isDark, on, pick, F, hface, T, col, cta, foot, star, starRow, sparkle, bolt, arrowR, rays, seal,
  ringD, dashRing, dots, waveLine, slashes, plusField, sparkles, checkD, crossD, heartD, bubble, laurel, initials, parts, grad, radial, alpha,
  faceOf, read, onColor, mix, withAlpha, contrast, pp, hole, ellPts, disc, rrect, starPts, frame, pill, blob, waveTop, ticket, type Pt,
} from './w5b-kit.ts';

export {
  an, E, X, LP, ONE, seq, done, tall, box, lab, isDark, on, pick, F, hface, T, col, cta, foot, star, starRow, sparkle, bolt, arrowR, rays, seal,
  ringD, dashRing, dots, waveLine, slashes, plusField, sparkles, checkD, crossD, heartD, bubble, laurel, initials, parts, grad, radial, alpha,
  faceOf, read, onColor, mix, withAlpha, contrast, pp, hole, ellPts, disc, rrect, starPts, frame, pill, blob, waveTop, ticket,
};
export type { Pt };

/* ---------------- screen frame ---------------- */
/** Short side unit, margin, wide flag (16:9 / banner) and square flag (logo 1:1). */
export function scr(c: Ctx, m = 6) {
  const u = c.u, M = m * u;
  return { u, M, w: c.W - 2 * M, wide: c.W > c.H * 1.3, sq: Math.abs(c.W - c.H) < 2, banner: c.W > c.H * 2.2 };
}
/** Darker / lighter shade. */
export const dk = (col: string, t = 0.25) => mix(col, '#000000', t);
export const lt = (col: string, t = 0.25) => mix(col, '#ffffff', t);
/** Ink colour readable on `bg` (palette ink if it passes, else white/black). */
export const inkOn = (c: Ctx, bg: string, need = 4.6) => on(c.pal.ink, bg, need);

/* ---------------- geometry ---------------- */
const f1 = (v: number) => Math.round(v * 10) / 10;
/** Play triangle in s x s. */
export const playD = (s: number) => pp([[s * 0.22, s * 0.12], [s * 0.9, s * 0.5], [s * 0.22, s * 0.88]]);
/** Waveform: n rounded bars with seeded heights in w x h. */
export function wave(w: number, h: number, n: number, r: () => number, o: { min?: number; gap?: number } = {}): string {
  const gap = o.gap ?? 0.45, bw = w / (n + (n - 1) * gap);
  let d = '';
  for (let i = 0; i < n; i++) {
    const env = 0.35 + 0.65 * Math.sin((i / (n - 1)) * Math.PI);
    const bh = Math.max(bw, h * Math.max(o.min ?? 0.12, env * (0.35 + r() * 0.65)));
    d += pp(rrect(i * bw * (1 + gap), (h - bh) / 2, bw, bh, bw / 2));
  }
  return d;
}
/** Chevrons pointing right (n), thickness t, in w x h. */
export function chevrons(w: number, h: number, n: number, t = 0.3): string {
  const cw = w / n;
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = i * cw, a = cw * t;
    d += pp([[x, 0], [x + a, 0], [x + cw * 0.85, h / 2], [x + a, h], [x, h], [x + cw * 0.85 - a, h / 2]]);
  }
  return d;
}
/** Four corner brackets (viewfinder) in w x h, arm length a, thickness t. */
export function brackets(w: number, h: number, a: number, t: number): string {
  const L = (x: number, y: number, sx: number, sy: number) => pp([[x, y], [x + sx * a, y], [x + sx * a, y + sy * t], [x + sx * t, y + sy * t], [x + sx * t, y + sy * a], [x, y + sy * a]]);
  return L(0, 0, 1, 1) + L(w, 0, -1, 1) + L(0, h, 1, -1) + L(w, h, -1, -1);
}
/** Horizontal scanlines (thin bars every `step`). */
export function scan(w: number, h: number, step: number, t = 1): string {
  let d = '';
  for (let y = 0; y < h; y += step) d += pp([[0, y], [w, y], [w, y + t], [0, y + t]]);
  return d;
}
/** Hexagon outline grid. */
export function hexGrid(w: number, h: number, R: number, t: number): string {
  let d = '';
  const hx = Math.sqrt(3) * R, vy = 1.5 * R;
  for (let row = -1; row * vy < h + R; row++)
    for (let colI = -1; colI * hx < w + hx; colI++) {
      const cx = colI * hx + (row % 2 ? hx / 2 : 0), cy = row * vy;
      const o: Pt[] = [], i: Pt[] = [];
      for (let k = 0; k < 6; k++) {
        const a = Math.PI / 6 + (k * Math.PI) / 3;
        o.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]);
        i.push([cx + Math.cos(a) * (R - t), cy + Math.sin(a) * (R - t)]);
      }
      const clip = (p: Pt): Pt => [Math.min(w, Math.max(0, p[0])), Math.min(h, Math.max(0, p[1]))];
      if (cx < -R || cx > w + R || cy < -R || cy > h + R) continue;
      d += pp(o.map(clip)) + hole(i.map(clip));
    }
  return d;
}
/** Filled hexagon (pointy top) in s x s. */
export const hexD = (s: number) => pp(Array.from({ length: 6 }, (_, k) => { const a = -Math.PI / 2 + (k * Math.PI) / 3; return [s / 2 + Math.cos(a) * s / 2, s / 2 + Math.sin(a) * s / 2] as Pt; }));
/** Shield (emblem) in w x h. */
export function shieldD(w: number, h: number): string {
  const pts: Pt[] = [[0, h * 0.08], [w * 0.5, 0], [w, h * 0.08], [w, h * 0.5]];
  for (let i = 1; i <= 16; i++) { const t = i / 16; pts.push([w - (w / 2) * t, h * 0.5 + (h * 0.5) * Math.sin((t * Math.PI) / 2)]); }
  for (let i = 1; i <= 16; i++) { const t = i / 16; pts.push([w / 2 - (w / 2) * t, h - (h * 0.5) * (1 - Math.cos((t * Math.PI) / 2))]); }
  return pp(pts);
}
/** Ribbon banner with folded tails, in w x h. */
export function ribbonD(w: number, h: number): string {
  const b = h * 0.78, tail = w * 0.12;
  return pp([[tail, 0], [w - tail, 0], [w - tail, b], [tail, b]])
    + pp([[0, h * 0.22], [tail * 1.05, h * 0.22], [tail * 1.05, h], [0, h], [tail * 0.45, h * 0.61]])
    + pp([[w, h * 0.22], [w - tail * 1.05, h * 0.22], [w - tail * 1.05, h], [w, h], [w - tail * 0.45, h * 0.61]]);
}
/** Laptop: [body (lid + base), screen hole rect {x,y,w,h}] in w x h. */
export function laptop(w: number, h: number): { d: string; screen: { x: number; y: number; w: number; h: number } } {
  const lidH = h * 0.86, bez = w * 0.035;
  const lid = pp(rrect(w * 0.08, 0, w * 0.84, lidH, w * 0.025));
  const base = pp([[0, lidH], [w, lidH], [w * 0.96, h], [w * 0.04, h]]);
  return { d: lid + base, screen: { x: w * 0.08 + bez, y: bez, w: w * 0.84 - 2 * bez, h: lidH - 2 * bez } };
}
/** Speech-style chat panel lines (n rounded rows) in w x h. */
export function rows(w: number, h: number, n: number, r: () => number, gap = 0.5): string {
  const rh = h / (n + (n - 1) * gap);
  let d = '';
  for (let i = 0; i < n; i++) d += pp(rrect(0, i * rh * (1 + gap), w * (0.45 + r() * 0.55), rh, rh / 2));
  return d;
}
/** Triangle field (n small triangles). */
export function triField(w: number, h: number, r: () => number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = r() * (w - s), y = r() * (h - s), a = r() * Math.PI * 2, R = s / 2;
    d += pp([0, 1, 2].map((k) => [x + R + Math.cos(a + (k * 2 * Math.PI) / 3) * R, y + R + Math.sin(a + (k * 2 * Math.PI) / 3) * R] as Pt));
  }
  return d;
}
/** Ring of n dots (radius rr) around the centre of an s x s box. */
export function dotRing(s: number, n: number, rr: number): string {
  let d = '';
  const R = s / 2 - rr;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; d += disc(s / 2 + Math.cos(a) * R, s / 2 + Math.sin(a) * R, rr, 10); }
  return d;
}
/** Arc band (part of a ring) from a0 to a1 (radians), outer radius s/2, thickness t. */
export function arcD(s: number, t: number, a0: number, a1: number): string {
  const R = s / 2;
  return pp([...ellPts(R, R, R, R, 0, 40, a0, a1), ...ellPts(R, R, R - t, R - t, 0, 40, a0, a1).reverse()]);
}
/** Bars chart in w x h: values 0..1, returns separate path per bar via callback. */
export const barRect = (x: number, y: number, w: number, h: number, r: number) => pp(rrect(x, y, w, h, r));
/** Quarter disc (for tile marks) in s x s, corner 0..3 (tl, tr, br, bl). */
export function quarter(s: number, corner: number): string {
  const c = [[0, 0], [s, 0], [s, s], [0, s]][corner]! as Pt;
  const a0 = [0, Math.PI / 2, Math.PI, Math.PI * 1.5][corner]!;
  return pp([c, ...ellPts(c[0], c[1], s, s, 0, 24, a0, a0 + Math.PI / 2)]);
}
/** Diagonal band across w x h (thickness t at angle via offset dy). */
export const band = (w: number, h: number, y0: number, y1: number, t: number) => pp([[0, y0], [w, y1], [w, y1 + t], [0, y0 + t]]);
/** Cross / plus (centre) in s x s. */
export const plusD = (s: number, t = 0.3) => pp([[s * (0.5 - t / 2), 0], [s * (0.5 + t / 2), 0], [s * (0.5 + t / 2), s * (0.5 - t / 2)], [s, s * (0.5 - t / 2)], [s, s * (0.5 + t / 2)], [s * (0.5 + t / 2), s * (0.5 + t / 2)], [s * (0.5 + t / 2), s], [s * (0.5 - t / 2), s], [s * (0.5 - t / 2), s * (0.5 + t / 2)], [0, s * (0.5 + t / 2)], [0, s * (0.5 - t / 2)], [s * (0.5 - t / 2), s * (0.5 - t / 2)]]);
export { f1 };

/* ---------------- composite pieces ---------------- */
/** 16:9 video card (drop-in frame + play disc + caption below). Returns the objects in paint order. */
export function videoCard(c: Ctx, x: number, y: number, w: number, label: string | undefined, o: { hint?: string; ink: string; accent: string; onAccent: string; name: string; radius?: number; capSize?: number }): Obj[] {
  const u = c.u, h = w * 9 / 16;
  const out: Obj[] = [];
  out.push(frame(c, x, y, w, h, 'rect', o.hint ?? 'none', { name: `${o.name} frame`, radius: o.radius ?? 1.4 * u }));
  const D = Math.min(w, h) * 0.26;
  out.push(c.circle(x + w / 2, y + h / 2, D / 2, o.accent, `${o.name} play button`));
  out.push(c.path(x + w / 2 - D * 0.22, y + h / 2 - D * 0.27, D * 0.54, D * 0.54, playD(D * 0.54), o.onAccent, `${o.name} play icon`));
  if (label) out.push(T(c, label, x, y + h + 1.4 * u, w, o.capSize ?? 2.6 * u, o.ink, { name: `${o.name} title`, role: 'label', lines: 1 }));
  return out;
}
/** Subscribe-style pill with a bell icon (generic, own design). */
export function followPill(c: Ctx, s: string, x: number, y: number, size: number, bg: string, fg: string, anchor: 'left' | 'center' | 'right' = 'left', icon = 'lucide:bell'): Obj[] {
  const u = c.u;
  const t = T(c, s, 0, 0, c.W, size, fg, { name: 'Follow text', role: 'label', lines: 1 });
  c.hug(t, 2);
  const ic = size * 1.25, padX = size * 1.1, gap = size * 0.55, h = Math.max(t.h, ic) + size * 1.1;
  const w = padX * 2 + ic + gap + t.w;
  const x0 = anchor === 'center' ? x - w / 2 : anchor === 'right' ? x - w : x;
  const r = c.rect(x0, y, w, h, bg, 'Follow button', { radius: h / 2 });
  c.front(t);
  const i = c.icon(icon, x0 + padX, y + h / 2 - ic / 2, ic, fg, 'Follow icon');
  t.x = x0 + padX + ic + gap; t.y = y + h / 2 - t.h / 2;
  void u;
  return [r, i, t];
}
/** Wordmark built from one text object per letter (for per-letter animation). Returns letters + total box. */
export function letters(c: Ctx, s: string, cx: number, y: number, size: number, color: string, face: Face, o: { track?: number; maxW?: number; name?: string } = {}) {
  const all = [...s];
  const chars = all.filter((ch) => ch !== ' ');
  const spaceAfter = new Set<number>();
  { let n = -1; for (const ch of all) { if (ch === ' ') spaceAfter.add(n); else n++; } }
  let sz = size;
  let made: TextObj[] = [];
  for (let guard = 0; guard < 20; guard++) {
    made = chars.map((ch, i) => c.hug(T(c, ch, 0, y, c.W, sz, color, { name: `${o.name ?? 'Letter'} ${i + 1}`, face, lines: 1 }), 0));
    const tr = (o.track ?? 0.04) * sz, sp = sz * 0.28;
    const total = made.reduce((a, t) => a + t.w, 0) + tr * (made.length - 1) + sp * spaceAfter.size;
    if (!o.maxW || total <= o.maxW || sz <= c.minFont * 1.05) {
      let x = cx - total / 2;
      made.forEach((t, i) => { t.x = Math.round(x * 100) / 100; x += t.w + tr + (spaceAfter.has(i) ? sp : 0); });
      return { list: made, x0: cx - total / 2, w: total, h: Math.max(...made.map((t) => t.h)) };
    }
    for (const t of made) c.drop(t);
    sz *= 0.92;
  }
  return { list: made, x0: cx, w: 0, h: 0 };
}
/** Mark letters as allowed to overlap (tight tracking). */
export const allow = (c: Ctx, objs: (Obj | undefined)[]) => { for (const o of objs) if (o) c.overlapOk.add(o.id); };
/** Monogram text centred in a box. */
export function mono(c: Ctx, s: string, x: number, y: number, w: number, h: number, size: number, color: string, face: Face, name = 'Monogram'): TextObj {
  const t = T(c, s, x, 0, w, size, color, { name, face, align: 'center', lines: 1 });
  t.y = y + h / 2 - t.h / 2;
  return t;
}
/** Vertically centre a text object on cy. */
export const vc = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };
/** Copy items as list (fallback). */
export const items = (k: Copy, n: number) => (k.items ?? []).slice(0, n);
/** Default icon list. */
export const icons = (k: Copy, d: string[]) => (k.icons?.length ? k.icons : d);
