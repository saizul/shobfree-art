/**
 * W4-E helpers + original vector marks for the w4e-* logo & brand layouts (logos, brand kits, email headers,
 * YouTube banners/thumbnails, podcast covers, T-shirts). Not a layout module: NOT registered in LAYOUTS.
 * Every mark here is simple original geometry written for ShobFree Art (no traced or existing logos).
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { moveX, moveY, bbox, lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha, contrast } from '../color.ts';
import { pp, hole, ellPts, disc, rrect, thick, type Pt } from './w4a-kit.ts';
import { sparkle, circleD, circleHole } from '../art.ts';

export { pp, hole, ellPts, disc, rrect, thick, mix, withAlpha, contrast, lin, bbox, moveX, moveY };
export type { Pt };

const f = (v: number) => (Math.round(v * 10) / 10).toString();
const P = (x: number, y: number) => `${f(x)} ${f(y)}`;
export const dk = (c: string, t = 0.2) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
export const onColor = (bg: string, a = '#ffffff', b = '#141414') => (contrast(a, bg) >= contrast(b, bg) ? a : b);
export const parts = (s?: string) => (s ?? '').split('|').map((x) => x.trim());
export const L = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const initials = (s: string, n = 2) =>
  s.split(/[\s&+-]+/).filter((w) => /\p{L}/u.test(w) && !/^(the|of|and|co\.?)$/i.test(w)).slice(0, n).map((w) => [...w][0]!.toUpperCase()).join('');
export const vc = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };
export const rot = (p: Pt, a: number, c: Pt): Pt => { const s = Math.sin(a), co = Math.cos(a); return [c[0] + (p[0] - c[0]) * co - (p[1] - c[1]) * s, c[1] + (p[0] - c[0]) * s + (p[1] - c[1]) * co]; };

/** Centre a group of objects horizontally on cx. */
export function hcenter(objs: Obj[], cx: number) { const b = bbox(objs); moveX(objs, cx - (b.x + b.w / 2)); }
export function vcenter(objs: Obj[], cy: number) { const b = bbox(objs); moveY(objs, cy - (b.y + b.h / 2)); }

/* ---------------- shapes (unit box w x h) ---------------- */
export const circ = (cx: number, cy: number, r: number) => circleD(cx, cy, r);
export const circH = (cx: number, cy: number, r: number) => circleHole(cx, cy, r);
export const ringD = (cx: number, cy: number, r: number, t: number) => circ(cx, cy, r) + circH(cx, cy, r - t);
export const squircle = (w: number, h: number, k = 0.3) => pp(rrect(0, 0, w, h, Math.min(w, h) * k));
export const diamond = (w: number, h: number) => pp([[w / 2, 0], [w, h / 2], [w / 2, h], [0, h / 2]]);
export function hexagon(w: number, h: number, flat = false): Pt[] {
  return Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i + (flat ? 0 : Math.PI / 6); return [w / 2 + Math.cos(a) * w / 2, h / 2 + Math.sin(a) * h / 2] as Pt; });
}
/** Outline of a polygon (stroke-like band of thickness t, inside the polygon). */
export function polyRing(pts: Pt[], t: number): string {
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const r = Math.hypot(pts[0]![0] - cx, pts[0]![1] - cy);
  const k = (r - t * 1.15) / r;
  return pp(pts) + hole(pts.map((p) => [cx + (p[0] - cx) * k, cy + (p[1] - cy) * k] as Pt));
}
/** Heraldic shield (flat top with shoulders, pointed bottom). */
export function shieldPts(w: number, h: number): Pt[] {
  const pts: Pt[] = [[0, h * 0.06], [w * 0.5, 0], [w, h * 0.06], [w, h * 0.46]];
  for (let i = 1; i <= 10; i++) { const t = i / 10; pts.push([w - (w / 2) * t, h * 0.46 + (h * 0.54) * Math.sin((t * Math.PI) / 2) ** 1.2]); }
  for (let i = 9; i >= 1; i--) { const t = i / 10; pts.push([(w / 2) * t, h * 0.46 + (h * 0.54) * Math.sin((t * Math.PI) / 2) ** 1.2]); }
  pts.push([0, h * 0.46]);
  return pts;
}
export const shieldD = (w: number, h: number) => pp(shieldPts(w, h));
/** Banner ribbon with folded ends (front band + two tails). Returns [tails, band]. */
export function bannerD(w: number, h: number, curve = 0): [string, string] {
  const tw = h * 1.1, n = 16;
  const band: Pt[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n; band.push([tw * 0.6 + (w - tw * 1.2) * t, -Math.sin(t * Math.PI) * curve]); }
  for (let i = n; i >= 0; i--) { const t = i / n; band.push([tw * 0.6 + (w - tw * 1.2) * t, h - Math.sin(t * Math.PI) * curve]); }
  const yo = h * 0.32;
  const tl = pp([[0, yo], [tw, yo], [tw, h + yo], [0, h + yo], [tw * 0.35, (h / 2) + yo]]);
  const tr = pp([[w, yo], [w - tw, yo], [w - tw, h + yo], [w, h + yo], [w - tw * 0.35, h / 2 + yo]]);
  return [tl + tr, pp(band)];
}
/** Leaf (pointed both ends) along the x axis from (0,0) to (len,0), width wd, rotated a around (0,0) then moved to (x,y). */
export function leaf(x: number, y: number, len: number, wd: number, a: number): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push([len * t, -Math.sin(t * Math.PI) * wd / 2]); }
  for (let i = 11; i >= 1; i--) { const t = i / 12; pts.push([len * t, Math.sin(t * Math.PI) * wd / 2]); }
  return pp(pts.map((p) => { const q = rot(p, a, [0, 0]); return [q[0] + x, q[1] + y] as Pt; }));
}
/** Laurel branch: leaves along an arc (one side). side = -1 left, 1 right. Returns path. */
export function laurel(cx: number, cy: number, R: number, side: 1 | -1, n = 9, leafLen = R * 0.3): string {
  let d = '';
  const a0 = Math.PI * 0.62, a1 = Math.PI * 1.42; // from bottom up the side
  const stem: Pt[] = [];
  for (let i = 0; i <= 24; i++) { const a = a0 + ((a1 - a0) * i) / 24; stem.push([cx + side * -Math.cos(a) * R * -1, cy + Math.sin(a) * R]); }
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * (i + 0.6)) / n;
    const px = cx - side * Math.cos(a) * R, py = cy + Math.sin(a) * R;
    // tangent direction going up the arc
    const tx = side * Math.sin(a), ty = Math.cos(a);
    const ang = Math.atan2(ty, tx);
    d += leaf(px, py, leafLen, leafLen * 0.42, ang - side * 0.55);
    d += leaf(px, py, leafLen * 0.9, leafLen * 0.38, ang + side * 0.55);
  }
  d += thick(stem.map((p) => [cx - (p[0] - cx), p[1]] as Pt), R * 0.025, false);
  return d;
}

/* ---------------- geometric marks ---------------- */
export type MarkKind =
  | 'petals' | 'orbit' | 'peaks' | 'waves' | 'sunrise' | 'spark' | 'chevrons' | 'blocks' | 'knot' | 'leafdrop' | 'bars'
  | 'cube' | 'arches' | 'drop' | 'house' | 'shieldcheck' | 'bolt' | 'flower' | 'loop' | 'pixel' | 'compass' | 'dots' | 'halves' | 'stack';
export const MARKS: MarkKind[] = ['petals', 'orbit', 'peaks', 'waves', 'sunrise', 'spark', 'chevrons', 'blocks', 'knot', 'leafdrop', 'bars', 'cube', 'arches', 'drop', 'house', 'shieldcheck', 'bolt', 'flower', 'loop', 'pixel', 'compass', 'dots', 'halves', 'stack'];

/** Layers of a mark in an s x s box: [path, colour role]. a = main, b = second, c = dark/ink, x = knockout (background). */
export function markLayers(kind: MarkKind, s: number): [string, 'a' | 'b' | 'c' | 'x'][] {
  const h = s / 2;
  switch (kind) {
    case 'petals': {
      // four quarter discs: two pivot on the centre, two on the outer corners (pinwheel of leaves)
      const g = s * 0.03, q = h - g;
      const quarter = (cx: number, cy: number, a0: number) => pp([[cx, cy], ...ellPts(cx, cy, q, q, 0, 16, a0, a0 + Math.PI / 2)]);
      return [
        [quarter(h + g, h - g, -Math.PI / 2), 'a'],
        [quarter(s, s, Math.PI), 'b'],
        [quarter(h - g, h + g, Math.PI / 2), 'a'],
        [quarter(0, 0, 0), 'b'],
      ];
    }
    case 'orbit':
      return [[circ(h, h, s * 0.27), 'a'], [pp(ellPts(h, h, s * 0.48, s * 0.17, -0.5, 60)) + hole(ellPts(h, h, s * 0.43, s * 0.12, -0.5, 60)), 'b'], [circ(s * 0.83, s * 0.3, s * 0.06), 'c']];
    case 'peaks':
      return [[circ(s * 0.7, s * 0.28, s * 0.12), 'b'], [pp([[0, s * 0.86], [s * 0.38, s * 0.22], [s * 0.76, s * 0.86]]), 'a'], [pp([[s * 0.36, s * 0.86], [s * 0.66, s * 0.42], [s, s * 0.86]]), 'c'], [pp([[s * 0.38, s * 0.22], [s * 0.47, s * 0.37], [s * 0.42, s * 0.34], [s * 0.38, s * 0.4], [s * 0.33, s * 0.34], [s * 0.29, s * 0.37]]), 'x']];
    case 'waves': {
      const out: [string, 'a' | 'b' | 'c' | 'x'][] = [[circ(h, h, h), 'a']];
      for (let k = 0; k < 3; k++) {
        const yb = s * (0.36 + k * 0.17), pts: Pt[] = [];
        for (let i = 0; i <= 40; i++) {
          const x = s * 0.08 + (s * 0.84 * i) / 40, y = yb + Math.sin((i / 40) * Math.PI * 3) * s * 0.035;
          if (Math.hypot(x - h, y - h) < h * 0.86) pts.push([x, y]);
        }
        if (pts.length > 2) out.push([thick(pts, s * 0.055), 'x']);
      }
      return out;
    }
    case 'sunrise': {
      let rays = '';
      for (let i = 0; i < 9; i++) {
        const a = Math.PI + (Math.PI * (i + 0.5)) / 9;
        const p1: Pt = [h + Math.cos(a) * s * 0.3, s * 0.62 + Math.sin(a) * s * 0.3], p2: Pt = [h + Math.cos(a) * s * 0.48, s * 0.62 + Math.sin(a) * s * 0.48];
        rays += thick([p1, p2], s * 0.045);
      }
      const half: Pt[] = ellPts(h, s * 0.62, s * 0.24, s * 0.24, 0, 30, Math.PI, Math.PI * 2);
      return [[rays, 'b'], [pp(half), 'a'], [pp(rrect(s * 0.06, s * 0.68, s * 0.88, s * 0.07, s * 0.035)), 'c'], [pp(rrect(s * 0.2, s * 0.8, s * 0.6, s * 0.06, s * 0.03)), 'c']];
    }
    case 'spark':
      return [[shiftD(sparkle(s * 0.78, s * 0.86, 0.14), s * 0.02, s * 0.1), 'a'], [shiftD(sparkle(s * 0.3, s * 0.34, 0.16), s * 0.66, 0), 'b']];
    case 'chevrons': {
      const ch = (y: number) => pp([[s * 0.12, y + s * 0.2], [h, y], [s * 0.88, y + s * 0.2], [s * 0.88, y + s * 0.34], [h, y + s * 0.14], [s * 0.12, y + s * 0.34]]);
      return [[ch(s * 0.04), 'a'], [ch(s * 0.34), 'b'], [ch(s * 0.64), 'c']];
    }
    case 'blocks':
      return [[pp(rrect(0, 0, s * 0.46, s * 0.46, s * 0.06)), 'a'], [pp(ellPts(s, s * 0.46, s * 0.46, s * 0.46, 0, 24, Math.PI, Math.PI * 1.5).concat([[s, s * 0.46]] as Pt[])), 'b'], [circ(s * 0.23, s * 0.77, s * 0.23), 'c'], [pp(rrect(s * 0.54, s * 0.54, s * 0.46, s * 0.46, s * 0.06)), 'a']];
    case 'knot':
      return [[ringD(s * 0.36, h, s * 0.33, s * 0.1), 'a'], [ringD(s * 0.64, h, s * 0.33, s * 0.1), 'b']];
    case 'leafdrop':
      return [[leaf(s * 0.1, s * 0.9, s * 0.95, s * 0.46, -Math.PI / 4), 'a'], [thick([[s * 0.16, s * 0.84], [s * 0.6, s * 0.4]], s * 0.035), 'x'], [circ(s * 0.82, s * 0.8, s * 0.1), 'b']];
    case 'bars': {
      const hs = [0.34, 0.52, 0.72, 0.92];
      return hs.map((v, i) => [pp(rrect(s * (0.04 + i * 0.25), s * (1 - v), s * 0.18, s * v, s * 0.05)), (i === 3 ? 'b' : 'a') as 'a' | 'b'] as [string, 'a' | 'b']);
    }
    case 'cube': {
      const c: Pt = [h, h], R = h * 0.98;
      const v = hexagon(2 * R, 2 * R).map((p) => [p[0] + h - R, p[1] + h - R] as Pt); // pointy-top: 0 right-down ...
      const top = pp([v[3]!, v[4]!, v[5]!, c]), left = pp([v[1]!, v[2]!, v[3]!, c]), right = pp([v[5]!, v[0]!, v[1]!, c]);
      return [[top, 'b'], [left, 'a'], [right, 'c']];
    }
    case 'arches': {
      const arch = (r: number, t: number) => {
        const o = ellPts(h, s * 0.9, r, r, 0, 30, Math.PI, Math.PI * 2), i = ellPts(h, s * 0.9, r - t, r - t, 0, 30, Math.PI * 2, Math.PI);
        return pp([...o, ...i]);
      };
      return [[arch(s * 0.5, s * 0.14), 'a'], [arch(s * 0.33, s * 0.13), 'b'], [arch(s * 0.17, s * 0.17), 'c']];
    }
    case 'drop': {
      const pts: Pt[] = [];
      for (let i = 0; i <= 40; i++) { const t = (i / 40) * Math.PI * 2; const r = s * 0.3; pts.push([h + Math.sin(t) * r * (1 - Math.cos(t) * 0) , s * 0.62 - Math.cos(t) * r]); }
      const dropPts: Pt[] = [[h, s * 0.02]];
      for (let i = 0; i <= 30; i++) { const a = -Math.PI * 0.18 + (Math.PI * 1.36 * i) / 30; dropPts.push([h + Math.cos(a) * s * 0.32, s * 0.64 + Math.sin(a) * s * 0.32]); }
      void pts;
      return [[pp(dropPts), 'a'], [pp(ellPts(s * 0.4, s * 0.62, s * 0.06, s * 0.13, 0.35, 20)), 'x'], [circ(s * 0.8, s * 0.2, s * 0.08), 'b']];
    }
    case 'house':
      return [[pp([[s * 0.08, s * 0.46], [h, s * 0.08], [s * 0.92, s * 0.46], [s * 0.92, s * 0.94], [s * 0.08, s * 0.94]]), 'a'], [pp(rrect(s * 0.4, s * 0.6, s * 0.2, s * 0.34, s * 0.02)), 'x'], [pp([[s * 0.64, s * 0.1], [s * 0.78, s * 0.1], [s * 0.78, s * 0.3], [s * 0.64, s * 0.19]]), 'b'], [pp(rrect(s * 0.42, s * 0.36, s * 0.16, s * 0.14, s * 0.02)), 'x']];
    case 'shieldcheck':
      return [[shiftD(shieldD(s * 0.8, s * 0.96), s * 0.1, s * 0.02), 'a'], [thick([[s * 0.32, s * 0.5], [s * 0.45, s * 0.63], [s * 0.7, s * 0.36]], s * 0.08), 'x']];
    case 'bolt':
      return [[circ(h, h, h), 'a'], [pp([[s * 0.56, s * 0.12], [s * 0.28, s * 0.56], [s * 0.47, s * 0.56], [s * 0.4, s * 0.88], [s * 0.72, s * 0.42], [s * 0.53, s * 0.42], [s * 0.6, s * 0.12]]), 'x']];
    case 'flower': {
      const out: [string, 'a' | 'b'][] = [];
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; out.push([pp(ellPts(h + Math.cos(a) * s * 0.25, h + Math.sin(a) * s * 0.25, s * 0.22, s * 0.13, a, 30)), i % 2 ? 'b' : 'a']); }
      out.push([circ(h, h, s * 0.12), 'b']);
      return out;
    }
    case 'loop':
      return [[ringD(s * 0.3, h, s * 0.27, s * 0.09), 'a'], [ringD(s * 0.7, h, s * 0.27, s * 0.09), 'a'], [circ(s * 0.3, h, s * 0.07), 'b'], [circ(s * 0.7, h, s * 0.07), 'b']];
    case 'pixel': {
      const g = ['01110', '11011', '11111', '10101', '10001'];
      let a = '', b = '';
      const cs = s / 5;
      g.forEach((row, j) => [...row].forEach((v, i) => { if (v === '1') { const d = pp(rrect(i * cs + cs * 0.06, j * cs + cs * 0.06, cs * 0.88, cs * 0.88, cs * 0.12)); if (j === 1 && (i === 1 || i === 3)) b += d; else a += d; } }));
      return [[a, 'a'], [b, 'b']];
    }
    case 'compass': {
      const star = (R: number, r: number, n: number, a0: number) => pp(Array.from({ length: n * 2 }, (_, i) => { const a = a0 + (i * Math.PI) / n; const rr = i % 2 ? r : R; return [h + Math.cos(a) * rr, h + Math.sin(a) * rr] as Pt; }));
      return [[ringD(h, h, h, s * 0.05), 'c'], [star(s * 0.36, s * 0.08, 4, Math.PI / 4), 'b'], [star(s * 0.46, s * 0.09, 4, -Math.PI / 2), 'a'], [circ(h, h, s * 0.05), 'x']];
    }
    case 'dots': {
      let a = '', b = '';
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const d = circ(s * (0.17 + i * 0.33), s * (0.17 + j * 0.33), s * 0.13); if (i === 2 && j === 0) b += d; else a += d; }
      return [[a, 'a'], [b, 'b']];
    }
    case 'halves':
      return [[pp(ellPts(h, h, h, h, 0, 36, Math.PI / 2, Math.PI * 1.5)), 'a'], [pp(ellPts(h + s * 0.06, h, h, h, 0, 36, -Math.PI / 2, Math.PI / 2)), 'b'], [circ(h + s * 0.03, h, s * 0.14), 'x']];
    case 'stack':
      return [[pp([[h, s * 0.04], [s * 0.96, s * 0.28], [h, s * 0.52], [s * 0.04, s * 0.28]]), 'a'], [pp([[s * 0.04, s * 0.46], [s * 0.2, s * 0.38], [h, s * 0.6], [s * 0.8, s * 0.38], [s * 0.96, s * 0.46], [h, s * 0.72]]), 'b'], [pp([[s * 0.04, s * 0.66], [s * 0.2, s * 0.58], [h, s * 0.8], [s * 0.8, s * 0.58], [s * 0.96, s * 0.66], [h, s * 0.94]]), 'c']];
  }
}

/** Translate absolute path data made of M/L/Q/C/Z and relative a/A-free commands. */
export function shiftD(d: string, dx: number, dy: number): string {
  return d.replace(/([MLCQ])([^MLCQAaZzHV]+)/g, (_, cmd: string, args: string) => {
    const n = args.trim().split(/[\s,]+/).map(Number);
    return cmd + n.map((v, i) => f(i % 2 ? v + dy : v + dx)).join(' ');
  });
}

export interface MarkColors { a: string; b: string; c: string; x: string }
/** Draw a geometric mark at (x, y) size s. */
export function drawMark(c: Ctx, kind: MarkKind, x: number, y: number, s: number, col: MarkColors, name = 'Logo mark'): Obj[] {
  return markLayers(kind, s).filter(([d]) => d).map(([d, role], i) => c.path(x, y, s, s, d, col[role], `${name} ${i + 1}`));
}

/* ---------------- curved text on a circle ---------------- */
/**
 * Text set on a circle of radius R around (cx, cy): top = reads along the top arc, bottom = along the bottom arc
 * (upright). R is the baseline radius for top text and the cap-top radius for bottom text.
 */
export function arcText(c: Ctx, str: string, o: { cx: number; cy: number; R: number; top: boolean; size: number; color: string; role?: 'label' | 'head' | 'body'; maxDeg?: number; ls?: number; name?: string; weight?: number }): TextObj {
  let size = o.size;
  const maxTheta = ((o.maxDeg ?? 150) * Math.PI) / 180;
  let t!: TextObj;
  for (let i = 0; i < 20; i++) {
    t = c.text(str, { x: 0, y: 0, w: c.W * 4, size, role: o.role ?? 'label', name: o.name ?? (o.top ? 'Curved text top' : 'Curved text bottom'), color: o.color, align: 'center', maxLines: 1, minSize: 1, ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.weight ? { weight: o.weight } : {}) });
    c.hug(t, 0);
    const Rb = o.top ? o.R : o.R + t.size * 0.72;
    const theta = t.w / Rb;
    if (theta <= maxTheta || t.size <= c.minFont) {
      const curve = Math.min(100, ((theta / (2 * Math.PI * 0.97)) * 100));
      t.curve = Math.round((o.top ? curve : -curve) * 100) / 100;
      const bw = 2 * (Rb + t.size * 1.2);
      t.w = Math.round(bw);
      t.x = Math.round((o.cx - bw / 2) * 100) / 100;
      c.remeasure(t);
      const asc = t.size * 0.92, desc = t.size * 0.24;
      if (o.top) t.y = Math.round((o.cy - Rb - asc) * 100) / 100;
      else t.y = Math.round((o.cy + Rb - (t.h - desc)) * 100) / 100;
      c.overlapOk.add(t.id);
      return t;
    }
    c.drop(t);
    size = Math.max(c.minFont, size * 0.93);
  }
  return t;
}

/** Wordmark text helper: single line (or 2), centred at cx, hugging. */
export function word(c: Ctx, s: string, o: { cx?: number; x?: number; y: number; w: number; size: number; color: string; role?: 'head' | 'label' | 'body' | 'script' | 'num'; align?: 'left' | 'center' | 'right'; lines?: number; name?: string; ls?: number; upper?: boolean; weight?: number; lineH?: number; extra?: Partial<TextObj> }): TextObj {
  const al = o.align ?? 'center';
  const x = o.x ?? (o.cx! - o.w / 2);
  return c.text(s, { x, y: o.y, w: o.w, size: o.size, role: o.role ?? 'head', name: o.name ?? 'Wordmark', color: o.color, align: al, maxLines: o.lines ?? 1, ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.upper !== undefined ? { upper: o.upper } : {}), ...(o.weight ? { weight: o.weight } : {}), ...(o.lineH ? { lineH: o.lineH } : {}), ...(o.extra ? { extra: o.extra } : {}) });
}

/** Tracked tagline flanked by two short rules, centred at cx. */
export function flanked(c: Ctx, s: string, cx: number, y: number, size: number, color: string, rule: string, maxW: number, name = 'Tagline'): Obj[] {
  const t = c.text(s, { x: cx - maxW / 2, y, w: maxW, size, role: 'label', name, color, align: 'center', maxLines: 1 });
  c.hug(t, 0);
  t.x = Math.round((cx - t.w / 2) * 100) / 100;
  const gap = size * 0.9, len = size * 2.2, ly = y + t.h / 2;
  return [t, c.rect(t.x - gap - len, ly - size * 0.05, len, Math.max(1.5, size * 0.1), rule, 'Rule left'), c.rect(t.x + t.w + gap, ly - size * 0.05, len, Math.max(1.5, size * 0.1), rule, 'Rule right')];
}

/** Icon or geometric mark inside a container shape. Returns objects. */
export function emblemMark(c: Ctx, k: Copy, x: number, y: number, s: number, o: { shape: string; bg: string | ReturnType<typeof lin>; fg: string; fg2?: string; ring?: string }): Obj[] {
  const out: Obj[] = [];
  const shp = o.shape;
  const name = 'Mark container';
  if (shp === 'circle') out.push(c.circle(x + s / 2, y + s / 2, s / 2, o.bg, name));
  else if (shp === 'squircle') out.push(c.path(x, y, s, s, squircle(s, s, 0.28), o.bg, name));
  else if (shp === 'square') out.push(c.rect(x, y, s, s, o.bg, name, { radius: s * 0.06 }));
  else if (shp === 'diamond') out.push(c.path(x, y, s, s, pp(rrect(0, 0, s * 0.72, s * 0.72, s * 0.08).map((p) => rot([p[0] + s * 0.14, p[1] + s * 0.14], Math.PI / 4, [s / 2, s / 2]))), o.bg, name));
  else if (shp === 'hex') out.push(c.path(x, y, s, s, pp(hexagon(s, s, true)), o.bg, name));
  else if (shp === 'shield') out.push(c.path(x + s * 0.08, y, s * 0.84, s, shieldD(s * 0.84, s), o.bg, name));
  else if (shp === 'arch') out.push(c.path(x + s * 0.1, y, s * 0.8, s, pp([...ellPts(s * 0.4, s * 0.4, s * 0.4, s * 0.4, 0, 30, Math.PI, Math.PI * 2), [s * 0.8, s], [0, s]]), o.bg, name));
  if (o.ring) out.push(c.path(x + s * 0.07, y + s * 0.07, s * 0.86, s * 0.86, ringD(s * 0.43, s * 0.43, s * 0.43, Math.max(2, s * 0.018)), o.ring, 'Mark inner ring'));
  const icS = shp === 'none' ? s : s * (shp === 'diamond' ? 0.42 : shp === 'shield' ? 0.44 : 0.5);
  const ix = x + (s - icS) / 2, iy = y + (s - icS) / 2 + (shp === 'shield' ? -s * 0.04 : shp === 'arch' ? s * 0.06 : 0);
  if (k.icon) out.push(c.icon(k.icon, ix, iy, icS, o.fg, 'Logo icon'));
  else if (k.labels?.mark) out.push(...drawMark(c, k.labels.mark as MarkKind, ix, iy, icS, { a: o.fg, b: o.fg2 ?? o.fg, c: o.fg, x: typeof o.bg === 'string' ? o.bg : '#ffffff' }));
  else {
    const t = c.text(initials(k.brand ?? 'A'), { x: x, y: 0, w: s, size: s * 0.4, role: 'head', name: 'Monogram', color: o.fg, align: 'center', maxLines: 1, minSize: 1 });
    vc(t, y + s / 2);
    out.push(t);
  }
  return out;
}

/** Soft background for logo artboards: flat bg, or subtle two-stop gradient. */
export function logoBg(c: Ctx, style = 'flat') {
  const p = c.pal;
  if (style === 'grad') c.bg(lin(160, p.bg, p.bg2));
  else if (style === 'surface') c.bg(p.surface);
  else c.bg(p.bg);
}

/** Mark colours from the palette for marks drawn on the page background. */
export const markOnBg = (c: Ctx): MarkColors => ({ a: c.pal.accent, b: c.pal.accent2, c: c.pal.dark ? lt(c.pal.accent, 0.35) : dk(c.pal.accent, 0.35), x: c.pal.bg });

export { circleD, sparkle };

/**
 * Small brand lockup: round mark (icon, geometric mark or initials) + brand name to the right, vertically centred
 * on cy, starting at x (align left) or centred on x (align center). Returns the objects.
 */
export function miniLogo(c: Ctx, k: Copy, x: number, cy: number, h: number, o: { bg: string; fg: string; ink: string; align?: 'left' | 'center' | 'right'; maxW?: number; name?: string }): Obj[] {
  const out: Obj[] = [];
  const s = h;
  out.push(c.circle(s / 2, cy, s / 2, o.bg, 'Logo mark'));
  const is = s * 0.56;
  if (k.icon) out.push(c.icon(k.icon, s / 2 - is / 2, cy - is / 2, is, o.fg, 'Logo icon'));
  else if (k.labels?.mark) out.push(...drawMark(c, k.labels.mark as MarkKind, s / 2 - is / 2, cy - is / 2, is, { a: o.fg, b: o.fg, c: o.fg, x: o.bg }));
  else { const t = c.text(initials(k.brand ?? 'A'), { x: 0, y: 0, w: s, size: Math.max(s * 0.42, c.minFont), role: 'head', name: 'Logo initials', color: o.fg, align: 'center', maxLines: 1, minSize: 1 }); vc(t, cy); out.push(t); }
  const t = c.hug(c.text(k.brand ?? '', { x: s + h * 0.35, y: 0, w: o.maxW ?? c.W * 0.4, size: h * 0.46, role: 'head', name: o.name ?? 'Brand', color: o.ink, maxLines: 1 }), 0);
  vc(t, cy);
  out.push(t);
  const b = bbox(out);
  const dx = o.align === 'center' ? x - b.w / 2 : o.align === 'right' ? x - b.w : x;
  moveX(out, dx);
  return out;
}

/** Gradient scrim (transparent -> colour). */
export function scrim(c: Ctx, x: number, y: number, w: number, h: number, col: string, angle = 180, a0 = 0, a1 = 0.85, name = 'Scrim') {
  return c.rect(x, y, w, h, { t: 'linear', angle, stops: [{ o: 0, c: withAlpha(col, a0) }, { o: 1, c: withAlpha(col, a1) }] }, name);
}
/** Diagonal stripes path in a w x h box (n stripes of width t at 45°). */
export function stripesD(w: number, h: number, n: number, t: number, gap: number): string {
  let d = '';
  for (let i = 0; i < n; i++) { const x = i * (t + gap) - h; d += pp([[x, h], [x + h, 0], [x + h + t, 0], [x + t, h]]); }
  return d;
}
/** Equalizer bars path: n bars across w, heights from a seeded rng, centred vertically. */
export function eqBars(w: number, h: number, n: number, r: () => number, fill = 0.55): string {
  let d = '';
  const bw = (w / n) * fill;
  for (let i = 0; i < n; i++) {
    const env = 0.35 + 0.65 * Math.sin((i / (n - 1)) * Math.PI);
    const bh = Math.max(bw, h * env * (0.35 + 0.65 * r()));
    d += pp(rrect(i * (w / n) + ((w / n) - bw) / 2, (h - bh) / 2, bw, bh, bw / 2));
  }
  return d;
}
/** Grid lines (tech backdrop). */
export function gridD(w: number, h: number, cell: number, t: number): string {
  let d = '';
  for (let x = 0; x <= w; x += cell) d += pp([[x, 0], [x + t, 0], [x + t, h], [x, h]]);
  for (let y = 0; y <= h; y += cell) d += pp([[0, y], [w, y], [w, y + t], [0, y + t]]);
  return d;
}
/** Hand-drawn style arrow (curved shaft + head) from left to right in a w x h box. */
export function arrowD(w: number, h: number, t: number): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 24; i++) { const s = i / 24; pts.push([s * w * 0.9, h * 0.8 - Math.sin(s * Math.PI * 0.85) * h * 0.55]); }
  const end = pts[pts.length - 1]!, prev = pts[pts.length - 3]!;
  const a = Math.atan2(end[1] - prev[1], end[0] - prev[0]);
  const Lh = t * 3.2;
  const tip: Pt = [end[0] + Math.cos(a) * t * 1.2, end[1] + Math.sin(a) * t * 1.2];
  const head = pp([tip, [tip[0] - Math.cos(a - 0.5) * Lh, tip[1] - Math.sin(a - 0.5) * Lh], [tip[0] - Math.cos(a + 0.5) * Lh, tip[1] - Math.sin(a + 0.5) * Lh]]);
  return thick(pts, t) + head;
}
/** Studio microphone (capsule + yoke + stand), original drawing. Returns [body, grille slots]. */
export function micD(w: number, h: number): [string, string] {
  const cw = w * 0.46, cx = w / 2;
  const cap = pp(rrect(cx - cw / 2, 0, cw, h * 0.56, cw / 2));
  let det = '';
  for (let i = 0; i < 4; i++) det += pp(rrect(cx - cw * 0.3, h * (0.1 + i * 0.09), cw * 0.6, h * 0.025, h * 0.012));
  const yoke: Pt[] = ellPts(cx, h * 0.36, w * 0.4, h * 0.3, 0, 30, 0, Math.PI);
  const body = cap + thick(yoke, w * 0.07, true) + pp(rrect(cx - w * 0.04, h * 0.66, w * 0.08, h * 0.24, w * 0.02)) + pp(rrect(cx - w * 0.3, h * 0.9, w * 0.6, h * 0.08, h * 0.04));
  return [body, det];
}
/** Headphones (band + two cups), original drawing. Returns [band + cups, pads]. */
export function headphonesD(w: number, h: number): [string, string] {
  const band = thick(ellPts(w / 2, h * 0.55, w * 0.42, h * 0.48, 0, 40, Math.PI, Math.PI * 2), w * 0.06, true);
  const cupL = pp(rrect(w * 0.02, h * 0.5, w * 0.17, h * 0.42, w * 0.07)), cupR = pp(rrect(w * 0.81, h * 0.5, w * 0.17, h * 0.42, w * 0.07));
  const padL = pp(rrect(w * 0.17, h * 0.56, w * 0.06, h * 0.3, w * 0.03)), padR = pp(rrect(w * 0.77, h * 0.56, w * 0.06, h * 0.3, w * 0.03));
  return [band + cupL + cupR, padL + padR];
}
