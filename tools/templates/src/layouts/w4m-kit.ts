/**
 * W4-M helpers (NOT a layout module, never spread into LAYOUTS): drop-in photo frames (`app.kind = 'frame'`, the WP14
 * convention: drag a photo onto a frame in the editor to fill it), polaroids, tape, simple original art for personal
 * greetings (sun, moon, cake, bunting, ring, envelope…) and printable-document parts (checkbox, ruled rows, tear-off tabs).
 * All geometry is original. Re-uses W4-D helpers read-only.
 */
import type { ImageObj, Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  fm, stack, faceOf, headFace, scriptFace, read, onColor, best, dk, lt, pp, hole, ellPts, disc, rrect, mix, withAlpha, contrast, parts, vc,
  divider, confettiD, starPts, heartPts, cloudD, rectP, type Pt, type Item, type Fm,
} from './w4d-kit.ts';

export {
  fm, stack, faceOf, headFace, scriptFace, read, onColor, best, dk, lt, pp, hole, ellPts, disc, rrect, mix, withAlpha, contrast, parts, vc,
  divider, confettiD, starPts, heartPts, cloudD, rectP,
};
export type { Pt, Item, Fm };

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
export const lab = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const isDark = (hex: string) => contrast('#ffffff', hex) > contrast('#111111', hex);
/** Readable ink on a background (palette ink if it passes, else black/white). */
export const inkOn = (c: Ctx, bg: string) => (contrast(c.pal.ink, bg) >= 4.6 ? c.pal.ink : onColor(bg));
export const mutedOn = (c: Ctx, bg: string) => (contrast(c.pal.muted, bg) >= 4.6 ? c.pal.muted : read(mix(onColor(bg), bg, 0.3), bg));

/* ---------------- drop-in photo frames ---------------- */
export type FrameShape = 'rect' | 'rounded' | 'circle' | 'arch' | 'heart' | 'hexagon' | 'blob' | 'leaf' | 'squircle' | 'diamond' | 'star';
/**
 * Photo frame the user can drop a picture into (WP14 `app: { kind: 'frame', frame }`). With a matching CC0 photo
 * (hint / template tags) it ships filled; with hint 'none' (portraits, babies, pets) it is an empty frame with the
 * editor's diagonal-stripe placeholder fill, tinted to the palette.
 */
export function frame(c: Ctx, x: number, y: number, w: number, h: number, shape: FrameShape | string = 'rect', hint?: string, o: { radius?: number; rot?: number; stroke?: { c: string; w: number }; name?: string } = {}): ShapeObj | ImageObj {
  const custom = shape.startsWith('M');
  const engineFrame = shape === 'rect' || custom ? 'none' : shape;
  const extra: Partial<ShapeObj> = { ...(o.rot ? { rot: o.rot } : {}), ...(o.stroke ? { stroke: o.stroke } : {}), ...(custom ? { mask: { d: shape } } : {}) } as Partial<ShapeObj>;
  const obj = c.photo(x, y, w, h, engineFrame, undefined, extra, hint);
  if (custom) (obj as ShapeObj).mask = { d: shape } as ShapeObj['mask'];
  if (obj.type === 'shape') {
    if (c.lastPhotoArt) { c.drop(c.lastPhotoArt); c.lastPhotoArt = undefined; }
    const base = c.pal.dark ? mix(c.pal.surface, '#ffffff', 0.16) : mix(c.pal.deco, '#ffffff', 0.4);
    obj.fill = { t: 'pattern', id: 'diagonal', c1: mix(base, c.pal.dark ? '#ffffff' : mix(c.pal.accent, c.pal.ink, 0.3), 0.3), c2: base, scale: Math.max(1, Math.round(Math.min(w, h) / 140 * 100) / 100) };
    obj.name = o.name ?? 'Frame';
  } else if (o.name) obj.name = o.name;
  if (o.radius && shape === 'rect') (obj as ShapeObj).radius = o.radius;
  (obj as Obj).app = { kind: 'frame', frame: shape };
  return obj;
}

/** Rotate point p about centre q by deg. */
export function rotP(p: Pt, q: Pt, deg: number): Pt {
  const a = (deg * Math.PI) / 180, s = Math.sin(a), co = Math.cos(a);
  return [q[0] + (p[0] - q[0]) * co - (p[1] - q[1]) * s, q[1] + (p[0] - q[0]) * s + (p[1] - q[1]) * co];
}

/** Polaroid: white card (shadow) + drop-in frame, rotated together about the card centre. Returns the card and frame. */
export function polaroid(c: Ctx, cx: number, cy: number, w: number, rot: number, hint?: string, o: { ratio?: number; bottom?: number; card?: string; shape?: FrameShape } = {}) {
  const u = c.u;
  const pad = w * 0.06, fw = w - 2 * pad, fh = fw * (o.ratio ?? 1), bottom = o.bottom ?? w * 0.2;
  const h = pad + fh + bottom;
  const card = c.rect(cx - w / 2, cy - h / 2, w, h, o.card ?? '#ffffff', 'Polaroid', { rot, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.6 * u, blur: 2.2 * u } });
  const fc = rotP([cx, cy - h / 2 + pad + fh / 2], [cx, cy], rot);
  const fr = frame(c, fc[0] - fw / 2, fc[1] - fh / 2, fw, fh, o.shape ?? 'rect', hint, { rot });
  return { card, fr, h, capCenter: rotP([cx, cy + h / 2 - bottom / 2], [cx, cy], rot) };
}

/** Strip of semi-transparent washi tape centred at (cx, cy). */
export function tape(c: Ctx, cx: number, cy: number, w: number, h: number, rot: number, col: string, name = 'Tape') {
  const zig = (n: number) => { const pts: Pt[] = []; for (let i = 0; i <= n; i++) pts.push([0 + (i % 2) * h * 0.08, (i / n) * h]); return pts; };
  const l = zig(6), r = zig(6).map(([x, y]) => [w - x, y] as Pt).reverse();
  return c.path(cx - w / 2, cy - h / 2, w, h, pp([...l, ...r]), withAlpha(col, 0.78), name, { rot });
}

/* ---------------- art (path data in a w × h box) ---------------- */
/** Bunting string with n triangular flags (one path per colour index i % cols). */
export function bunting(w: number, h: number, n: number, sag: number, cols: number): string[] {
  const out = Array.from({ length: cols }, () => '');
  const yAt = (x: number) => sag * 4 * (x / w) * (1 - x / w);
  const fw = w / n;
  for (let i = 0; i < n; i++) {
    const x0 = i * fw + fw * 0.08, x1 = (i + 1) * fw - fw * 0.08, xm = (x0 + x1) / 2;
    out[i % cols] += pp([[x0, yAt(x0)], [x1, yAt(x1)], [xm, yAt(xm) + h - sag]]);
  }
  return out;
}
export function stringD(w: number, sag: number, t: number): string {
  const top: Pt[] = [], bot: Pt[] = [];
  for (let i = 0; i <= 40; i++) { const x = (i / 40) * w, y = sag * 4 * (x / w) * (1 - x / w); top.push([x, y - t / 2]); bot.push([x, y + t / 2]); }
  return pp([...top, ...bot.reverse()]);
}
/** Sun: disc + n rays. */
export function sunD(s: number, n = 12, rIn = 0.3, rOut = 0.48): [string, string] {
  const c = s / 2;
  let rays = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, da = Math.PI / n * 0.45;
    rays += pp([[c + Math.cos(a - da) * s * (rIn + 0.06), c + Math.sin(a - da) * s * (rIn + 0.06)], [c + Math.cos(a) * s * rOut, c + Math.sin(a) * s * rOut], [c + Math.cos(a + da) * s * (rIn + 0.06), c + Math.sin(a + da) * s * (rIn + 0.06)]]);
  }
  return [disc(c, c, s * rIn, 48), rays];
}
/** Crescent moon. */
export function moonD(s: number): string {
  const R = s / 2, cx = s / 2, cy = s / 2, ix = s * 0.7, iy = s * 0.36, r = s * 0.4;
  const dx = ix - cx, dy = iy - cy, d = Math.hypot(dx, dy);
  const a = (R * R - r * r + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, R * R - a * a));
  const mx = cx + (a * dx) / d, my = cy + (a * dy) / d;
  const p1: Pt = [mx + (hh * dy) / d, my - (hh * dx) / d], p2: Pt = [mx - (hh * dy) / d, my + (hh * dx) / d];
  const ang = (p: Pt, q: Pt) => Math.atan2(p[1] - q[1], p[0] - q[0]);
  const arc = (q: Pt, rad: number, from: Pt, to: Pt, longWay: boolean): Pt[] => {
    let a0 = ang(from, q), a1 = ang(to, q);
    let sweep = a1 - a0;
    while (sweep <= 0) sweep += Math.PI * 2;
    if (longWay !== sweep > Math.PI) sweep -= Math.PI * 2;
    return Array.from({ length: 41 }, (_, i) => [q[0] + Math.cos(a0 + (sweep * i) / 40) * rad, q[1] + Math.sin(a0 + (sweep * i) / 40) * rad] as Pt);
  };
  const outer = arc([cx, cy], R, p1, p2, true);
  const outerEnd = outer[outer.length - 1]!;
  const inner = arc([ix, iy], r, outerEnd, p1, false);
  // pick the inner arc that lies inside the outer circle
  const mid = inner[20]!;
  const inside = (mid[0] - cx) ** 2 + (mid[1] - cy) ** 2 < R * R;
  const inn = inside ? inner : arc([ix, iy], r, outerEnd, p1, true);
  return pp([...outer, ...inn.slice(1, -1)]);
}
/** Five-point (or n) star path centred in s × s. */
export const starD = (s: number, n = 5, inner = 0.45) => pp(starPts(s / 2, s / 2, s / 2, n, inner));
/** Small four-point sparkle. */
export function sparkleD(s: number): string {
  const c = s / 2, k = s * 0.12;
  return pp([[c, 0], [c + k, c - k], [s, c], [c + k, c + k], [c, s], [c - k, c + k], [0, c], [c - k, c - k]]);
}
/** Layer cake: returns [plate, tiers, icing drips, candles, flames]. */
export function cakeD(w: number, h: number, nCandles: number): [string, string, string, string, string] {
  const plate = rrect(0, h * 0.92, w, h * 0.08, h * 0.04);
  const t1 = rrect(w * 0.06, h * 0.56, w * 0.88, h * 0.36, w * 0.04);
  const t2 = rrect(w * 0.2, h * 0.32, w * 0.6, h * 0.26, w * 0.04);
  let drips = '';
  const drip = (x0: number, x1: number, y: number, n: number, d: number) => {
    const pts: Pt[] = [[x0, y - d * 0.4]];
    for (let i = 0; i <= n * 2; i++) { const x = x0 + ((x1 - x0) * i) / (n * 2); pts.push([x, y + (i % 2 ? d : d * 0.25)]); }
    pts.push([x1, y - d * 0.4]);
    return pp(pts);
  };
  drips += drip(w * 0.06, w * 0.94, h * 0.6, 7, h * 0.06) + drip(w * 0.2, w * 0.8, h * 0.36, 5, h * 0.05);
  let candles = '', flames = '';
  const n = Math.max(1, Math.min(nCandles, 7));
  for (let i = 0; i < n; i++) {
    const cx = w * 0.28 + ((w * 0.44) * (i + 0.5)) / n, cw = w * 0.035;
    candles += pp(rectP(cx - cw / 2, h * 0.14, cw, h * 0.18));
    flames += pp([[cx, h * 0.02], [cx + cw * 0.9, h * 0.09], [cx, h * 0.13], [cx - cw * 0.9, h * 0.09]]);
  }
  return [pp(plate), pp(t1) + pp(t2), drips, candles, flames];
}
/** Ring with a gem (engagement). Returns [band, gem]. */
export function ringD(s: number): [string, string] {
  const band = pp(ellPts(s / 2, s * 0.62, s * 0.36, s * 0.36, 0, 64)) + hole(ellPts(s / 2, s * 0.62, s * 0.29, s * 0.29, 0, 64));
  const g = s * 0.16, gy = s * 0.2;
  const gem = pp([[s / 2 - g, gy], [s / 2 - g * 0.55, gy - g * 0.7], [s / 2 + g * 0.55, gy - g * 0.7], [s / 2 + g, gy], [s / 2, gy + g * 1.1]]);
  return [band, gem];
}
/** Envelope front: [body, flap]. */
export function envD(w: number, h: number): [string, string] {
  return [pp(rectP(0, 0, w, h)), pp([[0, 0], [w, 0], [w / 2, h * 0.55]])];
}
/** House outline (roof + body + door + window holes). */
export function houseD(w: number, h: number): string {
  const body = pp([[w * 0.12, h * 0.45], [w * 0.5, h * 0.06], [w * 0.88, h * 0.45], [w * 0.8, h * 0.45], [w * 0.8, h], [w * 0.2, h], [w * 0.2, h * 0.45]]);
  return body + hole(rectP(w * 0.42, h * 0.66, w * 0.16, h * 0.34)) + hole(rectP(w * 0.27, h * 0.52, w * 0.1, h * 0.1)) + hole(rectP(w * 0.63, h * 0.52, w * 0.1, h * 0.1));
}
/** Paper plane. */
export function planeD(s: number): string {
  return pp([[0, s * 0.45], [s, 0], [s * 0.62, s], [s * 0.45, s * 0.6]]) + pp([[s * 0.45, s * 0.6], [s, 0], [s * 0.38, s * 0.82]]);
}
/** Dashed curve (flight path) through points — n dashes as small quads. */
export function dashCurve(pts: Pt[], t: number, dash: number, gap: number): string {
  let d = '', acc = 0, on = true;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]!, [x1, y1] = pts[i]!;
    const L = Math.hypot(x1 - x0, y1 - y0);
    let s = 0;
    while (s < L) {
      const rem = (on ? dash : gap) - acc, step = Math.min(rem, L - s);
      if (on) {
        const a = s / L, b = (s + step) / L, nx = -(y1 - y0) / L * t / 2, ny = (x1 - x0) / L * t / 2;
        const ax = x0 + (x1 - x0) * a, ay = y0 + (y1 - y0) * a, bx = x0 + (x1 - x0) * b, by = y0 + (y1 - y0) * b;
        d += pp([[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]]);
      }
      s += step; acc += step;
      if (acc >= (on ? dash : gap) - 1e-6) { acc = 0; on = !on; }
    }
  }
  return d;
}
/** Quadratic curve points. */
export const qcurve = (a: Pt, b: Pt, ctl: Pt, n = 32): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, m = 1 - t; return [m * m * a[0] + 2 * m * t * ctl[0] + t * t * b[0], m * m * a[1] + 2 * m * t * ctl[1] + t * t * b[1]] as Pt; });
/** Round postmark-ish ring with wavy cancel lines to the right. */
export function postmarkD(s: number, t: number, lines = 4): string {
  let d = pp(ellPts(s / 2, s / 2, s / 2, s / 2, 0, 56)) + hole(ellPts(s / 2, s / 2, s / 2 - t, s / 2 - t, 0, 56));
  for (let i = 0; i < lines; i++) {
    const y = s * 0.3 + (i * s * 0.4) / (lines - 1);
    const top: Pt[] = [], bot: Pt[] = [];
    for (let j = 0; j <= 24; j++) { const x = s * 1.05 + (j / 24) * s * 1.3, yy = y + Math.sin(j / 24 * Math.PI * 3) * s * 0.04; top.push([x, yy - t / 2]); bot.push([x, yy + t / 2]); }
    d += pp([...top, ...bot.reverse()]);
  }
  return d;
}
/** Checkbox square ring. */
export const boxD = (s: number, t: number, r = s * 0.18) => pp(rrect(0, 0, s, s, r)) + hole(rrect(t, t, s - 2 * t, s - 2 * t, Math.max(0, r - t)));
/** Circle ring. */
export const ringO = (s: number, t: number) => pp(ellPts(s / 2, s / 2, s / 2, s / 2, 0, 40)) + hole(ellPts(s / 2, s / 2, s / 2 - t, s / 2 - t, 0, 40));
/** Grid of hairlines: rows × cols inside w × h (outer border included). */
export function tableD(w: number, h: number, colX: number[], rowY: number[], t: number): string {
  let d = '';
  for (const x of colX) d += pp(rectP(Math.min(Math.max(0, x - t / 2), w - t), 0, t, h));
  for (const y of rowY) d += pp(rectP(0, Math.min(Math.max(0, y - t / 2), h - t), w, t));
  return d;
}
/** Dashed horizontal line (cut line). */
export function dashH(w: number, t: number, dash: number, gap: number): string {
  let d = '';
  for (let x = 0; x < w; x += dash + gap) d += pp(rectP(x, 0, Math.min(dash, w - x), t));
  return d;
}
export function dashV(h: number, t: number, dash: number, gap: number): string {
  let d = '';
  for (let y = 0; y < h; y += dash + gap) d += pp(rectP(0, y, t, Math.min(dash, h - y)));
  return d;
}
/** Simple scissors glyph (two loops + blades). */
export function scissorsD(s: number): string {
  const r = s * 0.17, t = s * 0.06;
  const loop = (cx: number, cy: number) => pp(ellPts(cx, cy, r, r, 0, 28)) + hole(ellPts(cx, cy, r - t, r - t, 0, 28));
  return loop(s * 0.2, s * 0.25) + loop(s * 0.2, s * 0.75) + pp([[s * 0.33, s * 0.32], [s, s * 0.6], [s * 0.96, s * 0.66], [s * 0.3, s * 0.4]]) + pp([[s * 0.33, s * 0.68], [s, s * 0.4], [s * 0.96, s * 0.34], [s * 0.3, s * 0.6]]);
}
/** Wavy horizontal band (top edge wave) filling down to h. */
export function waveTop(w: number, h: number, amp: number, waves: number, phase = 0): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 80; i++) { const x = (i / 80) * w; pts.push([x, amp + Math.sin((i / 80) * Math.PI * 2 * waves + phase) * amp]); }
  pts.push([w, h], [0, h]);
  return pp(pts);
}
/** Blob (organic shape) in a w × h box, seeded. */
export function blobD(w: number, h: number, r: () => number, n = 9, j = 0.16): string {
  const pts: Pt[] = [];
  const ks = Array.from({ length: n }, () => 1 - j + r() * j * 2);
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2, t = (i / 72) * n, i0 = Math.floor(t) % n, i1 = (i0 + 1) % n, fr = t - Math.floor(t);
    const k = ks[i0]! + (ks[i1]! - ks[i0]!) * (0.5 - Math.cos(fr * Math.PI) / 2);
    pts.push([w / 2 + Math.cos(a) * (w / 2) * k * 0.94, h / 2 + Math.sin(a) * (h / 2) * k * 0.94]);
  }
  return pp(pts);
}
/** Laurel-free simple rosette ribbon tails under a disc of radius R centred at (R, R) in a 2R × 2.8R box. */
export function tailsD(R: number): string {
  return pp([[R * 0.45, R * 1.5], [R * 0.95, R * 1.6], [R * 0.75, R * 2.8], [R * 0.5, R * 2.45], [R * 0.2, R * 2.65]]) +
    pp([[R * 1.55, R * 1.5], [R * 1.05, R * 1.6], [R * 1.25, R * 2.8], [R * 1.5, R * 2.45], [R * 1.8, R * 2.65]]);
}
/** Scalloped seal disc centred in s × s. */
export function scallop(s: number, n = 24, depth = 0.06): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 6; i++) { const a = (i / (n * 6)) * Math.PI * 2, r = s / 2 * (1 - depth + depth * Math.cos(a * n)); pts.push([s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r]); }
  return pp(pts);
}
/** Stepping stairs with a flag (new chapter). Returns [stairs, flag, pole]. */
export function stepsD(w: number, h: number, n = 4): [string, string, string] {
  const pts: Pt[] = [[0, h]];
  for (let i = 0; i < n; i++) { const x0 = (i / n) * w, x1 = ((i + 1) / n) * w, y = h - ((i + 1) / n) * h * 0.7; pts.push([x0, y], [x1, y]); }
  pts.push([w, h]);
  const px = w - w / n / 2, top = h * 0.3 - h * 0.28;
  return [pp(pts), pp([[px, top], [px + w * 0.16, top + h * 0.06], [px, top + h * 0.12]]), pp(rectP(px - w * 0.008, top, w * 0.016, h * 0.28))];
}
/** Hanging tag / label shape with a hole near the top. */
export function tagD(w: number, h: number): string {
  const c = w * 0.3;
  return pp([[c, 0], [w - c, 0], [w, c], [w, h], [0, h], [0, c]]) + hole(ellPts(w / 2, c * 0.9, w * 0.07, w * 0.07, 0, 24));
}
/** Torn bottom edge for a paper piece. */
export function tornD(w: number, h: number, r: () => number, amp: number, step: number): string {
  const pts: Pt[] = [[0, 0], [w, 0]];
  for (let x = w; x >= 0; x -= step) pts.push([x, h - r() * amp]);
  pts.push([0, h - r() * amp]);
  return pp(pts);
}

/* ---------------- text helpers ---------------- */
export const hintOf = (k: Copy, i: number): string | undefined => {
  const l = k.labels?.photos?.split(',').map((s) => s.trim()).filter(Boolean);
  return l?.length ? l[i % l.length] : k.labels?.photo;
};
export const scriptHead = (k: Copy) => k.labels?.script === '1';

/** Standard title block: kicker, headline (display or script), sub, date · place line. */
export function title(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, o: { bg: string; head: number; align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom'; ink?: string; accent?: string; lines?: number; noSub?: boolean; muted?: string }) {
  const u = c.u;
  const ink = o.ink ?? inkOn(c, o.bg), mut = o.muted ?? mutedOn(c, o.bg), accent = o.accent ?? acc(c, o.bg);
  const sc = scriptHead(k);
  const meta = [k.date, k.place].filter(Boolean).join('  ·  ');
  return stack(c, x, w, y0, y1, [
    { s: k.kicker, size: Math.max(o.head * 0.2, 2.2 * u), role: 'label', color: accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: o.head * (sc ? 1.15 : 1), face: sc ? scriptFace(c, k) : headFace(c, k), color: ink, lines: o.lines ?? 3, name: 'Headline', gap: 1.2 },
    { s: o.noSub ? undefined : k.sub, size: Math.max(o.head * 0.26, 2.4 * u), color: mut, lines: 3, name: 'Subheading', gap: 1.6 },
    { s: meta, size: Math.max(o.head * 0.2, 2.2 * u), role: 'label', color: ink, lines: 2, name: 'Date and place', gap: 1.6 },
  ], { align: o.align ?? 'center', anchor: o.anchor ?? 'middle' });
}


export function tx(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, o: { name?: string; align?: 'left' | 'center' | 'right'; role?: 'label' | 'body' | 'head' | 'num' | 'script'; lines?: number; face?: ReturnType<typeof faceOf>; weight?: number; ls?: number; upper?: boolean; italic?: boolean; minSize?: number } = {}): TextObj {
  return c.text(s ?? '', {
    x, y, w, size, color, name: o.name ?? 'Text', align: o.align ?? 'left',
    ...(o.face ? { face: o.face } : { role: o.role ?? 'body' }),
    ...(o.lines ? { maxLines: o.lines } : {}), ...(o.weight ? { weight: o.weight } : {}), ...(o.ls !== undefined ? { ls: o.ls } : {}),
    ...(o.upper ? { upper: true } : {}), ...(o.italic ? { italic: true } : {}), ...(o.minSize ? { minSize: o.minSize } : {}),
  });
}

/** Small name/handle footer (left brand, right handle/web) — only what the copy has. */
export function sign(c: Ctx, k: Copy, y: number, x0: number, x1: number, size: number, color: string): Obj[] {
  const out: Obj[] = [];
  const left = k.name ?? k.brand, right = k.handle ?? k.web;
  const half = (x1 - x0) / 2 - size;
  if (left) out.push(tx(c, left, x0, y, right ? half : x1 - x0, size, color, { role: 'label', lines: 1, name: 'Name', align: right ? 'left' : 'center' }));
  if (right) out.push(tx(c, right, left ? x1 - half : x0, y, left ? half : x1 - x0, size, color, { lines: 1, name: 'Handle', align: left ? 'right' : 'center' }));
  return out;
}

/** Card-panel behind text over a photo (solid, slightly transparent off). */
export function panel(c: Ctx, x: number, y: number, w: number, h: number, col: string, r = 0, name = 'Text panel') {
  return c.rect(x, y, w, h, col, name, r ? { radius: r } : {});
}

/** Seeded pick. */
export const pick = <T>(c: Ctx, a: T[]): T => a[Math.floor(c.r() * a.length) % a.length]!;
/** Palette-safe accent text colour on bg. */
export const acc = (c: Ctx, bg: string, col = c.pal.accent) => read(col, bg, 4.6);
export const f = f1;
