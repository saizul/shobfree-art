/** W4-I helpers (campaigns + creator content). NOT a layout module: never spread into LAYOUTS. All art is original geometry. */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { contrast, mix, withAlpha } from '../color.ts';
import { pill } from './common.ts';
import * as B from './w4bkit.ts';

export { poly, circ, circHole, rr, dk, lt, parts, rows, vc, onBg, starD, sealD, shiftD, dotsD, diagStripesD, barsD, lineChartD, donutD, dashLineD, soft, lines, brand, ph, priceBadge, receiptD, archMask } from './w4bkit.ts';
export { arcText, micD, eqBars } from './w4e-kit.ts';
export type { Line } from './w4bkit.ts';

type Pt = [number, number];
const f = (v: number) => (Math.round(v * 10) / 10).toString();
const P = (x: number, y: number) => `${f(x)} ${f(y)}`;
const poly = B.poly, circ = B.circ, circHole = B.circHole, rr = B.rr;

/* ---------------- format ---------------- */
export interface Fmt { r: number; sq: boolean; port: boolean; tall: boolean; wide: boolean; xwide: boolean }
/** Aspect flags: sq (≈1:1), port (4:5), tall (story/pin), wide (16:9 and wider), xwide (banners ≥ 2.5:1). */
export function fmt(c: Ctx): Fmt {
  const r = c.H / c.W;
  return { r, sq: r >= 0.9 && r < 1.1, port: r >= 1.1 && r < 1.45, tall: r >= 1.45, wide: r < 0.9, xwide: r < 0.42 };
}
/** Pick the colour with the better contrast against bg (first wins ties). */
export const best = (bg: string, ...cs: string[]) => cs.reduce((a, b) => (contrast(b, bg) > contrast(a, bg) + 0.01 ? b : a));
/** Readable text on a colour: near-black or white. */
export const on = (bg: string) => (contrast('#ffffff', bg) >= contrast('#161616', bg) ? '#ffffff' : '#161616');
export { mix, withAlpha, contrast };

/* ---------------- geometry ---------------- */
/** Rectangle of length len and thickness t, centred at (cx, cy), rotated by a (radians). */
export function barD(cx: number, cy: number, len: number, t: number, a: number): string {
  const c = Math.cos(a), s = Math.sin(a), hx = (len / 2) * c, hy = (len / 2) * s, nx = (-t / 2) * s, ny = (t / 2) * c;
  return poly([[cx - hx + nx, cy - hy + ny], [cx + hx + nx, cy + hy + ny], [cx + hx - nx, cy + hy - ny], [cx - hx - nx, cy - hy - ny]]);
}
/** Ring (annulus). */
export const ringD = (cx: number, cy: number, R: number, t: number) => circ(cx, cy, R) + circHole(cx, cy, R - t);
/** Rounded rect with reversed winding (punches a hole when combined with an outer shape). */
export function rrRev(x: number, y: number, w: number, h: number, r: number): string {
  return `M${P(x + r, y)}Q${P(x, y)} ${P(x, y + r)}V${f(y + h - r)}Q${P(x, y + h)} ${P(x + r, y + h)}H${f(x + w - r)}Q${P(x + w, y + h)} ${P(x + w, y + h - r)}V${f(y + r)}Q${P(x + w, y)} ${P(x + w - r, y)}Z`;
}
/** Rounded-rect outline (frame) of thickness t. */
export const frameD = (w: number, h: number, t: number, r: number) => rr(0, 0, w, h, r) + rrRev(t, t, w - 2 * t, h - 2 * t, Math.max(0, r - t));
/** Simple rect hole (counter-clockwise). */
export const rectHole = (x: number, y: number, w: number, h: number) => poly([[x, y], [x, y + h], [x + w, y + h], [x + w, y]]);

/* ---------------- art ---------------- */
/** Lightning bolt. */
export const boltD = (w: number, h: number) => poly([[w * 0.62, 0], [w * 0.08, h * 0.56], [w * 0.44, h * 0.56], [w * 0.3, h], [w * 0.92, h * 0.4], [w * 0.55, h * 0.4], [w * 0.72, 0]]);
/** Delivery truck facing right: [body (box + cab), wheels, window]. */
export function truckD(w: number, h: number): [string, string, string] {
  const wr = h * 0.16, by = h * 0.8;
  const box = rr(0, 0, w * 0.64, by, h * 0.04);
  const cab = `M${P(w * 0.67, h * 0.22)}H${f(w * 0.86)}L${P(w, h * 0.5)}V${f(by)}H${f(w * 0.67)}Z`;
  const wheels = circ(w * 0.18, by, wr) + circHole(w * 0.18, by, wr * 0.42) + circ(w * 0.82, by, wr) + circHole(w * 0.82, by, wr * 0.42);
  const win = poly([[w * 0.72, h * 0.3], [w * 0.84, h * 0.3], [w * 0.93, h * 0.48], [w * 0.72, h * 0.48]]);
  return [box + cab, wheels, win];
}
/** Gift box: [box, lid, ribbon, bow]. */
export function giftD(w: number, h: number): [string, string, string, string] {
  const lidH = h * 0.2, lidY = h * 0.28, rbw = w * 0.14;
  const box = poly([[w * 0.06, lidY + lidH], [w * 0.94, lidY + lidH], [w * 0.94, h], [w * 0.06, h]]);
  const lid = rr(0, lidY, w, lidH, w * 0.02);
  const ribbon = poly([[w / 2 - rbw / 2, lidY], [w / 2 + rbw / 2, lidY], [w / 2 + rbw / 2, h], [w / 2 - rbw / 2, h]]);
  const cx = w / 2, cy = lidY;
  const bow = `M${P(cx, cy)}C${P(cx - w * 0.1, cy - h * 0.3)} ${P(cx - w * 0.42, cy - h * 0.18)} ${P(cx - w * 0.2, cy - h * 0.02)}Z` +
    `M${P(cx, cy)}C${P(cx + w * 0.2, cy - h * 0.02)} ${P(cx + w * 0.42, cy - h * 0.18)} ${P(cx + w * 0.1, cy - h * 0.3)}Z` + circ(cx, cy - h * 0.02, w * 0.05);
  return [box, lid, ribbon, bow];
}
/** Six-armed snowflake in an s×s box. */
export function snowflakeD(s: number): string {
  const c = s / 2, t = s * 0.05;
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    d += barD(c + Math.cos(a) * s * 0.24, c + Math.sin(a) * s * 0.24, s * 0.5, t, a);
    for (const k of [0.3, 0.42]) {
      const px = c + Math.cos(a) * s * k, py = c + Math.sin(a) * s * k, l = s * (0.2 - (k - 0.3) * 0.6);
      d += barD(px + Math.cos(a + 0.8) * l / 2, py + Math.sin(a + 0.8) * l / 2, l, t * 0.85, a + 0.8);
      d += barD(px + Math.cos(a - 0.8) * l / 2, py + Math.sin(a - 0.8) * l / 2, l, t * 0.85, a - 0.8);
    }
  }
  return d + circ(c, c, t * 1.4);
}
/** Beach umbrella canopy (scalloped) + pole: [canopy, pole]. */
export function umbrellaD(w: number, h: number, n = 4): [string, string] {
  const ch = h * 0.34, R = w / 2;
  let d = `M0 ${f(ch)}Q${P(0, 0)} ${P(R, 0)}Q${P(w, 0)} ${P(w, ch)}`;
  const s = w / n;
  for (let i = n - 1; i >= 0; i--) d += `Q${P(i * s + s / 2, ch - s * 0.32)} ${P(i * s, ch)}`;
  const pole = B.poly([[R - w * 0.012, ch - 2], [R + w * 0.012, ch - 2], [R + w * 0.012, h], [R - w * 0.012, h]]);
  return [d + 'Z', pole];
}
/** Canopy stripe segments (every other panel), to overlay on the canopy. */
export function umbrellaStripesD(w: number, h: number, n = 4): string {
  const ch = h * 0.34, s = w / n;
  let d = '';
  for (let i = 0; i < n; i += 2) d += `M${P(w / 2, 0)}Q${P(i * s + s * 0.2, ch * 0.2)} ${P(i * s, ch)}Q${P(i * s + s / 2, ch - s * 0.32)} ${P(i * s + s, ch)}Q${P(i * s + s * 0.75, ch * 0.3)} ${P(w / 2, 0)}Z`;
  return d;
}
/** Flower on a stem: [stem+leaves, petals, centre]. Box w×h, bloom at the top. */
export function stemFlowerD(w: number, h: number, petals = 6): [string, string, string] {
  const cx = w / 2, fy = w * 0.5, pr = w * 0.22, t = Math.max(2, w * 0.05);
  let stem = poly([[cx - t / 2, fy], [cx + t / 2, fy], [cx + t / 2, h], [cx - t / 2, h]]);
  const ly = h * 0.62;
  stem += `M${P(cx, ly)}C${P(cx + w * 0.25, ly - h * 0.12)} ${P(cx + w * 0.5, ly - h * 0.05)} ${P(cx + w * 0.48, ly - h * 0.14)}C${P(cx + w * 0.3, ly - h * 0.2)} ${P(cx + w * 0.05, ly - h * 0.1)} ${P(cx, ly)}Z`;
  stem += `M${P(cx, ly + h * 0.12)}C${P(cx - w * 0.25, ly)} ${P(cx - w * 0.5, ly + h * 0.06)} ${P(cx - w * 0.48, ly - h * 0.03)}C${P(cx - w * 0.3, ly - h * 0.08)} ${P(cx - w * 0.05, ly + h * 0.02)} ${P(cx, ly + h * 0.12)}Z`;
  let pet = '';
  for (let i = 0; i < petals; i++) { const a = (i * 2 * Math.PI) / petals; pet += circ(cx + Math.cos(a) * pr, fy + Math.sin(a) * pr, pr * 0.78); }
  return [stem, pet, circ(cx, fy, pr * 0.62)];
}
/** Ribbon bow (two loops + tails + knot) in w×h, knot centred. */
export function bowD(w: number, h: number): string {
  const cx = w / 2, cy = h * 0.4;
  const loopL = `M${P(cx, cy)}C${P(cx - w * 0.15, cy - h * 0.55)} ${P(cx - w * 0.55, cy - h * 0.35)} ${P(cx - w * 0.42, cy + h * 0.05)}C${P(cx - w * 0.36, cy + h * 0.25)} ${P(cx - w * 0.15, cy + h * 0.12)} ${P(cx, cy)}Z`;
  const loopR = `M${P(cx, cy)}C${P(cx + w * 0.15, cy + h * 0.12)} ${P(cx + w * 0.36, cy + h * 0.25)} ${P(cx + w * 0.42, cy + h * 0.05)}C${P(cx + w * 0.55, cy - h * 0.35)} ${P(cx + w * 0.15, cy - h * 0.55)} ${P(cx, cy)}Z`;
  const tails = poly([[cx - w * 0.04, cy], [cx - w * 0.3, h], [cx - w * 0.18, h * 0.9], [cx - w * 0.1, h]]) + poly([[cx + w * 0.04, cy], [cx + w * 0.1, h], [cx + w * 0.18, h * 0.9], [cx + w * 0.3, h]]);
  return loopL + loopR + tails + rr(cx - w * 0.07, cy - h * 0.1, w * 0.14, h * 0.2, w * 0.03);
}
/** Open scissors (handles left, blades right) in w×h. */
export function scissorsD(w: number, h: number): string {
  const r = h * 0.2;
  return ringD(r * 1.1, h * 0.26, r, r * 0.35) + ringD(r * 1.1, h * 0.74, r, r * 0.35) +
    poly([[r * 1.9, h * 0.3], [w, h * 0.42], [w * 0.98, h * 0.48], [r * 2.1, h * 0.42]]) +
    poly([[r * 1.9, h * 0.7], [r * 2.1, h * 0.58], [w * 0.98, h * 0.52], [w, h * 0.58]]) + circ(w * 0.5, h * 0.5, h * 0.05);
}
/** Pencil lying horizontally (tip right): [body, tip wood, lead, eraser]. */
export function pencilD(w: number, h: number): [string, string, string, string] {
  const tipL = h * 1.6, er = h * 1.2;
  return [
    poly([[er, 0], [w - tipL, 0], [w - tipL, h], [er, h]]),
    poly([[w - tipL, 0], [w - tipL * 0.3, h * 0.36], [w - tipL * 0.3, h * 0.64], [w - tipL, h]]),
    poly([[w - tipL * 0.3, h * 0.36], [w, h / 2], [w - tipL * 0.3, h * 0.64]]),
    rr(0, 0, er + 2, h, h * 0.25),
  ];
}
/** Shopping cart (basket + handle + wheels). */
export function cartD(w: number, h: number): string {
  const t = w * 0.06;
  const handle = poly([[0, 0], [w * 0.2, 0], [w * 0.3, h * 0.62], [w * 0.92, h * 0.62], [w * 0.92, h * 0.62 + t], [w * 0.25, h * 0.62 + t], [w * 0.15, t], [0, t]]);
  const basket = poly([[w * 0.2, h * 0.14], [w, h * 0.14], [w * 0.9, h * 0.52], [w * 0.29, h * 0.52]]);
  return handle + basket + circ(w * 0.36, h * 0.86, w * 0.07) + circ(w * 0.82, h * 0.86, w * 0.07);
}
/** Mirrored audio waveform bars, centred vertically. */
export function waveD(w: number, h: number, n: number, r: () => number, minF = 0.12): string {
  const bw = w / (n * 1.7), g = bw * 0.7;
  let d = '';
  for (let i = 0; i < n; i++) {
    const env = Math.sin((i / (n - 1)) * Math.PI) * 0.6 + 0.4;
    const bh = Math.max(h * minF, h * env * (0.35 + r() * 0.65));
    d += rr(i * (bw + g), (h - bh) / 2, bw, bh, bw / 2);
  }
  return d;
}
/** Play triangle (rounded-ish). */
export const playD = (s: number) => poly([[s * 0.18, 0], [s, s / 2], [s * 0.18, s]]);
/** Speech bubble with a tail at the bottom-left (side 'l') or bottom-right ('r'). */
export function bubbleD(w: number, h: number, r: number, side: 'l' | 'r' = 'l'): string {
  const th = h * 0.22, bh = h - th;
  const tail = side === 'l' ? poly([[w * 0.12, bh - 1], [w * 0.28, bh - 1], [w * 0.08, h]]) : poly([[w * 0.72, bh - 1], [w * 0.88, bh - 1], [w * 0.92, h]]);
  return rr(0, 0, w, bh, Math.min(r, bh / 2)) + tail;
}
/** Fat arrow pointing right (shaft t thick) in w×h. */
export function fatArrowD(w: number, h: number, t = 0.42): string {
  const hw = Math.min(w * 0.45, h * 0.9);
  return poly([[0, h * (0.5 - t / 2)], [w - hw, h * (0.5 - t / 2)], [w - hw, 0], [w, h / 2], [w - hw, h], [w - hw, h * (0.5 + t / 2)], [0, h * (0.5 + t / 2)]]);
}
/** Curved arrow (quarter turn) as a filled ribbon from bottom-left curving to point right; w×h. */
export function curveArrowD(w: number, h: number, t: number): string {
  const pts: Pt[] = [], inner: Pt[] = [];
  const N = 16, x0 = t, y0 = h, x1 = w - t * 2.4, y1 = t * 1.4;
  for (let i = 0; i <= N; i++) {
    const s = i / N, x = x0 + (x1 - x0) * Math.sin((s * Math.PI) / 2), y = y1 + (y0 - y1) * Math.cos((s * Math.PI) / 2);
    const dx = (x1 - x0) * Math.cos((s * Math.PI) / 2), dy = -(y0 - y1) * Math.sin((s * Math.PI) / 2), L = Math.hypot(dx, dy) || 1;
    pts.push([x - (dy / L) * t / 2, y + (dx / L) * t / 2]);
    inner.unshift([x + (dy / L) * t / 2, y - (dx / L) * t / 2]);
  }
  const head = poly([[x1 - 2, y1 - t * 1.4], [w, y1], [x1 - 2, y1 + t * 1.4]]);
  return poly([...pts, ...inner]) + head;
}
/** Clock face ticks (12) as small bars inside a circle of size s. */
export function clockTicksD(s: number): string {
  let d = '';
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, R = s * 0.4; d += barD(s / 2 + Math.cos(a) * R, s / 2 + Math.sin(a) * R, s * (i % 3 ? 0.05 : 0.09), s * (i % 3 ? 0.02 : 0.035), a); }
  return d;
}
/** Confetti scatter (small rotated bars and dots) avoiding nothing; deterministic via r. */
export function confettiD(w: number, h: number, n: number, s: number, r: () => number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = s + r() * (w - 2 * s), y = s + r() * (h - 2 * s);
    d += i % 3 === 0 ? circ(x, y, s * 0.35) : barD(x, y, s, s * 0.32, r() * Math.PI);
  }
  return d;
}
/** Halftone dots growing towards one corner. */
export function halftoneD(w: number, h: number, step: number, maxR: number): string {
  let d = '';
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
    const k = (x / w + y / h) / 2, rad = maxR * k;
    if (rad > step * 0.06 && x - rad >= 0 && y - rad >= 0 && x + rad <= w && y + rad <= h) d += circ(x, y, rad);
  }
  return d;
}
/** Comic burst with irregular spikes. */
export function burstD(w: number, h: number, n: number, r: () => number): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i * Math.PI) / n - Math.PI / 2, R = i % 2 ? 0.66 + r() * 0.08 : 0.9 + r() * 0.1;
    pts.push([w / 2 + Math.cos(a) * (w / 2) * R, h / 2 + Math.sin(a) * (h / 2) * R]);
  }
  return poly(pts);
}
/** Scalloped shop awning with n stripes: [stripes A, stripes B]. */
export function awningD(w: number, h: number, n: number): [string, string] {
  const s = w / n, sh = h * 0.78;
  let a = '', b = '';
  for (let i = 0; i < n; i++) {
    const x = i * s;
    const d = `M${P(x, 0)}H${f(x + s)}V${f(sh)}Q${P(x + s, h)} ${P(x + s / 2, h)}Q${P(x, h)} ${P(x, sh)}Z`;
    if (i % 2) b += d; else a += d;
  }
  return [a, b];
}
/** Leaf (pointed ellipse) at angle a from (x, y). */
export function leafD(x: number, y: number, len: number, wd: number, a: number): string {
  const c = Math.cos(a), s = Math.sin(a), ex = x + c * len, ey = y + s * len, mx = x + c * len / 2, my = y + s * len / 2, nx = -s * wd, ny = c * wd;
  return `M${P(x, y)}Q${P(mx + nx, my + ny)} ${P(ex, ey)}Q${P(mx - nx, my - ny)} ${P(x, y)}Z`;
}
/** Hills band: n soft waves across w, bottom flat. */
export function hillsD(w: number, h: number, amp: number, n: number, phase = 0): string {
  let d = `M0 ${f(h)}L0 ${f(amp * (1 + Math.sin(phase)) / 2)}`;
  const s = w / n;
  for (let i = 0; i < n; i++) { const x = i * s; d += `Q${P(x + s / 2, (i % 2 ? amp : 0) + (phase ? amp * 0.2 : 0))} ${P(x + s, amp / 2)}`; }
  return d + `L${P(w, h)}Z`;
}
/** Sine wave ribbon (thickness t) across w (for seamless carousels). */
export function waveRibbonD(w: number, y: number, amp: number, period: number, t: number, phase = 0): string {
  const N = Math.max(24, Math.round(w / 12));
  const top: Pt[] = [], bot: Pt[] = [];
  for (let i = 0; i <= N; i++) { const x = (i / N) * w, yy = y + Math.sin((x / period) * Math.PI * 2 + phase) * amp; top.push([x, yy - t / 2]); bot.unshift([x, yy + t / 2]); }
  return poly([...top, ...bot]);
}

/* ---------------- building blocks ---------------- */
/** CTA pill (no-op when empty). */
export function cta(c: Ctx, s: string | undefined, x: number, y: number, size: number, bg: string, fg: string, anchor: 'left' | 'center' | 'right' = 'left'): Obj[] {
  return s ? pill(c, s, { x, y, size, bg, color: fg, anchor, name: 'Call to action' }) : [];
}
/** Small rounded chip with label text (returns [shape, text]). */
export function chip(c: Ctx, s: string, x: number, y: number, size: number, bg: string, fg: string, anchor: 'left' | 'center' | 'right' = 'left', name = 'Chip'): Obj[] {
  return pill(c, s, { x, y, size, bg, color: fg, anchor, name, radius: size * 0.45, padX: size * 0.7, padY: size * 0.38 });
}
/** Text on a rotated tape band spanning the page (decorative repeat). Returns the band + text. */
export function tape(c: Ctx, word: string, cy: number, rot: number, h: number, bg: string, fg: string, name = 'Tape'): Obj[] {
  const L = Math.hypot(c.W, c.H) * 1.1;
  const x = c.W / 2 - L / 2;
  const band = c.rect(x, cy - h / 2, L, h, bg, name, { rot });
  const rep = Array.from({ length: 14 }, () => word).join('  •  ');
  const t = c.text(rep, { x: x + h * 0.3, y: 0, w: L * 4, size: h * 0.52, role: 'label', name: `${name} text`, color: fg, maxLines: 1, minSize: c.minFont, ls: 0.1 });
  // keep the box as wide as the band (clip by width: trim words until it fits)
  t.w = L - h * 0.6;
  const words = rep.split('  •  ');
  while (words.length > 1) {
    t.runs = [{ text: words.join('  •  ') }];
    c.remeasure(t);
    if (t.h < h * 0.52 * 1.6) break;
    words.pop();
  }
  t.y = cy - t.h / 2;
  t.rot = rot;
  c.overlapOk.add(t.id);
  return [band, t];
}
/** Number tile (flip-clock style): rounded tile with a hinge line, big value, small label under it. */
export function flipTile(c: Ctx, x: number, y: number, w: number, h: number, v: string, label: string | undefined, o: { bg: string; fg: string; lab: string; hinge: string; size?: number }): Obj[] {
  const out: Obj[] = [];
  out.push(c.rect(x, y, w, h / 2, o.bg, 'Tile top', { radius: w * 0.08 }));
  out.push(c.rect(x, y + h / 2, w, h / 2, mix(o.bg, '#000000', 0.12), 'Tile bottom', { radius: w * 0.08 }));
  const t = c.text(v, { x, y: 0, w, size: o.size ?? h * 0.62, role: 'num', name: 'Tile value', color: o.fg, align: 'center', maxLines: 1, lineH: 1 });
  t.y = y + (h - t.h) / 2;
  out.push(t);
  out.push(c.rect(x, y + h / 2 - Math.max(1, h * 0.008), w, Math.max(2, h * 0.016), mix(o.bg, '#000000', 0.4), 'Tile hinge'));
  if (label) out.push(c.text(label, { x: x - w * 0.2, y: y + h + c.u * 1.2, w: w * 1.4, size: Math.max(c.minFont, c.u * 2.4), role: 'label', name: 'Tile label', color: o.lab, align: 'center', maxLines: 1 }));
  return out;
}
/** Monogram disc (no faces): initials on a coloured circle. */
export function monogram(c: Ctx, name: string, cx: number, cy: number, r: number, bg: string, fg: string, ring?: string): Obj[] {
  const ini = name.split(/\s+/).filter((w) => /^[A-Z]/.test(w) && !w.endsWith('.')).map((w) => w[0]).slice(0, 2).join('') || name.slice(0, 1);
  const out: Obj[] = [];
  if (ring) out.push(c.path(cx - r * 1.12, cy - r * 1.12, r * 2.24, r * 2.24, ringD(r * 1.12, r * 1.12, r * 1.12, r * 0.06), ring, 'Monogram ring'));
  out.push(c.circle(cx, cy, r, bg, 'Monogram disc'));
  const t = c.text(ini, { x: cx - r, y: 0, w: 2 * r, size: r * 0.8, role: 'head', name: 'Initials', color: fg, align: 'center', maxLines: 1, lineH: 1 });
  t.y = cy - t.h / 2;
  out.push(t);
  return out;
}
/** Brand line (mark + name) with automatic fallback when empty. */
export function brandAt(c: Ctx, k: Copy, x: number, y: number, size: number, color: string, mark: string, align: 'left' | 'center' | 'right' = 'left'): Obj[] {
  return B.brand(c, k.brand, x, y, size, color, mark, align);
}
/** Vertical centre a group of objects on cy. */
export function centerY(objs: Obj[], cy: number) {
  let y0 = Infinity, y1 = -Infinity;
  for (const o of objs) { y0 = Math.min(y0, o.y); y1 = Math.max(y1, o.y + o.h); }
  const dy = cy - (y0 + y1) / 2;
  for (const o of objs) o.y = Math.round((o.y + dy) * 100) / 100;
}
/** Single-line label that hugs its width. */
export function label(c: Ctx, s: string, x: number, y: number, size: number, color: string, align: 'left' | 'center' | 'right' = 'left', maxW = c.W * 0.8, name = 'Label'): TextObj {
  const t = c.text(s, { x: align === 'center' ? x - maxW / 2 : align === 'right' ? x - maxW : x, y, w: maxW, size, role: 'label', name, color, align, maxLines: 1 });
  return t;
}
