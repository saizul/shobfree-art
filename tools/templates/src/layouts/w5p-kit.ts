/**
 * W5-P helpers (NOT a layout module, never spread into LAYOUTS): punchy thumbnail titles (one fitted line per '|',
 * '*word*' accent runs, hard shadows), chips, drop-in people frames, platform safe zones for channel art, and original
 * geometry (arrows, bursts, rings, arcs, gauges, hazard stripes, pins, devices, bubbles, waveforms, vinyl, cassette).
 * Every drawing is original geometry written for ShobFree Art.
 */
import type { Obj, ShapeObj, TextObj, Shadow, Stroke } from '@art/schema';
import type { Ctx, Role } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Face } from '../fonts.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha, contrast } from '../color.ts';
import { pp, hole, ellPts, disc, rrect, thick, type Pt } from './w4a-kit.ts';
import { faceOf, read, onColor, starPts } from './w4d-kit.ts';
import { frame, waveTop, planeD } from './w4m-kit.ts';
import './w5p-fonts.ts';

export { pp, hole, ellPts, disc, rrect, thick, faceOf, read, onColor, starPts, frame, waveTop, planeD, mix, withAlpha, contrast, lin, rad };
export type { Pt };

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
export const lab = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const lines = (s?: string) => (s ?? '').split('|').map((x) => x.trim()).filter(Boolean);
/** Photo theme hints per slot: labels.photos ('a,b,c' or 'a|b|c'), else labels.photo. */
export const hints = (k: Copy) => (k.labels?.photos ?? k.labels?.photo ?? '').split(/[|,]/).map((x) => x.trim()).filter(Boolean);
export const pick = <T>(c: Ctx, a: T[]): T => a[Math.floor(c.r() * a.length) % a.length]!;
export const isDark = (hex: string) => contrast('#ffffff', hex) > contrast('#111111', hex);
export const hard = (col: string, d: number, blur = 0): Shadow => ({ c: col, x: d, y: d, blur });
export const soft = (c: Ctx, a = 0.35, blur = 3, dy = 1): Shadow => ({ c: withAlpha('#000000', a), x: 0, y: dy * c.u, blur: blur * c.u });
/** Readable text colour on bg: prefer col, else adjust towards white/black. */
export const ink = (bg: string, col?: string, need = 4.6) => (col ? read(col, bg, need) : onColor(bg));
/** Face shortcut (labels.hf / hw override the given font). */
export const hf = (k: Copy, font: string, weight = 400, o: Partial<Face> = {}): Face =>
  k.labels?.hf ? faceOf(k.labels.hf, Number(k.labels.hw ?? weight), o) : faceOf(font, weight, o);

/* ---------------- text ---------------- */
/** '*word*' marked runs (accent colour). */
export function markRuns(s: string, mark?: string) {
  if (!mark || !s.includes('*')) return undefined;
  const runs: { text: string; fill?: string }[] = [];
  s.split('*').forEach((p, i) => { if (p) runs.push(i % 2 ? { text: p, fill: mark } : { text: p }); });
  return runs;
}
export interface PunchOpts {
  size: number; color: string; mark?: string; face?: Face; role?: Role; align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom';
  gap?: number; stroke?: Stroke; shadow?: Shadow; upper?: boolean; lineH?: number; scales?: number[]; name?: string; ls?: number; maxLines?: number;
}
/** Punchy title: one text per '|' line, each line shrinks to fit the width on one line; '*word*' = accent run. */
export function punch(c: Ctx, s: string | undefined, x: number, y0: number, w: number, y1: number, o: PunchOpts): { objs: TextObj[]; top: number; bottom: number } {
  const ls = lines(s);
  let objs: TextObj[] = [];
  const res = c.fitStack((k) => {
    objs = ls.map((l, i) => c.text(l.replace(/\*/g, ''), {
      x, y: 0, w, size: o.size * k * (o.scales?.[i] ?? 1), name: i ? `${o.name ?? 'Title'} line ${i + 1}` : o.name ?? 'Title', color: o.color, align: o.align ?? 'left',
      ...(o.face ? { face: o.face } : { role: o.role ?? 'head' }), maxLines: o.maxLines ?? 1, lineH: o.lineH ?? 1.02,
      ...(o.upper ? { upper: true } : {}), ...(o.ls !== undefined ? { ls: o.ls } : {}),
      ...(markRuns(l, o.mark) ? { runs: markRuns(l, o.mark) } : {}),
      extra: { ...(o.stroke ? { stroke: o.stroke } : {}), ...(o.shadow ? { shadow: o.shadow } : {}) },
    }));
    return objs;
  }, { y0, y1, gap: () => (o.gap ?? 0.4) * c.u, anchor: o.anchor ?? 'middle' });
  return { objs, top: res.top, bottom: res.bottom };
}
/** Single text line helper. */
export function tx(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, o: { name?: string; align?: 'left' | 'center' | 'right'; role?: Role; face?: Face; lines?: number; ls?: number; upper?: boolean; lineH?: number; weight?: number; shadow?: Shadow; stroke?: Stroke; mark?: string } = {}): TextObj {
  const str = s ?? '';
  return c.text(str.replace(/\*/g, ''), {
    x, y, w, size, color, name: o.name ?? 'Text', align: o.align ?? 'left',
    ...(o.face ? { face: o.face } : { role: o.role ?? 'body' }), ...(o.lines ? { maxLines: o.lines } : {}),
    ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.upper ? { upper: true } : {}), ...(o.lineH ? { lineH: o.lineH } : {}), ...(o.weight ? { weight: o.weight } : {}),
    ...(markRuns(str, o.mark) ? { runs: markRuns(str, o.mark) } : {}),
    extra: { ...(o.shadow ? { shadow: o.shadow } : {}), ...(o.stroke ? { stroke: o.stroke } : {}) },
  });
}
/** Vertically centre a text on cy. */
export const vc = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };
/**
 * Pill/chip: text with a rounded box behind it. anchor = which x the chip starts from. Returns [box, text].
 * size = font size; pad in multiples of size.
 */
export function chip(c: Ctx, s: string | undefined, x: number, y: number, size: number, bg: string, fg: string, o: { anchor?: 'left' | 'center' | 'right'; name?: string; radius?: number; padX?: number; padY?: number; face?: Face; role?: Role; upper?: boolean; ls?: number; rot?: number; stroke?: Stroke; shadow?: Shadow; maxW?: number } = {}): [ShapeObj, TextObj] {
  const padX = (o.padX ?? 0.75) * size, padY = (o.padY ?? 0.42) * size;
  const t = c.text(s ?? '', { x: 0, y: 0, w: o.maxW ?? c.W, size, color: fg, name: o.name ?? 'Label', ...(o.face ? { face: o.face } : { role: o.role ?? 'label' }), maxLines: 1, lineH: 1.1, ...(o.upper ? { upper: true } : {}), ...(o.ls !== undefined ? { ls: o.ls } : {}), align: 'left' });
  c.hug(t, 1);
  const bw = t.w + 2 * padX, bh = t.h + 2 * padY;
  const bx = o.anchor === 'center' ? x - bw / 2 : o.anchor === 'right' ? x - bw : x;
  t.x = Math.round((bx + padX) * 100) / 100; t.y = Math.round((y + padY) * 100) / 100;
  const box = c.rect(bx, y, bw, bh, bg, `${o.name ?? 'Label'} box`, { radius: o.radius ?? bh / 2, ...(o.rot ? { rot: o.rot } : {}), ...(o.stroke ? { stroke: o.stroke } : {}), ...(o.shadow ? { shadow: o.shadow } : {}) });
  if (o.rot) t.rot = o.rot;
  c.front(t);
  return [box, t];
}
/** Lay chips in a row (wraps to the right edge); returns the right-most x. */
export function chipRow(c: Ctx, items: string[], x: number, y: number, size: number, bg: string, fg: string, maxX: number, o: { gap?: number; name?: string; face?: Face; upper?: boolean; stroke?: Stroke } = {}) {
  let cx = x;
  const out: Obj[] = [];
  for (const it of items) {
    const [b, t] = chip(c, it, cx, y, size, bg, fg, { name: o.name ?? 'Tag', ...(o.face ? { face: o.face } : {}), ...(o.upper ? { upper: true } : {}), ...(o.stroke ? { stroke: o.stroke } : {}) });
    if (b.x + b.w > maxX) { c.drop(b); c.drop(t); break; }
    out.push(b, t);
    cx = b.x + b.w + (o.gap ?? 0.5) * size;
  }
  return { right: cx, objs: out };
}

/* ---------------- people / photos ---------------- */
/** Empty drop-in frame for a person (no faces shipped): the editor fills it when a photo is dropped on it. */
export const person = (c: Ctx, x: number, y: number, w: number, h: number, shape = 'rounded', o: { rot?: number; stroke?: { c: string; w: number }; name?: string } = {}) =>
  frame(c, x, y, w, h, shape, 'none', { name: o.name ?? 'Your photo frame', ...o });
/** Photo slot that ships with a CC0 photo when the theme matches (else a drop-in frame). */
export const shot = (c: Ctx, x: number, y: number, w: number, h: number, shape: string, hint?: string, o: { rot?: number; stroke?: { c: string; w: number }; name?: string } = {}) =>
  frame(c, x, y, w, h, shape, hint, o);
/** Full-bleed photo; falls back to a gradient + texture when nothing matches. Returns true if a photo was placed. */
export function bgPhoto(c: Ctx, x: number, y: number, w: number, h: number, hint: string | undefined, fallback: [string, string], o: { gray?: boolean; mask?: string } = {}): boolean {
  const im = c.photoBg(x, y, w, h, hint, { ...(o.gray ? { filters: { grayscale: true, contrast: 0.15 } } : {}), ...(o.mask ? { mask: { d: o.mask } } : {}) } as never);
  if (im) return true;
  c.rect(x, y, w, h, lin(140, fallback[0], fallback[1]), 'Photo fallback', o.mask ? { mask: { d: o.mask } } : {});
  return false;
}

/* ---------------- platform safe zones (channel art) ---------------- */
export interface Box { x: number; y: number; w: number; h: number }
/** Text-safe box + the area to keep free (profile photo) for wide headers. */
export function safe(c: Ctx): { kind: 'yt' | 'fb' | 'fbe' | 'li' | 'x' | 'other'; t: Box; avoid?: Box } {
  const { W, H } = c;
  if (W === 2560 && H === 1440) return { kind: 'yt', t: { x: (W - 1546) / 2 + 30, y: (H - 423) / 2 + 12, w: 1546 - 60, h: 423 - 24 } };
  if (W === 1640 && H === 624) return { kind: 'fb', t: { x: W * 0.3, y: H * 0.11, w: W * 0.62, h: H * 0.78 }, avoid: { x: 0, y: H * 0.55, w: W * 0.27, h: H * 0.45 } };
  if (W === 1920 && H === 1005) return { kind: 'fbe', t: { x: W * 0.07, y: H * 0.1, w: W * 0.86, h: H * 0.8 } };
  if (W === 1584 && H === 396) return { kind: 'li', t: { x: W * 0.33, y: H * 0.12, w: W * 0.62, h: H * 0.76 }, avoid: { x: 0, y: H * 0.4, w: W * 0.3, h: H * 0.6 } };
  if (W === 1500 && H === 500) return { kind: 'x', t: { x: W * 0.31, y: H * 0.12, w: W * 0.63, h: H * 0.76 }, avoid: { x: 0, y: H * 0.5, w: W * 0.28, h: H * 0.5 } };
  return { kind: 'other', t: { x: W * 0.06, y: H * 0.1, w: W * 0.88, h: H * 0.8 } };
}

/* ---------------- geometry (paths in a w × h box) ---------------- */
export const ringD = (cx: number, cy: number, r: number, t: number, n = 64) => pp(ellPts(cx, cy, r, r, 0, n)) + hole(ellPts(cx, cy, r - t, r - t, 0, n));
/** Arc band from a0 to a1 (radians, clockwise from +x), thickness t. */
export function arcD(cx: number, cy: number, r: number, t: number, a0: number, a1: number, n = 48): string {
  const outer = ellPts(cx, cy, r, r, 0, n, a0, a1), inner = ellPts(cx, cy, r - t, r - t, 0, n, a0, a1).reverse();
  return pp([...outer, ...inner]);
}
/** Chunky right-pointing arrow in a w × h box. */
export const arrowD = (w: number, h: number, shaft = 0.42) => pp([[0, h * (0.5 - shaft / 2)], [w * 0.58, h * (0.5 - shaft / 2)], [w * 0.58, 0], [w, h / 2], [w * 0.58, h], [w * 0.58, h * (0.5 + shaft / 2)], [0, h * (0.5 + shaft / 2)]]);
/** Up-right trend arrow (chart). */
export function trendD(w: number, h: number, t: number, pts: Pt[]): string {
  const P = pts.map(([x, y]) => [x * w, y * h] as Pt);
  const a = P[P.length - 2]!, b = P[P.length - 1]!;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), s = t * 2.6;
  const head: Pt[] = [[b[0] + Math.cos(ang) * s * 0.9, b[1] + Math.sin(ang) * s * 0.9], [b[0] + Math.cos(ang + 2.3) * s, b[1] + Math.sin(ang + 2.3) * s], [b[0] + Math.cos(ang - 2.3) * s, b[1] + Math.sin(ang - 2.3) * s]];
  return thick(P, t) + pp(head);
}
/** Starburst / badge with n spikes. */
export const burstD = (w: number, h: number, n = 16, inner = 0.8) => pp(starPts(w / 2, h / 2, Math.min(w, h) / 2, n, inner).map(([x, y]) => [w / 2 + (x - w / 2) * (w / Math.min(w, h)), h / 2 + (y - h / 2) * (h / Math.min(w, h))] as Pt));
export const starD = (s: number, inner = 0.45) => pp(starPts(s / 2, s / 2, s / 2, 5, inner));
/** Row of n stars (filled `full`, rest left out) — returns [filled, empty] paths in a w × s box. */
export function starsRow(n: number, full: number, s: number, gap: number): [string, string] {
  let a = '', b = '';
  for (let i = 0; i < n; i++) {
    const d = pp(starPts(i * (s + gap) + s / 2, s / 2, s / 2, 5, 0.46));
    if (i < Math.floor(full)) a += d; else b += d;
  }
  return [a, b];
}
/** Diagonal hazard stripes clipped to a w × h box (parallelograms). */
export function stripesD(w: number, h: number, step: number, t: number, slant = 1): string {
  let d = '';
  for (let x = -h * slant; x < w + step; x += step) {
    const pts: Pt[] = [[x, h], [x + t, h], [x + t + h * slant, 0], [x + h * slant, 0]];
    const cl = pts.map(([px, py]) => [Math.min(Math.max(px, 0), w), py] as Pt);
    if (Math.abs(cl[1]![0] - cl[0]![0]) + Math.abs(cl[2]![0] - cl[3]![0]) > 1) d += pp(cl);
  }
  return d;
}
/** Dot grid. */
export function dotsD(w: number, h: number, step: number, r: number): string {
  let d = '';
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) d += disc(x, y, r, 10);
  return d;
}
/** Grid lines (thin rects). */
export function gridD(w: number, h: number, step: number, t: number): string {
  let d = '';
  for (let x = 0; x <= w + 0.1; x += step) d += pp([[x, 0], [x + t, 0], [x + t, h], [x, h]]);
  for (let y = 0; y <= h + 0.1; y += step) d += pp([[0, y], [w, y], [w, y + t], [0, y + t]]);
  return d;
}
/** Hexagon outline grid. */
export function hexGridD(w: number, h: number, s: number, t: number): string {
  let d = '';
  const hw = s * Math.sqrt(3);
  for (let row = 0, y = 0; y < h + s; row++, y += s * 1.5)
    for (let x = row % 2 ? hw / 2 : 0; x < w + hw; x += hw) {
      const pts = Array.from({ length: 6 }, (_, i) => [x + Math.cos(Math.PI / 6 + (i * Math.PI) / 3) * s, y + Math.sin(Math.PI / 6 + (i * Math.PI) / 3) * s] as Pt);
      const inn = Array.from({ length: 6 }, (_, i) => [x + Math.cos(Math.PI / 6 + (i * Math.PI) / 3) * (s - t), y + Math.sin(Math.PI / 6 + (i * Math.PI) / 3) * (s - t)] as Pt);
      if (pts.every(([px, py]) => px >= 0 && px <= w && py >= 0 && py <= h)) d += pp(pts) + hole(inn);
    }
  return d;
}
/** Equaliser / waveform bars, seeded heights, centred vertically. */
export function barsD(w: number, h: number, n: number, r: () => number, fill = 0.6, round = true): string {
  let d = '';
  const bw = w / n;
  for (let i = 0; i < n; i++) {
    const v = 0.18 + 0.82 * Math.abs(Math.sin(i * 0.7 + r() * 2)) * (0.55 + r() * 0.45);
    const bh = Math.max(bw * fill, h * v), x = i * bw + (bw * (1 - fill)) / 2;
    d += round ? pp(rrect(x, (h - bh) / 2, bw * fill, bh, (bw * fill) / 2)) : pp([[x, (h - bh) / 2], [x + bw * fill, (h - bh) / 2], [x + bw * fill, (h + bh) / 2], [x, (h + bh) / 2]]);
  }
  return d;
}
/** Map pin (teardrop with hole). */
export function pinD(w: number, h: number): string {
  const r = w / 2;
  const top = ellPts(r, r, r, r, 0, 36, Math.PI * 0.82, Math.PI * 2.18);
  return pp([...top, [r, h]]) + hole(ellPts(r, r, r * 0.42, r * 0.42, 0, 24));
}
/** Phone outline (body minus screen) in a w × h box. Returns [body, screen box]. */
export function phoneD(w: number, h: number): [string, Box] {
  const r = w * 0.14, b = w * 0.05;
  const scr: Box = { x: b, y: b * 1.1, w: w - 2 * b, h: h - 2.2 * b };
  return [pp(rrect(0, 0, w, h, r)) + hole(rrect(scr.x, scr.y, scr.w, scr.h, r * 0.7)), scr];
}
/** Laptop: screen bezel (with hole) + base. Returns [bezel, base, screen box]. */
export function laptopD(w: number, h: number): [string, string, Box] {
  const sh = h * 0.86, b = w * 0.035;
  const scr: Box = { x: w * 0.08 + b, y: b, w: w * 0.84 - 2 * b, h: sh - 2 * b };
  const bezel = pp(rrect(w * 0.08, 0, w * 0.84, sh, w * 0.02)) + hole(rrect(scr.x, scr.y, scr.w, scr.h, w * 0.006));
  const base = pp([[0, sh + h * 0.02], [w, sh + h * 0.02], [w * 0.96, h], [w * 0.04, h]]);
  return [bezel, base, scr];
}
/** Speech bubble (rounded rect + tail at bottom-left or bottom-right). */
export function bubbleD(w: number, h: number, tail: 'left' | 'right' = 'left', r = Math.min(w, h) * 0.3): string {
  const bh = h * 0.8;
  const tx0 = tail === 'left' ? w * 0.16 : w * 0.7, tx1 = tx0 + w * 0.14, tip = tail === 'left' ? w * 0.08 : w * 0.9;
  return pp(rrect(0, 0, w, bh, r)) + pp([[tx0, bh - 1], [tx1, bh - 1], [tip, h]]);
}
/** Magnifier: lens ring + handle. Returns [ring, handle]. */
export function loupeD(s: number, t: number): [string, string] {
  const r = s * 0.36, cx = s * 0.4, cy = s * 0.4;
  const a = Math.PI / 4, hx = cx + Math.cos(a) * r, hy = cy + Math.sin(a) * r;
  return [ringD(cx, cy, r, t), thick([[hx, hy], [s * 0.95, s * 0.95]], t * 1.6)];
}
/** Gauge: background arc + value arc + needle. a in 0..1. Returns [track, value, needle]. */
export function gaugeD(s: number, t: number, v: number): [string, string, string] {
  const cx = s / 2, cy = s * 0.56, r = s * 0.46, a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  const av = a0 + (a1 - a0) * v;
  const needle = pp([[cx + Math.cos(av) * r * 0.82, cy + Math.sin(av) * r * 0.82], [cx + Math.cos(av + Math.PI / 2) * t * 0.6, cy + Math.sin(av + Math.PI / 2) * t * 0.6], [cx + Math.cos(av - Math.PI / 2) * t * 0.6, cy + Math.sin(av - Math.PI / 2) * t * 0.6]]) + disc(cx, cy, t * 0.9, 20);
  return [arcD(cx, cy, r, t, a0, a1), arcD(cx, cy, r, t, a0, av), needle];
}
/** Vinyl record: disc minus label hole + grooves. Returns [disc, grooves, label circle]. */
export function vinylD(s: number): [string, string, string] {
  const c = s / 2;
  let g = '';
  for (let i = 0; i < 6; i++) g += ringD(c, c, s * (0.46 - i * 0.035), s * 0.004, 72);
  return [pp(ellPts(c, c, c, c, 0, 72)) + hole(ellPts(c, c, s * 0.18, s * 0.18, 0, 48)), g, pp(ellPts(c, c, s * 0.17, s * 0.17, 0, 48)) + hole(ellPts(c, c, s * 0.02, s * 0.02, 0, 16))];
}
/** Cassette: shell with window + two reels. Returns [shell, reels, label box]. */
export function cassetteD(w: number, h: number): [string, string, Box] {
  const lab: Box = { x: w * 0.08, y: h * 0.1, w: w * 0.84, h: h * 0.5 };
  const win = rrect(w * 0.26, h * 0.62, w * 0.48, h * 0.18, h * 0.05);
  const shell = pp(rrect(0, 0, w, h, h * 0.07)) + hole(win) + hole([[w * 0.2, h], [w * 0.8, h], [w * 0.75, h * 0.88], [w * 0.25, h * 0.88]].reverse() as Pt[]);
  const r1 = ringD(w * 0.34, h * 0.71, h * 0.07, h * 0.03, 24), r2 = ringD(w * 0.66, h * 0.71, h * 0.07, h * 0.03, 24);
  return [shell, r1 + r2, lab];
}
/** Tilted card corners / sparkles (four-point stars). */
export const sparkD = (s: number) => pp([[s / 2, 0], [s * 0.6, s * 0.4], [s, s / 2], [s * 0.6, s * 0.6], [s / 2, s], [s * 0.4, s * 0.6], [0, s / 2], [s * 0.4, s * 0.4]]);
/** Chevrons »» */
export function chevronsD(w: number, h: number, n: number, t: number): string {
  let d = '';
  const cw = w / n;
  for (let i = 0; i < n; i++) d += pp([[i * cw, 0], [i * cw + t, 0], [i * cw + cw * 0.8, h / 2], [i * cw + t, h], [i * cw, h], [i * cw + cw * 0.8 - t, h / 2]]);
  return d;
}
/** Concentric broadcast arcs (left/right pairs) around (cx, cy). */
export function signalD(cx: number, cy: number, r0: number, step: number, t: number, n: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const r = r0 + i * step;
    d += arcD(cx, cy, r, t, -Math.PI * 0.28, Math.PI * 0.28, 24) + arcD(cx, cy, r, t, Math.PI * 0.72, Math.PI * 1.28, 24);
  }
  return d;
}
/** Wavy band across a box (top edge sine, filled to bottom). */
export const bandD = (w: number, h: number, amp: number, waves: number, phase = 0) => waveTop(w, h, amp, waves, phase);
/** Soft blob seeded. */
export function blobD(w: number, h: number, r: () => number, n = 8, j = 0.14): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 6; i++) {
    const a = (i / (n * 6)) * Math.PI * 2;
    pts.push([a, 0]);
  }
  const amps = Array.from({ length: n }, () => 1 - j + r() * j * 2);
  return pp(pts.map(([a], i) => {
    const t = (i / 6) % n, i0 = Math.floor(t), fr = t - i0;
    const m = amps[i0]! * (1 - (1 - Math.cos(fr * Math.PI)) / 2) + amps[(i0 + 1) % n]! * ((1 - Math.cos(fr * Math.PI)) / 2);
    return [w / 2 + Math.cos(a) * (w / 2) * m, h / 2 + Math.sin(a) * (h / 2) * m] as Pt;
  }));
}
/** Polygon helper in absolute coords → path in the given box origin. */
export const poly = (pts: Pt[]) => pp(pts);
export const cross = (s: number, t: number) => thick([[s * 0.15, s * 0.15], [s * 0.85, s * 0.85]], t) + thick([[s * 0.85, s * 0.15], [s * 0.15, s * 0.85]], t);
export const check = (s: number, t: number) => thick([[s * 0.12, s * 0.55], [s * 0.4, s * 0.82], [s * 0.88, s * 0.2]], t);
export { f1 };

/* ---------------- wide header text block ---------------- */
export interface BlockOpts {
  ink: string; muted: string; accent: string; face: Face; size: number; align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom';
  lines?: number; cta?: [string, string]; meta?: string; subSize?: number; kickerBg?: [string, string]; ctaFace?: Face; shadow?: Shadow; noSub?: boolean;
}
const shiftTo = (b: Obj, t: Obj, al: 'left' | 'center' | 'right', x: number, w: number) => {
  const dx = al === 'center' ? x + w / 2 - (b.x + b.w / 2) : al === 'right' ? x + w - (b.x + b.w) : 0;
  b.x += dx; t.x += dx;
};
/** Kicker, headline ('*accent*'), sub, meta line and CTA chip, fitted in [y0, y1]. */
export function block(c: Ctx, k: Copy, x: number, y0: number, w: number, y1: number, o: BlockOpts) {
  const u = c.u, al = o.align ?? 'left';
  return c.fitStack((s) => {
    const out: (Obj | Obj[])[] = [];
    const sz = (v: number) => Math.max(v * s, c.minFont);
    if (k.kicker) {
      if (o.kickerBg) {
        const [b, t] = chip(c, k.kicker, x, 0, sz(o.size * 0.24), o.kickerBg[0], o.kickerBg[1], { name: 'Kicker', upper: true });
        shiftTo(b, t, al, x, w);
        out.push([b, t]);
      } else out.push(tx(c, k.kicker, x, 0, w, sz(o.size * 0.26), o.accent, { name: 'Kicker', role: 'label', align: al, lines: 1 }));
    }
    out.push(tx(c, k.head, x, 0, w, o.size * s, o.ink, { name: 'Headline', face: o.face, align: al, lines: o.lines ?? 2, lineH: 1.02, mark: o.accent, ...(o.shadow ? { shadow: o.shadow } : {}) }));
    if (k.sub && !o.noSub) out.push(tx(c, k.sub, x, 0, w, sz(o.subSize ?? o.size * 0.32), o.muted, { name: 'Tagline', align: al, lines: 2, lineH: 1.3 }));
    if (o.meta) out.push(tx(c, o.meta, x, 0, w, sz(o.size * 0.24), o.ink, { name: 'Details', role: 'label', align: al, lines: 2, lineH: 1.3 }));
    if (k.cta && o.cta) {
      const [b, t] = chip(c, k.cta, x, 0, sz(o.size * 0.27), o.cta[0], o.cta[1], { name: 'Call to action', ...(o.ctaFace ? { face: o.ctaFace } : {}), radius: 1.2 * u });
      shiftTo(b, t, al, x, w);
      out.push([b, t]);
    }
    return out;
  }, { y0, y1, gap: (s) => 1.6 * u * s, anchor: o.anchor ?? 'middle' });
}
/** Rotate point p about q by deg (clockwise in screen space, like ObjBase.rot). */
export function rotP(p: Pt, q: Pt, deg: number): Pt {
  const a = (deg * Math.PI) / 180, s = Math.sin(a), co = Math.cos(a);
  return [q[0] + (p[0] - q[0]) * co - (p[1] - q[1]) * s, q[1] + (p[0] - q[0]) * s + (p[1] - q[1]) * co];
}
/** Put an object's centre at the point (px, py) of a group rotated by deg about centre q (keeps parts of a tilted group aligned). */
export function tiltTo(o: Obj, px: number, py: number, q: Pt, deg: number) {
  const [x, y] = rotP([px, py], q, deg);
  o.x = Math.round((x - o.w / 2) * 100) / 100; o.y = Math.round((y - o.h / 2) * 100) / 100; o.rot = deg;
  return o;
}
/** Contact line from the copy (phone · web · handle · email). */
export const meta = (k: Copy, max = 3) => [k.phone, k.web, k.handle, k.email].filter(Boolean).slice(0, max).join('   ·   ');
