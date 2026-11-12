/** W4-K helpers (local businesses & hospitality). NOT a layout module: never spread into LAYOUTS. All art is original geometry. */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { contrast, mix, withAlpha } from '../color.ts';
import { iconRow } from './common.ts';
import * as B from './w4bkit.ts';
import { detailRows } from './social3kit.ts';

export { poly, circ, circHole, rr, dk, lt, parts, vc, onBg, starD, starsD, sealD, shiftD, dotsD, dashLineD, dashRectD, soft, lines, brand, ph, priceBadge, archMask, archD, ticketD, ticketHD, receiptD, stars } from './w4bkit.ts';
export { fmt, best, on, ringD, frameD, rrRev, rectHole, awningD, leafD, hillsD, chip, monogram, centerY, scissorsD, waveD } from './w4i-kit.ts';
export { arcText } from './w4e-kit.ts';
export { block, detailRows } from './social3kit.ts';
export { mix, withAlpha, contrast };

type Pt = [number, number];
const f = (v: number) => (Math.round(v * 10) / 10).toString();
const P = (x: number, y: number) => `${f(x)} ${f(y)}`;
const { poly, circ, circHole, rr } = B;

/* ---------------- copy helpers ---------------- */
/** items split by '|' */
export const rowsOf = (k: Copy) => (k.items ?? []).map(B.parts);
export const lab = (k: Copy, key: string, dflt = '') => k.labels?.[key] ?? dflt;
/** Readable text colour for an arbitrary background, preferring the palette's own colours. */
export const ink = (c: Ctx, bg: string) => {
  const cands = [c.pal.ink, c.pal.onAccent, '#ffffff', '#161616'];
  return cands.reduce((a, b) => (contrast(b, bg) > contrast(a, bg) + 0.4 ? b : a));
};
export const isDark = (hex: string) => contrast('#ffffff', hex) > contrast('#111111', hex);

/* ---------------- photo-or-art slot ---------------- */
/**
 * Photo slot that falls back to an original illustration panel when `labels.photo<i>` (or `labels.photo`) is 'art':
 * a tinted panel in the same frame with a soft dot pattern and a large line icon (`icons[i]` / `icon`).
 * Anything else in the label is passed to the photo picker as a theme / photo id hint.
 */
export function slot(c: Ctx, x: number, y: number, w: number, h: number, frame: string, k: Copy, i = 0, o: { bg?: string; fg?: string; icon?: string } = {}): Obj[] {
  const hint = k.labels?.[`photo${i || ''}`] ?? (i ? k.labels?.photo : undefined) ?? k.labels?.photo;
  if (hint !== 'art') return [B.ph(c, x, y, w, h, frame, hint)];
  const custom = frame.startsWith('M');
  const mask = custom ? { mask: { d: frame } } : frame && frame !== 'none' ? { mask: { frame } } : {};
  const bg = o.bg ?? c.pal.deco;
  const fg = o.fg ?? mix(bg, c.pal.dark ? '#ffffff' : c.pal.ink, 0.55);
  const out: Obj[] = [];
  out.push(c.rect(x, y, w, h, { t: 'linear', angle: 150, stops: [{ o: 0, c: mix(bg, '#ffffff', 0.18) }, { o: 1, c: bg }] }, 'Illustration panel', mask as Partial<ShapeObj>));
  const s = Math.min(w, h);
  const step = s * 0.11;
  out.push(c.path(x, y, w, h, B.dotsD(w, h, step, step * 0.09), withAlpha(fg, 0.35), 'Illustration dots', mask as Partial<ShapeObj>));
  const icon = o.icon ?? k.icons?.[i] ?? k.icon ?? 'lucide:image';
  const is = s * 0.46;
  out.push(c.circle(x + w / 2, y + h / 2, is * 0.82, withAlpha('#ffffff', c.pal.dark ? 0.12 : 0.5), 'Illustration disc'));
  out.push(c.icon(icon, x + (w - is) / 2, y + (h - is) / 2, is, fg, 'Illustration icon'));
  return out;
}

/* ---------------- QR placeholder ---------------- */
/** Original QR-like placeholder (not a real code): 3 finder squares + seeded modules. Returns [white tile, modules, caption?]. */
export function qr(c: Ctx, x: number, y: number, s: number, _color = '#111111', bg = '#ffffff'): Obj[] {
  const color = '#111111';
  const n = 25, pad = s * 0.08, m = (s - 2 * pad) / n;
  const r = B.rr;
  let d = '';
  const finder = (gx: number, gy: number) => {
    const X = pad + gx * m, Y = pad + gy * m;
    d += poly([[X, Y], [X + 7 * m, Y], [X + 7 * m, Y + 7 * m], [X, Y + 7 * m]]);
    d += poly([[X + m, Y + m], [X + m, Y + 6 * m], [X + 6 * m, Y + 6 * m], [X + 6 * m, Y + m]]);
    d += poly([[X + 2 * m, Y + 2 * m], [X + 5 * m, Y + 2 * m], [X + 5 * m, Y + 5 * m], [X + 2 * m, Y + 5 * m]]);
  };
  finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
  const inF = (i: number, j: number) => (i < 8 && j < 8) || (i >= n - 8 && j < 8) || (i < 8 && j >= n - 8);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    if (inF(i, j)) continue;
    if (c.r() < 0.46) { const X = pad + i * m, Y = pad + j * m; d += poly([[X, Y], [X + m, Y], [X + m, Y + m], [X, Y + m]]); }
  }
  void r;
  return [c.rect(x, y, s, s, bg, 'QR code placeholder background', { radius: s * 0.05 }), c.path(x, y, s, s, d, color, 'QR code placeholder')];
}

/* ---------------- original art ---------------- */
/** Coffee cup with saucer: [cup+handle, saucer]. */
export function cupD(w: number, h: number): [string, string] {
  const cw = w * 0.62, ch = h * 0.62, cx = w * 0.12, cy = h * 0.16;
  const cup = `M${P(cx, cy)}H${f(cx + cw)}V${f(cy + ch * 0.55)}Q${P(cx + cw, cy + ch)} ${P(cx + cw / 2, cy + ch)}Q${P(cx, cy + ch)} ${P(cx, cy + ch * 0.55)}Z`;
  const hx = cx + cw, hy = cy + ch * 0.18, hr = ch * 0.24, ht = hr * 0.42;
  const handle = `M${P(hx - 2, hy)}A${f(hr)} ${f(hr)} 0 1 1 ${P(hx - 2, hy + hr * 1.7)}V${f(hy + hr * 1.7 - ht)}A${f(hr - ht)} ${f(hr - ht)} 0 1 0 ${P(hx - 2, hy + ht)}Z`;
  const saucer = `M${P(0, cy + ch + h * 0.04)}H${f(w * 0.86)}Q${P(w * 0.8, h)} ${P(w * 0.43, h)}Q${P(w * 0.06, h)} ${P(0, cy + ch + h * 0.04)}Z`;
  return [cup + handle, saucer];
}
/** Three wavy steam lines (stroked look via thin ribbons). */
export function steamD(w: number, h: number): string {
  let d = '';
  const t = w * 0.07;
  for (let i = 0; i < 3; i++) {
    const x = w * (0.2 + i * 0.3);
    const pts: Pt[] = [];
    for (let j = 0; j <= 12; j++) { const yy = h - (j / 12) * h; pts.push([x + Math.sin((j / 12) * Math.PI * 2 + i) * w * 0.07, yy]); }
    d += `M${pts.map((p) => P(p[0] - t / 2, p[1])).join('L')}L${pts.slice().reverse().map((p) => P(p[0] + t / 2, p[1])).join('L')}Z`;
  }
  return d;
}
/** Food truck facing left: [body, wheels, window (serving hatch), awning stripes]. */
export function foodTruckD(w: number, h: number): [string, string, string, string] {
  const by = h * 0.82, wr = h * 0.12;
  const body = `M${P(w * 0.02, h * 0.42)}L${P(w * 0.12, h * 0.2)}H${f(w * 0.26)}V${f(h * 0.12)}Q${P(w * 0.26, h * 0.06)} ${P(w * 0.32, h * 0.06)}H${f(w * 0.94)}Q${P(w, h * 0.06)} ${P(w, h * 0.12)}V${f(by)}H${f(w * 0.02)}Z`;
  const wheels = circ(w * 0.18, by, wr) + circHole(w * 0.18, by, wr * 0.45) + circ(w * 0.8, by, wr) + circHole(w * 0.8, by, wr * 0.45);
  const win = rr(w * 0.34, h * 0.24, w * 0.52, h * 0.32, h * 0.02) + poly([[w * 0.05, h * 0.42], [w * 0.13, h * 0.25], [w * 0.22, h * 0.25], [w * 0.22, h * 0.42]]);
  let aw = '';
  const n = 7, sw = (w * 0.58) / n;
  for (let i = 0; i < n; i += 2) aw += `M${P(w * 0.31 + i * sw, h * 0.16)}H${f(w * 0.31 + (i + 1) * sw)}V${f(h * 0.25)}Q${P(w * 0.31 + (i + 0.5) * sw, h * 0.3)} ${P(w * 0.31 + i * sw, h * 0.25)}Z`;
  return [body, wheels, win, aw];
}
/** Paw print. */
export function pawD(w: number, h: number): string {
  const pad = `M${P(w * 0.5, h * 0.42)}C${P(w * 0.78, h * 0.42)} ${P(w * 0.9, h * 0.88)} ${P(w * 0.72, h * 0.96)}C${P(w * 0.6, h)} ${P(w * 0.56, h * 0.9)} ${P(w * 0.5, h * 0.9)}C${P(w * 0.44, h * 0.9)} ${P(w * 0.4, h)} ${P(w * 0.28, h * 0.96)}C${P(w * 0.1, h * 0.88)} ${P(w * 0.22, h * 0.42)} ${P(w * 0.5, h * 0.42)}Z`;
  const toe = (cx: number, cy: number, rx: number, ry: number) => `M${P(cx - rx, cy)}a${f(rx)} ${f(ry)} 0 1 0 ${f(2 * rx)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-2 * rx)} 0Z`;
  return pad + toe(w * 0.12, h * 0.36, w * 0.1, h * 0.13) + toe(w * 0.33, h * 0.14, w * 0.1, h * 0.14) + toe(w * 0.67, h * 0.14, w * 0.1, h * 0.14) + toe(w * 0.88, h * 0.36, w * 0.1, h * 0.13);
}
/** Hanging door sign: nail + V-string + rounded board. Returns [string, board, nail]. */
export function hangSignD(w: number, h: number, boardTop: number, t: number): [string, string, string] {
  const nx = w / 2, ny = t * 2.2;
  const s = (x0: number, y0: number, x1: number, y1: number) => { const a = Math.atan2(y1 - y0, x1 - x0), nx2 = -Math.sin(a) * t / 2, ny2 = Math.cos(a) * t / 2; return poly([[x0 + nx2, y0 + ny2], [x1 + nx2, y1 + ny2], [x1 - nx2, y1 - ny2], [x0 - nx2, y0 - ny2]]); };
  const str = s(nx, ny, w * 0.22, boardTop + t) + s(nx, ny, w * 0.78, boardTop + t);
  const board = rr(0, boardTop, w, h - boardTop, Math.min(w, h - boardTop) * 0.08) + circHole(w * 0.22, boardTop + t * 2.6, t * 0.9) + circHole(w * 0.78, boardTop + t * 2.6, t * 0.9);
  return [str, board, circ(nx, ny, t * 1.6)];
}
/** Barber pole stripes (diagonal bands) inside w x h. */
export function poleD(w: number, h: number, step: number): string {
  let d = '';
  for (let y = -w; y < h + w; y += step) d += poly(([[0, y], [w, y - w * 0.6], [w, y - w * 0.6 + step / 2], [0, y + step / 2]] as Pt[]).map(([x, yy]): Pt => [x, Math.max(0, Math.min(h, yy))]));
  return d;
}
/** Wi-fi arcs (3 arcs + dot), centred bottom. */
export function wifiD(w: number, h: number): string {
  const cx = w / 2, cy = h * 0.92, t = w * 0.075;
  let d = circ(cx, cy - t * 0.2, t * 0.9);
  for (let i = 1; i <= 3; i++) {
    const R = (w / 2) * (i / 3), r = R - t, a = Math.PI * 0.27;
    const p = (rad: number, s: number): string => P(cx + Math.sin(s * a) * rad, cy - Math.cos(a) * rad);
    d += `M${p(R, -1)}A${f(R)} ${f(R)} 0 0 1 ${p(R, 1)}L${p(r, 1)}A${f(r)} ${f(r)} 0 0 0 ${p(r, -1)}Z`;
  }
  return d;
}
/** Hotel key tag (rounded with a hole near the top). */
export const keyTagD = (w: number, h: number) => `M${P(w * 0.2, 0)}H${f(w * 0.8)}L${P(w, h * 0.18)}V${f(h - w * 0.5)}A${f(w / 2)} ${f(w / 2)} 0 0 1 ${P(0, h - w * 0.5)}V${f(h * 0.18)}Z` + circHole(w / 2, h * 0.14, w * 0.11);
/** Soap bubbles: a few rings. */
export function bubblesD(w: number, h: number, r: () => number, n = 7): string {
  let d = '';
  for (let i = 0; i < n; i++) { const R = Math.min(w, h) * (0.06 + r() * 0.12), x = R + r() * (w - 2 * R), y = R + r() * (h - 2 * R); d += circ(x, y, R) + circHole(x, y, R * 0.86) + circ(x - R * 0.4, y - R * 0.4, R * 0.12); }
  return d;
}
/** Fork (left) and knife (right) silhouettes in their own boxes: [fork, knife] for a w x h box each. */
export function forkD(w: number, h: number): string {
  const tine = w * 0.14, gap = (w - 4 * tine) / 3;
  let d = '';
  for (let i = 0; i < 4; i++) d += rr(i * (tine + gap), 0, tine, h * 0.3, tine / 2);
  d += `M0 ${f(h * 0.26)}H${f(w)}V${f(h * 0.34)}Q${P(w, h * 0.42)} ${P(w * 0.62, h * 0.44)}V${f(h - w * 0.2)}Q${P(w * 0.62, h)} ${P(w / 2, h)}Q${P(w * 0.38, h)} ${P(w * 0.38, h - w * 0.2)}V${f(h * 0.44)}Q${P(0, h * 0.42)} ${P(0, h * 0.34)}Z`;
  return d;
}
export function knifeD(w: number, h: number): string {
  return `M${P(w * 0.25, 0)}Q${P(w, h * 0.12)} ${P(w * 0.86, h * 0.52)}H${f(w * 0.62)}V${f(h - w * 0.2)}Q${P(w * 0.62, h)} ${P(w * 0.45, h)}Q${P(w * 0.28, h)} ${P(w * 0.28, h - w * 0.2)}V${f(h * 0.52)}H${f(w * 0.1)}Q${P(w * 0.05, h * 0.2)} ${P(w * 0.25, 0)}Z`;
}
/** Scalloped strip (bottom edge of an awning/doily) w x h. */
export function scallopEdgeD(w: number, h: number, n: number): string {
  const s = w / n;
  let d = `M0 0H${f(w)}V${f(h * 0.4)}`;
  for (let i = n - 1; i >= 0; i--) d += `A${f(s / 2)} ${f(h * 0.6)} 0 0 1 ${P(i * s, h * 0.4)}`;
  return d + 'Z';
}
/** Continuous wavy route through points (ribbon of thickness t, dashed when dash > 0). */
export function routeD(pts: Pt[], t: number, dash = 0): string {
  // densify with a Catmull-Rom spline
  const dense: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!, p1 = pts[i]!, p2 = pts[i + 1]!, p3 = pts[Math.min(pts.length - 1, i + 2)]!;
    for (let s = 0; s < 1; s += 0.04) {
      const s2 = s * s, s3 = s2 * s;
      dense.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * s + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * s2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * s3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * s + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * s2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * s3),
      ]);
    }
  }
  dense.push(pts[pts.length - 1]!);
  let d = '', acc = 0, on = true;
  for (let i = 0; i < dense.length - 1; i++) {
    const [x0, y0] = dense[i]!, [x1, y1] = dense[i + 1]!;
    const L = Math.hypot(x1 - x0, y1 - y0);
    acc += L;
    if (dash > 0 && acc > dash) { acc = 0; on = !on; }
    if (!on) continue;
    const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * t / 2, ny = Math.cos(a) * t / 2, ex = Math.cos(a) * t * 0.3, ey = Math.sin(a) * t * 0.3;
    d += poly([[x0 + nx - ex, y0 + ny - ey], [x1 + nx + ex, y1 + ny + ey], [x1 - nx + ex, y1 - ny + ey], [x0 - nx - ex, y0 - ny - ey]]);
  }
  return d;
}
/** Calendar page: binder rings + page with header band. Returns [page, band, rings]. */
export function calPageD(w: number, h: number): [string, string, string] {
  const r = w * 0.06, top = h * 0.08;
  const page = rr(0, top, w, h - top, w * 0.06);
  const band = `M${P(0, top + w * 0.06)}Q${P(0, top)} ${P(w * 0.06, top)}H${f(w * 0.94)}Q${P(w, top)} ${P(w, top + w * 0.06)}V${f(top + h * 0.26)}H0Z`;
  const rings = rr(w * 0.25 - r / 2, 0, r, top * 2.2, r / 2) + rr(w * 0.75 - r / 2, 0, r, top * 2.2, r / 2);
  return [page, band, rings];
}
/** Simple loaf / bun dome (bakery): dome with 3 score marks cut out. */
export function loafD(w: number, h: number): string {
  let d = `M0 ${f(h)}V${f(h * 0.55)}Q${P(0, 0)} ${P(w / 2, 0)}Q${P(w, 0)} ${P(w, h * 0.55)}V${f(h)}Z`;
  for (let i = 0; i < 3; i++) { const x = w * (0.28 + i * 0.22); d += poly([[x, h * 0.22], [x - w * 0.05, h * 0.5], [x - w * 0.02, h * 0.52], [x + w * 0.03, h * 0.24]].reverse() as Pt[]); }
  return d;
}
/** Mountain ridge line with sun disc (tours). */
export function ridgeD(w: number, h: number): string {
  return poly([[0, h], [0, h * 0.62], [w * 0.18, h * 0.3], [w * 0.3, h * 0.48], [w * 0.47, h * 0.08], [w * 0.62, h * 0.4], [w * 0.74, h * 0.26], [w, h * 0.6], [w, h]]);
}
/** Leaf sprig along a horizontal stem (decor divider). */
export function sprigD(w: number, h: number, n = 5): string {
  let d = poly([[0, h / 2 - h * 0.03], [w, h / 2 - h * 0.01], [w, h / 2 + h * 0.01], [0, h / 2 + h * 0.03]]);
  for (let i = 0; i < n; i++) {
    const x = w * (0.12 + (i / n) * 0.8), up = i % 2 === 0, L = w * 0.12, y = h / 2;
    const tipY = up ? y - h * 0.48 : y + h * 0.48;
    d += `M${P(x, y)}Q${P(x + L * 0.1, tipY)} ${P(x + L, tipY)}Q${P(x + L * 0.6, y)} ${P(x, y)}Z`;
  }
  return d;
}

/* ---------------- building blocks ---------------- */
/** Contact/detail line (max n icon rows), centred or left, auto-shrinking width. */
export function details(c: Ctx, k: Copy, o: { x0: number; x1: number; y: number; size: number; color: string; iconColor: string; center?: boolean; max?: number }): Obj[] {
  const rows = detailRows(k, o.max ?? 3);
  if (!rows.length) return [];
  return iconRow(c, rows, { y: o.y, x0: o.x0, x1: o.x1, size: o.size, color: o.color, iconColor: o.iconColor, center: o.center ?? true, gap: o.size * 1.4 });
}
/** Section label with short rules on both sides (centred). */
export function ruledLabel(c: Ctx, s: string, cx: number, y: number, w: number, size: number, color: string, rule: string): Obj[] {
  const t = c.text(s, { x: cx - w / 2, y, w, size, role: 'label', name: 'Section', color, align: 'center', maxLines: 1 });
  c.hug(t, 0);
  const g = size * 0.8, rw = Math.min(size * 4, (w - t.w) / 2 - g);
  const out: Obj[] = [t];
  if (rw > size) {
    const ly = y + t.h / 2;
    out.push(c.rect(t.x - g - rw, ly - size * 0.04, rw, Math.max(1.5, size * 0.08), rule, 'Rule left'));
    out.push(c.rect(t.x + t.w + g, ly - size * 0.04, rw, Math.max(1.5, size * 0.08), rule, 'Rule right'));
  }
  return out;
}
/** One "name ..... price" row with optional note under it. Returns objs + height. */
export function leaderRow(c: Ctx, x: number, y: number, w: number, name: string, price: string | undefined, note: string | undefined, o: { size: number; ink: string; muted: string; price?: string; dots?: string; noteSize?: number; nameRole?: 'head' | 'body' | 'label'; weight?: number }): { objs: Obj[]; h: number } {
  const out: Obj[] = [];
  const pt = price ? c.hug(c.text(price, { x: x + w * 0.62, y, w: w * 0.38, size: o.size, role: 'num', name: 'Price', color: o.price ?? o.ink, align: 'right', maxLines: 1 })) : undefined;
  const nt = c.text(name, { x, y, w: (pt ? pt.x - x - 2 * c.u : w), size: o.size, role: o.nameRole ?? 'head', ...(o.weight ? { weight: o.weight } : {}), name: 'Item', color: o.ink, maxLines: 1 });
  c.hug(nt);
  out.push(nt);
  if (pt) {
    out.push(pt);
    const lx = nt.x + nt.w + c.u, lw = pt.x - lx - c.u;
    if (lw > 2 * c.u && o.dots) out.push(c.path(lx, y + nt.h * 0.7, lw, Math.max(2, o.size * 0.12), B.dotsD(lw, Math.max(2, o.size * 0.12), o.size * 0.35, o.size * 0.05, false), o.dots, 'Leader'));
  }
  let h = Math.max(nt.h, pt?.h ?? 0);
  if (note) {
    const t = c.text(note, { x, y: y + h + o.size * 0.08, w: w * 0.86, size: o.noteSize ?? o.size * 0.72, name: 'Item note', color: o.muted, maxLines: 2 });
    out.push(t);
    h = t.y + t.h - y;
  }
  return { objs: out, h };
}
/** Draws a menu/price section list into [x, x+w] × [y0, y1] with fitStack. items: "# Section" or "Name|price|note". */
export function sectionList(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, o: { size: number; ink: string; muted: string; accent: string; dots?: string; cols?: number; colGap?: number; sectionStyle?: 'label' | 'ruled' | 'head'; anchor?: 'top' | 'middle'; price?: string; rowGap?: number }) {
  const items = k.items ?? [];
  const cols = o.cols ?? 1, cg = o.colGap ?? 5 * c.u;
  const cw = (w - (cols - 1) * cg) / cols;
  // split into columns at section boundaries, balancing row counts
  const groups: string[][] = [];
  for (const it of items) { if (it.startsWith('#') || !groups.length) groups.push([]); groups[groups.length - 1]!.push(it); }
  const colOf: string[][] = Array.from({ length: cols }, () => []);
  const total = items.length;
  let ci = 0, n = 0;
  for (const g of groups) { if (ci < cols - 1 && n > 0 && n + g.length / 2 > (total / cols) * (ci + 1)) ci++; colOf[ci]!.push(...g); n += g.length; }
  return c.fitStack((s) => {
    const out: Obj[] = [];
    colOf.forEach((col, i) => {
      const cx = x + i * (cw + cg);
      let y = 0;
      for (const it of col) {
        if (it.startsWith('#')) {
          if (y) y += o.size * 0.9 * s;
          const name = it.slice(1).trim();
          if (o.sectionStyle === 'ruled') { const g = ruledLabel(c, name, cx + cw / 2, y, cw, o.size * 0.82, o.accent, o.accent); out.push(...g); y = Math.max(...g.map((q) => q.y + q.h)); }
          else { const t = c.text(name, { x: cx, y, w: cw, size: o.sectionStyle === 'head' ? o.size * 1.35 * s : o.size * 0.82, role: o.sectionStyle === 'head' ? 'head' : 'label', name: 'Section', color: o.accent, maxLines: 1 }); out.push(t); y = t.y + t.h; }
          y += o.size * 0.55 * s;
          continue;
        }
        const [nm, pr, note] = B.parts(it);
        const r = leaderRow(c, cx, y, cw, nm ?? '', pr, note, { size: o.size * s, ink: o.ink, muted: o.muted, ...(o.dots ? { dots: o.dots } : {}), ...(o.price ? { price: o.price } : {}) });
        out.push(...r.objs);
        y += r.h + (o.rowGap ?? 0.75) * o.size * s;
      }
    });
    return [out];
  }, { y0, y1, gap: () => 0, anchor: o.anchor ?? 'top' });
}
/** Text helper with common defaults. */
export function tx(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, o: { role?: 'head' | 'body' | 'label' | 'script' | 'num'; align?: 'left' | 'center' | 'right'; lines?: number; name?: string; weight?: number; lineH?: number; italic?: boolean; ls?: number; extra?: Partial<TextObj> } = {}): TextObj | null {
  if (!s) return null;
  return c.text(s, { x, y, w, size, role: o.role ?? 'body', name: o.name ?? 'Text', color, align: o.align ?? 'left', ...(o.lines ? { maxLines: o.lines } : {}), ...(o.weight ? { weight: o.weight } : {}), ...(o.lineH ? { lineH: o.lineH } : {}), ...(o.italic ? { italic: true } : {}), ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.extra ? { extra: o.extra } : {}) });
}
