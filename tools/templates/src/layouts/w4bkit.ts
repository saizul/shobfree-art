/** W4-B helpers for the w4b* layouts (commerce & lifestyle). NOT a layout module: never spread into LAYOUTS. */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha, contrast } from '../color.ts';
import { pill } from './common.ts';

type Pt = [number, number];
const f = (v: number) => (Math.round(v * 10) / 10).toString();
const P = (x: number, y: number) => `${f(x)} ${f(y)}`;
export const poly = (pts: Pt[]) => `M${pts.map((p) => P(p[0], p[1])).join('L')}Z`;
export const circ = (cx: number, cy: number, r: number) => `M${P(cx - r, cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
export const circHole = (cx: number, cy: number, r: number) => `M${P(cx - r, cy)}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`;
export const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${P(x + r, y)}H${f(x + w - r)}Q${P(x + w, y)} ${P(x + w, y + r)}V${f(y + h - r)}Q${P(x + w, y + h)} ${P(x + w - r, y + h)}H${f(x + r)}Q${P(x, y + h)} ${P(x, y + h - r)}V${f(y + r)}Q${P(x, y)} ${P(x + r, y)}Z`;
export const dk = (c: string, t = 0.2) => mix(c, '#000000', t);
export const lt = (c: string, t = 0.2) => mix(c, '#ffffff', t);
export const parts = (s?: string) => (s ?? '').split('|').map((x) => x.trim());
export const rows = (k: Copy) => (k.items ?? []).map(parts);
export const vc = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };
export const tall = (c: Ctx) => c.H > c.W * 1.15;
export const wide = (c: Ctx) => c.W > c.H * 1.25;
/** Pick the readable one of two colours on a background. */
export const onBg = (bg: string, a: string, b: string) => (contrast(a, bg) >= contrast(b, bg) ? a : b);

/* ---------------- art ---------------- */
/** Receipt / torn edge: rectangle with zigzag bottom (and optionally top). */
export function receiptD(w: number, h: number, tooth: number, top = false): string {
  const n = Math.max(4, Math.round(w / tooth));
  const s = w / n, a = s * 0.55;
  let d = `M0 ${f(top ? a : 0)}`;
  if (top) for (let i = 0; i < n; i++) d += `L${P(i * s + s / 2, 0)}L${P((i + 1) * s, a)}`;
  else d += `L${P(w, 0)}`;
  d += `L${P(w, h - a)}`;
  for (let i = n - 1; i >= 0; i--) d += `L${P(i * s + s / 2, h)}L${P(i * s, h - a)}`;
  return d + 'Z';
}
/** Hanging price tag (pointed top) with a punched hole. */
export function hangTagD(w: number, h: number): string {
  const n = w * 0.32, r = w * 0.09;
  return `M${P(w / 2, 0)}L${P(w, n)}L${P(w, h - w * 0.08)}Q${P(w, h)} ${P(w - w * 0.08, h)}L${P(w * 0.08, h)}Q${P(0, h)} ${P(0, h - w * 0.08)}L${P(0, n)}Z` + circHole(w / 2, n * 0.72, r);
}
/** Gift tag: rectangle with clipped top corners and a hole. */
export function giftTagD(w: number, h: number, cut: number, hole: number, holeY: number): string {
  return poly([[cut, 0], [w - cut, 0], [w, cut], [w, h], [0, h], [0, cut]]) + circHole(w / 2, holeY, hole);
}
/** Ticket with semicircle notches on both sides at y = notchY. */
export function ticketD(w: number, h: number, r: number, notchX: number): string {
  return `M0 0H${f(notchX - r)}A${f(r)} ${f(r)} 0 0 0 ${f(notchX + r)} 0H${f(w)}V${f(h)}H${f(notchX + r)}A${f(r)} ${f(r)} 0 0 0 ${f(notchX - r)} ${f(h)}H0Z`;
}
/** Horizontal ticket notches (left and right edge) at y. */
export function ticketHD(w: number, h: number, r: number, notchY: number): string {
  return `M0 0H${f(w)}V${f(notchY - r)}A${f(r)} ${f(r)} 0 0 0 ${f(w)} ${f(notchY + r)}V${f(h)}H0V${f(notchY + r)}A${f(r)} ${f(r)} 0 0 0 0 ${f(notchY - r)}Z`;
}
/** Star polygon. */
export function starD(w: number, h: number, n = 5, inner = 0.45): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / n, R = i % 2 ? inner : 1;
    pts.push([w / 2 + Math.cos(a) * (w / 2) * R, h / 2 + Math.sin(a) * (h / 2) * R]);
  }
  return poly(pts);
}
/** Row of n stars (s each, gap g). */
export const starsD = (n: number, s: number, g: number) => Array.from({ length: n }, (_, i) => shiftD(starD(s, s), i * (s + g), 0)).join('');
/** Burst seal (n spikes). */
export function sealD(w: number, h: number, n = 24, inner = 0.88): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i * Math.PI) / n, R = i % 2 ? inner : 1;
    pts.push([w / 2 + Math.cos(a) * (w / 2) * R, h / 2 + Math.sin(a) * (h / 2) * R]);
  }
  return poly(pts);
}
/** Arch (flat bottom, round top). */
export const archD = (w: number, h: number) => `M0 ${f(h)}V${f(w / 2)}A${f(w / 2)} ${f(w / 2)} 0 0 1 ${f(w)} ${f(w / 2)}V${f(h)}Z`;
export const ARCH = 'M0 1V.5A.5 .5 0 0 1 1 .5V1Z';
/** Unit-space arch mask scaled to the box aspect (keeps a round top). */
export const archMask = (w: number, h: number) => { const k = Math.min(0.5, (w / h) * 0.5); return `M0 1V${f2(k)}C0 ${f2(k * 0.45)} .22 0 .5 0C.78 0 1 ${f2(k * 0.45)} 1 ${f2(k)}V1Z`; };
const f2 = (v: number) => (Math.round(v * 1000) / 1000).toString();
/** Pill-shaped (stadium) unit mask. */
export const PILL_V = 'M0 .25C0 .11 .22 0 .5 0C.78 0 1 .11 1 .25V.75C1 .89 .78 1 .5 1C.22 1 0 .89 0 .75Z';
/** Simple bar chart bars (heights 0..1). */
export function barsD(w: number, h: number, vals: number[], gap = 0.35, r = 0): string {
  const n = vals.length, bw = w / (n + (n - 1) * gap);
  return vals.map((v, i) => { const bh = Math.max(2, h * v), x = i * bw * (1 + gap); return r ? rr(x, h - bh, bw, bh, Math.min(r, bw / 2, bh / 2)) : poly([[x, h - bh], [x + bw, h - bh], [x + bw, h], [x, h]]); }).join('');
}
/** Rising line (polyline stroke as filled ribbon). */
export function lineChartD(w: number, h: number, vals: number[], t: number): string {
  const pts = vals.map((v, i): Pt => [(i / (vals.length - 1)) * w, h - v * h]);
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]!, [x1, y1] = pts[i + 1]!;
    const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * t / 2, ny = Math.cos(a) * t / 2;
    d += poly([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]) + circ(x1, y1, t * 0.9);
  }
  return d + circ(pts[0]![0], pts[0]![1], t * 0.9);
}
/** Donut sector ring from a0 to a1 (radians, 0 = top, clockwise). */
export function donutD(s: number, t: number, a0: number, a1: number): string {
  const R = s / 2, r = R - t, cx = R, cy = R;
  const pt = (rad: number, a: number): Pt => [cx + Math.sin(a) * rad, cy - Math.cos(a) * rad];
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1), [x2, y2] = pt(r, a1), [x3, y3] = pt(r, a0);
  return `M${P(x0, y0)}A${f(R)} ${f(R)} 0 ${large} 1 ${P(x1, y1)}L${P(x2, y2)}A${f(r)} ${f(r)} 0 ${large} 0 ${P(x3, y3)}Z`;
}
/** Translate absolute path data. */
export function shiftD(d: string, dx: number, dy: number): string {
  return d.replace(/([MLQCAHVZ])([^MLQCAHVZ]*)/gi, (_m, cmd: string, args: string) => {
    const n = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : [];
    if (cmd === 'H') return `H${f(n[0]! + dx)}`;
    if (cmd === 'V') return `V${f(n[0]! + dy)}`;
    if (cmd === 'A') return `A${n.slice(0, 5).join(' ')} ${f(n[5]! + dx)} ${f(n[6]! + dy)}`;
    if (cmd === cmd.toLowerCase()) return cmd + args;
    return cmd + n.map((v, i) => f(v + (i % 2 ? dy : dx))).join(' ');
  });
}
/** Dashed rectangle outline as many small rects (for cut lines). */
export function dashRectD(w: number, h: number, dash: number, gap: number, t: number): string {
  let d = '';
  for (let x = 0; x < w; x += dash + gap) { const l = Math.min(dash, w - x); d += poly([[x, 0], [x + l, 0], [x + l, t], [x, t]]) + poly([[x, h - t], [x + l, h - t], [x + l, h], [x, h]]); }
  for (let y = dash + gap; y < h - t; y += dash + gap) { const l = Math.min(dash, h - t - y); d += poly([[0, y], [t, y], [t, y + l], [0, y + l]]) + poly([[w - t, y], [w, y], [w, y + l], [w - t, y + l]]); }
  return d;
}
/** Dashed horizontal line as rects. */
export function dashLineD(w: number, t: number, dash: number, gap: number): string {
  let d = '';
  for (let x = 0; x < w; x += dash + gap) d += poly([[x, 0], [Math.min(x + dash, w), 0], [Math.min(x + dash, w), t], [x, t]]);
  return d;
}
/** Polka dots in a box. */
export function dotsD(w: number, h: number, step: number, r: number, offset = true): string {
  let d = '';
  let row = 0;
  for (let y = step / 2; y < h + r; y += step, row++) for (let x = (offset && row % 2 ? step : step / 2); x < w + r; x += step) if (x - r >= 0 && x + r <= w && y - r >= 0 && y + r <= h) d += circ(x, y, r);
  return d;
}
/** Diagonal stripes clipped to a box (parallelograms). */
export function diagStripesD(w: number, h: number, step: number, t: number): string {
  let d = '';
  for (let x = -h; x < w; x += step) {
    const pts: Pt[] = [[x, h], [x + t, h], [x + t + h, 0], [x + h, 0]];
    const cl = pts.map(([px, py]): Pt => [Math.min(Math.max(px, 0), w), py]);
    if (cl.some(([px], i) => px !== pts[i]![0]) && (x + t + h <= 0 || x >= w)) continue;
    d += poly(cl);
  }
  return d;
}
/** Sun / half circle with rays (rising sun art), flat bottom. */
export function risingSun(w: number, h: number, rays = 14): string {
  const cx = w / 2, cy = h, R = Math.min(w / 2, h) * 0.5;
  let d = `M${P(cx - R, cy)}A${f(R)} ${f(R)} 0 0 1 ${P(cx + R, cy)}Z`;
  for (let i = 0; i <= rays; i++) {
    const a = Math.PI + (i / rays) * Math.PI, a0 = a - 0.05, a1 = a + 0.05;
    const r0 = R * 1.18, r1 = Math.min(w / 2, h) * 0.98;
    d += poly([[cx + Math.cos(a0) * r0, cy + Math.sin(a0) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], [cx + Math.cos(a1) * r0, cy + Math.sin(a1) * r0]]);
  }
  return d;
}
/** Bottle silhouette (cosmetics): cap + shoulder + body. Returns [cap, body]. */
export function bottleD(w: number, h: number): [string, string] {
  const capW = w * 0.42, capH = h * 0.2, neckW = w * 0.3;
  const cap = rr((w - capW) / 2, 0, capW, capH, capW * 0.12);
  const top = capH + h * 0.02;
  const body = `M${P((w - neckW) / 2, top)}H${f((w + neckW) / 2)}V${f(top + h * 0.05)}Q${P(w, top + h * 0.06)} ${P(w, top + h * 0.2)}V${f(h - w * 0.12)}Q${P(w, h)} ${P(w - w * 0.12, h)}H${f(w * 0.12)}Q${P(0, h)} ${P(0, h - w * 0.12)}V${f(top + h * 0.2)}Q${P(0, top + h * 0.06)} ${P((w - neckW) / 2, top + h * 0.05)}Z`;
  return [cap, body];
}
/** Jar silhouette (cream): lid + body. */
export function jarD(w: number, h: number): [string, string] {
  const lidH = h * 0.32;
  return [rr(w * 0.04, 0, w * 0.92, lidH, w * 0.06), rr(0, lidH + h * 0.03, w, h - lidH - h * 0.03, w * 0.1)];
}
/** Lipstick silhouette: bullet + sleeve + base. */
export function lipstickD(w: number, h: number): [string, string] {
  const bw = w * 0.62, bx = (w - bw) / 2, bulletH = h * 0.32;
  const bullet = `M${P(bx, bulletH)}V${f(h * 0.12)}L${P(bx + bw, 0)}V${f(bulletH)}Z`;
  const sleeve = rr(bx - w * 0.04, bulletH, bw + w * 0.08, h * 0.2, w * 0.03) + rr(0, bulletH + h * 0.2 + h * 0.02, w, h - bulletH - h * 0.22, w * 0.08);
  return [bullet, sleeve];
}
/** Shopping bag silhouette (body + handle hole). */
export function bagD(w: number, h: number): string {
  const hy = h * 0.28, t = w * 0.07;
  const handle = `M${P(w * 0.3, hy)}V${f(hy * 0.55)}A${f(w * 0.2)} ${f(hy * 0.55)} 0 0 1 ${P(w * 0.7, hy * 0.55)}V${f(hy)}H${f(w * 0.7 - t)}V${f(hy * 0.55)}A${f(w * 0.2 - t)} ${f(hy * 0.55 - t)} 0 0 0 ${P(w * 0.3 + t, hy * 0.55)}V${f(hy)}Z`;
  return handle + poly([[w * 0.06, hy], [w * 0.94, hy], [w, h], [0, h]]);
}
/** Paper plane / swoosh (travel). */
export const planeD = (w: number, h: number) => poly([[0, h * 0.45], [w, 0], [w * 0.62, h], [w * 0.45, h * 0.62]]) + poly([[w * 0.45, h * 0.62], [w, 0], [w * 0.38, h * 0.92]]);
/** House block with a door notch (real estate art). */
export function houseD(w: number, h: number): string {
  return poly([[w / 2, 0], [w, h * 0.42], [w * 0.88, h * 0.42], [w * 0.88, h], [w * 0.12, h], [w * 0.12, h * 0.42], [0, h * 0.42]]) +
    poly([[w * 0.42, h], [w * 0.58, h], [w * 0.58, h * 0.66], [w * 0.42, h * 0.66]]);
}

/* ---------------- building blocks ---------------- */
/** Photo with a tinted backing (keeps the slot readable while the image loads). */
export function ph(c: Ctx, x: number, y: number, w: number, h: number, frame: string, hint?: string, extra: Partial<ShapeObj> = {}): Obj {
  const custom = frame.startsWith('M');
  const fr = custom ? 'none' : frame;
  const mask = custom ? { mask: { d: frame } } : {};
  const o = c.photo(x, y, w, h, fr, undefined, { ...mask, ...extra }, hint);
  const art = c.lastPhotoArt;
  if (custom) { (o as ShapeObj).mask = { d: frame }; if (art) art.mask = { d: frame }; }
  return o;
}

/** Row of n stars (rating). */
export function stars(c: Ctx, x: number, y: number, s: number, color: string, n = 5, align: 'left' | 'center' = 'left'): Obj {
  const g = s * 0.3, w = n * s + (n - 1) * g;
  return c.path(align === 'center' ? x - w / 2 : x, y, w, s, starsD(n, s, g), color, 'Rating stars');
}

/** Circle price sticker: small label, big price, optional struck old price. */
export function priceBadge(c: Ctx, cx: number, cy: number, r: number, o: { price: string; label?: string; old?: string; bg: string; fg: string; seal?: boolean; rot?: number }): Obj[] {
  const out: Obj[] = [];
  out.push(o.seal ? c.path(cx - r, cy - r, 2 * r, 2 * r, sealD(2 * r, 2 * r, 22, 0.9), o.bg, 'Price badge', { rot: o.rot ?? 0 }) : c.circle(cx, cy, r, o.bg, 'Price badge'));
  const res = c.fitStack((s) => [
    o.label ? c.text(o.label, { x: cx - r * 0.72, y: 0, w: r * 1.44, size: Math.max(r * 0.19, c.minFont), role: 'label', name: 'Badge label', color: o.fg, align: 'center', maxLines: 1 }) : null,
    c.text(o.price, { x: cx - r * 0.8, y: 0, w: r * 1.6, size: r * 0.5 * s, role: 'num', name: 'Price', color: o.fg, align: 'center', maxLines: 2, lineH: 0.95 }),
    o.old ? c.text(o.old, { x: cx - r * 0.7, y: 0, w: r * 1.4, size: Math.max(r * 0.2, c.minFont), name: 'Old price', color: o.fg, align: 'center', maxLines: 1, extra: { strike: true } }) : null,
  ], { y0: cy - r * 0.72, y1: cy + r * 0.72, gap: () => r * 0.06, anchor: 'middle' });
  void res;
  return out;
}

/** Brand wordmark: small square/circle mark + name. */
export function brand(c: Ctx, name: string | undefined, x: number, y: number, size: number, color: string, markColor: string, align: 'left' | 'center' | 'right' = 'left', maxW = c.W * 0.5, shape: 'circle' | 'diamond' | 'bar' = 'circle'): Obj[] {
  if (!name) return [];
  const t = c.text(name, { x: 0, y, w: maxW, size, role: 'label', name: 'Brand', color, maxLines: 1 });
  c.hug(t);
  const s = size * 0.9, gap = size * 0.55, tw = s + gap + t.w;
  const x0 = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
  const my = y + (t.h - s) / 2;
  const m = shape === 'circle' ? c.circle(x0 + s / 2, my + s / 2, s / 2, markColor, 'Brand mark')
    : shape === 'diamond' ? c.path(x0, my, s, s, poly([[s / 2, 0], [s, s / 2], [s / 2, s], [0, s / 2]]), markColor, 'Brand mark')
      : c.rect(x0, my, s * 0.35, s, markColor, 'Brand mark');
  t.x = Math.round((x0 + s + gap) * 100) / 100;
  return [m, t];
}

/** CTA pill helper with anchor. */
export function cta(c: Ctx, s: string | undefined, x: number, y: number, size: number, bg: string, fg: string, anchor: 'left' | 'center' | 'right' = 'left', stroke?: string): Obj[] {
  if (!s) return [];
  return pill(c, s, { x, y, size, bg, color: fg, anchor, name: 'Call to action', ...(stroke ? { stroke } : {}) });
}

/** Soft shadow preset. */
export const soft = (c: Ctx, a = 0.16, y = 0.8, blur = 3) => shadow(withAlpha('#000000', a), 0, y * c.u, blur * c.u);
export const vgrad = (a: string, b: string) => lin(180, a, b);

/** Fitted text block helper: returns fitStack result. */
export interface Line { s: string | undefined; size: number; role?: 'head' | 'body' | 'label' | 'script' | 'num'; color: string; lines?: number; name: string; weight?: number; lineH?: number; italic?: boolean; strike?: boolean; ls?: number }
export function lines(c: Ctx, x: number, w: number, y0: number, y1: number, ls: (Line | null | false | undefined)[], o: { align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom'; gap?: number; extra?: (s: number) => (Obj | Obj[] | null)[] } = {}) {
  const u = c.u;
  return c.fitStack((k) => {
    const out: (Obj | Obj[] | null)[] = [];
    for (const l of ls) {
      if (!l || !l.s) continue;
      out.push(c.text(l.s, { x, y: 0, w, size: l.size * (l.role === 'label' ? 1 : k), role: l.role ?? 'body', name: l.name, color: l.color, align: o.align ?? 'left', ...(l.lines ? { maxLines: l.lines } : {}), ...(l.weight ? { weight: l.weight } : {}), ...(l.lineH ? { lineH: l.lineH } : {}), ...(l.italic ? { italic: true } : {}), ...(l.ls !== undefined ? { ls: l.ls } : {}), ...(l.strike ? { extra: { strike: true } } : {}) }));
    }
    if (o.extra) out.push(...o.extra(k));
    return out;
  }, { y0, y1, gap: (k) => (o.gap ?? 2 * u) * k, anchor: o.anchor ?? 'top' });
}
