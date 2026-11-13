/**
 * W5-T helpers (NOT a layout module, never spread into LAYOUTS): page theme, title/footers, real 2027 calendar maths
 * and an original month-grid renderer (5 cell styles, undated mode), checkboxes / write-on lines, donut + waffle art.
 * Re-uses W5-H / W4-M / W4-A helpers read-only. All geometry is original.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { th, T, vs, box, outline, hr, vr, arrow, on, lab, sp, pick, mix, withAlpha, contrast, read, onColor, frame, vmid, bot, type Th } from './w5h-kit.ts';
import { pp, hole, ellPts, rrect, checkD, crossD, type Pt } from './w4a-kit.ts';
import { hintOf } from './w4m-kit.ts';

export { th, T, vs, box, outline, hr, vr, arrow, on, lab, sp, pick, mix, withAlpha, contrast, read, onColor, frame, vmid, bot, pp, hole, ellPts, rrect, checkD, crossD, hintOf };
export type { Th, Pt };

export const r2 = (v: number) => Math.round(v * 100) / 100;
export const items = (k: Copy) => (k.items ?? []).map((s) => sp(s));

/* ---------------- calendar maths (proleptic Gregorian via Date.UTC) ---------------- */
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
export const firstDow = (y: number, m: number) => new Date(Date.UTC(y, m, 1)).getUTCDay();
export const wdName = (d: number, fmt: 'full' | '3' | '2' | '1') => (fmt === 'full' ? WD[d]! : fmt === '3' ? WD[d]!.slice(0, 3) : fmt === '2' ? WD[d]!.slice(0, 2) : WD[d]!.slice(0, 1));

export interface GridO {
  x: number; y: number; w: number; h: number;
  /** undefined = undated (blank boxes) */ year?: number; month: number;
  start: 0 | 1; num: number; wd: number; ink: string; mut: string; acc: string;
  style: 'plain' | 'boxes' | 'lines' | 'dots' | 'chips';
  fill?: string; line?: string; wdFmt?: 'full' | '3' | '2' | '1'; rows?: number; weekend?: boolean; wdColor?: string; wdBand?: string; numAlign?: 'left' | 'center' | 'right';
  /** page colour under the grid (contrast) */ bg?: string;
  /** day-number => highlight */ marks?: number[]; markFill?: string; markInk?: string;
}
/** Month grid. Returns bottom y. */
export function monthGrid(c: Ctx, o: GridO): number {
  const u = c.u, cw = o.w / 7;
  const wdH = o.wd * 2.1;
  if (o.wdBand) box(c, o.x, o.y, o.w, wdH, o.wdBand, 'Weekday band', Math.min(wdH / 2, u));
  for (let i = 0; i < 7; i++) {
    const d = (o.start + i) % 7;
    const we = o.weekend !== false && (d === 0 || d === 6);
    const wbg = o.wdBand ?? o.bg ?? c.pal.bg;
    const t = T(c, wdName(d, o.wdFmt ?? '3'), o.x + i * cw, o.y, cw, o.wd, read(o.wdColor ?? (we ? o.acc : o.mut), wbg, 4.6), { name: 'Weekday', face: { ...th(c, {}).lf }, align: 'center', lines: 1 });
    vmid(t, o.y + wdH / 2);
  }
  const gy = o.y + wdH + o.wd * 0.4;
  const first = o.year === undefined ? 0 : (firstDow(o.year, o.month) - o.start + 7) % 7;
  const n = o.year === undefined ? 0 : daysIn(o.year, o.month);
  const rows = o.rows ?? (o.year === undefined ? 5 : Math.ceil((first + n) / 7));
  const rh = (o.y + o.h - gy) / rows;
  const sw = Math.max(2, 0.1 * u);
  const line = o.line ?? mix(o.ink, c.pal.bg, 0.8);
  if (o.style === 'lines') for (let r = 0; r <= rows; r++) hr(c, o.x, gy + r * rh, o.w, line, sw, 'Grid line');
  if (o.style === 'lines') for (let i = 1; i < 7; i++) vr(c, o.x + i * cw, gy, rows * rh, line, sw, 'Grid line');
  const cells = o.year === undefined ? rows * 7 : n;
  for (let d = 1; d <= cells; d++) {
    const idx = first + d - 1, col = idx % 7, row = Math.floor(idx / 7);
    const dow = (o.start + col) % 7, we = o.weekend !== false && (dow === 0 || dow === 6);
    const cx = o.x + col * cw, cy = gy + row * rh;
    const mark = o.marks?.includes(d);
    const p = Math.min(cw, rh) * 0.06;
    if (o.style === 'boxes') box(c, cx + p, cy + p, cw - 2 * p, rh - 2 * p, mark ? o.markFill ?? o.acc : o.fill ?? mix(c.pal.deco, '#ffffff', 0.3), 'Day cell', Math.min(cw, rh) * 0.1, o.line ? { stroke: { c: o.line, w: sw } } : {});
    if (o.style === 'chips' && (we || mark)) box(c, cx + p, cy + p, cw - 2 * p, rh - 2 * p, mark ? o.markFill ?? o.acc : o.fill ?? mix(c.pal.deco, '#ffffff', 0.2), 'Weekend cell', Math.min(cw, rh) * 0.5);
    if (o.style === 'dots' && mark) c.circle(cx + cw / 2, cy + rh / 2, Math.min(cw, rh) * 0.4, o.markFill ?? o.acc, 'Marked day');
    if (o.year === undefined) {
      if (o.style !== 'lines' && o.style !== 'boxes') c.circle(cx + cw / 2, cy + rh / 2, Math.min(cw, rh) * 0.06, o.mut, 'Day dot');
      if (o.style === 'boxes' || o.style === 'lines') {
        const s = Math.min(cw, rh) * 0.24;
        c.rect(cx + p * 2.2, cy + p * 2.2, s, s, { t: 'none' }, 'Date box', { radius: s * 0.25, stroke: { c: o.mut, w: sw } });
      }
      continue;
    }
    const big = o.style === 'boxes' || o.style === 'lines';
    const cellBg = mark ? o.markFill ?? o.acc : o.style === 'boxes' ? o.fill ?? mix(c.pal.deco, '#ffffff', 0.3) : o.style === 'chips' && we ? o.fill ?? mix(c.pal.deco, '#ffffff', 0.2) : o.bg ?? c.pal.bg;
    const ink = mark ? o.markInk ?? on(c, cellBg) : read(we && o.style !== 'chips' ? o.acc : o.ink, cellBg, 4.6);
    const al = o.numAlign ?? (big ? 'left' : 'center');
    const t = T(c, String(d), big ? cx + p * 2.2 : cx, cy, big ? cw - p * 4.4 : cw, o.num, ink, { name: 'Day', role: 'head', align: al, lines: 1 });
    if (big) t.y = r2(cy + p * 1.8); else vmid(t, cy + rh / 2);
  }
  return gy + rows * rh;
}

/* ---------------- text blocks ---------------- */
/** Kicker + headline + sub stack (fitted). */
export function heading(c: Ctx, t: Th, k: Copy, x: number, w: number, y0: number, y1: number, o: { size: number; align?: 'left' | 'center' | 'right'; anchor?: 'top' | 'middle' | 'bottom'; ink?: string; mut?: string; acc?: string; lines?: number; noSub?: boolean; head?: string }) {
  return vs(c, x, w, y0, y1, [
    { s: k.kicker, size: Math.max(o.size * 0.22, 1.3 * c.u), face: t.lf, color: o.acc ?? t.acc, name: 'Kicker', lines: 1 },
    { s: o.head ?? k.head, size: o.size, face: t.hf, color: o.ink ?? t.ink, name: 'Headline', lines: o.lines ?? 3, gap: 1 },
    o.noSub ? null : { s: k.sub, size: Math.max(o.size * 0.3, 1.3 * c.u), face: t.bf, color: o.mut ?? t.mut, name: 'Subheading', lines: 4, gap: 1.4 },
  ], { align: o.align ?? 'left', anchor: o.anchor ?? 'top' });
}
/** One-line footer: brand left, web/handle right. */
export function foot(c: Ctx, t: Th, k: Copy, y: number, x0: number, x1: number, size: number, col = t.mut): Obj[] {
  const out: Obj[] = [];
  const l = k.brand, r = k.web ?? k.handle ?? k.phone;
  const lw = (x1 - x0) * 0.6 - size, rw = (x1 - x0) * 0.4 - size;
  if (l) out.push(T(c, l, x0, y, r ? lw : x1 - x0, size, col, { name: 'Brand', face: t.lf, lines: 1, align: r ? 'left' : 'center' }));
  if (r) out.push(T(c, r, l ? x1 - rw : x0, y, l ? rw : x1 - x0, size, col, { name: 'Website', face: t.bf, lines: 1, align: l ? 'right' : 'center' }));
  return out;
}

/* ---------------- write-on parts ---------------- */
export function checkbox(c: Ctx, x: number, y: number, s: number, col: string, checked = false, round = false) {
  const sw = Math.max(2, s * 0.09);
  const b = c.rect(x, y, s, s, { t: 'none' }, 'Checkbox', { radius: round ? s / 2 : s * 0.2, stroke: { c: col, w: sw } });
  if (checked) c.path(x + s * 0.2, y + s * 0.22, s * 0.6, s * 0.56, checkD(s * 0.6, s * 0.56, s * 0.12), col, 'Check mark');
  return b;
}
/** Ruled write-on lines inside [y0, y1]. */
export function rules(c: Ctx, x: number, w: number, y0: number, y1: number, gap: number, col: string, name = 'Write-on line', dash?: number[]) {
  const n = Math.max(1, Math.floor((y1 - y0) / gap));
  const sw = Math.max(2, 0.08 * c.u);
  for (let i = 1; i <= n; i++) {
    const y = y0 + i * gap;
    if (dash) c.rect(x, y - sw / 2, w, sw, { t: 'none' }, name, { stroke: { c: col, w: sw, dash } });
    else hr(c, x, y, w, col, sw, name);
  }
  return n;
}
/** Small label above a box area. */
export function boxTitle(c: Ctx, t: Th, s: string, x: number, y: number, w: number, size: number, col = t.acc) {
  return T(c, s, x, y, w, size, col, { name: 'Section label', face: t.lf, lines: 1 });
}

/* ---------------- charts / art ---------------- */
/** Donut ring segment (a0..a1 radians, clockwise from 12 o'clock) as path data in a 2R box. */
export function arcSeg(R: number, r: number, a0: number, a1: number): string {
  const n = Math.max(4, Math.ceil(((a1 - a0) / (Math.PI * 2)) * 72));
  const o: Pt[] = [], i: Pt[] = [];
  for (let s = 0; s <= n; s++) {
    const a = a0 + ((a1 - a0) * s) / n - Math.PI / 2;
    o.push([R + R * Math.cos(a), R + R * Math.sin(a)]);
    i.push([R + r * Math.cos(a), R + r * Math.sin(a)]);
  }
  return pp([...o, ...i.reverse()]);
}
/** Donut chart; values sum to anything. Returns segment objects. */
export function donut(c: Ctx, cx: number, cy: number, R: number, r: number, vals: number[], cols: string[], gapRad = 0.03) {
  const tot = vals.reduce((a, b) => a + b, 0) || 1;
  let a = 0;
  return vals.map((v, i) => {
    const a1 = a + (v / tot) * Math.PI * 2;
    const seg = c.path(cx - R, cy - R, 2 * R, 2 * R, arcSeg(R, r, a + gapRad / 2, a1 - gapRad / 2), cols[i % cols.length]!, `Chart segment ${i + 1}`);
    a = a1;
    return seg;
  });
}
/** A ring (full circle stroke) path. */
export const ringD = (R: number, t: number) => pp(ellPts(R, R, R, R, 0, 64)) + hole(ellPts(R, R, R - t, R - t, 0, 64));
/** Simple person pictogram (head + rounded body) in a w x h box. */
export function personD(w: number, h: number): string {
  const hr_ = w * 0.22;
  return pp(ellPts(w / 2, hr_, hr_, hr_, 0, 24)) + pp(rrect(w * 0.12, hr_ * 2 + h * 0.05, w * 0.76, h - hr_ * 2 - h * 0.05, w * 0.3));
}
/** Hazard stripes band (diagonal bars, vertices clamped to the box) in a w x h box. */
export function stripesD(w: number, h: number, step: number): string {
  let d = '';
  const cl = (v: number) => Math.max(0, Math.min(w, v));
  for (let x = -h; x < w; x += step * 2) {
    const pts: Pt[] = [[cl(x), h], [cl(x + step), h], [cl(x + step + h), 0], [cl(x + h), 0]];
    if (pts[1]![0] - pts[0]![0] < 0.5 && pts[2]![0] - pts[3]![0] < 0.5) continue;
    d += pp(pts);
  }
  return d;
}
/** Seeded shuffle-free palette list for charts (accent, accent2, ink mix …). */
export const chartCols = (c: Ctx) => [c.pal.accent, c.pal.accent2, mix(c.pal.accent, c.pal.ink, 0.45), mix(c.pal.accent2, c.pal.bg, 0.35), mix(c.pal.accent, c.pal.bg, 0.55), c.pal.deco];

/** Number badge (circle + number). */
export function badge(c: Ctx, cx: number, cy: number, r: number, fill: string, s: string, face?: Th['hf']) {
  const b = c.circle(cx, cy, r, fill, 'Number badge');
  const t = T(c, s, cx - r, cy, 2 * r, r * 0.95, on(c, fill), { name: 'Number', ...(face ? { face } : { role: 'head' }), align: 'center', lines: 1 });
  vmid(t, cy);
  return [b, t] as Obj[];
}
export const asShape = (o: Obj) => o as ShapeObj;
