import { describe, expect, it } from 'vitest';
import type { DesignDoc, Page, TextObj } from '@art/schema';
import {
  EASINGS, easing, PRESETS, PRESET_BY_ID, presetsFor, buildTimeline, locate, poseAt, combine, IDENTITY, charsVisible,
  transitionLayers, DEFAULT_PAGE_MS, clusters, clusterCount, truncateRuns, typewriterSteps, stepFor, stylePatches, PAGE_STYLES, docHasMotion,
  motionWindows, motionFraction, posterTime,
} from '../src/anim';

const box = { w: 200, h: 100, pageW: 1080, pageH: 1080 };
const pg = (id: string, o: Partial<Page> = {}): Page => ({ id, bg: { t: 'solid', c: '#fff' }, objects: [], ...o });

describe('easing', () => {
  it('every easing maps 0->0 and 1->1 and clamps', () => {
    for (const [id, f] of Object.entries(EASINGS)) {
      expect(f(0), id).toBeCloseTo(0, 6);
      expect(f(1), id).toBeCloseTo(1, 6);
    }
    expect(easing('ease-out')(2)).toBe(1);
    expect(easing('ease-out')(-1)).toBe(0);
    expect(easing('nope')(0.5)).toBeCloseTo(EASINGS['ease-out']!(0.5));
  });
  it('monotone easings are monotone; back-out overshoots', () => {
    for (const id of ['linear', 'ease-in', 'ease-out', 'ease-in-out', 'quad-out']) {
      let prev = -1;
      for (let i = 0; i <= 100; i++) {
        const v = EASINGS[id]!(i / 100);
        expect(v + 1e-9).toBeGreaterThanOrEqual(prev);
        prev = v;
      }
    }
    expect(Math.max(...Array.from({ length: 101 }, (_, i) => EASINGS['back-out']!(i / 100)))).toBeGreaterThan(1.05);
  });
});

describe('presets', () => {
  it('enter presets start hidden/offset and settle to identity at p=1', () => {
    for (const p of presetsFor('enter')) {
      const end = p.enter!(1, 1, box);
      expect(end.alpha, p.id).toBeCloseTo(1);
      expect(end.dx, p.id).toBeCloseTo(0);
      expect(end.dy, p.id).toBeCloseTo(0);
      expect(end.sx, p.id).toBeCloseTo(1, 1);
      expect(end.rot, p.id).toBeCloseTo(0);
      const start = p.enter!(0, 0, box);
      const visible = start.alpha > 0.01 && (start.clip ? start.clip.x1 > start.clip.x0 && start.clip.y1 > start.clip.y0 : true) && (start.sy ?? 1) > 0.99 && (start.chars ?? 1) > 0 && start.sx > 0.99 && !start.dx && !start.dy && !start.rot;
      expect(visible, `${p.id} should not start at rest`).toBe(false);
    }
  });
  it('emphasis presets are periodic (phase 0 == phase 1)', () => {
    for (const p of presetsFor('emphasis')) {
      const a = p.emph!(0, box), b = p.emph!(0.999999, box);
      expect(a.sx).toBeCloseTo(b.sx, 3);
      expect(a.dy).toBeCloseTo(b.dy, 2);
      expect(Math.cos((a.rot * Math.PI) / 180)).toBeCloseTo(Math.cos((b.rot * Math.PI) / 180), 3);
      expect(a.alpha).toBeCloseTo(b.alpha, 3);
    }
  });
  it('has the required presets with unique ids', () => {
    const ids = PRESETS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ['fade', 'rise', 'pan', 'pop', 'wipe', 'typewriter', 'bounce', 'breathe', 'pulse', 'tumble', 'neon', 'stomp']) expect(PRESET_BY_ID[id], id).toBeTruthy();
  });
});

describe('timeline', () => {
  const doc = { pages: [pg('a', { durationMs: 3000 }), pg('b', { transition: { type: 'push', ms: 600 } }), pg('c', { durationMs: 2000, transition: { type: 'dissolve', ms: 5000 } })] };
  it('sums page durations (default 5 s) and clamps transitions to the page', () => {
    const tl = buildTimeline(doc);
    expect(tl.total).toBe(3000 + DEFAULT_PAGE_MS + 2000);
    expect(tl.pages.map((p) => p.start)).toEqual([0, 3000, 8000]);
    expect(tl.pages[0]!.transition).toBeUndefined();
    expect(tl.pages[2]!.transition!.ms).toBe(2000);
    expect(buildTimeline(doc, ['c', 'a']).pages.map((p) => p.id)).toEqual(['c', 'a']);
  });
  it('locates pages and transitions', () => {
    const tl = buildTimeline(doc);
    expect(locate(tl, 0).page.id).toBe('a');
    expect(locate(tl, 2999).page.id).toBe('a');
    const b = locate(tl, 3300);
    expect(b.page.id).toBe('b');
    expect(b.local).toBe(300);
    expect(b.trans!.type).toBe('push');
    expect(b.trans!.p).toBeCloseTo(0.5, 5);
    expect(locate(tl, 4000).trans).toBeUndefined();
    expect(locate(tl, 99999).page.id).toBe('c');
    expect(locate(tl, 99999).local).toBe(2000);
    expect(docHasMotion(doc)).toBe(true);
    expect(docHasMotion({ pages: [pg('x')] })).toBe(false);
  });
  it('enter -> rest -> exit with delays', () => {
    const anim = { enter: { type: 'fade', ms: 1000, delayMs: 500 }, exit: { type: 'fade', ms: 500 } };
    expect(poseAt(anim, 0, 5000, box).alpha).toBe(0);
    expect(poseAt(anim, 500, 5000, box).alpha).toBe(0);
    const mid = poseAt(anim, 1000, 5000, box).alpha;
    expect(mid).toBeGreaterThan(0.5);
    expect(mid).toBeLessThan(1);
    expect(poseAt(anim, 2000, 5000, box)).toEqual(IDENTITY);
    expect(poseAt(anim, 4750, 5000, box).alpha).toBeGreaterThan(0);
    expect(poseAt(anim, 4750, 5000, box).alpha).toBeLessThan(1);
    expect(poseAt(anim, 5000, 5000, box).alpha).toBeCloseTo(0);
  });
  it('directional exits continue forward; wipe exits keep the right part', () => {
    const rise = poseAt({ exit: { type: 'rise', ms: 1000 } }, 4900, 5000, box);
    expect(rise.dy).toBeLessThan(0); // leaves upwards
    const wipe = poseAt({ exit: { type: 'wipe', ms: 1000 } }, 4500, 5000, box);
    expect(wipe.clip!.x1).toBe(1);
    expect(wipe.clip!.x0).toBeGreaterThan(0);
  });
  it('emphasis loops after the entrance; non-loop plays once', () => {
    const a = { enter: { type: 'fade', ms: 500 }, emphasis: { type: 'pulse', ms: 1000, loop: true } };
    expect(poseAt(a, 750, 5000, box).sx).toBeGreaterThan(1.07);
    expect(poseAt(a, 1750, 5000, box).sx).toBeCloseTo(poseAt(a, 750, 5000, box).sx, 6);
    const once = { emphasis: { type: 'pulse', ms: 1000, loop: false } };
    expect(poseAt(once, 250, 5000, box).sx).toBeGreaterThan(1.07);
    expect(poseAt(once, 1250, 5000, box).sx).toBe(1);
  });
  it('unknown presets are ignored; combine multiplies and intersects', () => {
    expect(poseAt({ enter: { type: 'zzz', ms: 100 } }, 0, 5000, box)).toEqual(IDENTITY);
    const c = combine({ ...IDENTITY, alpha: 0.5, sx: 2, clip: { x0: 0, y0: 0, x1: 0.5, y1: 1 } }, { ...IDENTITY, alpha: 0.5, dx: 3, clip: { x0: 0.2, y0: 0, x1: 1, y1: 1 }, chars: 0.3 });
    expect(c).toMatchObject({ alpha: 0.25, sx: 2, dx: 3, clip: { x0: 0.2, x1: 0.5 }, chars: 0.3 });
  });
  it('transitions draw sensible layers', () => {
    expect(transitionLayers('push', 0.5, 100)).toEqual({ prev: { dx: -50, s: 1, alpha: 1, clipX: 1 }, next: { dx: 50, s: 1, alpha: 1, clipX: 1 } });
    expect(transitionLayers('dissolve', 0.25, 100).next.alpha).toBe(0.25);
    expect(transitionLayers('wipe', 0.4, 100).next.clipX).toBe(0.4);
    expect(transitionLayers('zoom', 1, 100).next.s).toBe(1);
  });
  it('charsVisible floors and clamps', () => {
    expect(charsVisible(undefined, 10)).toBe(10);
    expect(charsVisible(0.5, 10)).toBe(5);
    expect(charsVisible(0.999, 10)).toBe(9);
    expect(charsVisible(1, 10)).toBe(10);
  });
});

describe('typewriter text (grapheme safe)', () => {
  it('never splits Bangla conjuncts', () => {
    const s = 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%';
    const cs = clusters(s);
    expect(cs.join('')).toBe(s);
    for (const c of ['ক্ষ', 'ত্র', 'শ্রী', 'দ্ব্য', 'ঙ্গ']) expect(cs).toContain(c);
    // no cluster ends with a virama (that would show a broken half-letter)
    for (const c of cs) expect(c.endsWith('্')).toBe(false);
  });
  it('truncates runs by cluster and keeps run styles', () => {
    const runs = [{ text: 'Hi ' }, { text: 'ক্ষমা', fill: '#f00' }];
    expect(clusterCount({ runs })).toBe(3 + clusters('ক্ষমা').length);
    expect(truncateRuns(runs, 2)).toEqual([{ text: 'Hi' }]);
    expect(truncateRuns(runs, 4)).toEqual([{ text: 'Hi ' }, { text: 'ক্ষ', fill: '#f00' }]);
  });
  it('step lists stay small for long texts', () => {
    expect(typewriterSteps(5)).toEqual([1, 2, 3, 4, 5]);
    const st = typewriterSteps(1000);
    expect(st.length).toBe(120);
    expect(st[st.length - 1]).toBe(1000);
    expect(stepFor(st, 9)).toBe(st.filter((x) => x <= 9).pop() ?? 0);
    expect(stepFor([3, 6], 2)).toBe(0);
  });
});

describe('page styles', () => {
  const t = (id: string, y: number, size: number): TextObj => ({ id, type: 'text', x: 100, y, w: 600, h: 80, rot: 0, opacity: 1, runs: [{ text: id }], font: 'inter', size, weight: 400, align: 'left', lineH: 1.2, letterSp: 0, fill: { t: 'solid', c: '#000' } });
  const page = pg('p', {
    objects: [
      { id: 'bgimg', type: 'shape', shape: 'rect', x: 0, y: 0, w: 1080, h: 1080, rot: 0, opacity: 1, fill: { t: 'solid', c: '#eee' } },
      t('sub', 500, 30), t('head', 200, 90),
      { id: 'dot', type: 'shape', shape: 'ellipse', x: 50, y: 900, w: 60, h: 60, rot: 0, opacity: 1, fill: { t: 'solid', c: '#f00' } },
    ],
  });
  const ms = (id: string) => PRESET_BY_ID[id]?.ms ?? 600;
  it('staggers top to bottom, keeps backdrops still, headline gets the head preset', () => {
    const r = Object.fromEntries(stylePatches(page, { w: 1080, h: 1080 }, 'story', ms).map((x) => [x.id, x.anim]));
    expect(r.bgimg).toBeUndefined();
    expect(r.head!.enter!.type).toBe('typewriter');
    expect(r.sub!.enter!.type).toBe('fade');
    expect(r.head!.enter!.delayMs!).toBeLessThan(r.sub!.enter!.delayMs!);
    expect(r.sub!.enter!.delayMs!).toBeLessThan(r.dot!.enter!.delayMs!);
  });
  it('every style produces valid presets; none clears', () => {
    for (const s of PAGE_STYLES) {
      for (const x of stylePatches(page, { w: 1080, h: 1080 }, s.id, ms)) {
        if (x.anim?.enter) expect(PRESET_BY_ID[x.anim.enter.type], s.id).toBeTruthy();
        if (x.anim?.emphasis) expect(PRESET_BY_ID[x.anim.emphasis.type]!.kinds).toContain('emphasis');
      }
    }
    expect(stylePatches(page, { w: 1080, h: 1080 }, 'none', ms).every((x) => x.anim === undefined)).toBe(true);
  });
  it('a doc with anims is still a valid DesignDoc shape', () => {
    const d: Pick<DesignDoc, 'pages'> = { pages: [page] };
    expect(docHasMotion(d)).toBe(false);
  });
});

describe('motion windows and poster time', () => {
  const o = (id: string, anim: any) => ({ id, type: 'shape', shape: 'rect', x: 0, y: 0, w: 10, h: 10, rot: 0, opacity: 1, fill: { t: 'solid', c: '#000' }, anim }) as any;
  const doc = {
    pages: [
      pg('a', { durationMs: 2000, objects: [o('x', { enter: { type: 'fade', ms: 500 } })] }),
      pg('b', { durationMs: 4000, transition: { type: 'slide', ms: 400 }, objects: [o('y', { enter: { type: 'pop', ms: 600, delayMs: 800 }, emphasis: { type: 'pulse', ms: 1000, loop: true } })] }),
    ],
  };
  const tl = buildTimeline(doc);
  it('merges windows per page', () => {
    expect(motionWindows(doc.pages[0]!, tl.pages[0]!)).toEqual([[0, 500]]);
    expect(motionWindows(doc.pages[1]!, tl.pages[1]!)).toEqual([[0, 400], [800, 4000]]);
    expect(motionFraction(doc, tl)).toBeCloseTo((500 + 400 + 3200) / 6000, 6);
  });
  it('poster time moves out of entrances (loops ignored)', () => {
    expect(posterTime(doc, tl, 0.5)).toBe(2000 + 1400);
    expect(posterTime(doc, tl, 0.1)).toBe(600);
  });
});
