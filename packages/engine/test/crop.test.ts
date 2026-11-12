import { describe, expect, it } from 'vitest';
import { cropDrag, cropHit, cropPatch, cropStart, localToPage, pageToLocal } from '../src/core/crop';

const img = { x: 100, y: 50, w: 400, h: 300, rot: 0, crop: { x: 100, y: 75, w: 600, h: 450 } };
const src = { w: 800, h: 600 };

describe('crop geometry (WP11)', () => {
  it('start: full image placed so the crop maps to the box', () => {
    const st = cropStart(img, src);
    expect(st.kx).toBeCloseTo(400 / 600);
    expect(st.full).toEqual({ x: -100 * (400 / 600), y: -75 * (300 / 450), w: 800 * (400 / 600), h: 600 * (300 / 450) });
    expect(st.frame).toEqual({ x: 0, y: 0, w: 400, h: 300 });
    // unchanged state -> identical patch
    const p = cropPatch(img, st);
    expect(p).toMatchObject({ x: 100, y: 50, w: 400, h: 300 });
    expect(p.crop).toEqual({ x: 100, y: 75, w: 600, h: 450 });
  });
  it('no crop = full image', () => {
    const st = cropStart({ w: 200, h: 150 }, src);
    expect(st.full).toEqual({ x: 0, y: 0, w: 200, h: 150 });
  });
  it('side / corner handles move frame edges, clamped to the image', () => {
    const st = cropStart(img, src);
    const a = cropDrag(st, 'w', 40, 0);
    expect(a.frame).toEqual({ x: 40, y: 0, w: 360, h: 300 });
    const p = cropPatch(img, a);
    expect(p).toMatchObject({ x: 140, y: 50, w: 360, h: 300 });
    expect(p.crop).toEqual({ x: 160, y: 75, w: 540, h: 450 });
    // dragging far out stops at the image edge
    const b = cropDrag(st, 'se', 1000, 1000);
    expect(b.frame.x + b.frame.w).toBeCloseTo(st.full.x + st.full.w);
    expect(b.frame.y + b.frame.h).toBeCloseTo(st.full.y + st.full.h);
    expect(cropPatch(img, b).crop).toEqual({ x: 100, y: 75, w: 700, h: 525 });
    // minimum size
    expect(cropDrag(st, 'e', -1000, 0, 8).frame.w).toBe(8);
  });
  it('move pans the image under the frame, frame stays covered', () => {
    const st = cropStart(img, src);
    const m = cropDrag(st, 'move', 30, -500);
    expect(m.frame).toEqual(st.frame);
    expect(m.full.x).toBeCloseTo(st.full.x + 30);
    expect(m.full.y + m.full.h).toBeCloseTo(300); // bottom of image at the bottom of the frame
    const p = cropPatch(img, m);
    expect(p.crop!.y + p.crop!.h).toBeCloseTo(600);
    expect(p).toMatchObject({ x: 100, y: 50, w: 400, h: 300 });
  });
  it('rotated + flipped boxes: local <-> page round trip, crop keeps the visible part in place', () => {
    const o = { ...img, rot: 30, flipX: true };
    for (const pt of [{ x: 0, y: 0 }, { x: 400, y: 300 }, { x: 123, y: 45 }]) {
      const q = pageToLocal(o, localToPage(o, pt));
      expect(q.x).toBeCloseTo(pt.x);
      expect(q.y).toBeCloseTo(pt.y);
    }
    const st = cropDrag(cropStart(o, src), 'e', -100, 0);
    const p = cropPatch(o, st);
    const n = { ...o, ...p };
    // the new box's left-top corner (local 0,0) lands where the old one's local (0,0) was
    const a = localToPage(o, { x: 0, y: 0 }),
      b = localToPage(n, { x: 0, y: 0 });
    expect(b.x).toBeCloseTo(a.x, 2);
    expect(b.y).toBeCloseTo(a.y, 2);
  });
  it('hit testing', () => {
    const st = cropStart(img, src);
    expect(cropHit(st, { x: 2, y: 1 }, 8)).toBe('nw');
    expect(cropHit(st, { x: 200, y: 299 }, 8)).toBe('s');
    expect(cropHit(st, { x: 405, y: 150 }, 8)).toBe('e');
    expect(cropHit(st, { x: 200, y: 150 }, 8)).toBe('move');
    expect(cropHit(st, { x: 600, y: 150 }, 8)).toBeUndefined();
  });
});
