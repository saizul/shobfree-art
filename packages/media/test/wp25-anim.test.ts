import { describe, expect, it } from 'vitest';
import type { Page } from '@art/schema';
import { PRESETS, PRESET_BY_ID, presetsFor, poseAt, combine, IDENTITY, TRANSITIONS, transitionLayers, PAGE_STYLES, stylePatches, clusters, wordEnds, truncateRuns } from '../src/anim';

const box = { w: 200, h: 100, pageW: 1080, pageH: 1080 };
const NEW_PRESETS = ['blur-in', 'scale-down', 'zoom-out', 'flip', 'flip-up', 'drop-bounce', 'elastic', 'spin-in', 'swing-in', 'skid', 'float-in',
  'mask-up', 'mask-down', 'iris', 'words', 'words-rise', 'glitch', 'float', 'heartbeat', 'shimmer', 'swing', 'jelly', 'flash', 'tada'];
const NEW_TRANSITIONS = ['slide-up', 'push-up', 'zoom-out', 'wipe-down', 'iris', 'blinds', 'split', 'dip', 'dip-black'];
const NEW_STYLES = ['dreamy', 'cinematic', 'energetic', 'glitch', 'luxe', 'wordplay', 'party'];

describe('WP25 animation presets', () => {
  it('adds >= 20 presets with unique ids, all enter/exit/emphasis kinds covered', () => {
    expect(new Set(PRESETS.map((p) => p.id)).size).toBe(PRESETS.length);
    for (const id of NEW_PRESETS) expect(PRESET_BY_ID[id], id).toBeTruthy();
    expect(NEW_PRESETS.length).toBeGreaterThanOrEqual(20);
    expect(NEW_PRESETS.filter((id) => PRESET_BY_ID[id]!.kinds.includes('emphasis')).length).toBeGreaterThanOrEqual(7);
  });
  it('timing: entrances settle exactly at delay + ms, exits are gone at the page end', () => {
    for (const p of presetsFor('enter').filter((x) => NEW_PRESETS.includes(x.id))) {
      const anim = { enter: { type: p.id, ms: 800, delayMs: 300 }, exit: { type: p.id, ms: 600 } };
      const settled = poseAt(anim, 1100, 5000, box);
      expect(settled.alpha, p.id).toBeCloseTo(1, 5);
      expect(settled.dx, p.id).toBeCloseTo(0, 5);
      expect(settled.dy, p.id).toBeCloseTo(0, 5);
      expect(settled.sx * settled.sy, p.id).toBeCloseTo(1, 5);
      expect(settled.blur ?? 0, p.id).toBeCloseTo(0, 5);
      expect(settled.skx ?? 0, p.id).toBeCloseTo(0, 5);
      const before = poseAt(anim, 300, 5000, box);
      const end = poseAt(anim, 5000, 5000, box);
      // strictly invisible: no preset may start or end half-visible somewhere on the page
      const hidden = (q: typeof before) => q.alpha < 0.01 || q.sx < 0.01 || q.sy < 0.01 || (q.chars ?? 1) <= 0 || (!!q.clip && (q.clip.x1 <= q.clip.x0 || q.clip.y1 <= q.clip.y0));
      expect(hidden(before), `${p.id} starts at rest`).toBe(true);
      expect(hidden(end), `${p.id} exit should end away from rest`).toBe(true);
    }
  });
  it('determinism: the same time always gives the same pose', () => {
    for (const id of NEW_PRESETS) {
      const p = PRESET_BY_ID[id]!;
      const anim = p.kinds.includes('enter') ? { enter: { type: id, ms: p.ms, delayMs: 100 } } : { emphasis: { type: id, ms: p.ms, loop: true } };
      for (const t of [0, 137, 420, 777, 1999, 4321]) expect(poseAt(anim, t, 5000, box)).toEqual(poseAt(anim, t, 5000, box));
    }
  });
  it('emphasis presets are periodic', () => {
    for (const id of NEW_PRESETS.filter((x) => PRESET_BY_ID[x]!.kinds.includes('emphasis'))) {
      const a = PRESET_BY_ID[id]!.emph!(0, box), b = PRESET_BY_ID[id]!.emph!(0.999999, box);
      expect(a.sx, id).toBeCloseTo(b.sx, 3);
      expect(a.sy, id).toBeCloseTo(b.sy, 3);
      expect(a.dx, id).toBeCloseTo(b.dx, 2);
      expect(a.dy, id).toBeCloseTo(b.dy, 2);
      expect(a.alpha, id).toBeCloseTo(b.alpha, 3);
    }
  });
  it('masks exit by playing backwards (not the wipe-right rule); combine adds blur/skew', () => {
    const up = poseAt({ exit: { type: 'mask-up', ms: 1000 } }, 4500, 5000, box);
    expect(up.clip!.x0).toBe(0);
    expect(up.clip!.y0).toBeGreaterThan(0);
    const iris = poseAt({ exit: { type: 'iris', ms: 1000 } }, 4500, 5000, box);
    expect(iris.clip!.x0 + iris.clip!.x1).toBeCloseTo(1, 6);
    const c = combine({ ...IDENTITY, blur: 2, skx: 3 }, { ...IDENTITY, blur: 1, shine: 0.4 });
    expect(c).toMatchObject({ blur: 3, skx: 3, shine: 0.4 });
    expect(combine(IDENTITY, IDENTITY)).toEqual(IDENTITY);
  });
  it('word reveal is grapheme safe (Bangla conjuncts stay whole)', () => {
    const s = 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%';
    const ends = wordEnds([{ text: s }]);
    expect(ends.length).toBe(8);
    expect(ends[ends.length - 1]).toBe(clusters(s).length);
    for (let k = 1; k <= ends.length; k++) {
      const shown = truncateRuns([{ text: s }], ends[k - 1]!).map((r) => r.text).join('');
      expect(s.startsWith(shown)).toBe(true);
      expect(shown.trim().split(/\s+/).length).toBe(k);
      expect(/্$/.test(shown.trim())).toBe(false);
    }
    expect(wordEnds([{ text: 'Big ' }, { text: 'sale  today' }])).toEqual([4, 10, 15]);
    expect(wordEnds([{ text: '' }])).toEqual([]);
    expect(PRESET_BY_ID.words!.reveal).toBe('words');
    expect(PRESET_BY_ID.typewriter!.reveal).toBe('clusters');
  });
});

describe('WP25 page transitions and styles', () => {
  it('adds >= 8 transitions; every transition starts on the previous page and ends on the next', () => {
    const ids = TRANSITIONS.map((t) => t.id as string);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of NEW_TRANSITIONS) expect(ids, id).toContain(id);
    for (const id of NEW_TRANSITIONS) {
      const end = transitionLayers(id, 1, 100, 80);
      const nextVisible = end.next.alpha === 1 && end.next.dx === 0 && (end.next.dy ?? 0) === 0 && end.next.s === 1 && (!end.dip || end.dip.a === 0);
      expect(nextVisible, id).toBe(true);
      const c = end.next.clip;
      if (c?.k === 'rect') expect([c.x0, c.y0, c.x1, c.y1]).toEqual([0, 0, 1, 1]);
      if (c?.k === 'circle') expect(c.r).toBe(1);
      if (c?.k === 'blinds') expect(c.p).toBe(1);
      if (end.prevOnTop) expect(end.prev.alpha).toBe(0);
      const start = transitionLayers(id, 0, 100, 80);
      const nextHidden = start.next.alpha === 0 || Math.abs(start.next.dx) >= 100 || Math.abs(start.next.dy ?? 0) >= 80 || start.next.clipX === 0
        || (start.next.clip?.k === 'rect' && (start.next.clip.x1 <= start.next.clip.x0 || start.next.clip.y1 <= start.next.clip.y0))
        || (start.next.clip?.k === 'circle' && start.next.clip.r === 0) || (start.next.clip?.k === 'blinds' && start.next.clip.p === 0) || (!!start.prevOnTop && start.prev.alpha === 1);
      expect(nextHidden, id).toBe(true);
    }
    expect(transitionLayers('dip', 0.5, 100).dip).toEqual({ c: '#ffffff', a: 1 });
    expect(transitionLayers('push-up', 0.5, 100, 60).prev.dy).toBe(-30);
  });
  it('adds >= 6 page styles that only use known presets', () => {
    const page: Page = { id: 'p', bg: { t: 'solid', c: '#fff' }, objects: [
      { id: 't1', type: 'text', x: 100, y: 100, w: 800, h: 120, rot: 0, runs: [{ text: 'Big headline' }], font: 'inter', size: 90, weight: 700, fill: { t: 'solid', c: '#000' }, align: 'left', lineH: 1.1, ls: 0 } as never,
      { id: 't2', type: 'text', x: 100, y: 300, w: 600, h: 60, rot: 0, runs: [{ text: 'Body copy here' }], font: 'inter', size: 30, weight: 400, fill: { t: 'solid', c: '#000' }, align: 'left', lineH: 1.4, ls: 0 } as never,
      { id: 's1', type: 'shape', shape: 'rect', x: 100, y: 500, w: 200, h: 200, rot: 0, fill: { t: 'solid', c: '#f00' } } as never,
    ] };
    for (const id of NEW_STYLES) {
      const st = PAGE_STYLES.find((s) => s.id === id);
      expect(st, id).toBeTruthy();
      const patches = stylePatches(page, { w: 1080, h: 1080 }, id, (x) => PRESET_BY_ID[x]?.ms ?? 600);
      expect(patches.length).toBe(3);
      for (const x of patches) {
        expect(PRESET_BY_ID[x.anim!.enter!.type]!.kinds, id).toContain('enter');
        if (x.anim?.emphasis) expect(PRESET_BY_ID[x.anim.emphasis.type]!.kinds).toContain('emphasis');
      }
    }
  });
});
