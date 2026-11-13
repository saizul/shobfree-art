/**
 * W5-S helpers (NOT a layout module, never spread into LAYOUTS): print-misc layouts (certificates, event tickets,
 * ID cards, postcards, bookmarks, envelopes, book covers). Re-uses the W5-J / W5-H / W4-D / W4-M kits read-only and
 * adds original geometry: guilloche rosettes, deco fans, wave bands, film sprockets, scroll ends, planets, castles,
 * keyholes, mountains, moon phases, book spines, tassels, plants, cracked slashes. All geometry is original.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, bot, r2, faceOf, contrast, read, onColor, withAlpha,
  pp, rrect, hole, ellPts, contacts, thick, starPts, heartPts, leafPts, branch, bloom, wreathRing, scallopDisc, disc,
  confettiD, qr, chip, bigWord, fz, L, hintAt, stampD, raysD, bannerD, star, barsD, rules, sfc, dfc, ok, spray, leafCols,
  doubleRule, cloudPuff, crescentD, type Th, type Pt,
} from './w5j-kit.ts';
import { waveTop, blobD, tape, polaroid, moonD, planeD, sunD, tornD } from './w4m-kit.ts';
import { rosetteSeal, hillsD, firTree, starField, dove, candleArt, envelope as envArt } from './w4d-kit.ts';

export {
  th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, bot, r2, faceOf, contrast, read, onColor, withAlpha,
  pp, rrect, hole, ellPts, contacts, thick, starPts, heartPts, leafPts, branch, bloom, wreathRing, scallopDisc, disc,
  confettiD, qr, chip, bigWord, fz, L, hintAt, stampD, raysD, bannerD, star, barsD, rules, sfc, dfc, ok, spray, leafCols,
  doubleRule, cloudPuff, crescentD, waveTop, blobD, tape, polaroid, moonD, planeD, sunD, tornD, rosetteSeal, hillsD,
  firTree, starField, dove, candleArt, envArt,
};
export type { Th, Pt, Obj, TextObj, Face, Copy, Ctx };

const f = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- faces ---------------- */
/** Face from labels key (font id) with weight key `${key}w`, else the fallback. */
export const lf = (k: Copy, key: string, dflt: Face, w = 700, o: Partial<Face> = {}): Face =>
  k.labels?.[key] ? faceOf(k.labels[key]!, Number(k.labels[`${key}w`] ?? w), o) : dflt;
/** Fixed face shortcut. */
export const F = (font: string, w = 400, o: Partial<Face> = {}) => faceOf(font, w, o);
/** Readable colour on bg: want if ok, else best of ink/white/black. */
export const rd = (want: string, bg: string, need = 4.6) => read(want, bg, need);
/** Body size helper: n × preset minimum font. */
export const mn = (c: Ctx, n = 1) => c.minFont * 1.02 * n;
/** Is the colour dark. */
export const dark = (hex: string) => contrast('#ffffff', hex) > contrast('#111111', hex);

/* ---------------- text shortcuts ---------------- */
/** Single text line hugged and anchored (left/center/right) at x. */
export function line1(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, col: string, face: Face, o: { align?: 'left' | 'center' | 'right'; name?: string; ls?: number; upper?: boolean } = {}): TextObj {
  return T(c, s ?? '', x, y, w, size, col, { face, name: o.name ?? 'Text', align: o.align ?? 'left', lines: 1, ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.upper !== undefined ? { upper: o.upper } : {}) });
}
/** Label/value field pair stacked (small caps label over value). Returns bottom y. */
export function field(c: Ctx, label: string, value: string, x: number, y: number, w: number, ls: number, vs_: number, lc: string, vc: string, lfc: Face, vfc: Face, align: 'left' | 'center' | 'right' = 'left') {
  const a = T(c, label, x, y, w, ls, lc, { face: lfc, name: `${label} label`, lines: 1, align });
  const b = T(c, value, x, a.y + a.h + ls * 0.25, w, vs_, vc, { face: vfc, name: label, lines: 2, align });
  return b.y + b.h;
}
/** Row of label/value fields across [x, x+w]; items "Label|Value". Returns bottom. */
export function fieldRow(c: Ctx, items: string[], x: number, y: number, w: number, ls: number, vsz: number, lc: string, vc: string, lfc: Face, vfc: Face, o: { div?: string; align?: 'left' | 'center' } = {}) {
  const n = items.length, cw = w / Math.max(1, n);
  let b = y;
  items.forEach((it, i) => {
    const [l, v] = it.split('|').map((s) => s.trim());
    const xx = x + i * cw;
    if (o.div && i) vr(c, xx, y, (ls + vsz) * 1.5, o.div, Math.max(2, ls * 0.08), `Divider ${i}`);
    b = Math.max(b, field(c, l ?? '', v ?? '', xx + (i && o.div ? ls * 0.8 : 0), y, cw - (o.div ? ls * 1.2 : ls * 0.4), ls, vsz, lc, vc, lfc, vfc, o.align ?? 'left'));
  });
  return b;
}
/** Signature block: line + name + caption, centred on cx. */
export function sig(c: Ctx, cx: number, y: number, w: number, name: string, cap: string, ink: string, mut: string, nameFace: Face, capFace: Face, size: number, rule = ink) {
  const t = Math.max(2, size * 0.06);
  const n = T(c, name, cx - w / 2, y, w, size * 1.5, ink, { face: nameFace, name: 'Signature name', align: 'center', lines: 1 });
  hr(c, cx - w / 2, n.y + n.h + size * 0.3, w, rule, t, 'Signature line');
  const k = T(c, cap, cx - w / 2, n.y + n.h + size * 0.75, w, size, mut, { face: capFace, name: 'Signature caption', align: 'center', lines: 2 });
  return k.y + k.h;
}

/* ---------------- ornament geometry ---------------- */
/** Guilloche rosette: n overlapping epitrochoid loops as thin stroked polylines (one path), centred in a 2R box. */
export function guillocheD(R: number, t: number, o: { n?: number; k?: number; loops?: number; inner?: number } = {}) {
  const loops = o.loops ?? 18, k = o.k ?? 0.36, inner = o.inner ?? 0.62;
  let d = '';
  for (let j = 0; j < (o.n ?? 2); j++) {
    const rr = R * (1 - j * 0.16);
    const pts: Pt[] = [];
    const N = loops * 14;
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2;
      const r = rr * (inner + (1 - inner) * (0.5 + 0.5 * Math.cos(a * loops + j)) ) * (1 - k * 0.15 * Math.sin(a * loops * 0.5));
      pts.push([R + Math.cos(a) * r, R + Math.sin(a) * r]);
    }
    d += thick(pts, t, false);
  }
  return d;
}
/** Wavy security lines band (w × h), n sinus lines. */
export function wavesD(w: number, h: number, n: number, t: number, amp = 0.35, waves = 6, phase = 0) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const y0 = (h * (i + 0.5)) / n, pts: Pt[] = [];
    for (let j = 0; j <= 80; j++) { const x = (j / 80) * w; pts.push([x, y0 + Math.sin((j / 80) * Math.PI * 2 * waves + phase + i * 0.5) * (h / n) * amp]); }
    d += thick(pts, t, false);
  }
  return d;
}
/** Art-deco fan (quarter circle of rays + rings) anchored at the box corner (0,0) growing to (R,R). */
export function decoFanD(R: number, t: number, rays = 9, rings = 3) {
  let d = '';
  for (let i = 0; i <= rays; i++) { const a = (i / rays) * (Math.PI / 2); d += thick([[0, 0], [Math.cos(a) * R, Math.sin(a) * R]], t, false); }
  for (let j = 1; j <= rings; j++) { const r = (R * j) / rings; d += thick(ellPts(0, 0, r, r, 0, 24, 0, Math.PI / 2), t, false); }
  return d;
}
/** Stepped deco corner (concentric L steps) in an s box at top-left. */
export function stepCornerD(s: number, t: number, n = 3) {
  let d = '';
  for (let i = 0; i < n; i++) { const o = i * t * 2.6, L0 = s - i * s * 0.22; d += pp([[o, o], [o + L0, o], [o + L0, o + t], [o + t, o + t], [o + t, o + L0], [o, o + L0]]); }
  return d;
}
/** Mirror path data horizontally inside width w. */
export const mirrorX = (pts: Pt[], w: number): Pt[] => pts.map(([x, y]) => [w - x, y]);
/** Film sprocket holes row (w × h). */
export function sprocketsD(w: number, h: number, n: number) {
  let d = '';
  const sx = w / n, hw = sx * 0.5;
  for (let i = 0; i < n; i++) d += pp(rrect(i * sx + (sx - hw) / 2, h * 0.2, hw, h * 0.6, h * 0.12));
  return d;
}
/** Ticket outline with semicircle notches at x = notchX (top + bottom) and rounded corners. */
export function ticketNotchD(w: number, h: number, notchX: number[], nr: number, r = nr * 0.5) {
  const top: Pt[] = [[r, 0]];
  for (const x of notchX) { top.push([x - nr, 0]); for (let i = 0; i <= 12; i++) { const a = Math.PI - (i / 12) * Math.PI; top.push([x + Math.cos(a) * nr, Math.sin(a) * nr]); } top.push([x + nr, 0]); }
  top.push([w - r, 0], [w, r], [w, h - r], [w - r, h]);
  const botP: Pt[] = [];
  for (const x of [...notchX].reverse()) { botP.push([x + nr, h]); for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI; botP.push([x + Math.cos(a) * nr, h - Math.sin(a) * nr]); } botP.push([x - nr, h]); }
  return pp([...top, ...botP, [r, h], [0, h - r], [0, r]]);
}
/** Scalloped end ticket (classic roll ticket): semicircle bites along both short ends. */
export function rollTicketD(w: number, h: number, n: number) {
  const r = h / (n * 2), pts: Pt[] = [[0, 0], [w, 0]];
  for (let i = 0; i < n; i++) for (let j = 0; j <= 10; j++) { const a = -Math.PI / 2 - (j / 10) * Math.PI; pts.push([w + Math.cos(a) * r * 0.9, r * (2 * i + 1) + Math.sin(a) * -r]); }
  pts.push([w, h], [0, h]);
  for (let i = n - 1; i >= 0; i--) for (let j = 0; j <= 10; j++) { const a = Math.PI / 2 - (j / 10) * Math.PI; pts.push([Math.cos(a) * r * 0.9, r * (2 * i + 1) + Math.sin(a) * r]); }
  return pp(pts);
}
/** Zig-zag (tear) edge rect: zigzag at the bottom with n teeth. */
export function zigBottomD(w: number, h: number, n: number, depth: number) {
  const pts: Pt[] = [[0, 0], [w, 0], [w, h - depth]];
  for (let i = n; i >= 0; i--) pts.push([(w * i) / n, i % 2 ? h : h - depth]);
  return pp(pts);
}
/** Scroll (parchment): body + two rolled ends (left, right) in w × h. Returns [body, rolls, shadows]. */
export function scrollD(w: number, h: number, roll: number): [string, string, string] {
  const body = pp([[roll * 0.6, h * 0.06], [w - roll * 0.6, h * 0.06], [w - roll * 0.6, h * 0.94], [roll * 0.6, h * 0.94]]);
  const rl = (x: number) => pp(rrect(x, 0, roll, h, roll / 2));
  const sh = (x: number) => pp(rrect(x + roll * 0.25, h * 0.02, roll * 0.5, h * 0.96, roll * 0.25));
  return [body, rl(0) + rl(w - roll), sh(0) + sh(w - roll)];
}
/** Hanging medal ribbon (V ribbon from the top edge) in w × h: [left strap, right strap]. */
export function ribbonV(w: number, h: number): [string, string] {
  return [pp([[0, 0], [w * 0.42, 0], [w * 0.62, h], [w * 0.3, h]]), pp([[w, 0], [w * 0.58, 0], [w * 0.38, h], [w * 0.7, h]])];
}
/** Laurel half wreath (left side) along an arc: returns one leaf path. */
export function laurelD(cx: number, cy: number, R: number, side: 1 | -1, n = 9, len = R * 0.26) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = Math.PI / 2 + side * (0.25 + (i / n) * 2.2);
    const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
    const tang = a + side * Math.PI / 2;
    d += pp(leafPts(x, y, tang - side * 0.5, len * (1 - i * 0.03), len * 0.38));
    d += pp(leafPts(x, y, tang + side * 0.55 + Math.PI, len * 0.8 * (1 - i * 0.03), len * 0.3));
  }
  return d;
}
/** Concentric mountain silhouettes (layer i of n, w × h). */
export function ridgeD(w: number, h: number, peaks: number[], base = h) {
  const pts: Pt[] = [[0, base]];
  peaks.forEach((p, i) => pts.push([(w * i) / (peaks.length - 1), h * p]));
  pts.push([w, base]);
  return pp(pts);
}
/** Castle silhouette (w × h): towers with crenellations and a pointed keep. */
export function castleD(w: number, h: number) {
  const crenel = (x: number, y: number, tw: number, n: number) => { const pts: Pt[] = []; const s = tw / (n * 2 - 1); for (let i = 0; i < n * 2 - 1; i++) { const up = i % 2 === 0; pts.push([x + i * s, up ? y - s : y], [x + (i + 1) * s, up ? y - s : y]); } return pts; };
  const wallY = h * 0.6, tw = w * 0.14;
  let d = pp([[0, h], [0, wallY], ...crenel(0, wallY, w, 9), [w, wallY], [w, h]]);
  for (const x of [w * 0.06, w * 0.8]) d += pp([[x, h], [x, h * 0.35], ...crenel(x, h * 0.35, tw, 3), [x + tw, h * 0.35], [x + tw, h]]);
  const kx = w * 0.4, kw = w * 0.2;
  d += pp([[kx, h], [kx, h * 0.25], [kx + kw / 2, 0], [kx + kw, h * 0.25], [kx + kw, h]]);
  for (const x of [w * 0.26, w * 0.66]) d += pp([[x, h], [x, h * 0.42], [x + w * 0.04, h * 0.3], [x + w * 0.08, h * 0.42], [x + w * 0.08, h]]);
  return d;
}
/** Window holes for the castle (lit windows). */
export function castleWinD(w: number, h: number) {
  let d = '';
  for (const [x, y] of [[0.12, 0.5], [0.86, 0.5], [0.49, 0.38], [0.49, 0.55], [0.3, 0.55], [0.7, 0.55]] as const) d += pp(rrect(w * x - w * 0.012, h * y, w * 0.024, h * 0.06, w * 0.012));
  return d;
}
/** Planet with ring: [planet disc, ring (front arc band)] in s box. */
export function planetD(s: number, tilt = -0.35): [string, string] {
  const c0 = s / 2, R = s * 0.28;
  const ringOuter = ellPts(c0, c0, s * 0.5, s * 0.12, tilt, 64), ringInner = ellPts(c0, c0, s * 0.38, s * 0.07, tilt, 64);
  return [disc(c0, c0, R, 64), pp(ringOuter) + hole(ringInner)];
}
/** Keyhole shape in w × h. */
export function keyholeD(w: number, h: number) {
  return pp(ellPts(w / 2, h * 0.3, w * 0.3, w * 0.3, 0, 40)) + pp([[w * 0.38, h * 0.38], [w * 0.62, h * 0.38], [w * 0.78, h], [w * 0.22, h]]);
}
/** Lightning crack / slash (jagged polygon) across w × h. */
export function crackD(w: number, h: number, r: () => number, n = 7, t = 0.05) {
  const a: Pt[] = [], b: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const y = (h * i) / n, x = w * (0.5 + (r() - 0.5) * 0.7), tt = w * t * (1 - Math.abs(i / n - 0.5) * 1.6);
    a.push([x - Math.max(1, tt), y]); b.push([x + Math.max(1, tt), y]);
  }
  return pp([...a, ...b.reverse()]);
}
/** Book spines stack (n spines lying horizontally) in w × h: array of [d, i]. */
export function spines(w: number, h: number, n: number, r: () => number) {
  const out: { d: string; band: string; y: number; bh: number }[] = [];
  const bh = h / n;
  for (let i = 0; i < n; i++) {
    const bw = w * (0.72 + r() * 0.28), x = (w - bw) / 2 + (r() - 0.5) * w * 0.12, y = h - (i + 1) * bh;
    out.push({ d: pp(rrect(x, y + bh * 0.04, bw, bh * 0.92, bh * 0.12)), band: pp([[x + bw * 0.1, y + bh * 0.04], [x + bw * 0.16, y + bh * 0.04], [x + bw * 0.16, y + bh * 0.96], [x + bw * 0.1, y + bh * 0.96]]) + pp([[x + bw * 0.84, y + bh * 0.04], [x + bw * 0.88, y + bh * 0.04], [x + bw * 0.88, y + bh * 0.96], [x + bw * 0.84, y + bh * 0.96]]), y, bh });
  }
  return out;
}
/** Tassel (cord + knot + fringe) hanging from (w/2, 0) in w × h: [cord, knot, fringe]. */
export function tasselD(w: number, h: number): [string, string, string] {
  const cx = w / 2;
  const cord = thick([[cx, 0], [cx, h * 0.4]], w * 0.08, false);
  const knot = pp(ellPts(cx, h * 0.45, w * 0.22, h * 0.07, 0, 30)) + pp(rrect(cx - w * 0.16, h * 0.5, w * 0.32, h * 0.06, w * 0.05));
  let fr = '';
  for (let i = 0; i < 9; i++) { const x = cx - w * 0.3 + (i / 8) * w * 0.6; fr += thick([[cx + (x - cx) * 0.5, h * 0.56], [x, h]], w * 0.05, false); }
  return [cord, knot, fr];
}
/** Moon phase disc i of n (0 new … n/2 full) in s box: [lit part]. Approximated with ellipse terminator. */
export function phaseD(s: number, p: number) {
  const r = s / 2, c0 = s / 2;
  // p in [0,1]: 0 = new, 0.5 = full, 1 = new (waxing right first)
  const k = Math.cos(p * Math.PI * 2); // 1 new → -1 full
  const pts: Pt[] = [];
  const right = p < 0.5;
  for (let i = 0; i <= 32; i++) { const a = -Math.PI / 2 + (i / 32) * Math.PI; pts.push([c0 + (right ? 1 : -1) * Math.cos(a) * r, c0 + Math.sin(a) * r]); }
  for (let i = 32; i >= 0; i--) { const a = -Math.PI / 2 + (i / 32) * Math.PI; pts.push([c0 + (right ? 1 : -1) * Math.cos(a) * r * k, c0 + Math.sin(a) * r]); }
  return pp(pts);
}
/** Tall plant: curved stem with alternating leaves (w × h). [stem, leaves A, leaves B]. */
export function plantD(w: number, h: number, n = 9): [string, string, string] {
  const pts: Pt[] = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push([w / 2 + Math.sin(t * Math.PI * 1.4) * w * 0.12, h - t * h]); }
  const stem = thick(pts, Math.max(2, w * 0.025), false);
  let A = '', B = '';
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1), p = pts[Math.round(t * 40)]!, side = i % 2 ? 1 : -1, len = w * (0.42 - t * 0.18);
    const d = pp(leafPts(p[0], p[1], side > 0 ? -0.6 : Math.PI + 0.6, len, len * 0.36));
    if (side > 0) A += d; else B += d;
  }
  return [stem, A, B];
}
/** Hexagon points (pointy top) centred. */
export const hexPts = (cx: number, cy: number, r: number): Pt[] => Array.from({ length: 6 }, (_, i) => [cx + Math.cos(-Math.PI / 2 + (i * Math.PI) / 3) * r, cy + Math.sin(-Math.PI / 2 + (i * Math.PI) / 3) * r] as Pt);
/** Hexagon mask path (0..1 box). */
export const HEX = 'M.5 0L.933 .25V.75L.5 1L.067 .75V.25Z';
/** Circuit traces (lines with end dots) in w × h, seeded. */
export function circuitD(w: number, h: number, r: () => number, n: number, t: number) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x0 = r() * w, y0 = r() * h, L1 = (0.1 + r() * 0.25) * w, dir = r() > 0.5 ? 1 : -1;
    const p1: Pt = [x0 + L1 * dir, y0], p2: Pt = [p1[0] + L1 * 0.4 * dir, y0 + L1 * 0.4 * (r() > 0.5 ? 1 : -1)];
    d += thick([[x0, y0], p1, p2], t, false) + disc(p2[0], p2[1], t * 1.8, 12) + disc(x0, y0, t * 1.4, 12);
  }
  return d;
}
/** Map street grid: random avenues (thick) + streets (thin) over w × h; returns [major, minor]. */
export function streetsD(w: number, h: number, r: () => number, t: number): [string, string] {
  let A = '', B = '';
  for (let i = 1; i < 7; i++) { const x = (w * i) / 7 + (r() - 0.5) * w * 0.05; B += thick([[x, 0], [x + (r() - 0.5) * w * 0.08, h]], t, false); }
  for (let i = 1; i < 5; i++) { const y = (h * i) / 5 + (r() - 0.5) * h * 0.06; B += thick([[0, y], [w, y + (r() - 0.5) * h * 0.1]], t, false); }
  A += thick([[0, h * 0.85], [w * 0.4, h * 0.45], [w, h * 0.3]], t * 3.2, false);
  A += thick([[w * 0.22, 0], [w * 0.35, h * 0.55], [w * 0.62, h]], t * 2.4, false);
  return [A, B];
}
/** River curve band across w × h. */
export function riverD(w: number, h: number, t: number) {
  const pts: Pt[] = [];
  for (let i = 0; i <= 40; i++) { const x = (i / 40) * w; pts.push([x, h * 0.62 + Math.sin((i / 40) * Math.PI * 2.2) * h * 0.12]); }
  return thick(pts, t, false);
}
/** Map pin (teardrop with hole) in s × 1.35s box. */
export function pinD(s: number) {
  const r = s / 2, pts: Pt[] = [];
  for (let i = 0; i <= 40; i++) { const a = Math.PI * 0.8 - (i / 40) * Math.PI * 1.6 - Math.PI / 2; pts.push([r + Math.cos(a) * r, r + Math.sin(a) * r]); }
  pts.push([r, s * 1.35]);
  return pp(pts) + hole(ellPts(r, r, r * 0.38, r * 0.38, 0, 24));
}
/** Simple sun disc with rays (for retro travel) [rays, disc]. */
export const sunRays = sunD;
/** Ring path (annulus) centred in a 2R box. */
export const annulus = (R: number, t: number) => pp(ellPts(R, R, R, R, 0, 64)) + hole(ellPts(R, R, R - t, R - t, 0, 64));
/** Steam / swirl decorative cup? (re-use) — confetti dots field avoiding a box. */
export const dotsField = (w: number, h: number, r: () => number, n: number, s: number, avoid?: { x: number; y: number; w: number; h: number }) => confettiD(w, h, r, n, s, avoid);
/** Fit a text block: vs wrapper with default gap. */
export const stackText = vs;

/* ---------------- postcard back page (shared by w5s postcard layouts) ---------------- */
/** Classic postcard back: message on the left, stamp box + address lines on the right, centre divider. */
export function postBack(c: Ctx, k: Copy, o: { accent?: string; bg?: string } = {}) {
  const pb = o.bg ?? (c.pal.dark ? '#fbf8f2' : mix(c.pal.bg, '#ffffff', 0.55));
  c.newPage('Back', pb);
  const t = th(c, k, pb), u = c.u, W = c.W, H = c.H;
  const acc = o.accent ?? t.acc;
  const ink = rd(t.ink, pb), mut = rd(t.mut, pb);
  vr(c, W * 0.55, 9 * u, H - 18 * u, mix(ink, pb, 0.7), Math.max(2, 0.18 * u), 'Divider');
  // message
  vs(c, 7 * u, W * 0.55 - 12 * u, 9 * u, H - 9 * u, [
    { s: lab(k, 'greet', 'Hello from here!'), size: 6 * u, color: ink, face: sfc(c, k), name: 'Greeting', lines: 2 },
    { s: lab(k, 'msg', k.sub ?? ''), size: fz(c, 3 * u), color: mut, face: t.bf, name: 'Message', lines: 9, gap: 2 },
    { s: lab(k, 'from', k.name ?? ''), size: fz(c, 3 * u), color: rd(acc, pb), face: t.lf, name: 'Sign-off', lines: 1, gap: 2.4 },
  ], { anchor: 'top' });
  // stamp
  const sw = 20 * u, sh = 22 * u, sx = W - 7 * u - sw, sy = 7 * u;
  const sf = mix(c.pal.accent, pb, 0.75);
  c.path(sx, sy, sw, sh, stampD(sw, sh, 0.9 * u), sf, 'Stamp box');
  outline(c, sx + 2 * u, sy + 2 * u, sw - 4 * u, sh - 4 * u, rd(acc, pb, 3), Math.max(2, 0.2 * u), 'Stamp frame');
  T(c, lab(k, 'stamp', 'Place stamp here'), sx + 3 * u, sy + sh * 0.3, sw - 6 * u, fz(c, 2.2 * u), rd(acc, sf), { face: t.lf, name: 'Stamp note', align: 'center', lines: 3 });
  // address lines
  const ax = W * 0.55 + 6 * u, aw = W - ax - 7 * u;
  for (let i = 0; i < 4; i++) hr(c, ax, H * 0.5 + i * 9 * u, aw, mix(ink, pb, 0.55), Math.max(2, 0.16 * u), `Address line ${i + 1}`);
  T(c, lab(k, 'to', 'To'), ax, H * 0.5 - 8 * u, aw, fz(c, 2.4 * u), mut, { face: t.lf, name: 'Address label', lines: 1 });
  T(c, lab(k, 'back', k.web ?? ''), ax, H - 8 * u - 3 * u, aw, fz(c, 2.2 * u), mut, { face: t.bf, name: 'Credit line', lines: 1 });
}

/* ---------------- envelope helpers ---------------- */
/** Return-address block (top-left). */
export function returnAddr(c: Ctx, k: Copy, x: number, y: number, w: number, ink: string, mut: string, t: Th, size: number) {
  return vs(c, x, w, y, y + size * 9, [
    { s: k.brand ?? k.name, size: size * 1.15, color: ink, face: t.hf, name: 'Sender', lines: 1 },
    { s: lab(k, 'from'), size, color: mut, face: t.bf, name: 'Return address', lines: 3, gap: 0.4 },
  ]);
}
/** Recipient block (address lines from labels.to "Name|Line|Line"). */
export function recipient(c: Ctx, k: Copy, x: number, y0: number, y1: number, w: number, ink: string, mut: string, nameFace: Face, bodyFace: Face, nameSize: number, size: number, align: 'left' | 'center' = 'left') {
  const ls = L(lab(k, 'to', 'Ms Jane Doe|12 Example Street|Riverton RV1 2AB'));
  return vs(c, x, w, y0, y1, [
    { s: ls[0], size: nameSize, color: ink, face: nameFace, name: 'Recipient name', lines: 1 },
    { s: ls.slice(1).join('\n'), size, color: mut, face: bodyFace, name: 'Recipient address', lines: 4, gap: 0.8 },
  ], { align, anchor: 'middle' });
}
/** Postage stamp mini (art inside) at x,y. */
export function miniStamp(c: Ctx, x: number, y: number, w: number, h: number, paper: string, ink: string, art: 'star' | 'heart' | 'leaf' | 'sun' | 'plane' = 'star', label = 'POST') {
  const u = c.u;
  c.path(x, y, w, h, stampD(w, h, Math.max(3, w * 0.045)), paper, 'Stamp', { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.2 * u, blur: 0.6 * u } });
  box(c, x + w * 0.12, y + h * 0.1, w * 0.76, h * 0.62, mix(ink, paper, 0.82), 'Stamp art panel');
  const s = Math.min(w, h) * 0.4, ax = x + w / 2 - s / 2, ay = y + h * 0.41 - s / 2;
  const d = art === 'heart' ? pp(heartPts(s / 2, s / 2, s, s * 0.92)) : art === 'leaf' ? pp(leafPts(s * 0.15, s * 0.85, -Math.PI / 4, s, s * 0.45)) : art === 'sun' ? disc(s / 2, s / 2, s * 0.38, 32) : art === 'plane' ? planeD(s) : star(s);
  c.path(ax, ay, s, s, d, ink, 'Stamp art');
  T(c, label, x + w * 0.04, y + h * 0.75, w * 0.92, Math.max(c.minFont * 1.02, h * 0.13), read(ink, paper, 4.6), { role: 'label', name: 'Stamp value', align: 'center', lines: 1, ls: 0.04 });
}
export { f as num };
