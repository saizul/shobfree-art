import type { ShapeObj } from '@art/schema';

/** Numbers in generated path data: 3 decimals, no trailing zeros. */
const f = (v: number) => String(Math.round(v * 1000) / 1000);

type Pt = [number, number];

/** Closed polygon path; corners rounded with radius r (quadratic corners). */
export function polyPath(pts: Pt[], r = 0): string {
  if (pts.length < 3) return '';
  if (!r) return `M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}Z`;
  const n = pts.length;
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]!,
      p1 = pts[i]!,
      p2 = pts[(i + 1) % n]!;
    const l1 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]),
      l2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const rr = Math.min(r, l1 / 2, l2 / 2);
    const a: Pt = [p1[0] + ((p0[0] - p1[0]) * rr) / l1, p1[1] + ((p0[1] - p1[1]) * rr) / l1];
    const b: Pt = [p1[0] + ((p2[0] - p1[0]) * rr) / l2, p1[1] + ((p2[1] - p1[1]) * rr) / l2];
    d += `${i ? 'L' : 'M'}${f(a[0])} ${f(a[1])}Q${f(p1[0])} ${f(p1[1])} ${f(b[0])} ${f(b[1])}`;
  }
  return d + 'Z';
}

export function rectPath(x: number, y: number, w: number, h: number, r = 0): string {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  if (!rr) return `M${f(x)} ${f(y)}H${f(x + w)}V${f(y + h)}H${f(x)}Z`;
  const a = (ex: number, ey: number) => `A${f(rr)} ${f(rr)} 0 0 1 ${f(ex)} ${f(ey)}`;
  return (
    `M${f(x + rr)} ${f(y)}H${f(x + w - rr)}${a(x + w, y + rr)}V${f(y + h - rr)}${a(x + w - rr, y + h)}` +
    `H${f(x + rr)}${a(x, y + h - rr)}V${f(y + rr)}${a(x + rr, y)}Z`
  );
}

export function ellipsePath(cx: number, cy: number, rx: number, ry: number): string {
  return `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`;
}

/** Regular polygon / star vertices inscribed in the box ellipse, first vertex at the top. */
export function radialPoints(w: number, h: number, n: number, inner?: number): Pt[] {
  const pts: Pt[] = [];
  const steps = inner === undefined ? n : n * 2;
  for (let i = 0; i < steps; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / steps;
    const k = inner !== undefined && i % 2 ? inner : 1;
    pts.push([w / 2 + (Math.cos(a) * w * k) / 2, h / 2 + (Math.sin(a) * h * k) / 2]);
  }
  return pts;
}

export type HeadKind = 'none' | 'arrow' | 'circle' | 'bar';

export interface ShapeGeometry {
  /** Main path in box space (0..w, 0..h). */
  d: string;
  /** Lines are stroke-only (fill ignored). */
  open: boolean;
  /** Arrow heads etc. (filled with the stroke colour). */
  heads: string[];
}

/** Width of the stroke used for line/arrow shapes (stroke.w, else 4). */
export const lineWidthOf = (o: ShapeObj) => (o.stroke?.w ? o.stroke.w : 4);

function headPath(kind: HeadKind, tip: Pt, dir: 1 | -1, lw: number): { d: string; inset: number } {
  const L = Math.max(lw * 3, 10),
    W = Math.max(lw * 2.4, 8);
  const [x, y] = tip;
  switch (kind) {
    case 'arrow':
      return { d: `M${f(x)} ${f(y)}L${f(x - dir * L)} ${f(y - W)}L${f(x - dir * L)} ${f(y + W)}Z`, inset: L * 0.85 };
    case 'circle': {
      const r = Math.max(lw * 1.6, 5);
      return { d: ellipsePath(x - dir * r, y, r, r), inset: r };
    }
    case 'bar': {
      const t = Math.max(lw, 2);
      return { d: rectPath(x - (dir > 0 ? t : 0), y - W, t, W * 2), inset: 0 };
    }
    default:
      return { d: '', inset: 0 };
  }
}

const HEART =
  'M.5 .3C.5 .12 .35 0 .22 0C.08 0 0 .13 0 .3C0 .55 .25 .75 .5 1C.75 .75 1 .55 1 .3C1 .13 .92 0 .78 0C.65 0 .5 .12 .5 .3Z';

/** Scale a path made only of absolute M/L/C/Q/Z commands with unit coordinates. */
export function scaleUnitPath(d: string, w: number, h: number): string {
  let i = 0;
  return d.replace(/-?\d*\.?\d+(?:e-?\d+)?/gi, (m) => f(parseFloat(m) * (i++ % 2 === 0 ? w : h)));
}

/** Geometry of any ShapeObj in its own box space. Pure — used by the canvas view and by exporters. */
export function shapeGeometry(o: ShapeObj): ShapeGeometry {
  const { w, h } = o;
  const r = o.radius ?? 0;
  switch (o.shape) {
    case 'rect':
      return { d: rectPath(0, 0, w, h, r), open: false, heads: [] };
    case 'ellipse':
      return { d: ellipsePath(w / 2, h / 2, w / 2, h / 2), open: false, heads: [] };
    case 'tri':
      return { d: polyPath([[w / 2, 0], [w, h], [0, h]], r), open: false, heads: [] };
    case 'star':
      return { d: polyPath(radialPoints(w, h, Math.max(3, o.points ?? 5), o.innerRatio ?? 0.5), r), open: false, heads: [] };
    case 'poly':
      return { d: polyPath(radialPoints(w, h, Math.max(3, o.points ?? 6)), r), open: false, heads: [] };
    case 'heart':
      return { d: scaleUnitPath(HEART, w, h), open: false, heads: [] };
    case 'speech': {
      const bh = h * 0.8;
      const rr = Math.min(r || Math.min(w, bh) * 0.12, w / 2, bh / 2);
      const a = (ex: number, ey: number) => `A${f(rr)} ${f(rr)} 0 0 1 ${f(ex)} ${f(ey)}`;
      const d =
        `M${f(rr)} 0H${f(w - rr)}${a(w, rr)}V${f(bh - rr)}${a(w - rr, bh)}H${f(w * 0.4)}L${f(w * 0.15)} ${f(h)}L${f(w * 0.22)} ${f(bh)}` +
        `H${f(rr)}${a(0, bh - rr)}V${f(rr)}${a(rr, 0)}Z`;
      return { d, open: false, heads: [] };
    }
    case 'line':
    case 'arrow': {
      const lw = lineWidthOf(o);
      const heads = o.heads ?? (o.shape === 'arrow' ? { end: 'arrow' as const } : {});
      const y = h / 2;
      const hs = headPath(heads.start ?? 'none', [0, y], -1, lw);
      const he = headPath(heads.end ?? 'none', [w, y], 1, lw);
      const x0 = hs.inset,
        x1 = w - he.inset;
      return { d: `M${f(x0)} ${f(y)}L${f(Math.max(x0, x1))} ${f(y)}`, open: true, heads: [hs.d, he.d].filter(Boolean) };
    }
    case 'path':
    default:
      return { d: o.d ?? rectPath(0, 0, w, h), open: false, heads: [] };
  }
}
