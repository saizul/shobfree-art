import { describe, expect, it } from 'vitest';
import type { FontFamily } from '@art/schema';
import { filterFonts, flattenRows, visibleRange, ROW_H, WROW_H } from '../src/lib/fontlist';

const fam = (id: string, o: Partial<FontFamily> = {}): FontFamily => ({
  id, name: id.replace(/-/g, ' '), script: 'latin', category: 'sans', license: 'OFL-1.1', source: 'x', weights: [400], italic: false, files: { '400': { latin: '/x.woff2' } }, bytes: {}, ...o,
});
const FAMS = [
  fam('inter', { popular: 50, weights: [400, 700] }),
  fam('hind-siliguri', { script: 'bn', popular: 100, weights: [400, 500, 700], files: { '400': { latin: 'a', bengali: 'b' } } }),
  fam('lora', { category: 'serif', italic: true, weights: [400, 700], files: { '400': { latin: 'a' }, '400i': { latin: 'b' }, '700': { latin: 'c' } } }),
  fam('caveat', { category: 'handwriting' }),
];

describe('font picker list', () => {
  it('filters by tab, search and recents', () => {
    expect(filterFonts(FAMS, 'all', '', []).map((f) => f.id)).toEqual(['hind-siliguri', 'inter', 'caveat', 'lora']);
    expect(filterFonts(FAMS, 'bn', '', []).map((f) => f.id)).toEqual(['hind-siliguri']);
    expect(filterFonts(FAMS, 'serif', '', []).map((f) => f.id)).toEqual(['lora']);
    expect(filterFonts(FAMS, 'all', 'CAV', []).map((f) => f.id)).toEqual(['caveat']);
    expect(filterFonts(FAMS, 'recent', '', ['lora', 'nope', 'inter']).map((f) => f.id)).toEqual(['lora', 'inter']);
  });
  it('searches style tags (WP25)', () => {
    const tagged = [...FAMS, fam('league-gothic', { tags: ['condensed', 'display'] } as Partial<FontFamily>), fam('sniglet', { tags: ['rounded'] } as Partial<FontFamily>)];
    expect(filterFonts(tagged, 'all', 'condensed', []).map((f) => f.id)).toEqual(['league-gothic']);
    expect(filterFonts(tagged, 'all', 'round', []).map((f) => f.id)).toEqual(['sniglet']);
  });
  it('expands weights (and italics that exist) under one family', () => {
    const rows = flattenRows(filterFonts(FAMS, 'serif', '', []), 'lora');
    expect(rows.map((r) => (r.k === 'fam' ? r.f.id : `${r.w}${r.italic ? 'i' : ''}`))).toEqual(['lora', '400', '400i', '700']);
    expect(flattenRows(FAMS, 'caveat').length).toBe(4); // single weight: nothing to expand
  });
  it('virtualises with mixed row heights', () => {
    const many = Array.from({ length: 500 }, (_, i) => fam('f' + i));
    const rows = flattenRows(many, null);
    const r = visibleRange(rows, ROW_H * 100, 320, 2);
    expect(r.total).toBe(500 * ROW_H);
    expect(r.first).toBe(98);
    expect(r.last).toBeLessThanOrEqual(100 + Math.ceil(320 / ROW_H) + 2);
    const mixed = flattenRows([fam('a', { weights: [400, 700] }), fam('b')], 'a');
    expect(visibleRange(mixed, 0, 1000).total).toBe(ROW_H * 2 + WROW_H * 2);
  });
});
