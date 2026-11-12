import { describe, expect, it } from 'vitest';
import { newDoc, textOf, validateDoc, walk, type GroupObj, type Obj, type Page, type TextObj } from '@art/schema';
import { applyCommand } from '@art/engine/core';
import { buildTable, defaultCells, parseCsv, resizeCells, tableCells, TABLE_DEFAULTS } from '../src/lib/table';
import { buildChart, defaultChart, niceScale, slicePath } from '../src/lib/chart';
import { bulkPages, pageFields } from '../src/lib/bulk';
import { erasedBy, strokeObj, strokesObj } from '../src/lib/draw';
import { connectorD, connectorObj } from '../src/lib/connector';
import { appKind } from '../src/lib/app';
import { distToPath, mapPath, parsePath, pathBounds, samplePath, scalePathD } from '@art/engine/core';
import { copyStyle, styleFor } from '../src/lib/style';
import { tidyPatches } from '../src/lib/tidy';
import { findAll, replaceAllCmd } from '../src/lib/findreplace';
import { mockupPage, paletteMap, recolorPage, textFxPatch, pageColors } from '../src/lib/looks';
import { scaleBytes, vectorEstimate } from '../src/lib/estimate';

const docWith = (...objs: Obj[]) => {
  const d = newDoc();
  d.pages[0]!.objects = objs;
  return d;
};

describe('path data helpers', () => {
  it('parses relative/short commands into absolute segments', () => {
    const s = parsePath('m10 10 h20 v10 l-5 5 z');
    expect(s.map((g) => g.c)).toEqual(['M', 'L', 'L', 'L', 'Z']);
    expect(s[3]!.p).toEqual([25, 25]);
  });
  it('scales and translates (arcs included)', () => {
    expect(scalePathD('M0 0L10 20', 2, 0.5)).toBe('M0 0L20 10');
    expect(mapPath('M0 0A5 5 0 0 1 10 0', 2, 1, 1, 1)).toBe('M1 1A10 5 0 0 1 21 1');
  });
  it('samples, measures distance and bounds', () => {
    const d = 'M0 0C0 0 100 0 100 0';
    expect(pathBounds('M10 10L50 30')).toEqual({ x: 10, y: 10, w: 40, h: 20 });
    expect(distToPath(d, { x: 50, y: 7 })).toBeCloseTo(7, 0);
    expect(samplePath('M0 0L10 0M20 0L30 0', 5).some((p) => Number.isNaN(p.x))).toBe(true);
  });
});

describe('freehand drawing', () => {
  it('turns a stroke into a valid path object with box-space d', () => {
    const o = strokeObj([{ x: 100, y: 100 }, { x: 150, y: 140 }, { x: 200, y: 110 }, { x: 260, y: 160 }], 'pen', '#ff0000', 6)!;
    expect(o.type).toBe('path');
    expect(o.x).toBeCloseTo(100, 0);
    const b = pathBounds(o.d);
    expect(b.x).toBeCloseTo(0, 0);
    expect(b.w).toBeCloseTo(o.w, 0);
    expect(validateDoc(docWith(o))).toEqual([]);
    expect(erasedBy([o], { x: 150, y: 140 }, 4)).toEqual([o.id]);
    expect(erasedBy([o], { x: 150, y: 400 }, 4)).toEqual([]);
  });
  it('merges signature strokes into one object', () => {
    const o = strokesObj([[{ x: 0, y: 0 }, { x: 10, y: 10 }], [{ x: 20, y: 0 }, { x: 30, y: 5 }, { x: 40, y: 0 }]], 'signature', '#000', 4)!;
    expect(o.d.match(/M/g)!.length).toBe(2);
    expect(o.name).toBe('Signature');
  });
  it('resizing a path via a group transform rescales d', () => {
    const o = strokeObj([{ x: 0, y: 0 }, { x: 100, y: 50 }], 'pen', '#000', 4)!;
    const g: GroupObj = { id: 'g', type: 'group', x: 0, y: 0, w: 100, h: 50, rot: 0, opacity: 1, children: [o] };
    let d = docWith(g);
    d = applyCommand(d, { type: 'obj.update', pageId: d.pages[0]!.id, id: 'g', patch: { w: 200, h: 100 } }).doc;
    const c = (d.pages[0]!.objects[0] as GroupObj).children[0] as typeof o;
    expect(pathBounds(c.d).w).toBeCloseTo(200, 0);
  });
});

describe('tables', () => {
  it('builds a valid group with header row and keeps texts through a resize', () => {
    const cells = defaultCells(3, 2, true);
    cells[1]![0] = 'ক্ষ ত্র শ্রী';
    const g = buildTable({ ...TABLE_DEFAULTS, rows: 3, cols: 2 }, cells, { x: 10, y: 20, w: 400, h: 300 }, 'tb');
    expect(g.children.length).toBe(12);
    expect(validateDoc(docWith(g))).toEqual([]);
    expect(appKind(g, 'table')!.rows).toBe(3);
    const head = g.children.find((c) => c.id === 'tb-t0x0') as TextObj;
    expect(head.weight).toBe(700);
    expect(tableCells(g, 3, 2)[1]![0]).toBe('ক্ষ ত্র শ্রী');
    const bigger = buildTable({ ...TABLE_DEFAULTS, rows: 4, cols: 3 }, resizeCells(tableCells(g, 3, 2), 4, 3), g, 'tb');
    expect(tableCells(bigger, 4, 3)[1]![0]).toBe('ক্ষ ত্র শ্রী');
    expect(bigger.children.length).toBe(24);
    // cells tile the box exactly
    const rects = bigger.children.filter((c) => c.type === 'shape');
    expect(Math.max(...rects.map((r) => r.x + r.w))).toBeCloseTo(410, 1);
    expect(Math.max(...rects.map((r) => r.y + r.h))).toBeCloseTo(320, 1);
  });
  it('parses CSV with quotes and TSV', () => {
    expect(parseCsv('name,city\n"Doe, Jane",Dhaka\r\nAmin,"Say ""hi"""\n')).toEqual([['name', 'city'], ['Doe, Jane', 'Dhaka'], ['Amin', 'Say "hi"']]);
    expect(parseCsv('a\tb\n1\t2')).toEqual([['a', 'b'], ['1', '2']]);
  });
});

describe('charts', () => {
  it('nice scale', () => {
    expect(niceScale(35)).toEqual({ max: 40, step: 10 });
    expect(niceScale(0.7).max).toBeCloseTo(0.8);
  });
  it('builds every chart type as valid vector objects', () => {
    for (const type of ['bar', 'hbar', 'line', 'area', 'pie', 'donut'] as const) {
      const g = buildChart(defaultChart(type), { x: 0, y: 0, w: 800, h: 600 }, 'c' + type);
      expect(validateDoc(docWith(g)), type).toEqual([]);
      expect(g.children.length, type).toBeGreaterThan(5);
      const titles = g.children.filter((c) => c.type === 'text').map((c) => textOf(c as TextObj));
      expect(titles).toContain(defaultChart(type).title);
    }
    const bar = buildChart(defaultChart('bar'), { x: 0, y: 0, w: 800, h: 600 }, 'b');
    expect(bar.children.filter((c) => c.type === 'shape' && c.fill.t === 'solid' && c.fill.c === '#0738ca').length).toBeGreaterThanOrEqual(5);
    const pie = buildChart(defaultChart('pie'), { x: 0, y: 0, w: 600, h: 600 }, 'p');
    expect(pie.children.filter((c) => c.type === 'shape' && c.shape === 'path').length).toBe(4);
  });
  it('slice paths', () => {
    expect(slicePath(50, 50, 50, 0, Math.PI / 2)).toBe('M50 50L50 0A50 50 0 0 1 100 50Z');
    expect(slicePath(50, 50, 50, 0, Math.PI * 2, 20)).toContain('M50 30');
  });
});

describe('connectors', () => {
  it('elbow and curved arrows', () => {
    expect(connectorD({ kind: 'connector', style: 'elbow', start: 'none', end: 'none' }, 100, 50, 4)).toBe('M0 50L50 50L50 0L100 0');
    const o = connectorObj({ kind: 'connector', style: 'curved', start: 'arrow', end: 'arrow' }, { x: 0, y: 0, w: 200, h: 100 });
    expect(o.d!.match(/M/g)!.length).toBe(3);
    expect(validateDoc(docWith(o))).toEqual([]);
  });
});

describe('bulk create', () => {
  const tpl = (): Page => ({
    id: 'p', bg: { t: 'solid', c: '#fff' },
    objects: [
      { id: 'a', type: 'text', x: 0, y: 0, w: 100, h: 20, rot: 0, opacity: 1, runs: [{ text: 'Dear {{Name}}, see you in {{ city }}' }], font: 'inter', size: 20, weight: 400, align: 'left', lineH: 1.2, letterSp: 0, fill: { t: 'solid', c: '#000' } },
      { id: 'b', type: 'text', name: 'Amount', x: 0, y: 30, w: 100, h: 20, rot: 0, opacity: 1, runs: [{ text: '0' }], font: 'inter', size: 20, weight: 400, align: 'left', lineH: 1.2, letterSp: 0, fill: { t: 'solid', c: '#000' } },
    ],
  });
  it('fills placeholders and named layers, with fresh ids', () => {
    expect(pageFields(tpl())).toEqual(['Name', 'city']);
    const pages = bulkPages(tpl(), ['name', 'City', 'amount'], [['Rahim', 'ঢাকা', '৫০০'], ['Karim', 'Sylhet', '20']]);
    expect(pages.length).toBe(2);
    expect(textOf(pages[0]!.objects[0] as TextObj)).toBe('Dear Rahim, see you in ঢাকা');
    expect(textOf(pages[1]!.objects[1] as TextObj)).toBe('20');
    const ids = pages.flatMap((p) => [p.id, ...[...walk(p.objects)].map((o) => o.id)]);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).not.toContain('a');
  });
});

const txt = (id: string, text: string, o: Partial<TextObj> = {}): TextObj => ({ id, type: 'text', x: 0, y: 0, w: 100, h: 20, rot: 0, opacity: 1, runs: [{ text }], font: 'inter', size: 40, weight: 400, align: 'left', lineH: 1.2, letterSp: 0, fill: { t: 'solid', c: '#111827' }, ...o });

describe('copy style, tidy, find & replace, looks, estimates', () => {
  it('format painter maps styles across types sensibly', () => {
    const a = txt('a', 'x', { font: 'lora', weight: 700, fill: { t: 'solid', c: '#ff0000' }, shadow: { c: '#000', x: 1, y: 1, blur: 2 } });
    const b = txt('b', 'y');
    expect(styleFor(copyStyle(a), b)).toMatchObject({ font: 'lora', weight: 700, fill: { t: 'solid', c: '#ff0000' } });
    const shape: Obj = { id: 's', type: 'shape', shape: 'rect', x: 0, y: 0, w: 10, h: 10, rot: 0, opacity: 0.5, fill: { t: 'solid', c: '#00ff00' } };
    const p = styleFor(copyStyle(a), shape) as Record<string, unknown>;
    expect(p.fill).toEqual({ t: 'solid', c: '#ff0000' });
    expect(p.font).toBeUndefined();
    expect(p.shadow).toBeTruthy();
  });
  it('tidy up lays objects on a grid with equal gaps', () => {
    const objs = [0, 1, 2, 3].map((i): Obj => ({ id: 'o' + i, type: 'shape', shape: 'rect', x: i * 37 + (i % 2) * 5, y: (i % 3) * 23, w: 40, h: 40, rot: 0, opacity: 1, fill: { t: 'solid', c: '#000' } }));
    const ps = tidyPatches(objs);
    const xs = [...new Set(ps.map((p) => p.patch.x))].sort((a, b) => a! - b!);
    expect(xs.length).toBe(2);
    expect(xs[1]! - xs[0]!).toBe(40 + Math.round(40 * 0.12));
  });
  it('find & replace across pages (Bangla too) as one command', () => {
    const d = docWith(txt('a', 'Eid Mubarak, eid!'), txt('b', 'ঈদ মোবারক'));
    expect(findAll(d, 'eid').reduce((n, h) => n + h.count, 0)).toBe(2);
    expect(findAll(d, 'Eid', true).reduce((n, h) => n + h.count, 0)).toBe(1);
    expect(findAll(d, 'মোবারক')[0]!.id).toBe('b');
    const c = replaceAllCmd(d, 'eid', 'Ramadan')!;
    const out = applyCommand(d, c).doc;
    expect(textOf(out.pages[0]!.objects[0] as TextObj)).toBe('Ramadan Mubarak, Ramadan!');
  });
  it('text effects, palettes and mockups produce valid data', () => {
    expect(textFxPatch(txt('a', 'x'), 'neon').glow).toBeTruthy();
    expect(textFxPatch(txt('a', 'x', { shadow: { c: '#000', x: 1, y: 1, blur: 1 } }), 'none').shadow).toBeUndefined();
    const d = docWith(txt('a', 'x', { fill: { t: 'solid', c: '#111111' } }));
    d.pages[0]!.bg = { t: 'solid', c: '#ffffff' };
    const m = paletteMap(pageColors(d.pages[0]!), ['#ffeedd', '#002244', '#888888']);
    const np = recolorPage(d.pages[0]!, m);
    expect((np.objects[0] as TextObj).fill).toEqual({ t: 'solid', c: '#002244' }); // dark stays dark
    expect(np.bg).toEqual({ t: 'solid', c: '#ffeedd' });
    for (const id of ['phone', 'laptop', 'poster', 'tablet'] as const) {
      const dd = newDoc();
      dd.assets.x = { id: 'x', mime: 'image/png', w: 1080, h: 1080, url: '/x.png' };
      dd.pages.push(mockupPage(id, dd, 'x', 1080, 1080));
      expect(validateDoc(dd), id).toEqual([]);
    }
  });
  it('size estimates', () => {
    expect(scaleBytes(1000, 100, 100)).toBe(1000);
    expect(scaleBytes(1000, 100, 400)).toBeGreaterThan(3000);
    const d = docWith(txt('a', 'hello'));
    expect(vectorEstimate(d, [d.pages[0]!.id], 'pdf', () => 0)).toBeGreaterThan(45_000);
  });
});
