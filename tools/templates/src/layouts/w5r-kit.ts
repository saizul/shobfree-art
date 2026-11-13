/**
 * W5-R helpers for the w5r-* shop layouts (sale posts, coupons, gift cards, price lists, labels, t-shirt prints,
 * e-mail headers). NOT a layout module: never spread into LAYOUTS.
 * Motion: `fin()` (W5-F) = page timing with the 50 % rule, loop fade-outs, and no motion at all when `labels.still = '1'`.
 * Text: `T()` / `col()` (W5-B). Art: original geometry written for ShobFree Art (honeycomb, gingham, guilloche rosette,
 * stamp perforation, split-flap tiles, gauge, cart, gift box, card chip, bow, scenes, checker bands…).
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  an, E, X, LP, ONE, T, col, cta, F, hface, mix, alpha, on, isDark, pp, rrect, disc, ellPts, hole, frame, grad, radial, parts, initials, lab,
  starRow, seal, sparkle, dots, slashes, ringD, dashRing, arrowR, checkD, waveTop, blob, ticket, priceTag, bolt, heartD, star, faceOf, read, contrast,
  fin, still, photoIn, burst, fitBox, type Pt, type Box,
} from './w5f-kit.ts';
import { sparkles, waveLine, sprig, crossD, steam, plusField } from './w5b-kit.ts';
import { barcodeD, scallopDisc, dashH, dashV, starPts, bloom, leafPts, branch, firTree, confettiD } from './w4d-kit.ts';
import { qr } from './w4k-kit.ts';
import { thick } from './w4a-kit.ts';
import { pill } from './common.ts';
import './w5r-fonts.ts';

export {
  an, E, X, LP, ONE, T, col, cta, F, hface, mix, alpha, on, isDark, pp, rrect, disc, ellPts, hole, frame, grad, radial, parts, initials, lab,
  starRow, seal, sparkle, dots, slashes, ringD, dashRing, arrowR, checkD, waveTop, blob, ticket, priceTag, bolt, heartD, star, faceOf, read, contrast,
  fin, still, photoIn, burst, fitBox, sparkles, waveLine, sprig, crossD, steam, plusField, barcodeD, scallopDisc, dashH, dashV, starPts, bloom, leafPts,
  branch, firTree, confettiD, qr, thick, pill,
};
export type { Pt, Box };

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();

/* ============================== frame / copy helpers ============================== */
export interface Fz { W: number; H: number; u: number; M: number; tall: boolean; port: boolean; sq: boolean; wide: boolean }
/** Aspect flags: tall (9:16), port (4:5 … 3:4), sq, wide (landscape). */
export function fz(c: Ctx, m = 6): Fz {
  const a = c.H / c.W;
  return { W: c.W, H: c.H, u: c.u, M: m * c.u, tall: a > 1.5, port: a > 1.1 && a <= 1.5, sq: a >= 0.9 && a <= 1.1, wide: a < 0.9 };
}
/** Extra faces (beyond W5-B's F). */
export const G = {
  ...F,
  slab: () => faceOf('alfa-slab-one', 400, { lineH: 1.05 }),
  ultra: () => faceOf('ultra', 400, { lineH: 1.05 }),
  rubik: (w = 900) => faceOf('rubik', w, { lineH: 1.0, ls: -0.01 }),
  grotesk: (w = 700) => faceOf('space-grotesk', w, { lineH: 1.05, ls: -0.01 }),
  cinzel: (w = 700) => faceOf('cinzel', w, { lineH: 1.1 }),
  prata: () => faceOf('prata', 400, { lineH: 1.1 }),
  yeseva: () => faceOf('yeseva-one', 400, { lineH: 1.08 }),
  lilita: () => faceOf('lilita-one', 400, { lineH: 1.05 }),
  pacifico: () => faceOf('pacifico', 400, { lineH: 1.25 }),
  yellow: () => faceOf('yellowtail', 400, { lineH: 1.15 }),
  oswald: (w = 700) => faceOf('oswald', w, { lineH: 1.05 }),
  quick: (w = 700) => faceOf('quicksand', w, { lineH: 1.15 }),
  lora: (w = 400) => faceOf('lora', w, { lineH: 1.25, italic: true }),
  spectral: () => faceOf('spectral', 400, { lineH: 1.25, italic: true }),
  manrope: (w = 800) => faceOf('manrope', w, { lineH: 1.1 }),
  righteous: () => faceOf('righteous', 400, { lineH: 1.05 }),
  titan: () => faceOf('titan-one', 400, { lineH: 1.05 }),
  arch: (w = 900) => faceOf('archivo', w, { lineH: 1.0 }),
  dancing: () => faceOf('dancing-script', 700, { lineH: 1.15 }),
  garamond: () => faceOf('eb-garamond', 400, { lineH: 1.2, italic: true }),
  redhat: () => faceOf('red-hat-display', 900, { lineH: 1.0 }),
} satisfies Record<string, (w?: number) => Face>;
/** Face from a labels key (font id; `<key>w` weight), else default. */
export const lf = (k: Copy, key: string, d: Face): Face => (k.labels?.[key] ? faceOf(k.labels[key]!, Number(k.labels[key + 'w'] ?? 700)) : d);

/** Hug a text box to its widest line and return it. */
export const hugT = (c: Ctx, t: TextObj, pad = 2) => c.hug(t, pad);
/** Vertically centre a text box on cy. */
export const vc = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };
/** Horizontally centre a set of objects on cx. */
export function hc(objs: Obj[], cx: number) {
  const x0 = Math.min(...objs.map((o) => o.x)), x1 = Math.max(...objs.map((o) => o.x + o.w));
  const dx = cx - (x0 + x1) / 2;
  for (const o of objs) o.x = Math.round((o.x + dx) * 100) / 100;
}
/** Big price with optional struck old price to its right; returns objects. */
export function priceDuo(c: Ctx, k: Copy, x: number, y: number, maxW: number, size: number, ink: string, muted: string, face: Face, align: 'left' | 'center' | 'right' = 'left'): Obj[] {
  const out: Obj[] = [];
  if (!k.price) return out;
  const pr = T(c, k.price, x, y, maxW, size, ink, { name: 'Price', face, lines: 1 });
  c.hug(pr); out.push(pr);
  if (k.old) {
    const ol = T(c, k.old, pr.x + pr.w + 1.4 * c.u, 0, maxW * 0.45, Math.max(size * 0.42, c.minFont), muted, { name: 'Old price', lines: 1, extra: { strike: true } });
    c.hug(ol); ol.y = pr.y + pr.h * 0.62 - ol.h / 2; out.push(ol);
  }
  const x0 = Math.min(...out.map((o) => o.x)), x1 = Math.max(...out.map((o) => o.x + o.w));
  const dx = align === 'center' ? x + (maxW - (x1 - x0)) / 2 - x0 : align === 'right' ? x + maxW - x1 : 0;
  for (const o of out) o.x += dx;
  return out;
}
/** Label + value row, label small caps, value right-aligned; returns [label, value]. */
export function kv(c: Ctx, l: string, v: string, x: number, y: number, w: number, size: number, ink: string, muted: string, o: { name?: string; vface?: Face } = {}): TextObj[] {
  const a = T(c, l, x, y, w * 0.55, size * 0.8, muted, { name: (o.name ?? l) + ' label', role: 'label', lines: 1 });
  const b = T(c, v, x + w * 0.4, y, w * 0.6, size, ink, { name: (o.name ?? l) + ' value', align: 'right', lines: 1, ...(o.vface ? { face: o.vface } : {}) });
  a.y = y + (b.h - a.h) / 2;
  return [a, b];
}

/* ============================== art ============================== */
/** Regular hexagon (pointy top when `pointy`) in w x h. */
export function hexPts(cx: number, cy: number, r: number, pointy = true): Pt[] {
  return Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + (pointy ? -Math.PI / 2 : 0); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as Pt; });
}
export const hexD = (w: number, h: number, pointy = true) => pp(hexPts(w / 2, h / 2, Math.min(w, h) / 2, pointy));
/** Honeycomb outline cells (ring of thickness t) filling w x h. */
export function honeycomb(w: number, h: number, r: number, t: number): string {
  let d = '';
  const dx = Math.sqrt(3) * r, dy = 1.5 * r;
  for (let j = -1; j * dy < h + r; j++) for (let i = -1; i * dx < w + dx; i++) {
    const cx = i * dx + (j % 2 ? dx / 2 : 0), cy = j * dy;
    if (cx < -r || cx > w + r || cy < -r || cy > h + r) continue;
    const o = hexPts(cx, cy, r - t * 0.2), n = hexPts(cx, cy, r - t);
    if (o.every((p) => p[0] >= 0 && p[0] <= w && p[1] >= 0 && p[1] <= h)) d += pp(o) + hole(n);
  }
  return d;
}
/** Gingham: two layers of translucent stripes (call twice: horizontal + vertical) in w x h. */
export function stripesD(w: number, h: number, n: number, vertical: boolean, ratio = 0.5): string {
  let d = '';
  const step = (vertical ? w : h) / n, sw = step * ratio;
  for (let i = 0; i < n; i++) {
    const p = i * step;
    d += vertical ? pp([[p, 0], [p + sw, 0], [p + sw, h], [p, h]]) : pp([[0, p], [w, p], [w, p + sw], [0, p + sw]]);
  }
  return d;
}
/** Guilloche-like rosette: n rotated thin ellipse rings around the centre (single path). */
export function rosette(s: number, n = 18, t = 0.012, k = 0.42): string {
  let d = '';
  const R = s / 2;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI;
    d += pp(ellPts(R, R, R, R * k, a, 72)) + hole(ellPts(R, R, R - s * t, R * k - s * t, a, 72));
  }
  return d;
}
/** Wavy guilloche line band across w (several phase-shifted sine strokes). */
export function guillocheBand(w: number, h: number, lines = 5, waves = 9, t = 1.5): string {
  let d = '';
  for (let i = 0; i < lines; i++) d += waveLine(w, h, waves, t, (i / lines) * Math.PI);
  return d;
}
/** Stamp perforation: rectangle with semicircle bites all around (w x h, bite radius r, spacing s). */
export function stampEdge(w: number, h: number, r: number, s: number): string {
  const pts: Pt[] = [];
  const side = (x0: number, y0: number, x1: number, y1: number) => {
    const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / s)), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    const nx = -uy, ny = ux; // inward normal for clockwise order
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) / n;
      const cx = x0 + (x1 - x0) * a, cy = y0 + (y1 - y0) * a;
      if (i === 0) pts.push([x0, y0]);
      for (let j = 0; j <= 8; j++) { const th = Math.PI - (j / 8) * Math.PI; pts.push([cx + ux * Math.cos(th) * r + nx * Math.sin(th) * r, cy + uy * Math.cos(th) * r + ny * Math.sin(th) * r]); }
    }
  };
  side(0, 0, w, 0); side(w, 0, w, h); side(w, h, 0, h); side(0, h, 0, 0);
  return pp(pts);
}
/** Scalloped rectangle (bumps outward) in w x h. */
export function scallopRect(w: number, h: number, r: number): string {
  const pts: Pt[] = [];
  const side = (x0: number, y0: number, x1: number, y1: number) => {
    const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / (2 * r))), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = uy, ny = -ux;
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) / n, cx = x0 + (x1 - x0) * a, cy = y0 + (y1 - y0) * a, rr = L / n / 2;
      for (let j = 0; j <= 8; j++) { const th = Math.PI - (j / 8) * Math.PI; pts.push([cx + ux * Math.cos(th) * rr + nx * Math.sin(th) * rr * 0.8, cy + uy * Math.cos(th) * rr + ny * Math.sin(th) * rr * 0.8]); }
    }
  };
  const m = r * 0.8;
  side(m, m, w - m, m); side(w - m, m, w - m, h - m); side(w - m, h - m, m, h - m); side(m, h - m, m, m);
  return pp(pts);
}
/** Semicircle gauge track (thickness t) from angle a0 to a1 (radians, 0 = right, PI = left), in a w x h box (centre bottom). */
export function arcBand(cx: number, cy: number, R: number, t: number, a0: number, a1: number, n = 48): string {
  return pp([...ellPts(cx, cy, R, R, 0, n, a0, a1), ...ellPts(cx, cy, R - t, R - t, 0, n, a0, a1).reverse()]);
}
/** Ticks around an arc. */
export function arcTicks(cx: number, cy: number, R: number, len: number, t: number, n: number, a0: number, a1: number): string {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n, co = Math.cos(a), si = Math.sin(a), L = i % 5 === 0 ? len * 1.6 : len;
    d += thick([[cx + co * R, cy + si * R], [cx + co * (R - L), cy + si * (R - L)]], t, false);
  }
  return d;
}
/** Needle (tapered) from centre to radius R at angle a. */
export function needle(cx: number, cy: number, R: number, w: number, a: number): string {
  const co = Math.cos(a), si = Math.sin(a), nx = -si, ny = co;
  return pp([[cx + nx * w, cy + ny * w], [cx + co * R, cy + si * R], [cx - nx * w, cy - ny * w], [cx - co * w * 1.6, cy - si * w * 1.6]]) + disc(cx, cy, w * 1.6, 24);
}
/** Shopping cart line art (basket + handle + wheels) in w x h: [frame, wheels]. */
export function cartD(w: number, h: number, t: number): [string, string] {
  const handle = thick([[0, h * 0.06], [w * 0.14, h * 0.06], [w * 0.28, h * 0.66], [w * 0.88, h * 0.66]], t);
  const basket = thick([[w * 0.18, h * 0.2], [w, h * 0.2], [w * 0.9, h * 0.52], [w * 0.25, h * 0.52]], t);
  const ribs = thick([[w * 0.45, h * 0.2], [w * 0.47, h * 0.52]], t * 0.7, false) + thick([[w * 0.72, h * 0.2], [w * 0.69, h * 0.52]], t * 0.7, false);
  const wheels = disc(w * 0.36, h * 0.86, h * 0.08, 24) + hole(ellPts(w * 0.36, h * 0.86, h * 0.035, h * 0.035, 0, 16)) + disc(w * 0.8, h * 0.86, h * 0.08, 24) + hole(ellPts(w * 0.8, h * 0.86, h * 0.035, h * 0.035, 0, 16));
  return [handle + basket + ribs, wheels];
}
/** Shopping bag (body + handle) in w x h: [body, handle]. */
export function bagD(w: number, h: number): [string, string] {
  const body = pp([[w * 0.06, h * 0.3], [w * 0.94, h * 0.3], [w, h], [0, h]]);
  const R = w * 0.22, t = w * 0.05;
  const handle = pp([...ellPts(w / 2, h * 0.3, R, h * 0.22, 0, 24, Math.PI, Math.PI * 2), ...ellPts(w / 2, h * 0.3, R - t, h * 0.22 - t, 0, 24, Math.PI, Math.PI * 2).reverse()]);
  return [body, handle];
}
/** Isometric gift box (w x h): [left face, right face, lid top, ribbon]. */
export function giftIso(w: number, h: number): [string, string, string, string] {
  const cx = w / 2, top = h * 0.32, mid = h * 0.47, bot = h;
  const left = pp([[0, top + h * 0.06], [cx, mid], [cx, bot], [0, bot - h * 0.15]]);
  const right = pp([[cx, mid], [w, top + h * 0.06], [w, bot - h * 0.15], [cx, bot]]);
  const lid = pp([[0, top + h * 0.06], [cx, top - h * 0.09], [w, top + h * 0.06], [cx, mid]]);
  const rb = w * 0.06;
  const ribbon = pp([[cx - rb, mid - h * 0.02], [cx + rb, mid - h * 0.02], [cx + rb, bot - h * 0.02], [cx - rb, bot]])
    + pp([[w * 0.25 - rb, top - h * 0.015], [w * 0.25 + rb, top - h * 0.035], [w * 0.75 + rb, top + h * 0.135], [w * 0.75 - rb, top + h * 0.155]])
    + pp(ellPts(cx - w * 0.12, top - h * 0.1, w * 0.13, h * 0.06, -0.5, 24)) + pp(ellPts(cx + w * 0.12, top - h * 0.1, w * 0.13, h * 0.06, 0.5, 24));
  return [left, right, lid, ribbon];
}
/** Bow (two loops + knot + tails) in w x h: [loops+tails, knot]. */
export function bowD(w: number, h: number): [string, string] {
  const cx = w / 2, cy = h * 0.36;
  const loopL = pp(ellPts(cx - w * 0.24, cy, w * 0.24, h * 0.22, -0.25, 32)) + hole(ellPts(cx - w * 0.22, cy, w * 0.12, h * 0.1, -0.25, 24));
  const loopR = pp(ellPts(cx + w * 0.24, cy, w * 0.24, h * 0.22, 0.25, 32)) + hole(ellPts(cx + w * 0.22, cy, w * 0.12, h * 0.1, 0.25, 24));
  const tails = pp([[cx - w * 0.04, cy], [cx - w * 0.3, h], [cx - w * 0.18, h * 0.92], [cx - w * 0.1, h]]) + pp([[cx + w * 0.04, cy], [cx + w * 0.3, h], [cx + w * 0.18, h * 0.92], [cx + w * 0.1, h]]);
  const knot = pp(rrect(cx - w * 0.08, cy - h * 0.12, w * 0.16, h * 0.24, w * 0.05));
  return [loopL + loopR + tails, knot];
}
/** Card chip (rounded rect with contact lines) in w x h: [plate, lines]. */
export function chipD(w: number, h: number): [string, string] {
  const plate = pp(rrect(0, 0, w, h, h * 0.18));
  const t = Math.max(1, h * 0.05);
  const lines = pp([[0, h * 0.33 - t / 2], [w, h * 0.33 - t / 2], [w, h * 0.33 + t / 2], [0, h * 0.33 + t / 2]]) + pp([[0, h * 0.66 - t / 2], [w, h * 0.66 - t / 2], [w, h * 0.66 + t / 2], [0, h * 0.66 + t / 2]])
    + pp([[w * 0.4 - t / 2, 0], [w * 0.4 + t / 2, 0], [w * 0.4 + t / 2, h], [w * 0.4 - t / 2, h]]);
  return [plate, lines];
}
/** Contactless waves (3 arcs) in s x s. */
export function waves3(s: number, t: number): string {
  let d = '';
  for (let i = 0; i < 3; i++) { const R = s * (0.3 + i * 0.3); d += pp([...ellPts(0, s / 2, R, R, 0, 16, -0.7, 0.7), ...ellPts(0, s / 2, R - t, R - t, 0, 16, -0.7, 0.7).reverse()]); }
  return d;
}
/** Mountains silhouette (two peaks) in w x h. */
export const peaksD = (w: number, h: number) => pp([[0, h], [w * 0.3, h * 0.15], [w * 0.45, h * 0.45], [w * 0.62, 0], [w, h]]);
/** Sun-set stripes: half disc cut by n horizontal gaps (w x h, flat bottom). */
export function sunStripes(w: number, h: number, n: number): string {
  let d = '';
  const R = Math.min(w / 2, h), cx = w / 2;
  const band = h / (n * 2 + 1);
  for (let i = 0; i <= n; i++) {
    const y0 = h - (i * 2 + 1) * band - (i ? band * 0.4 : 0), y1 = h - i * 2 * band;
    const pts: Pt[] = [];
    for (let j = 0; j <= 24; j++) { const y = y1 - ((y1 - Math.max(0, y0)) * j) / 24; const dx = Math.sqrt(Math.max(0, R * R - (h - y) * (h - y))); pts.push([cx + dx, y]); }
    for (let j = 24; j >= 0; j--) { const y = y1 - ((y1 - Math.max(0, y0)) * j) / 24; const dx = Math.sqrt(Math.max(0, R * R - (h - y) * (h - y))); pts.push([cx - dx, y]); }
    d += pp(pts);
  }
  return d;
}
/** Ocean waves rows (n rows, thickness t) in w x h. */
export function waveRows(w: number, h: number, n: number, t: number, waves = 4): string {
  let d = '';
  for (let i = 0; i < n; i++) d += waveLine(w, h / n, waves, t, i * 1.3).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${a} ${f1(Number(b) + (i * h) / n)}`);
  return d;
}
/** Cactus (saguaro) in w x h. */
export function cactusD(w: number, h: number): string {
  const t = w * 0.26;
  const trunk = pp(rrect(w / 2 - t / 2, 0, t, h, t / 2));
  const la = pp(rrect(w * 0.05, h * 0.3, t * 0.7, h * 0.32, t * 0.35)) + pp(rrect(w * 0.05, h * 0.5, w / 2 - w * 0.05, t * 0.6, t * 0.3));
  const ra = pp(rrect(w * 0.95 - t * 0.7, h * 0.18, t * 0.7, h * 0.3, t * 0.35)) + pp(rrect(w / 2, h * 0.38, w * 0.45, t * 0.6, t * 0.3));
  return trunk + la + ra;
}
/** Coffee cup with saucer, side view (w x h): [cup + handle, saucer]. */
export function cupD(w: number, h: number): [string, string] {
  const cup = pp([[w * 0.12, h * 0.1], [w * 0.74, h * 0.1], [w * 0.68, h * 0.78], [w * 0.18, h * 0.78]]);
  const handle = pp([...ellPts(w * 0.74, h * 0.38, w * 0.16, h * 0.17, 0, 20, -Math.PI / 2, Math.PI / 2), ...ellPts(w * 0.72, h * 0.38, w * 0.08, h * 0.09, 0, 20, -Math.PI / 2, Math.PI / 2).reverse()]);
  const saucer = pp(ellPts(w * 0.43, h * 0.86, w * 0.43, h * 0.08, 0, 36));
  return [cup + handle, saucer];
}
/** Checkerboard band: rows x cols squares inside w x h (alternating, filled squares only). */
export function checker(w: number, h: number, cols: number, rows: number): string {
  let d = '';
  const cw = w / cols, ch = h / rows;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if ((i + j) % 2 === 0) d += pp([[i * cw, j * ch], [(i + 1) * cw, j * ch], [(i + 1) * cw, (j + 1) * ch], [i * cw, (j + 1) * ch]]);
  return d;
}
/** Split-flap tile (two halves with a gap) in w x h: [top, bottom]. */
export function flapD(w: number, h: number, r: number, gap: number): [string, string] {
  return [pp(rrect(0, 0, w, h / 2 - gap / 2, r)), pp(rrect(0, h / 2 + gap / 2, w, h / 2 - gap / 2, r))];
}
/** Jar silhouette (lid + body) in w x h: [lid, body]. */
export function jarD(w: number, h: number): [string, string] {
  const lid = pp(rrect(w * 0.14, 0, w * 0.72, h * 0.14, w * 0.04));
  const body = pp(rrect(0, h * 0.16, w, h * 0.84, w * 0.18));
  return [lid, body];
}
/** Bottle silhouette in w x h. */
export function bottleD(w: number, h: number): string {
  const nw = w * 0.32, nx = (w - nw) / 2;
  return pp([[nx, 0], [nx + nw, 0], [nx + nw, h * 0.28], [w, h * 0.42], [w, h], [0, h], [0, h * 0.42], [nx, h * 0.28]]);
}
/** Candle in jar (glass + wax + flame) in w x h: [glass, wax, flame]. */
export function candleJar(w: number, h: number): [string, string, string] {
  const glass = pp(rrect(0, h * 0.3, w, h * 0.7, w * 0.08));
  const wax = pp(rrect(w * 0.06, h * 0.42, w * 0.88, h * 0.54, w * 0.05));
  const fx = w / 2, fy = h * 0.06;
  const flame = pp([[fx, fy], ...ellPts(fx, h * 0.26, w * 0.07, h * 0.1, 0, 20, -0.2, Math.PI + 0.2)]);
  return [glass, wax, flame];
}
/** Soap bar (rounded) with a bubble trio in w x h: [bar, bubbles]. */
export function soapD(w: number, h: number): [string, string] {
  return [pp(rrect(0, h * 0.3, w * 0.8, h * 0.7, h * 0.22)), disc(w * 0.88, h * 0.18, h * 0.12) + disc(w * 0.7, h * 0.08, h * 0.07) + disc(w * 0.96, h * 0.42, h * 0.05)];
}
/** Fruit (round with leaf) in s x s: [fruit, leaf]. */
export function fruitD(s: number): [string, string] {
  return [pp(ellPts(s / 2, s * 0.58, s * 0.42, s * 0.4, 0, 40)), pp(leafPts(s * 0.5, s * 0.2, -0.9, s * 0.36, s * 0.16))];
}
/** Bee (body stripes + wings) in w x h: [body, stripes, wings]. */
export function beeD(w: number, h: number): [string, string, string] {
  const body = pp(ellPts(w / 2, h * 0.62, w * 0.36, h * 0.3, 0, 36));
  const stripes = pp([[w * 0.36, h * 0.34], [w * 0.46, h * 0.33], [w * 0.46, h * 0.91], [w * 0.36, h * 0.9]]) + pp([[w * 0.56, h * 0.33], [w * 0.66, h * 0.34], [w * 0.66, h * 0.9], [w * 0.56, h * 0.91]]);
  const wings = pp(ellPts(w * 0.36, h * 0.24, w * 0.18, h * 0.2, -0.5, 24)) + pp(ellPts(w * 0.64, h * 0.24, w * 0.18, h * 0.2, 0.5, 24));
  return [body, stripes, wings];
}
/** Coffee bean in w x h. */
export function beanD(w: number, h: number, a = 0): string {
  const body = ellPts(w / 2, h / 2, w * 0.36, h * 0.48, a, 36);
  const cut: Pt[] = [];
  for (let i = 0; i <= 16; i++) { const t = i / 16; const y = h * 0.08 + t * h * 0.84; cut.push([w / 2 + Math.sin(t * Math.PI * 2) * w * 0.06, y]); }
  const co = Math.cos(a), si = Math.sin(a), rot = (p: Pt): Pt => [w / 2 + (p[0] - w / 2) * co - (p[1] - h / 2) * si, h / 2 + (p[0] - w / 2) * si + (p[1] - h / 2) * co];
  return pp(body) + hole(thickPts(cut.map(rot), w * 0.035));
}
function thickPts(pts: Pt[], t: number): Pt[] {
  const L: Pt[] = [], R: Pt[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)]!, b = pts[Math.min(pts.length - 1, i + 1)]!;
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * t, ny = (dx / l) * t;
    L.push([pts[i]![0] + nx, pts[i]![1] + ny]); R.push([pts[i]![0] - nx, pts[i]![1] - ny]);
  }
  return [...L, ...R.reverse()];
}
/** Handling icons drawn as paths are taken from the icon set instead (lucide). */
/** Truck (side) in w x h: [body, wheels]. */
export function truckD(w: number, h: number): [string, string] {
  const body = pp(rrect(0, 0, w * 0.62, h * 0.72, h * 0.06)) + pp([[w * 0.65, h * 0.2], [w * 0.86, h * 0.2], [w, h * 0.45], [w, h * 0.72], [w * 0.65, h * 0.72]]);
  const wheels = disc(w * 0.2, h * 0.82, h * 0.17, 24) + disc(w * 0.82, h * 0.82, h * 0.17, 24);
  return [body, wheels];
}
/** Envelope front with closed V flap lines (w x h): [body, flap]. */
export function envD(w: number, h: number): [string, string] {
  return [pp(rrect(0, 0, w, h, h * 0.04)), pp([[0, 0], [w, 0], [w / 2, h * 0.55]])];
}
/** Price-sticker starburst text-safe area helper. */
export const burstD = burst;
/** Repeat a small path d (designed in s x s) along a grid w x h with spacing g. */
export function tile(d0: (x: number, y: number) => string, w: number, h: number, gx: number, gy: number, offset = true): string {
  let d = '';
  for (let j = 0; j * gy < h + gy; j++) for (let i = 0; i * gx < w + gx; i++) {
    const x = i * gx + (offset && j % 2 ? gx / 2 : 0), y = j * gy;
    if (x > w || y > h) continue;
    d += d0(x, y);
  }
  return d;
}
/** Terrazzo chips (random small polygons) in w x h. */
export function terrazzo(w: number, h: number, r: () => number, n: number, smin: number, smax: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const s = smin + r() * (smax - smin), cx = r() * w, cy = r() * h, k = 4 + Math.floor(r() * 3), a0 = r() * 6;
    const pts: Pt[] = Array.from({ length: k }, (_, j) => { const a = a0 + (j / k) * Math.PI * 2, rr = s * (0.6 + r() * 0.4); return [Math.min(w, Math.max(0, cx + Math.cos(a) * rr)), Math.min(h, Math.max(0, cy + Math.sin(a) * rr))] as Pt; });
    d += pp(pts);
  }
  return d;
}
/** Memphis squiggle + triangles field in w x h (decorative). */
export function memphis(w: number, h: number, r: () => number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = r() * (w - s), y = r() * (h - s), kind = i % 3;
    if (kind === 0) d += pp([[x, y + s], [x + s / 2, y], [x + s, y + s]]);
    else if (kind === 1) d += pp(ellPts(x + s / 2, y + s / 2, s / 2, s / 2, 0, 18)) + hole(ellPts(x + s / 2, y + s / 2, s / 4, s / 4, 0, 14));
    else d += waveLine(s * 1.6, s * 0.6, 2, s * 0.14).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${f1(Number(a) + x)} ${f1(Number(b) + y)}`);
  }
  return d;
}
/** Ruled lines (n) across w x h, thickness t. */
export function rules(w: number, h: number, n: number, t: number): string {
  let d = '';
  for (let i = 0; i < n; i++) { const y = (n === 1 ? h / 2 : (i * (h - t)) / (n - 1)); d += pp([[0, y], [w, y], [w, y + t], [0, y + t]]); }
  return d;
}
/** Dotted leader line (dots radius r every g) across w. */
export function leader(w: number, r: number, g: number): string {
  let d = '';
  for (let x = r; x < w - r; x += g) d += disc(x, r, r, 8);
  return d;
}
/** Lucide-ish icon ids used by w5r layouts (all checked by QA). */
export const IC = {
  truck: 'lucide:truck', fragile: 'lucide:wine', up: 'lucide:arrow-up', dry: 'lucide:umbrella', leaf: 'lucide:leaf', flame: 'lucide:flame',
  drop: 'lucide:droplet', sun: 'lucide:sun', clock: 'lucide:clock', gift: 'lucide:gift', tag: 'lucide:tag', check: 'lucide:check', star: 'lucide:star',
  heart: 'lucide:heart', box: 'lucide:package', cart: 'lucide:shopping-cart', bag: 'lucide:shopping-bag', scissors: 'lucide:scissors', mail: 'lucide:mail',
  pin: 'lucide:map-pin', phone: 'lucide:phone', globe: 'lucide:globe', sparkles: 'lucide:sparkles', coffee: 'lucide:coffee', percent: 'lucide:percent',
};

/** Highlighter colour behind text: `col` pushed toward `bg` until `text` reads on it (>= need). */
export function markerCol(col_: string, text: string, bg: string, need = 3.4): string {
  for (let t = 0; t <= 0.95; t += 0.05) { const b = mix(col_, bg, t); if (contrast(text, b) >= need) return b; }
  return bg;
}
/** Snapshot of the current page objects (for centerY). */
export const snap = (c: Ctx) => new Set(c.objs);
/** Move every object added since `before` (minus `skip`) so their bounding box is centred in [y0, y1] (only moves down). */
export function centerY(c: Ctx, before: Set<Obj>, y0: number, y1: number, skip: Obj[] = []) {
  const add = c.objs.filter((o) => !before.has(o) && !skip.includes(o));
  if (!add.length) return 0;
  const top = Math.min(...add.map((o) => o.y)), bot = Math.max(...add.map((o) => o.y + o.h));
  const dy = Math.max(y0 - top, (y0 + y1) / 2 - (top + bot) / 2);
  if (dy <= 0.5) return 0;
  for (const o of add) o.y = Math.round((o.y + dy) * 100) / 100;
  return dy;
}
