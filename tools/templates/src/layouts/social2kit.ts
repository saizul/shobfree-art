/**
 * WP10-B helpers: vector art (paths in a w x h box) and small building blocks used by the social2* layouts.
 * Not registered as layouts (only functions taking (c, k) in social2.ts / social2wide.ts are).
 */
import type { Obj, ShapeObj, TextObj, TextRun } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import { withAlpha } from '../color.ts';

const f = (v: number) => (Math.round(v * 10) / 10).toString();
const P = (x: number, y: number) => `${f(x)} ${f(y)}`;
type Pt = [number, number];
const poly = (pts: Pt[]) => `M${pts.map((p) => P(p[0], p[1])).join('L')}Z`;

/* ---------------- art ---------------- */

/** Regular star / burst polygon (points tips, inner radius ratio). */
export function starD(w: number, h: number, points = 5, inner = 0.45, rot = -90): string {
  const pts: Pt[] = [];
  for (let i = 0; i < points * 2; i++) {
    const a = ((rot + (i * 180) / points) * Math.PI) / 180;
    const k = i % 2 ? inner : 1;
    pts.push([w / 2 + Math.cos(a) * (w / 2) * k, h / 2 + Math.sin(a) * (h / 2) * k]);
  }
  return poly(pts);
}

/** n stars in a row (one path), for ratings. */
export function starRow(n: number, s: number, gap: number): string {
  let d = '';
  for (let i = 0; i < n; i++) d += shiftAbs(starD(s, s, 5, 0.45), i * (s + gap), 0);
  return d;
}

/** Radial tick marks around a circle (outer radius = box/2), as thin wedges. */
export function ticks(w: number, h: number, n: number, len: number, t: number, every = 0, longLen = 0): string {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const L = every && i % every === 0 ? longLen || len * 1.8 : len;
    const ca = Math.cos(a), sa = Math.sin(a), px = -sa * t / 2, py = ca * t / 2;
    const o: Pt = [cx + ca * R, cy + sa * R], ii: Pt = [cx + ca * (R - L), cy + sa * (R - L)];
    d += poly([[o[0] + px, o[1] + py], [o[0] - px, o[1] - py], [ii[0] - px, ii[1] - py], [ii[0] + px, ii[1] + py]]);
  }
  return d;
}

/** Concentric half rings sitting on the bottom edge (sunrise arcs). */
export function arcBands(w: number, h: number, n: number, t: number, gap: number): string {
  let d = '';
  const cx = w / 2, R0 = Math.min(w / 2, h);
  for (let i = 0; i < n; i++) {
    const R = R0 - i * (t + gap), r = R - t;
    if (r <= 0) break;
    d += `M${P(cx - R, h)}A${f(R)} ${f(R)} 0 0 1 ${P(cx + R, h)}L${P(cx + r, h)}A${f(r)} ${f(r)} 0 0 0 ${P(cx - r, h)}Z`;
  }
  return d;
}

/** Coupon: rounded rectangle with semicircular notches cut into the left and right edges at `at` (0..1 of w for vertical notches row). */
export function couponD(w: number, h: number, nr: number, rad: number, cutX?: number): string {
  // outer outline with notches on top and bottom at cutX (a ticket stub) or on the sides (centre)
  if (cutX !== undefined) {
    const x = cutX;
    return `M${P(rad, 0)}L${P(x - nr, 0)}A${f(nr)} ${f(nr)} 0 0 0 ${P(x + nr, 0)}L${P(w - rad, 0)}Q${P(w, 0)} ${P(w, rad)}L${P(w, h - rad)}Q${P(w, h)} ${P(w - rad, h)}L${P(x + nr, h)}A${f(nr)} ${f(nr)} 0 0 0 ${P(x - nr, h)}L${P(rad, h)}Q${P(0, h)} ${P(0, h - rad)}L${P(0, rad)}Q${P(0, 0)} ${P(rad, 0)}Z`;
  }
  const y = h / 2;
  return `M${P(rad, 0)}L${P(w - rad, 0)}Q${P(w, 0)} ${P(w, rad)}L${P(w, y - nr)}A${f(nr)} ${f(nr)} 0 0 0 ${P(w, y + nr)}L${P(w, h - rad)}Q${P(w, h)} ${P(w - rad, h)}L${P(rad, h)}Q${P(0, h)} ${P(0, h - rad)}L${P(0, y + nr)}A${f(nr)} ${f(nr)} 0 0 0 ${P(0, y - nr)}L${P(0, rad)}Q${P(0, 0)} ${P(rad, 0)}Z`;
}

/** Price tag pointing left, with a punched hole. */
export function tagD(w: number, h: number, rad: number): string {
  const p = h * 0.42;
  const outer = `M${P(0, h / 2)}L${P(p, 0)}L${P(w - rad, 0)}Q${P(w, 0)} ${P(w, rad)}L${P(w, h - rad)}Q${P(w, h)} ${P(w - rad, h)}L${P(p, h)}Z`;
  const r = h * 0.07, cx = p * 0.75, cy = h / 2;
  return outer + `M${P(cx - r, cy)}A${f(r)} ${f(r)} 0 1 1 ${P(cx + r, cy)}A${f(r)} ${f(r)} 0 1 1 ${P(cx - r, cy)}Z`;
}

/** Crest / shield. */
export function shieldD(w: number, h: number): string {
  return `M${P(w / 2, 0)}C${P(w * 0.68, h * 0.08)} ${P(w * 0.86, h * 0.1)} ${P(w, h * 0.1)}L${P(w, h * 0.5)}C${P(w, h * 0.76)} ${P(w * 0.74, h * 0.92)} ${P(w / 2, h)}C${P(w * 0.26, h * 0.92)} ${P(0, h * 0.76)} ${P(0, h * 0.5)}L${P(0, h * 0.1)}C${P(w * 0.14, h * 0.1)} ${P(w * 0.32, h * 0.08)} ${P(w / 2, 0)}Z`;
}

/** Bold arrow pointing right (fills the box). */
export function arrowD(w: number, h: number, shaft = 0.42): string {
  const hw = Math.min(w * 0.45, h * 0.9), s = (h * shaft) / 2, cy = h / 2;
  return poly([[0, cy - s], [w - hw, cy - s], [w - hw, 0], [w, cy], [w - hw, h], [w - hw, cy + s], [0, cy + s]]);
}

/** Curved hand-drawn arrow (filled stroke) from bottom-left to top-right. */
export function swoopArrowD(w: number, h: number, t: number): string {
  const a: Pt = [0, h * 0.9], b: Pt = [w * 0.82, h * 0.18];
  const c1: Pt = [w * 0.2, h * 0.2], k = t / 2;
  const line = `M${P(a[0], a[1] - k)}Q${P(c1[0], c1[1] - k)} ${P(b[0], b[1] - k)}L${P(b[0], b[1] + k)}Q${P(c1[0], c1[1] + k)} ${P(a[0], a[1] + k)}Z`;
  const hs = t * 3.2;
  const head = poly([[w, h * 0.08], [b[0] - hs * 0.4, b[1] - hs * 0.9], [b[0] - hs * 0.2, b[1] + hs * 0.8]]);
  return line + head;
}

/** Dots that grow from left to right (halftone fade). */
export function halftone(w: number, h: number, cols: number, rows: number, rmax: number, dir: 'x' | 'y' | 'xy' = 'x'): string {
  let d = '';
  const sx = w / cols, sy = h / rows;
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const t = dir === 'x' ? i / (cols - 1) : dir === 'y' ? j / (rows - 1) : (i / (cols - 1) + j / (rows - 1)) / 2;
      const r = rmax * (0.15 + 0.85 * t);
      const cx = sx * (i + 0.5), cy = sy * (j + 0.5);
      d += `M${P(cx - r, cy)}A${f(r)} ${f(r)} 0 1 0 ${P(cx + r, cy)}A${f(r)} ${f(r)} 0 1 0 ${P(cx - r, cy)}Z`;
    }
  return d;
}

/** Thin parallel lines (as filled bars) at an angle, clipped roughly to the box. */
export function hatch(w: number, h: number, n: number, t: number): string {
  let d = '';
  const step = (w + h) / n;
  for (let i = 0; i < n; i++) {
    const x0 = i * step - h;
    const pts: Pt[] = [[x0, h], [x0 + h, 0], [x0 + h + t, 0], [x0 + t, h]];
    const c = clipX(pts, w);
    if (c.length > 2) d += poly(c);
  }
  return d;
}
function clipX(pts: Pt[], w: number): Pt[] {
  const clip = (ps: Pt[], inside: (p: Pt) => boolean, x: number) => {
    const out: Pt[] = [];
    ps.forEach((p, i) => {
      const q = ps[(i + 1) % ps.length]!;
      const it = (): Pt => [x, p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0])];
      if (inside(p)) { out.push(p); if (!inside(q)) out.push(it()); }
      else if (inside(q)) out.push(it());
    });
    return out;
  };
  return clip(clip(pts, (p) => p[0] >= 0, 0), (p) => p[0] <= w, w);
}

/** Checkerboard of cols x rows (dark squares only). */
export function checker(w: number, h: number, cols: number, rows: number): string {
  let d = '';
  const sx = w / cols, sy = h / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if ((i + j) % 2 === 0) d += poly([[i * sx, j * sy], [(i + 1) * sx, j * sy], [(i + 1) * sx, (j + 1) * sy], [i * sx, (j + 1) * sy]]);
  return d;
}

/** Triangle mosaic (random subset of a triangle grid), deterministic via r. */
export function mosaic(w: number, h: number, cols: number, rows: number, r: () => number, density = 0.5): string {
  let d = '';
  const sx = w / cols, sy = h / rows;
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const x = i * sx, y = j * sy;
      const bias = i / cols; // denser to the right
      if (r() < density * (0.3 + bias)) d += poly(r() < 0.5 ? [[x, y], [x + sx, y], [x, y + sy]] : [[x + sx, y], [x + sx, y + sy], [x, y + sy]]);
    }
  return d;
}

/** Washi tape strip with zigzag ends. */
export function tapeD(w: number, h: number, teeth = 5): string {
  const s = h / teeth, z = w * 0.035;
  const pts: Pt[] = [[0, 0], [w, 0]];
  for (let i = 0; i < teeth; i++) pts.push([w - (i % 2 ? 0 : z), s * (i + 0.5)], [w, s * (i + 1)]);
  pts.push([0, h]);
  for (let i = teeth - 1; i >= 0; i--) pts.push([i % 2 ? 0 : z, s * (i + 0.5)], [0, s * i]);
  return poly(pts);
}

/** Wavy postmark lines (thin bands). */
export function waveLines(w: number, h: number, n: number, amp: number, t: number): string {
  let d = '';
  const gap = n > 1 ? (h - 2 * amp - t) / (n - 1) : 0;
  for (let i = 0; i < n; i++) {
    const y = amp + i * gap;
    const steps = 8;
    let top = `M${P(0, y)}`, bot = '';
    const pts: Pt[] = [];
    for (let s = 0; s <= steps; s++) pts.push([(s / steps) * w, y + Math.sin((s / steps) * Math.PI * 3) * amp]);
    for (let s = 1; s <= steps; s++) top += `L${P(pts[s]![0], pts[s]![1])}`;
    for (let s = steps; s >= 0; s--) bot += `L${P(pts[s]![0], pts[s]![1] + t)}`;
    d += top + bot + 'Z';
  }
  return d;
}

/** Rounded-corner rectangle path. */
export function roundRectD(x: number, y: number, w: number, h: number, r: number): string {
  r = Math.min(r, w / 2, h / 2);
  return `M${P(x + r, y)}L${P(x + w - r, y)}Q${P(x + w, y)} ${P(x + w, y + r)}L${P(x + w, y + h - r)}Q${P(x + w, y + h)} ${P(x + w - r, y + h)}L${P(x + r, y + h)}Q${P(x, y + h)} ${P(x, y + h - r)}L${P(x, y + r)}Q${P(x, y)} ${P(x + r, y)}Z`;
}

/** Plus / cross signs scattered on a grid (memphis texture). */
export function plusField(w: number, h: number, r: () => number, n: number, s: number, t: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = r() * (w - s), y = r() * (h - s);
    d += poly([[x + (s - t) / 2, y], [x + (s + t) / 2, y], [x + (s + t) / 2, y + (s - t) / 2], [x + s, y + (s - t) / 2], [x + s, y + (s + t) / 2], [x + (s + t) / 2, y + (s + t) / 2], [x + (s + t) / 2, y + s], [x + (s - t) / 2, y + s], [x + (s - t) / 2, y + (s + t) / 2], [x, y + (s + t) / 2], [x, y + (s - t) / 2], [x + (s - t) / 2, y + (s - t) / 2]]);
  }
  return d;
}

/** Squiggle line (filled band) across the box. */
export function squiggle(w: number, h: number, waves: number, t: number): string {
  const steps = waves * 6, amp = (h - t) / 2;
  const top: Pt[] = [], bot: Pt[] = [];
  for (let s = 0; s <= steps; s++) {
    const x = (s / steps) * w, y = amp + Math.sin((s / steps) * waves * Math.PI * 2) * amp;
    top.push([x, y]); bot.push([x, y + t]);
  }
  return poly([...top, ...bot.reverse()]);
}

/** Annulus sector from angle a0 to a1 (degrees, 0 = 3 o'clock, clockwise) in a w x h box. */
export function arcSector(w: number, h: number, t: number, a0: number, a1: number): string {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2, r = R - t;
  const rad = (a: number) => (a * Math.PI) / 180;
  const pt = (rr: number, a: number): Pt => [cx + Math.cos(rad(a)) * rr, cy + Math.sin(rad(a)) * rr];
  const large = a1 - a0 > 180 ? 1 : 0;
  const [p0, p1, p2, p3] = [pt(R, a0), pt(R, a1), pt(r, a1), pt(r, a0)];
  return `M${P(...p0)}A${f(R)} ${f(R)} 0 ${large} 1 ${P(...p1)}L${P(...p2)}A${f(r)} ${f(r)} 0 ${large} 0 ${P(...p3)}Z`;
}

/** Row of small dots (page indicator). */
export function dotsRow(n: number, r: number, gap: number): string {
  let d = '';
  for (let i = 0; i < n; i++) { const cx = r + i * (2 * r + gap); d += `M${P(cx - r, r)}A${f(r)} ${f(r)} 0 1 0 ${P(cx + r, r)}A${f(r)} ${f(r)} 0 1 0 ${P(cx - r, r)}Z`; }
  return d;
}

/** Corner brackets (four L shapes) inside a w x h box, arm length a, thickness t. */
export function corners(w: number, h: number, a: number, t: number): string {
  return (
    poly([[0, 0], [a, 0], [a, t], [t, t], [t, a], [0, a]]) +
    poly([[w, 0], [w, a], [w - t, a], [w - t, t], [w - a, t], [w - a, 0]]) +
    poly([[w, h], [w - a, h], [w - a, h - t], [w - t, h - t], [w - t, h - a], [w, h - a]]) +
    poly([[0, h], [0, h - a], [t, h - a], [t, h - t], [a, h - t], [a, h]])
  );
}

/** Absolute-coordinate translate for paths made of M/L/Q/C/A(absolute)/Z built by these helpers. */
export function shiftAbs(d: string, dx: number, dy: number): string {
  return d.replace(/([MLCQA])([^MLCQAZ]+)/g, (_, cmd: string, args: string) => {
    const n = args.trim().split(/[\s,]+/).map(Number);
    if (cmd === 'A') {
      // rx ry rot large sweep x y
      return 'A' + n.map((v, i) => (i === 5 ? f(v + dx) : i === 6 ? f(v + dy) : String(v))).join(' ');
    }
    return cmd + n.map((v, i) => f(i % 2 ? v + dy : v + dx)).join(' ');
  });
}

/* ---------------- building blocks ---------------- */

/** Split "*word*" markers into coloured runs. Returns the plain string and runs. */
export function rich(s: string | undefined, accent: string): { plain: string; runs?: TextRun[] } {
  const str = s ?? '';
  if (!str.includes('*')) return { plain: str };
  const runs: TextRun[] = [];
  str.split('*').forEach((part, i) => { if (part) runs.push(i % 2 ? { text: part, fill: accent } : { text: part }); });
  return { plain: str.replace(/\*/g, ''), runs };
}

/** Darkening scrim (gradient to `c`) so text over a photo stays readable with any photo. */
export function scrim(c: Ctx, x: number, y: number, w: number, h: number, col: string, angle = 180, from = 0, name = 'Scrim'): ShapeObj {
  return c.rect(x, y, w, h, { t: 'linear', angle, stops: [{ o: 0, c: withAlpha(col, from) }, { o: 0.55, c: withAlpha(col, 0.82) }, { o: 1, c: withAlpha(col, 0.96) }] }, name);
}

/**
 * Photo slot with a theme hint in the layer names ("Photo placeholder: food").
 * WP10-A swaps matching placeholders for real CC0 photos.
 */
export function photo(c: Ctx, theme: string, x: number, y: number, w: number, h: number, frame = 'rounded', fill?: string | import('@art/schema').Fill, extra: Partial<ShapeObj> = {}): Obj[] {
  const custom = frame.startsWith('M');
  c.lastPhotoArt = undefined;
  // WP10-A contract: optional 8th argument = theme hint (resolves to a real CC0 photo when available).
  const photoFn = c.photo as unknown as (...a: unknown[]) => Obj;
  const ph = photoFn.call(c, x, y, w, h, custom ? 'rounded' : frame, fill, extra, theme);
  const art = c.lastPhotoArt as ShapeObj | undefined;
  if (ph.name === 'Photo placeholder') ph.name = `Photo placeholder: ${theme}`;
  if (art) art.name = `Photo placeholder art: ${theme}`;
  if (custom) { ph.mask = { d: frame }; if (art) art.mask = { d: frame }; }
  return art ? [ph, art] : [ph];
}

/** Unit-space masks for photos. */
export const MASK = {
  full: 'M0 0H1V1H0Z',
  cutLeft: 'M.16 0H1V1H0Z',
  cutBottom: 'M0 0H1V.86L0 1Z',
  cutTop: 'M0 .16L1 0V1H0Z',
  leaf: 'M0 1C0 .45 .45 0 1 0C1 .55 .55 1 0 1Z',
};

/** Flow pills (chips) left to right, wrapping at maxW. */
export function chips(c: Ctx, items: string[], o: { x: number; y: number; maxW: number; size: number; bg: string; color: string; gap?: number; stroke?: string; center?: boolean }): Obj[] {
  const out: Obj[][] = [];
  const gap = o.gap ?? o.size * 0.7;
  let row: Obj[] = [], x = 0, y = o.y;
  const rows: Obj[][] = [];
  for (const it of items) {
    const [r, t] = pillLocal(c, it, { x: 0, y: 0, size: o.size, bg: o.bg, color: o.color, stroke: o.stroke });
    if (x > 0 && x + r.w > o.maxW) { rows.push(row); row = []; x = 0; y += r.h + gap; }
    r.x = o.x + x; t.x = r.x + (r.w - t.w) / 2; r.y = y; t.y = y + (r.h - t.h) / 2;
    row.push(r, t);
    x += r.w + gap;
  }
  if (row.length) rows.push(row);
  if (o.center) for (const rw of rows) { const b = boxOf(rw); const dx = o.x + (o.maxW - b.w) / 2 - b.x; for (const ob of rw) ob.x = Math.round((ob.x + dx) * 100) / 100; }
  for (const rw of rows) out.push(rw);
  return out.flat();
}
function boxOf(objs: Obj[]) { let x0 = Infinity, x1 = -Infinity; for (const o of objs) { x0 = Math.min(x0, o.x); x1 = Math.max(x1, o.x + o.w); } return { x: x0, w: x1 - x0 }; }
function pillLocal(c: Ctx, s: string, o: { x: number; y: number; size: number; bg: string; color: string; stroke?: string }): [Obj, TextObj] {
  const t = c.text(s, { x: 0, y: 0, w: c.W * 0.8, size: o.size, role: 'label', name: 'Chip text', color: o.color, align: 'center', maxLines: 1 });
  c.hug(t);
  const padX = o.size * 0.9, padY = o.size * 0.5;
  const r = c.rect(o.x, o.y, t.w + 2 * padX, t.h + 2 * padY, o.stroke ? { t: 'none' } : o.bg, 'Chip', { radius: (t.h + 2 * padY) / 2, ...(o.stroke ? { stroke: { c: o.stroke, w: Math.max(2, o.size * 0.09) } } : {}) });
  c.front(t);
  return [r, t];
}

/** Split "50%" into ["50", "%"]; "৳499" stays whole. */
export function splitNum(s: string): [string, string] {
  const m = /^([৳$€£]?[\d০-৯.,]+)(.*)$/.exec(s.trim());
  return m ? [m[1]!, m[2]!.trim()] : [s, ''];
}

/** Bangla digits for Bangla copy. */
export const bnDigits = (s: string) => s.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]!);

/** Text vertically centred on y (returns the text). */
export function centerY(t: TextObj, cy: number): TextObj { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; }

/** Soft vertical gradient fill helper. */
export const vgrad = (a: string, b: string) => lin(180, a, b);
