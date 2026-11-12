import type { ImageObj } from '@art/schema';
import { r3, rotatePt, type Rect } from './geom';

/**
 * Crop-mode geometry (DOM-free). Everything is in the ORIGINAL object's box-local space: (0,0)..(w,h) is the
 * box as it is drawn (before rotation/flip), so source px map to local px by (kx, ky).
 */
export interface CropState {
  /** The whole source image in local px. */
  full: Rect;
  /** The visible frame (the new object box) in local px. Always inside `full`. */
  frame: Rect;
  kx: number;
  ky: number;
}

export type CropHandle = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw' | 'move';

export function cropStart(o: Pick<ImageObj, 'w' | 'h' | 'crop'>, src: { w: number; h: number }): CropState {
  const c = o.crop ?? { x: 0, y: 0, w: src.w, h: src.h };
  const kx = o.w / Math.max(1e-6, c.w),
    ky = o.h / Math.max(1e-6, c.h);
  return { full: { x: -c.x * kx || 0, y: -c.y * ky || 0, w: src.w * kx, h: src.h * ky }, frame: { x: 0, y: 0, w: o.w, h: o.h }, kx, ky };
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Apply a drag (local px delta) of a handle to the state at drag start. `min` = smallest frame side. */
export function cropDrag(st: CropState, h: CropHandle, dx: number, dy: number, min = 8): CropState {
  const F = st.full;
  if (h === 'move') {
    // the image moves under a fixed frame; the frame must stay covered
    const fr = st.frame;
    const x = clamp(F.x + dx, fr.x + fr.w - F.w, fr.x);
    const y = clamp(F.y + dy, fr.y + fr.h - F.h, fr.y);
    return { ...st, full: { ...F, x, y } };
  }
  let { x: l, y: t } = st.frame;
  let r = l + st.frame.w,
    b = t + st.frame.h;
  if (h.includes('w')) l = clamp(l + dx, F.x, r - min);
  if (h.includes('e')) r = clamp(r + dx, l + min, F.x + F.w);
  if (h.includes('n')) t = clamp(t + dy, F.y, b - min);
  if (h.includes('s')) b = clamp(b + dy, t + min, F.y + F.h);
  return { ...st, frame: { x: l, y: t, w: r - l, h: b - t } };
}

/** Which handle is at a local point (tol in local px); 'move' inside the frame; undefined outside. */
export function cropHit(st: CropState, p: { x: number; y: number }, tol: number): CropHandle | undefined {
  const { x, y, w, h } = st.frame;
  const nx = Math.abs(p.x - x) <= tol,
    ex = Math.abs(p.x - (x + w)) <= tol,
    ny = Math.abs(p.y - y) <= tol,
    sy = Math.abs(p.y - (y + h)) <= tol;
  const inX = p.x >= x - tol && p.x <= x + w + tol,
    inY = p.y >= y - tol && p.y <= y + h + tol;
  if (nx && ny) return 'nw';
  if (ex && ny) return 'ne';
  if (nx && sy) return 'sw';
  if (ex && sy) return 'se';
  if (ny && inX) return 'n';
  if (sy && inX) return 's';
  if (nx && inY) return 'w';
  if (ex && inY) return 'e';
  if (p.x > x && p.x < x + w && p.y > y && p.y < y + h) return 'move';
  return undefined;
}

type Placed = Pick<ImageObj, 'x' | 'y' | 'w' | 'h' | 'rot' | 'flipX' | 'flipY'>;

/** Box-local point of the ORIGINAL box -> page point (rotation and flips about the box centre). */
export function localToPage(o: Placed, p: { x: number; y: number }) {
  let dx = p.x - o.w / 2,
    dy = p.y - o.h / 2;
  if (o.flipX) dx = -dx;
  if (o.flipY) dy = -dy;
  const c = { x: o.x + o.w / 2, y: o.y + o.h / 2 };
  return rotatePt({ x: c.x + dx, y: c.y + dy }, c, o.rot);
}

/** Page point -> box-local point of the ORIGINAL box. */
export function pageToLocal(o: Placed, p: { x: number; y: number }) {
  const c = { x: o.x + o.w / 2, y: o.y + o.h / 2 };
  const q = rotatePt(p, c, -o.rot);
  let dx = q.x - c.x,
    dy = q.y - c.y;
  if (o.flipX) dx = -dx;
  if (o.flipY) dy = -dy;
  return { x: dx + o.w / 2, y: dy + o.h / 2 };
}

/** Page-space vector -> local vector (no translation). */
export function pageVecToLocal(o: Pick<ImageObj, 'rot' | 'flipX' | 'flipY'>, v: { x: number; y: number }) {
  const q = rotatePt(v, { x: 0, y: 0 }, -o.rot);
  return { x: o.flipX ? -q.x : q.x, y: o.flipY ? -q.y : q.y };
}

/** The patch that applies a crop state: new box (same rotation/flips) + crop rect in SOURCE px. */
export function cropPatch(o: Placed, st: CropState): Pick<ImageObj, 'x' | 'y' | 'w' | 'h' | 'crop'> {
  const fr = st.frame;
  const c = localToPage(o, { x: fr.x + fr.w / 2, y: fr.y + fr.h / 2 });
  return {
    x: r3(c.x - fr.w / 2),
    y: r3(c.y - fr.h / 2),
    w: r3(fr.w),
    h: r3(fr.h),
    crop: { x: r3((fr.x - st.full.x) / st.kx), y: r3((fr.y - st.full.y) / st.ky), w: r3(fr.w / st.kx), h: r3(fr.h / st.ky) },
  };
}
