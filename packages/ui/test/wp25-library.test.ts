import { describe, expect, it } from 'vitest';
import { validateDoc, type DesignDoc, type Obj } from '@art/schema';
import { parsePath, pathBounds as eb } from '@art/engine/core';
import { LIB_CATS, extraFrames, library, searchLibrary } from '../src/panels/library/catalog';
import { libObj } from '../src/panels/library/toObj';
const pathBounds = (d: string) => { const b = eb(d); return { x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h }; };
import { FRAME_IDS } from '../src/lib/frames';

const lib = library();

describe('WP25 element library', () => {
  it('has >= 500 elements with unique ids in all 11 groups', () => {
    expect(lib.length).toBeGreaterThanOrEqual(500);
    expect(new Set(lib.map((e) => e.id)).size).toBe(lib.length);
    for (const c of LIB_CATS) expect(lib.filter((e) => e.cat === c.id).length, c.id).toBeGreaterThanOrEqual(25);
    expect(lib.filter((e) => e.cat === 'frames' && /phone|laptop|tablet|monitor|watch|browser/.test(e.id)).length).toBeGreaterThanOrEqual(6);
  });
  it('every path parses to finite numbers and stays near its box', () => {
    const bad: string[] = [];
    for (const e of lib) {
      expect(e.w > 0 && e.h > 0, e.id).toBe(true);
      expect(e.name.length, e.id).toBeGreaterThan(1);
      expect(e.tags.split(' ').length, e.id).toBeGreaterThanOrEqual(2);
      for (const p of [...e.parts, ...(e.over ?? [])]) {
        expect(p.c || p.s, e.id).toBeTruthy();
        expect(/NaN|Infinity|undefined/.test(p.d), e.id).toBe(false);
        expect(parsePath(p.d).length, e.id).toBeGreaterThan(1);
        const b = pathBounds(p.d);
        // geometry stays inside its box (plus half a stroke / a small overhang for tails and rays)
        const m = (p.sw ?? 0) / 2 + Math.max(e.w, e.h) * 0.06 + 1;
        if (!(b.x0 >= -m && b.y0 >= -m && b.x1 <= e.w + m && b.y1 <= e.h + m)) bad.push(`${e.id} ${JSON.stringify(b)} ${e.w}x${e.h}`);
      }
      for (const s of e.slots ?? []) expect(s.x >= -1 && s.y >= -1 && s.x + s.w <= e.w + 1 && s.y + s.h <= e.h + 1, e.id).toBe(true);
    }
    expect(bad).toEqual([]);
  });
  it('turns into valid document objects (photo slots are drop-in frames)', () => {
    const objects: Obj[] = lib.map((e, i) => libObj(e, { x: (i % 10) * 100, y: Math.floor(i / 10) * 100, w: 90, h: 90 }));
    const doc: DesignDoc = { v: 1, id: 'x', name: 'x', createdAt: 0, updatedAt: 0, size: { w: 1000, h: 6000, unit: 'px', dpi: 96 }, pages: [{ id: 'p', bg: { t: 'solid', c: '#fff' }, objects }], assets: {} };
    expect(validateDoc(doc)).toEqual([]);
    const phone = libObj(lib.find((e) => e.id === 'frame-phone')!, { x: 0, y: 0, w: 200, h: 400 });
    expect(phone.type).toBe('group');
    const slot = phone.type === 'group' ? phone.children.find((c) => (c as { app?: { kind: string } }).app?.kind === 'frame') : undefined;
    expect(slot).toBeTruthy();
    const ring = libObj(lib.find((e) => e.id === 'line-dashed-0')!, { x: 0, y: 0, w: 800, h: 40 });
    expect(ring.type === 'shape' && ring.stroke?.dash?.[0]).toBeCloseTo(36, 0);
  });
  it('is deterministic and searchable', () => {
    expect(JSON.stringify(library().slice(0, 50))).toBe(JSON.stringify(lib.slice(0, 50)));
    expect(searchLibrary('arrow').length).toBeGreaterThanOrEqual(40);
    expect(searchLibrary('phone').some((e) => e.id === 'frame-phone')).toBe(true);
    expect(searchLibrary('bubble', 'speech').length).toBeGreaterThanOrEqual(25);
    expect(searchLibrary('zzzz')).toEqual([]);
  });
  it('adds >= 30 extra photo-frame masks in unit space, distinct from the built-in ids', () => {
    const xf = extraFrames();
    expect(xf.length).toBeGreaterThanOrEqual(30);
    expect(new Set(xf.map((x) => x.id)).size).toBe(xf.length);
    for (const x of xf) {
      expect(FRAME_IDS).not.toContain(x.id);
      const b = pathBounds(x.d);
      expect(b.x0 >= -0.2 && b.y0 >= -0.2 && b.x1 <= 1.2 && b.y1 <= 1.2, `${x.id} ${JSON.stringify(b)}`).toBe(true);
      expect(b.x1 - b.x0, x.id).toBeGreaterThan(0.5);
      expect(parsePath(x.d).length).toBeGreaterThan(2);
    }
  });
});
