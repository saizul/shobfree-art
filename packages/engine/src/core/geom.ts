import type { Obj } from '@art/schema';

/** Axis-aligned rectangle in page px. */
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
}

export const DEG = Math.PI / 180;

/** Round to 3 decimals so documents stay tidy (and float noise does not accumulate). */
export const r3 = (v: number) => Math.round(v * 1000) / 1000;

export const normDeg = (a: number) => {
  let v = a % 360;
  if (v < 0) v += 360;
  if (Math.abs(v - 360) < 1e-9) v = 0;
  return r3(v);
};

export const centerOf = (b: Box) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });

/** Rotate point p around c by deg (clockwise in screen space, y down). */
export function rotatePt(p: { x: number; y: number }, c: { x: number; y: number }, deg: number) {
  if (!deg) return { x: p.x, y: p.y };
  const a = deg * DEG,
    cos = Math.cos(a),
    sin = Math.sin(a),
    dx = p.x - c.x,
    dy = p.y - c.y;
  return { x: c.x + dx * cos - dy * sin, y: c.y + dx * sin + dy * cos };
}

/** Four corners of a (rotated) box, clockwise from top-left. */
export function corners(b: Box) {
  const c = centerOf(b);
  return [
    rotatePt({ x: b.x, y: b.y }, c, b.rot),
    rotatePt({ x: b.x + b.w, y: b.y }, c, b.rot),
    rotatePt({ x: b.x + b.w, y: b.y + b.h }, c, b.rot),
    rotatePt({ x: b.x, y: b.y + b.h }, c, b.rot),
  ];
}

/** Axis-aligned bounds of a rotated box. */
export function aabb(b: Box): Rect {
  if (!b.rot || b.rot % 360 === 0) return { x: b.x, y: b.y, w: b.w, h: b.h };
  const pts = corners(b);
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity;
  for (const p of pts) {
    x0 = Math.min(x0, p.x);
    y0 = Math.min(y0, p.y);
    x1 = Math.max(x1, p.x);
    y1 = Math.max(y1, p.y);
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

export function union(rs: Rect[]): Rect | undefined {
  if (!rs.length) return undefined;
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity;
  for (const r of rs) {
    x0 = Math.min(x0, r.x);
    y0 = Math.min(y0, r.y);
    x1 = Math.max(x1, r.x + r.w);
    y1 = Math.max(y1, r.y + r.h);
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

export const objBounds = (o: Obj) => aabb(o);

/**
 * Affine map from one box to another (used when a group's box moves/scales/rotates:
 * its page-coordinate children follow). Returns a function mapping page points.
 */
export function boxMapper(from: Box, to: Box) {
  const c0 = centerOf(from),
    c1 = centerOf(to);
  const sx = from.w ? to.w / from.w : 1,
    sy = from.h ? to.h / from.h : 1;
  const dRot = to.rot - from.rot;
  const map = (p: { x: number; y: number }) => {
    // into from-box local (unrotated, relative to centre)
    const l = rotatePt(p, c0, -from.rot);
    const lx = (l.x - c0.x) * sx,
      ly = (l.y - c0.y) * sy;
    return rotatePt({ x: c1.x + lx, y: c1.y + ly }, c1, to.rot);
  };
  return { map, sx, sy, dRot };
}
