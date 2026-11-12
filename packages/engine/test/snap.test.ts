import { describe, expect, it } from 'vitest';
import { buildSnapTargets, snapRect, snapThreshold, snapWithSpacing, spacingAxis } from '../src/view/snap';

describe('snapRect', () => {
  const t = buildSnapTargets({ w: 1000, h: 800 }, [{ x: 600, y: 100, w: 100, h: 50 }], { x: [333], y: [] });
  it('snaps centre to page centre and reports a guide', () => {
    const r = snapRect({ x: 397, y: 300, w: 200, h: 100 }, t, 6);
    expect(r.dx).toBe(3);
    expect(r.guides.some((g) => g.axis === 'x' && g.pos === 500 && g.kind === 'page')).toBe(true);
  });
  it('snaps to other objects and user guides; nothing beyond threshold', () => {
    expect(snapRect({ x: 403, y: 300, w: 200, h: 10 }, t, 6).dx).toBe(-3); // right edge -> 600 / centre -> 500
    expect(snapRect({ x: 330, y: 300, w: 10, h: 10 }, t, 6).dx).toBe(-2); // centre 335 -> user guide 333
    expect(snapRect({ x: 50, y: 97, w: 10, h: 10 }, t, 6).dy).toBe(-2); // centre 102 -> object top edge 100 (closest)
    const none = snapRect({ x: 120, y: 220, w: 10, h: 10 }, t, 6);
    expect([none.dx, none.dy, none.guides.length]).toEqual([0, 0, 0]);
  });
  it('grid snapping when nothing else is near', () => {
    expect(snapRect({ x: 122, y: 219, w: 10, h: 10 }, t, 6, 20)).toMatchObject({ dx: -2, dy: 1 });
  });
});

describe('equal spacing (WP11)', () => {
  const a = { x: 100, y: 100, w: 100, h: 100 };
  const b = { x: 300, y: 100, w: 100, h: 100 }; // gap a-b = 100
  it('same gap after the right-most neighbour', () => {
    const r = spacingAxis({ x: 497, y: 120, w: 100, h: 60 }, [a, b], 6, 'x');
    expect(r.d).toBe(3); // 400 + 100 = 500
    expect(r.hint?.gap).toBe(100);
    expect(r.hint?.segs.map((s) => [s.from, s.to])).toEqual([[400, 500], [200, 300]]);
  });
  it('centred between two neighbours', () => {
    const r = spacingAxis({ x: 203, y: 100, w: 40, h: 100 }, [a, { x: 330, y: 100, w: 100, h: 100 }], 6, 'x');
    // free space 200..330 = 130, w 40 -> gap 45 -> x 245: too far (42 > 6) -> none
    expect(r.d).toBeUndefined();
    const r2 = spacingAxis({ x: 241, y: 100, w: 40, h: 100 }, [a, { x: 330, y: 100, w: 100, h: 100 }], 6, 'x');
    expect(r2.d).toBe(4);
    expect(r2.hint?.segs.length).toBe(2);
  });
  it('ignores objects in other rows and needs two others', () => {
    expect(spacingAxis({ x: 497, y: 400, w: 100, h: 60 }, [a, b], 6, 'x').d).toBeUndefined();
    expect(spacingAxis({ x: 497, y: 120, w: 100, h: 60 }, [a], 6, 'x').d).toBeUndefined();
  });
  it('vertical axis works the same', () => {
    const r = spacingAxis({ x: 120, y: 498, w: 60, h: 100 }, [{ x: 100, y: 100, w: 100, h: 100 }, { x: 100, y: 300, w: 100, h: 100 }], 6, 'y');
    expect(r.d).toBe(2);
  });
  it('snapWithSpacing: spacing wins when closer than an edge snap, hints reported', () => {
    const t = buildSnapTargets({ w: 2000, h: 2000 }, [a, b], { x: [], y: [] });
    const s = snapWithSpacing({ x: 498, y: 103, w: 100, h: 100 }, t, [a, b], 6);
    expect(s.dx).toBe(2);
    expect(s.dy).toBe(-3); // top edge aligns with the row
    expect(s.spacing.length).toBe(1);
    expect(s.spacing[0]!.axis).toBe('x');
  });
  it('threshold is constant in screen px', () => {
    expect(snapThreshold(1)).toBe(6);
    expect(snapThreshold(2)).toBe(3);
    expect(snapThreshold(0.5, true)).toBe(20);
  });
});
