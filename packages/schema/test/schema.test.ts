import { describe, expect, it } from 'vitest';
import sample from '../samples/sample-doc.json';
import { validateDoc, newDoc, fontsUsed, iconsUsed, migrate, PRESETS, hasBangla, textOf, type DesignDoc } from '../src';

describe('schema', () => {
  it('sample doc is valid', () => {
    expect(validateDoc(sample)).toEqual([]);
    const d = sample as DesignDoc;
    expect(fontsUsed(d).sort()).toEqual(['hind-siliguri', 'inter', 'noto-sans-bengali']);
    expect(iconsUsed(d)).toEqual(['tabler:moon-stars']);
    expect(migrate(d)).toBe(d);
  });
  it('newDoc from preset is valid', () => {
    for (const p of PRESETS) expect(validateDoc(newDoc({ presetId: p.id }))).toEqual([]);
  });
  it('catches errors', () => {
    const d = newDoc();
    d.pages[0]!.objects.push({ id: 'a', type: 'image', asset: 'missing', x: 0, y: 0, w: 1, h: 1, rot: 0, opacity: 1 });
    expect(validateDoc(d).join()).toMatch(/not in doc.assets/);
  });
  it('preset ids unique', () => {
    expect(new Set(PRESETS.map((p) => p.id)).size).toBe(PRESETS.length);
  });
  it('bangla helpers', () => {
    expect(hasBangla('ঈদ')).toBe(true);
    expect(hasBangla('Eid')).toBe(false);
    expect(textOf({ runs: [{ text: 'a' }, { text: 'b' }] })).toBe('ab');
  });
});

import { TAXONOMY, ALL_CATEGORIES, TOTAL_TARGET, presetById } from '../src';
describe('taxonomy', () => {
  it('ids unique, presets exist, target >= 1000', () => {
    expect(new Set(ALL_CATEGORIES.map((c) => c.id)).size).toBe(ALL_CATEGORIES.length);
    for (const c of ALL_CATEGORIES) for (const p of c.presets) expect(presetById(p), `${c.id}:${p}`).toBeTruthy();
    expect(TOTAL_TARGET).toBeGreaterThanOrEqual(1000);
    expect(TAXONOMY.length).toBe(6);
  });
});

describe('validateDoc security', () => {
  it('asset keys must be own properties (no __proto__ / toString)', () => {
    for (const key of ['__proto__', 'toString', 'constructor']) {
      const d = JSON.parse(JSON.stringify(sample)) as DesignDoc;
      (d.pages[0]!.objects as any[]).push({ id: 'imgx00000001', type: 'image', asset: key, x: 0, y: 0, w: 10, h: 10, rot: 0, opacity: 1 });
      expect(validateDoc(d).some((e) => e.includes('not in doc.assets'))).toBe(true);
    }
  });
});
