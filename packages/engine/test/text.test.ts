import { describe, expect, it } from 'vitest';
import type { TextObj } from '@art/schema';
import {
  caretRect,
  graphemes,
  layoutCurve,
  layoutText,
  offsetAt,
  selectionRects,
  snapToGrapheme,
  spliceRuns,
  transformText,
  shapeGeometry,
  qrMatrix,
  linearPoints,
  type Measurer,
} from '../src/core';

/** Fake measurer: every grapheme = 0.5em (+ letter spacing), asc 0.8em, desc 0.2em. */
const M: Measurer = {
  width: (t, st) => graphemes(t).length * (st.size * 0.5 + st.letterSp * st.size),
  metrics: (st) => ({ asc: st.size * 0.8, desc: st.size * 0.2 }),
};

const txt = (text: string, extra: Partial<TextObj> = {}): TextObj => ({
  id: 't',
  type: 'text',
  x: 0,
  y: 0,
  w: 100,
  h: 20,
  rot: 0,
  opacity: 1,
  runs: [{ text }],
  font: 'f',
  size: 10,
  weight: 400,
  align: 'left',
  lineH: 1.5,
  letterSp: 0,
  fill: { t: 'solid', c: '#000' },
  ...extra,
});

describe('graphemes (Bangla clusters)', () => {
  it('keeps conjuncts whole', () => {
    const g = graphemes('ক্ষ ত্র শ্রী');
    expect(g[0]).toBe('ক্ষ');
    expect(g).toContain('ত্র');
    expect(g).toContain('শ্রী');
  });
  it('snaps offsets out of clusters', () => {
    const s = 'ক্ষা';
    expect(snapToGrapheme(s, 1)).toBe(0);
    expect(snapToGrapheme(s, 3)).toBe(s.length);
  });
});

describe('layoutText', () => {
  it('wraps at spaces and measures height', () => {
    // each grapheme 5px; box 100px -> 20 graphemes per line
    const L = layoutText(txt('aaaa bbbb cccc dddd eeee ffff'), M);
    expect(L.lines.length).toBe(2);
    expect(L.lines[0]!.segs[0]!.text).toBe('aaaa bbbb cccc dddd ');
    expect(L.height).toBe(30);
    expect(L.lines[1]!.top).toBe(15);
    // baseline centred in the 15px line box: (15-10)/2 + 8
    expect(L.lines[0]!.baseline).toBe(10.5);
  });
  it('paragraphs, empty lines and long words', () => {
    const L = layoutText(txt('ab\n\n' + 'x'.repeat(45)), M);
    expect(L.lines.map((l) => [l.start, l.end, l.para])).toEqual([
      [0, 2, 0],
      [3, 3, 1],
      [4, 24, 2],
      [24, 44, 2],
      [44, 49, 2],
    ]);
  });
  it('align center/right and justify', () => {
    expect(layoutText(txt('abcd', { align: 'center' }), M).lines[0]!.x).toBe(40);
    expect(layoutText(txt('abcd', { align: 'right' }), M).lines[0]!.x).toBe(80);
    const J = layoutText(txt('aaaa bbbb cccc dddd eeee ffff', { align: 'justify', w: 90 }), M);
    const l0 = J.lines[0]!;
    const last = l0.segs[l0.segs.length - 1]!;
    expect(last.x + M.width(last.text.trimEnd(), last.st)).toBeCloseTo(90);
    expect(J.lines[1]!.segs.length).toBe(1); // last line not justified
  });
  it('rich runs keep their styles and the tallest run sets the line height', () => {
    const o = txt('', { runs: [{ text: 'ab ' }, { text: 'CD', size: 20, fill: '#f00' }] });
    const L = layoutText(o, M);
    expect(L.lines[0]!.segs.map((s) => [s.text, s.st.size, s.st.fill])).toEqual([
      ['ab ', 10, undefined],
      ['CD', 20, '#f00'],
    ]);
    expect(L.lines[0]!.h).toBe(30);
  });
  it('lists indent and number paragraphs', () => {
    const L = layoutText(txt('one\ntwo', { list: 'number' }), M);
    expect(L.lines[1]!.marker!.text).toBe('2.');
    expect(L.lines[0]!.x).toBeGreaterThan(0);
  });
  it('caret, selection and hit testing', () => {
    const L = layoutText(txt('abcd efgh'), M);
    expect(caretRect(L, 2, M)).toMatchObject({ x: 10, y: 0, h: 15 });
    expect(offsetAt(L, 11, 3, M)).toBe(2);
    expect(selectionRects(L, 1, 3, M)).toEqual([{ x: 5, y: 0, w: 10, h: 15 }]);
  });
  it('case transform keeps length (Bangla untouched)', () => {
    expect(transformText('hello ঈদ', 'upper')).toBe('HELLO ঈদ');
    expect(transformText('hello world', 'title')).toBe('Hello World');
  });
});

describe('spliceRuns', () => {
  const runs = [{ text: 'Hello ' }, { text: 'world', weight: 700 }];
  it('insert inherits style of the char before', () => {
    expect(spliceRuns(runs, 'Hello worlds!')).toEqual([{ text: 'Hello ' }, { text: 'worlds!', weight: 700 }]);
    expect(spliceRuns(runs, 'Hey Hello world')).toEqual([{ text: 'Hey Hello ' }, { text: 'world', weight: 700 }]);
  });
  it('delete across runs and to empty', () => {
    expect(spliceRuns(runs, 'Held')).toEqual([{ text: 'Hel' }, { text: 'd', weight: 700 }]);
    expect(spliceRuns(runs, '')).toEqual([{ text: '' }]);
  });
  it('Bangla replace', () => {
    expect(spliceRuns([{ text: 'ঈদ মোবারক' }], 'ঈদ মুবারক')).toEqual([{ text: 'ঈদ মুবারক' }]);
  });
});

describe('curved text', () => {
  it('places whole clusters along an arc', () => {
    const o = txt('ক্ষ ত্র শ্রী', { curve: 50, w: 200 });
    const C = layoutCurve(o, M);
    expect(C.glyphs.map((g) => g.text)).toEqual(graphemes('ক্ষ ত্র শ্রী'));
    // symmetric arc: first and last glyph rotate opposite ways, same height
    const a = C.glyphs[0]!,
      b = C.glyphs[C.glyphs.length - 1]!;
    expect(a.rot).toBeCloseTo(-b.rot);
    expect(a.y).toBeCloseTo(b.y);
    expect(a.rot).toBeLessThan(0);
    // arcing up: middle glyph higher than ends
    const mid = C.glyphs[Math.floor(C.glyphs.length / 2)]!;
    expect(mid.y).toBeLessThan(a.y);
    const D = layoutCurve({ ...o, curve: -50 }, M);
    expect(D.glyphs[Math.floor(D.glyphs.length / 2)]!.y).toBeGreaterThan(D.glyphs[0]!.y);
    expect(C.height).toBeGreaterThan(10);
  });
});

describe('geometry helpers', () => {
  it('shape paths', () => {
    expect(shapeGeometry({ shape: 'rect', w: 10, h: 10 } as any).d).toBe('M0 0H10V10H0Z');
    expect(shapeGeometry({ shape: 'arrow', w: 100, h: 10, stroke: { c: '#000', w: 2 } } as any).heads.length).toBe(1);
    expect(shapeGeometry({ shape: 'star', w: 10, h: 10 } as any).d.split('L').length).toBe(10);
  });
  it('qr matrix encodes utf-8', () => {
    const m = qrMatrix('https://art.shobfree.com/বাংলা');
    expect(m.size).toBeGreaterThanOrEqual(21);
    expect(m.dark.some((v) => v)).toBe(true);
  });
  it('css gradient angles', () => {
    const q = linearPoints(90, 100, 50);
    expect([q.x0, q.y0, q.x1, q.y1].map((v) => Math.round(v) + 0)).toEqual([0, 25, 100, 25]);
    const p = linearPoints(180, 100, 50);
    expect([p.x0, p.y0, p.x1, p.y1].map((v) => Math.round(v) + 0)).toEqual([50, 0, 50, 50]);
  });
});
