/**
 * W4-A helpers + original vector art for the w4a-* social / meme layouts (news, civic, tech, science, business,
 * marketing, motivation, memes). Not a layout module: NOT registered in LAYOUTS.
 * All drawings are original geometry written for ShobFree Art.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha, contrast } from '../color.ts';
import { block, brandMark, type Block } from './social3kit.ts';
import { pill } from './common.ts';
import * as K from './social2kit.ts';

export type Pt = [number, number];
const f = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- polygon helpers (consistent winding, so unions never cancel) ---------------- */
const area = (pts: Pt[]) => pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]!; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
/** Closed polygon with positive orientation (union-safe under nonzero). */
export const pp = (pts: Pt[]) => { const a = area(pts) < 0 ? pts.slice().reverse() : pts; return `M${a.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}Z`; };
/** Closed polygon with negative orientation (a hole inside a pp() shape). */
export const hole = (pts: Pt[]) => { const a = area(pts) > 0 ? pts.slice().reverse() : pts; return `M${a.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}Z`; };
export const ellPts = (cx: number, cy: number, rx: number, ry: number, rot = 0, n = 48, a0 = 0, a1 = Math.PI * 2): Pt[] => {
  const out: Pt[] = [], s = Math.sin(rot), co = Math.cos(rot);
  const full = Math.abs(a1 - a0 - Math.PI * 2) < 1e-6;
  const m = full ? n : n + 1;
  for (let i = 0; i < m; i++) {
    const a = a0 + ((a1 - a0) * i) / n, x = Math.cos(a) * rx, y = Math.sin(a) * ry;
    out.push([cx + x * co - y * s, cy + x * s + y * co]);
  }
  return out;
};
export const disc = (cx: number, cy: number, r: number, n = 28) => pp(ellPts(cx, cy, r, r, 0, n));
export const rrect = (x: number, y: number, w: number, h: number, r: number) => {
  r = Math.min(r, w / 2, h / 2);
  const pts: Pt[] = [];
  const corner = (cx: number, cy: number, a0: number) => { for (let i = 0; i <= 6; i++) { const a = a0 + (i / 6) * (Math.PI / 2); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  corner(x + w - r, y + r, -Math.PI / 2); corner(x + w - r, y + h - r, 0); corner(x + r, y + h - r, Math.PI / 2); corner(x + r, y + r, Math.PI);
  return pts;
};
/** Thick polyline: one quad per segment + round joints, all positively oriented. */
export function thick(pts: Pt[], t: number, caps = true): string {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i]!, pts[i + 1]!];
    let dx = b[0] - a[0], dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const nx = -dy * t / 2, ny = dx * t / 2;
    d += pp([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]);
  }
  pts.forEach((p, i) => { if (caps || (i > 0 && i < pts.length - 1)) d += disc(p[0], p[1], t / 2, 14); });
  return d;
}
/** Points along a sine strand. */
const sine = (w: number, h: number, waves: number, phase: number, n = 60): Pt[] => Array.from({ length: n + 1 }, (_, i) => [(i / n) * w, h / 2 + Math.sin((i / n) * waves * Math.PI * 2 + phase) * h * 0.42] as Pt);

/* ---------------- art (paths in a w x h box) ---------------- */
export function checkD(w: number, h: number, t = Math.min(w, h) * 0.16): string {
  return thick([[w * 0.1, h * 0.55], [w * 0.4, h * 0.82], [w * 0.9, h * 0.18]], t);
}
export function crossD(w: number, h: number, t = Math.min(w, h) * 0.16): string {
  return thick([[w * 0.15, h * 0.15], [w * 0.85, h * 0.85]], t) + thick([[w * 0.85, h * 0.15], [w * 0.15, h * 0.85]], t);
}
/** Ellipse ring (band) rotated by rot radians. */
export function ellRing(w: number, h: number, rx: number, ry: number, t: number, rot: number): string {
  return pp(ellPts(w / 2, h / 2, rx, ry, rot)) + hole(ellPts(w / 2, h / 2, rx - t, ry - t, rot));
}
/** Atom: three rotated orbits (single path) + electron positions. */
export function atom(w: number, h: number, t: number): { orbits: string; electrons: Pt[] } {
  const R = Math.min(w, h) / 2;
  let orbits = '';
  const electrons: Pt[] = [];
  [0, Math.PI / 3, -Math.PI / 3].forEach((rot, i) => {
    orbits += ellRing(w, h, R, R * 0.36, t, rot);
    const a = [0.6, 2.4, 4.2][i]!, x = Math.cos(a) * (R - t / 2), y = Math.sin(a) * (R * 0.36 - t / 2);
    electrons.push([w / 2 + x * Math.cos(rot) - y * Math.sin(rot), h / 2 + x * Math.sin(rot) + y * Math.cos(rot)]);
  });
  return { orbits, electrons };
}
/** Planet ring: [back half, front half] bands (rotated). */
export function planetRing(w: number, h: number, rx: number, ry: number, t: number, rot: number): [string, string] {
  const cx = w / 2, cy = h / 2;
  const band = (a0: number, a1: number) => pp([...ellPts(cx, cy, rx, ry, rot, 30, a0, a1), ...ellPts(cx, cy, rx - t, ry - t * 0.6, rot, 30, a0, a1).reverse()]);
  return [band(Math.PI, Math.PI * 2), band(0, Math.PI)];
}
/** Erlenmeyer flask: [glass, liquid] (liquid fills below `level` 0..1 of the cone). */
export function flask(w: number, h: number, level = 0.55): [string, string] {
  const nw = w * 0.26, nx = (w - nw) / 2, neck = h * 0.34, r = w * 0.08;
  const glass = pp([[nx - w * 0.04, 0], [nx + nw + w * 0.04, 0], [nx + nw + w * 0.04, h * 0.05], [nx + nw, h * 0.05], [nx + nw, neck], [w, h - r], [w - r, h], [r, h], [0, h - r], [nx, neck], [nx, h * 0.05], [nx - w * 0.04, h * 0.05]]);
  const ly = neck + (h - neck) * (1 - level), half = (y: number) => nw / 2 + ((w / 2 - nw / 2) * (y - neck)) / (h - neck);
  const ins = w * 0.05;
  const liquid = pp([[w / 2 - half(ly) + ins, ly], [w / 2 + half(ly) - ins, ly], [w - ins * 1.4, h - r - ins * 0.4], [w - r - ins, h - ins], [r + ins, h - ins], [ins * 1.4, h - r - ins * 0.4]]);
  return [glass, liquid];
}
/** DNA helix: [strand A, strand B, rungs]. */
export function dna(w: number, h: number, turns: number, t: number): [string, string, string] {
  const a = sine(h, w, turns, 0).map(([y, x]) => [x, y] as Pt), b = sine(h, w, turns, Math.PI).map(([y, x]) => [x, y] as Pt);
  let rungs = '';
  const n = Math.round(turns * 8);
  for (let i = 1; i < n; i++) {
    const k = Math.round((i / n) * (a.length - 1));
    const p = a[k]!, q = b[k]!;
    if (Math.abs(p[0] - q[0]) < t * 2) continue;
    rungs += thick([[Math.min(p[0], q[0]) + t / 2, p[1]], [Math.max(p[0], q[0]) - t / 2, p[1]]], t * 0.45, false);
  }
  return [thick(a, t), thick(b, t), rungs];
}
/** Circuit traces with pads (traces path, pads path). */
export function circuit(w: number, h: number, r: () => number, n: number, t: number): [string, string] {
  let tr = '', pads = '';
  for (let i = 0; i < n; i++) {
    const y0 = h * (0.08 + r() * 0.84), x0 = r() < 0.5 ? 0 : w;
    const dir = x0 === 0 ? 1 : -1, l1 = w * (0.12 + r() * 0.25), dy = (r() < 0.5 ? -1 : 1) * h * (0.05 + r() * 0.12), l2 = w * (0.06 + r() * 0.16);
    const p1: Pt = [x0 + dir * l1, y0], p2: Pt = [p1[0] + dir * Math.abs(dy), y0 + dy], p3: Pt = [p2[0] + dir * l2, p2[1]];
    tr += thick([[x0, y0], p1, p2, p3], t, false);
    pads += disc(p3[0], p3[1], t * 2.2, 18) + hole(ellPts(p3[0], p3[1], t * 1.1, t * 1.1, 0, 18));
  }
  return [tr, pads];
}
/** Three mountain layers (back, middle, front) + snow caps on the back range. */
export function mountains(w: number, h: number): [string, string, string, string] {
  const back = pp([[0, h * 0.55], [w * 0.18, h * 0.3], [w * 0.3, h * 0.42], [w * 0.52, h * 0.05], [w * 0.72, h * 0.38], [w * 0.84, h * 0.26], [w, h * 0.45], [w, h], [0, h]]);
  const snow = pp([[w * 0.45, h * 0.155], [w * 0.52, h * 0.05], [w * 0.59, h * 0.155], [w * 0.555, h * 0.13], [w * 0.52, h * 0.17], [w * 0.485, h * 0.13]]);
  const mid = pp([[0, h * 0.72], [w * 0.22, h * 0.48], [w * 0.4, h * 0.66], [w * 0.62, h * 0.5], [w * 0.8, h * 0.7], [w, h * 0.58], [w, h], [0, h]]);
  const front = pp([[0, h * 0.86], [w * 0.3, h * 0.74], [w * 0.55, h * 0.88], [w * 0.8, h * 0.78], [w, h * 0.86], [w, h], [0, h]]);
  return [back, snow, mid, front];
}
/** Staircase rising left to right (n steps). */
export function stairs(w: number, h: number, n: number): string {
  const pts: Pt[] = [[0, h]];
  for (let i = 0; i < n; i++) { const x = (i / n) * w, y = h - ((i + 1) / n) * h; pts.push([x, y], [x + w / n, y]); }
  pts.push([w, h]);
  return pp(pts);
}
/** Pennant flag on a pole: [pole, flag]. */
export function flag(w: number, h: number): [string, string] {
  const t = Math.max(1.5, w * 0.08);
  return [pp([[0, 0], [t, 0], [t, h], [0, h]]), pp([[t, h * 0.02], [w, h * 0.2], [t, h * 0.4]])];
}
/** Megaphone: [cone + handle, sound waves]. */
export function megaphone(w: number, h: number): [string, string] {
  const body = pp([[w * 0.05, h * 0.38], [w * 0.22, h * 0.38], [w * 0.62, h * 0.1], [w * 0.62, h * 0.9], [w * 0.22, h * 0.62], [w * 0.05, h * 0.62]]) +
    pp([[w * 0.24, h * 0.6], [w * 0.34, h * 0.6], [w * 0.3, h * 0.86], [w * 0.2, h * 0.86]]);
  let waves = '';
  [0.16, 0.28].forEach((k) => { waves += K.shiftAbs(K.arcSector(w * k * 2, w * k * 2, w * 0.035, -40, 40), w * 0.68 - w * k, h / 2 - w * k); });
  return [body, waves];
}
/** Ballot box: [box front, lid, slot]; paper is drawn separately. */
export function ballotBox(w: number, h: number): [string, string, string] {
  const lidH = h * 0.18, front = pp(rrect(0, lidH, w, h - lidH, w * 0.04));
  const lid = pp([[w * 0.04, lidH], [w * 0.12, 0], [w * 0.88, 0], [w * 0.96, lidH]]);
  const slot = pp(rrect(w * 0.3, lidH * 0.35, w * 0.4, lidH * 0.3, lidH * 0.15));
  return [front, lid, slot];
}
/** Lectern / podium: [top, front]. */
export function podium(w: number, h: number): [string, string] {
  return [pp(rrect(0, 0, w, h * 0.1, h * 0.03)), pp([[w * 0.06, h * 0.1], [w * 0.94, h * 0.1], [w * 0.84, h], [w * 0.16, h]])];
}
/** Microphone on a short gooseneck (head + stem). */
export function mic(w: number, h: number): string {
  return pp(rrect(w * 0.3, 0, w * 0.4, h * 0.42, w * 0.2)) + thick([[w / 2, h * 0.4], [w / 2, h * 0.7], [w * 0.62, h]], w * 0.09);
}
/** Funnel bands (top to bottom) with gaps. */
export function funnel(w: number, h: number, n: number, gap: number): string[] {
  const bh = (h - gap * (n - 1)) / n, out: string[] = [];
  const half = (y: number) => (w / 2) * (1 - (y / h) * 0.72);
  for (let i = 0; i < n; i++) {
    const y0 = i * (bh + gap), y1 = y0 + bh;
    out.push(pp([[w / 2 - half(y0), y0], [w / 2 + half(y0), y0], [w / 2 + half(y1), y1], [w / 2 - half(y1), y1]]));
  }
  return out;
}
/** Gauge arc (half donut) split into n sectors (returns one path per sector) + needle polygon at value 0..1. */
export function gauge(w: number, n: number, t: number, value: number): { sectors: string[]; needle: string } {
  const sectors: string[] = [], g = 2;
  for (let i = 0; i < n; i++) sectors.push(K.arcSector(w, w, t, 180 + (180 / n) * i + (i ? g : 0), 180 + (180 / n) * (i + 1) - (i < n - 1 ? g : 0)));
  const a = Math.PI + value * Math.PI, R = w / 2 - t * 1.3, cx = w / 2, cy = w / 2, b = t * 0.32;
  const tip: Pt = [cx + Math.cos(a) * R, cy + Math.sin(a) * R], nx = -Math.sin(a) * b, ny = Math.cos(a) * b;
  return { sectors, needle: pp([[cx + nx, cy + ny], tip, [cx - nx, cy - ny]]) + disc(cx, cy, b * 1.7) };
}
/** Thick line chart through values (0..1, bottom-up): [line, area]. */
export function lineChart(w: number, h: number, vals: number[], t: number): { line: string; area: string; pts: Pt[] } {
  const pts = vals.map((v, i) => [(i / (vals.length - 1)) * w, h - v * h] as Pt);
  return { line: thick(pts, t), area: pp([[0, h], ...pts, [w, h]]), pts };
}
/** Speech bubble with a tail at the bottom-left (or right). */
export function bubble(w: number, h: number, r: number, tail: 'left' | 'right' = 'left', th = h * 0.18): string {
  const bh = h - th;
  const tx = tail === 'left' ? w * 0.18 : w * 0.82, s = tail === 'left' ? 1 : -1;
  return pp(rrect(0, 0, w, bh, r)) + pp([[tx - s * th * 0.3, bh - 2], [tx + s * th * 0.9, bh - 2], [tx - s * th * 0.4, h]]);
}
/** Torn paper edge rectangle (zigzag top and bottom). */
export function torn(w: number, h: number, r: () => number, amp: number): string {
  const n = Math.max(10, Math.round(w / (amp * 3)));
  const top: Pt[] = [], bot: Pt[] = [];
  for (let i = 0; i <= n; i++) { const x = (i / n) * w; top.push([x, amp * (0.2 + r() * 0.8)]); bot.push([x, h - amp * (0.2 + r() * 0.8)]); }
  return pp([...top, ...bot.reverse()]);
}
/** Thin grid lines (graph paper). */
export function gridLines(w: number, h: number, cell: number, t: number): string {
  let d = '';
  for (let x = cell; x < w; x += cell) d += pp([[x - t / 2, 0], [x + t / 2, 0], [x + t / 2, h], [x - t / 2, h]]);
  for (let y = cell; y < h; y += cell) d += pp([[0, y - t / 2], [w, y - t / 2], [w, y + t / 2], [0, y + t / 2]]);
  return d;
}
/** Starfield: small discs + 4-point sparkles. */
export function stars(w: number, h: number, r: () => number, n: number, s: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, k = s * (0.3 + r() * 0.7);
    d += i % 7 === 0 ? K.shiftAbs(K.starD(k * 4, k * 4, 4, 0.25), x, y) : disc(x, y, k * 0.5, 8);
  }
  return d;
}
/** Concentric broadcast arcs (radio waves) on the right of a dot. */
export function waves(w: number, h: number, n: number, t: number): string {
  let d = '';
  for (let i = 1; i <= n; i++) { const R = (Math.min(w * 2, h) / 2) * (i / n); d += K.shiftAbs(K.arcSector(2 * R, 2 * R, t, -50, 50), -R, h / 2 - R); }
  return d;
}
/** Phone body + screen rect (screen drawn by caller). */
export function phoneBox(x: number, y: number, w: number, h: number) {
  const b = w * 0.05;
  return { body: pp(rrect(0, 0, w, h, w * 0.14)), screen: { x: x + b, y: y + b * 1.1, w: w - 2 * b, h: h - 2.2 * b, r: w * 0.1 }, notch: pp(rrect(w * 0.36, b * 1.6, w * 0.28, b * 0.9, b * 0.45)) };
}
/** Laptop: lid path + base path, screen box. */
export function laptopBox(w: number, h: number) {
  const lidH = h * 0.86, b = w * 0.035;
  return {
    lid: pp(rrect(w * 0.08, 0, w * 0.84, lidH, w * 0.03)),
    base: pp([[0, lidH], [w, lidH], [w * 0.97, h], [w * 0.03, h]]),
    notch: pp(rrect(w * 0.42, lidH, w * 0.16, h * 0.05, h * 0.025)),
    screen: { x: w * 0.08 + b, y: b, w: w * 0.84 - 2 * b, h: lidH - 1.6 * b },
  };
}

/* ---------------- mascot "Blip" (original meme character) ---------------- */
export type Mood = 'happy' | 'shock' | 'smug' | 'cry' | 'think' | 'meh' | 'love' | 'angry' | 'cool' | 'laugh' | 'sweat' | 'sleepy';
/**
 * Draws Blip — a round blob character — centred in the box, with a mood. Returns the objects.
 * body = colour of the blob, ink = features colour.
 */
export function blip(c: Ctx, x: number, y: number, s: number, mood: Mood, body: string, ink = '#1f1d2b', name = 'Blip'): Obj[] {
  const out: Obj[] = [];
  const W = s, H = s, cx = x + W / 2;
  const bodyPts: Pt[] = [];
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2, k = 1 + 0.035 * Math.sin(a * 3 + 0.6);
    bodyPts.push([W / 2 + Math.cos(a) * W * 0.46 * k, H * 0.5 + Math.sin(a) * H * 0.42 * k]);
  }
  out.push(c.path(x + W * 0.24, y + H * 0.84, W * 0.18, H * 0.12, pp(ellPts(W * 0.09, H * 0.06, W * 0.09, H * 0.055)), mix(body, '#000000', 0.25), `${name} foot`));
  out.push(c.path(x + W * 0.58, y + H * 0.84, W * 0.18, H * 0.12, pp(ellPts(W * 0.09, H * 0.06, W * 0.09, H * 0.055)), mix(body, '#000000', 0.25), `${name} foot`));
  out.push(c.path(x, y, W, H, pp(bodyPts), { t: 'radial', cx: 0.35, cy: 0.3, r: 0.85, stops: [{ o: 0, c: mix(body, '#ffffff', 0.25) }, { o: 1, c: body }] }, `${name} body`));
  out.push(c.path(x + W * 0.16, y + H * 0.16, W * 0.2, H * 0.12, pp(ellPts(W * 0.1, H * 0.06, W * 0.1, H * 0.05, -0.5)), withAlpha('#ffffff', 0.45), `${name} shine`));
  const ey = y + H * 0.42, ex = W * 0.17, er = W * 0.085;
  const eye = (side: number) => cx + side * ex;
  const white = (side: number, ry = er * 1.15) => out.push(c.ellipse(eye(side) - er, ey - ry, er * 2, ry * 2, '#ffffff', `${name} eye`));
  const pupil = (side: number, dx = 0, dy = 0, r = er * 0.55) => out.push(c.circle(eye(side) + dx, ey + dy, r, ink, `${name} pupil`));
  const mouth = (d: string, fill = ink, nm = 'mouth') => out.push(c.path(x, y, W, H, d, fill, `${name} ${nm}`));
  const lid = (side: number, k = 0.5) => out.push(c.rect(eye(side) - er * 1.15, ey - er * 1.3, er * 2.3, er * 2.3 * k, body, `${name} eyelid`));
  const brow = (side: number, tilt: number) => out.push(c.path(x, y, W, H, thick([[W / 2 + side * ex - er, H * 0.42 - er * 1.9 + tilt * side * er * 0.5], [W / 2 + side * ex + er, H * 0.42 - er * 1.9 - tilt * side * er * 0.5]], W * 0.03), ink, `${name} brow`));
  const arc = (y0: number, wd: number, dep: number, t = W * 0.03) => thick(Array.from({ length: 13 }, (_, i) => { const k = i / 12; return [W / 2 - wd / 2 + wd * k, y0 + Math.sin(k * Math.PI) * dep] as Pt; }), t);
  const my = H * 0.66;
  switch (mood) {
    case 'happy': white(-1); white(1); pupil(-1, 0, er * 0.15); pupil(1, 0, er * 0.15); mouth(arc(my, W * 0.24, H * 0.07)); break;
    case 'shock': white(-1, er * 1.3); white(1, er * 1.3); pupil(-1, 0, 0, er * 0.3); pupil(1, 0, 0, er * 0.3); mouth(pp(ellPts(W / 2, my + H * 0.05, W * 0.06, H * 0.08))); break;
    case 'smug': white(-1); white(1); pupil(-1, er * 0.35, er * 0.3); pupil(1, er * 0.35, er * 0.3); lid(-1, 0.55); lid(1, 0.55); mouth(thick([[W * 0.42, my + H * 0.04], [W * 0.52, my + H * 0.05], [W * 0.62, my - H * 0.01]], W * 0.03)); break;
    case 'cry': white(-1); white(1); pupil(-1, 0, er * 0.35); pupil(1, 0, er * 0.35); brow(-1, -1); brow(1, -1);
      mouth(arc(my + H * 0.08, W * 0.2, -H * 0.06));
      out.push(c.path(x + W / 2 - ex - er * 0.6, ey + er * 1.1, er * 1.1, er * 2.2, `M${f(er * 0.55)} 0C${f(er * 1.1)} ${f(er * 1.1)} ${f(er * 1.1)} ${f(er * 2.2)} ${f(er * 0.55)} ${f(er * 2.2)}C0 ${f(er * 2.2)} 0 ${f(er * 1.1)} ${f(er * 0.55)} 0Z`, '#5fb3f0', `${name} tear`));
      out.push(c.path(x + W / 2 + ex, ey + er * 1.1, er * 1.1, er * 2.2, `M${f(er * 0.55)} 0C${f(er * 1.1)} ${f(er * 1.1)} ${f(er * 1.1)} ${f(er * 2.2)} ${f(er * 0.55)} ${f(er * 2.2)}C0 ${f(er * 2.2)} 0 ${f(er * 1.1)} ${f(er * 0.55)} 0Z`, '#5fb3f0', `${name} tear`));
      break;
    case 'think': white(-1); white(1); pupil(-1, er * 0.4, -er * 0.45); pupil(1, er * 0.4, -er * 0.45); brow(-1, 0.8); mouth(thick([[W * 0.42, my + H * 0.03], [W * 0.58, my + H * 0.01]], W * 0.03));
      [0.05, 0.075, 0.1].forEach((r, i) => out.push(c.circle(x + W * (0.86 + i * 0.07), y + H * (0.2 - i * 0.09), W * r * 0.4, withAlpha(ink, 0.35), `${name} thought dot`))); break;
    case 'meh': white(-1); white(1); pupil(-1, 0, er * 0.3); pupil(1, 0, er * 0.3); lid(-1, 0.48); lid(1, 0.48); mouth(thick([[W * 0.4, my + H * 0.03], [W * 0.6, my + H * 0.03]], W * 0.03)); break;
    case 'love':
      [-1, 1].forEach((sd) => out.push(c.path(eye(sd) - er * 1.2, ey - er * 1.1, er * 2.4, er * 2.2, heart(er * 2.4, er * 2.2), '#e8365d', `${name} heart eye`)));
      mouth(arc(my, W * 0.22, H * 0.08)); break;
    case 'angry': white(-1); white(1); pupil(-1, 0, er * 0.2); pupil(1, 0, er * 0.2); brow(-1, 1.4); brow(1, 1.4); mouth(arc(my + H * 0.07, W * 0.2, -H * 0.05)); break;
    case 'cool':
      { const ly = H * 0.42; out.push(c.path(x, y, W, H, pp(rrect(W / 2 - ex - er * 1.5, ly - er * 0.9, er * 3, er * 1.9, er * 0.6)) + pp(rrect(W / 2 + ex - er * 1.5, ly - er * 0.9, er * 3, er * 1.9, er * 0.6)) + thick([[W / 2 - ex + er, ly - er * 0.4], [W / 2 + ex - er, ly - er * 0.4]], W * 0.03, false), ink, `${name} sunglasses`)); }
      mouth(thick([[W * 0.42, my + H * 0.04], [W * 0.53, my + H * 0.05], [W * 0.62, my]], W * 0.03)); break;
    case 'laugh':
      [-1, 1].forEach((sd) => out.push(c.path(x, y, W, H, thick([[W / 2 + sd * ex - er, H * 0.44], [W / 2 + sd * ex, H * 0.38], [W / 2 + sd * ex + er, H * 0.44]], W * 0.03), ink, `${name} closed eye`)));
      mouth(pp([...ellPts(W / 2, my - H * 0.01, W * 0.15, H * 0.13, 0, 20, 0, Math.PI)]));
      out.push(c.path(x, y, W, H, pp(ellPts(W / 2, my + H * 0.08, W * 0.07, H * 0.035)), '#e8657d', `${name} tongue`)); break;
    case 'sweat': white(-1); white(1); pupil(-1, -er * 0.3, 0); pupil(1, -er * 0.3, 0); brow(-1, -0.8); brow(1, -0.8);
      mouth(thick(Array.from({ length: 9 }, (_, i) => [W * 0.4 + (W * 0.2 * i) / 8, my + H * 0.04 + (i % 2 ? -1 : 1) * H * 0.012] as Pt), W * 0.026));
      out.push(c.path(x + W * 0.8, y + H * 0.22, W * 0.08, W * 0.13, `M${f(W * 0.04)} 0C${f(W * 0.08)} ${f(W * 0.06)} ${f(W * 0.08)} ${f(W * 0.13)} ${f(W * 0.04)} ${f(W * 0.13)}C0 ${f(W * 0.13)} 0 ${f(W * 0.06)} ${f(W * 0.04)} 0Z`, '#5fb3f0', `${name} sweat drop`)); break;
    case 'sleepy':
      [-1, 1].forEach((sd) => out.push(c.path(x, y, W, H, thick([[W / 2 + sd * ex - er, H * 0.42], [W / 2 + sd * ex, H * 0.46], [W / 2 + sd * ex + er, H * 0.42]], W * 0.03), ink, `${name} closed eye`)));
      mouth(pp(ellPts(W / 2, my + H * 0.04, W * 0.035, H * 0.03)));
      break;
  }
  if (mood === 'happy' || mood === 'love' || mood === 'laugh' || mood === 'smug') {
    out.push(c.circle(cx - W * 0.28, y + H * 0.58, W * 0.05, withAlpha('#ff6b8b', 0.45), `${name} cheek`));
    out.push(c.circle(cx + W * 0.28, y + H * 0.58, W * 0.05, withAlpha('#ff6b8b', 0.45), `${name} cheek`));
  }
  return out;
}
export const heart = (w: number, h: number) =>
  `M${f(w / 2)} ${f(h)}C${f(w * 0.1)} ${f(h * 0.7)} ${f(-w * 0.05)} ${f(h * 0.38)} ${f(w * 0.08)} ${f(h * 0.16)}C${f(w * 0.2)} ${f(-h * 0.02)} ${f(w * 0.44)} ${f(h * 0.02)} ${f(w / 2)} ${f(h * 0.2)}C${f(w * 0.56)} ${f(h * 0.02)} ${f(w * 0.8)} ${f(-h * 0.02)} ${f(w * 0.92)} ${f(h * 0.16)}C${f(w * 1.05)} ${f(h * 0.38)} ${f(w * 0.9)} ${f(h * 0.7)} ${f(w / 2)} ${f(h)}Z`;

/* ---------------- frame + blocks ---------------- */
export interface Fr { W: number; H: number; u: number; M: number; wide: boolean; tall: boolean; port: boolean; sq: boolean; /** text scale for the aspect */ ts: number }
/** Aspect classes: wide (x-post 16:9), square, portrait (4:5), tall (story, pin). */
export function fr(c: Ctx, m = 6.5): Fr {
  const a = c.H / c.W;
  const tall = a > 1.42, port = a > 1.1 && a <= 1.42, wide = a < 0.8;
  return { W: c.W, H: c.H, u: c.u, M: m * c.u, wide, tall, port, sq: !tall && !port && !wide, ts: tall ? (a > 1.6 ? 1.22 : 1.12) : port ? 1.06 : 1 };
}
export interface Box { x: number; y: number; w: number; h: number }
/**
 * Art + text zones: wide -> art on one side; otherwise art band on top (or bottom).
 * frac = share of the long axis for art.
 */
export function zones(c: Ctx, frac: number, o: { artFirst?: boolean; pad?: number } = {}): { art: Box; txt: Box } {
  const F = fr(c), M = F.M, p = o.pad ?? 0;
  if (F.wide) {
    const aw = c.W * frac;
    return o.artFirst === false
      ? { txt: { x: M, y: M, w: c.W - aw - M - 4 * F.u, h: c.H - 2 * M }, art: { x: c.W - aw + p, y: p, w: aw - 2 * p, h: c.H - 2 * p } }
      : { art: { x: p, y: p, w: aw - 2 * p, h: c.H - 2 * p }, txt: { x: aw + 4 * F.u, y: M, w: c.W - aw - 4 * F.u - M, h: c.H - 2 * M } };
  }
  const ah = c.H * frac * (F.tall ? 0.92 : 1);
  return o.artFirst === false
    ? { txt: { x: M, y: M, w: c.W - 2 * M, h: c.H - ah - M - 3 * F.u }, art: { x: p, y: c.H - ah + p, w: c.W - 2 * p, h: ah - 2 * p } }
    : { art: { x: p, y: p, w: c.W - 2 * p, h: ah - 2 * p }, txt: { x: M, y: ah + 3 * F.u, w: c.W - 2 * M, h: c.H - ah - 3 * F.u - M } };
}

/** Text block in a box (palette defaults). */
export function tblock(c: Ctx, k: Copy, b: Box, o: Partial<Block> = {}) {
  const pal = c.pal, ts = fr(c).ts;
  return block(c, k, { x: b.x, w: b.w, y0: b.y, y1: b.y + b.h, ink: pal.ink, muted: pal.muted, accent: pal.accent, headLines: 4, mark: pal.accent, ...o, head: (o.head ?? 7.4 * c.u) * ts, sub: (o.sub ?? 3.3 * c.u) * ts });
}

/** Brand (left) + handle/web (right) on one line at y. */
export function foot(c: Ctx, k: Copy, y: number, o: { col?: string; mark?: string; x0?: number; x1?: number; size?: number; noRight?: boolean } = {}): Obj[] {
  const u = c.u, x0 = o.x0 ?? fr(c).M, x1 = o.x1 ?? c.W - fr(c).M, s = o.size ?? 2.5 * u;
  const right = o.noRight ? undefined : k.handle ?? k.web;
  const out: Obj[] = [...brandMark(c, k.brand, x0, y, s, o.col ?? c.pal.muted, o.mark ?? c.pal.accent, 'left', (x1 - x0) * (right ? 0.5 : 1) - 4 * u)];
  if (right) out.push(c.text(right, { x: x0 + (x1 - x0) * 0.52, y, w: (x1 - x0) * 0.48, size: s, name: 'Handle', color: o.col ?? c.pal.muted, align: 'right', maxLines: 1 }));
  return out;
}

/** Small label text, hugging, returns the object. */
export function label(c: Ctx, s: string, x: number, y: number, size: number, color: string, o: { w?: number; align?: 'left' | 'center' | 'right'; name?: string; role?: 'label' | 'body' | 'head' | 'num' } = {}): TextObj {
  return c.text(s, { x, y, w: o.w ?? c.W * 0.5, size, role: o.role ?? 'label', name: o.name ?? 'Label', color, align: o.align ?? 'left', maxLines: 1 });
}

/** Pick black or white (whichever contrasts more) for text on `bg`. */
export const onColor = (bg: string, a = '#ffffff', b = '#141414') => (contrast(a, bg) >= contrast(b, bg) ? a : b);

/** Slide indicator dots (carousel). */
export function dots(c: Ctx, cx: number, y: number, n: number, active: number, col: string, dim: string): Obj[] {
  const u = c.u, r = 0.8 * u, g = 1.4 * u, tw = n * 2 * r + (n - 1) * g + 2 * r;
  const out: Obj[] = [];
  let x = cx - tw / 2;
  for (let i = 0; i < n; i++) {
    const w = i === active ? 4 * r : 2 * r;
    out.push(c.rect(x, y, w, 2 * r, i === active ? col : dim, 'Slide dot', { radius: r }));
    x += w + g;
  }
  return out;
}

export { block, brandMark, pill, K, withAlpha, mix, lin };
export type { ShapeObj };
