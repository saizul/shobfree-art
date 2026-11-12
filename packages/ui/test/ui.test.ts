import { describe, expect, it } from 'vitest';
import { newDoc, newPage, validateDoc, type Obj } from '@art/schema';
import { applyCommand, History } from '../src/mock/core';
import { kmeans } from '../src/lib/kmeans';
import { keyToAction } from '../src/lib/keymap';
import { fillCss, hsvToRgb, normHex, parseColor, rgbToHsv, toHex, docColors } from '../src/lib/color';
import en from '../src/i18n/en.json';
import bn from '../src/i18n/bn.json';
import { num, t, locale } from '../src/i18n';

const rect = (id: string, x: number, y = 0, w = 100, h = 100): Obj => ({ id, type: 'shape', shape: 'rect', x, y, w, h, rot: 0, opacity: 1, fill: { t: 'solid', c: '#ff0000' } });

describe('i18n', () => {
  it('en and bn have exactly the same keys and no empty strings', () => {
    expect(Object.keys(bn).sort()).toEqual(Object.keys(en).sort());
    for (const [k, v] of Object.entries(bn)) expect(v, k).not.toBe('');
  });
  it('bn strings are actually Bangla (not English copies) for UI words', () => {
    const same = Object.keys(en).filter((k) => (en as any)[k] === (bn as any)[k] && !/^(app\.name|text\.(bnHeading|defaultBn)|dl\.(png|jpg|webp|svg|pdf)|tb\.[xy])$/.test(k));
    expect(same).toEqual([]);
  });
  it('interpolates and localises digits', () => {
    locale.value = 'bn';
    expect(t('pages.page', { n: 12 })).toBe('পেজ ১২');
    expect(num(50)).toBe('৫০');
    locale.value = 'en';
    expect(t('pages.of', { n: 1, m: 3 })).toBe('Page 1 of 3');
  });
});

describe('mock document core', () => {
  it('adds, updates, reorders and removes objects; result stays valid', () => {
    let d = newDoc();
    const p = d.pages[0]!.id;
    d = applyCommand(d, { type: 'obj.add', pageId: p, obj: rect('a', 0) });
    d = applyCommand(d, { type: 'obj.add', pageId: p, obj: rect('b', 200) });
    d = applyCommand(d, { type: 'obj.update', pageId: p, id: 'a', patch: { x: 50 } });
    expect(d.pages[0]!.objects[0]!.x).toBe(50);
    d = applyCommand(d, { type: 'obj.reorder', pageId: p, id: 'a', to: 'front' });
    expect(d.pages[0]!.objects.map((o) => o.id)).toEqual(['b', 'a']);
    expect(validateDoc(d)).toEqual([]);
    d = applyCommand(d, { type: 'obj.remove', pageId: p, ids: ['a'] });
    expect(d.pages[0]!.objects.map((o) => o.id)).toEqual(['b']);
  });
  it('groups, moves group children, ungroups', () => {
    let d = newDoc();
    const p = d.pages[0]!.id;
    d = applyCommand(d, { type: 'batch', cmds: [{ type: 'obj.add', pageId: p, obj: rect('a', 0) }, { type: 'obj.add', pageId: p, obj: rect('b', 200) }] });
    d = applyCommand(d, { type: 'obj.group', pageId: p, ids: ['a', 'b'], groupId: 'g' });
    const g = d.pages[0]!.objects[0]!;
    expect(g.type).toBe('group');
    expect([g.x, g.w]).toEqual([0, 300]);
    d = applyCommand(d, { type: 'obj.update', pageId: p, id: 'g', patch: { x: 10 } });
    d = applyCommand(d, { type: 'obj.ungroup', pageId: p, id: 'g' });
    expect(d.pages[0]!.objects.map((o) => o.x)).toEqual([10, 210]);
  });
  it('aligns to page and distributes', () => {
    let d = newDoc({ w: 1000, h: 1000 });
    const p = d.pages[0]!.id;
    d = applyCommand(d, { type: 'batch', cmds: ['a', 'b', 'c'].map((id, i) => ({ type: 'obj.add' as const, pageId: p, obj: rect(id, i * 100) })) });
    d = applyCommand(d, { type: 'obj.align', pageId: p, ids: ['a'], to: 'right', relativeTo: 'page' });
    expect(d.pages[0]!.objects[0]!.x).toBe(900);
    d = applyCommand(d, { type: 'obj.distribute', pageId: p, ids: ['a', 'b', 'c'], axis: 'h' });
    expect(d.pages[0]!.objects.map((o) => o.x).sort((a, b) => a - b)).toEqual([100, 500, 900]);
  });
  it('pages: add, duplicate with new ids, reorder, remove', () => {
    let d = newDoc();
    const p0 = d.pages[0]!.id;
    d = applyCommand(d, { type: 'obj.add', pageId: p0, obj: rect('a', 0) });
    d = applyCommand(d, { type: 'page.duplicate', pageId: p0, newId: 'p1' });
    expect(d.pages[1]!.objects[0]!.id).not.toBe('a');
    const np = newPage();
    d = applyCommand(d, { type: 'page.add', page: np, index: 0 });
    d = applyCommand(d, { type: 'page.reorder', pageId: np.id, to: 2 });
    expect(d.pages.map((p) => p.id)).toEqual([p0, 'p1', np.id]);
    d = applyCommand(d, { type: 'page.remove', pageId: 'p1' });
    expect(d.pages.length).toBe(2);
    expect(validateDoc(d)).toEqual([]);
  });
  it('resize with content scaling keeps content centred', () => {
    let d = newDoc({ w: 1000, h: 1000 });
    const p = d.pages[0]!.id;
    d = applyCommand(d, { type: 'obj.add', pageId: p, obj: rect('a', 450, 450, 100, 100) });
    d = applyCommand(d, { type: 'doc.resize', w: 2000, h: 1000, scaleContent: true });
    const o = d.pages[0]!.objects[0]!;
    expect([o.x, o.y, o.w]).toEqual([950, 450, 100]);
  });
  it('history coalesces rapid slider updates into one undo step', () => {
    const h = new History();
    let d = newDoc();
    const p = d.pages[0]!.id;
    const d0 = d;
    d = applyCommand(d, { type: 'obj.add', pageId: p, obj: rect('a', 0) });
    h.push(d0, { type: 'obj.add', pageId: p, obj: rect('a', 0) }, 0);
    const d1 = d;
    for (let i = 1; i <= 5; i++) {
      const before = d;
      d = applyCommand(d, { type: 'obj.update', pageId: p, id: 'a', patch: { opacity: 1 - i / 10 } });
      h.push(before, { type: 'obj.update', pageId: p, id: 'a', patch: { opacity: 0 } }, 1000 + i * 100);
    }
    expect(h.undo(d)).toBe(d1);
  });
});

describe('colour helpers', () => {
  it('parses and normalises', () => {
    expect(normHex('#ABC')).toBe('#aabbcc');
    expect(normHex('rgba(255, 0, 0, 0.5)')).toBe('#ff000080');
    expect(parseColor('nope')).toBeNull();
  });
  it('hsv round-trips', () => {
    for (const c of ['#4f46e5', '#dc2626', '#000000', '#ffffff', '#16a34a']) expect(toHex(hsvToRgb(rgbToHsv(parseColor(c)!)))).toBe(c);
  });
  it('gradient css + doc colours', () => {
    expect(fillCss({ t: 'linear', angle: 90, stops: [{ o: 0, c: '#000' }, { o: 1, c: '#fff' }] })).toBe('linear-gradient(90deg, #000 0%, #fff 100%)');
    const d = newDoc();
    d.pages[0]!.objects.push(rect('a', 0));
    expect(docColors(d)).toEqual(expect.arrayContaining(['#ffffff', '#ff0000']));
  });
  it('k-means finds the dominant colours', () => {
    const px = new Uint8ClampedArray(4 * 300);
    for (let i = 0; i < 300; i++) { const red = i < 200; px.set(red ? [250, 10, 10, 255] : [10, 10, 250, 255], i * 4); }
    const c = kmeans(px, 2);
    expect(c[0]).toBe('#fa0a0a');
    expect(c[1]).toBe('#0a0afa');
  });
});

describe('keyboard map', () => {
  const k = (key: string, m: Partial<KeyboardEvent> = {}) => keyToAction({ key, ctrlKey: false, metaKey: false, shiftKey: false, altKey: false, ...m } as KeyboardEvent);
  it('maps the documented shortcuts', () => {
    expect(k('z', { metaKey: true })).toBe('undo');
    expect(k('Z', { ctrlKey: true, shiftKey: true })).toBe('redo');
    expect(k('y', { ctrlKey: true })).toBe('redo');
    expect(k('d', { ctrlKey: true })).toBe('duplicate');
    expect(k('g', { ctrlKey: true })).toBe('group');
    expect(k('g', { ctrlKey: true, shiftKey: true })).toBe('ungroup');
    expect(k('Delete')).toBe('delete');
    expect(k('ArrowLeft', { shiftKey: true })).toEqual({ nudge: [-10, 0] });
    expect(k('a', { metaKey: true })).toBe('selectAll');
    expect(k('+')).toBe('zoomIn');
    expect(k('-')).toBe('zoomOut');
    expect(k('t')).toBe('text');
    expect(k('r')).toBe('rect');
    expect(k('?')).toBe('help');
    expect(k('x')).toBeNull();
  });
});
