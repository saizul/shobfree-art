import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { TemplateMeta, TemplatesIndex } from '@art/schema';
import { _resetTemplates, filterTemplates, loadCategory, loadTemplate, loadTemplatesIndex, searchTemplates } from '../../../packages/assets-client/src/templates';

const meta = (id: string, category: string, en: string, bn: string, tags: string[], locale: TemplateMeta['locale'] = 'en'): TemplateMeta => ({
  id, category, title: { en, bn }, tags, locale, size: { w: 1080, h: 1080 }, thumb: `/templates/thumbs/${id}.webp`, src: `/templates/${category}/${id}.json`, fonts: [], pages: 1,
});
const EID = [meta('eid-a', 'eid', 'Eid night sky', 'ঈদ মোবারক রাত', ['eid', 'moon'], 'bn'), meta('eid-b', 'eid', 'Eid arch', 'ঈদের শুভেচ্ছা', ['eid', 'greeting'])];
const SALE = [meta('sale-a', 'sale', 'Flash sale', 'ফ্ল্যাশ সেল', ['sale', 'discount']), meta('sale-b', 'sale', 'Eid fashion sale', 'ঈদ ফ্যাশন সেল', ['sale', 'eid'], 'bn')];
const INDEX: TemplatesIndex = {
  v: 1, generated: '2026-11-12', total: 4,
  categories: [
    { id: 'eid', name: { en: 'Eid', bn: 'ঈদ' }, presetId: 'fb-post', index: '/templates/eid/index.json', count: 2 },
    { id: 'sale', name: { en: 'Sale', bn: 'সেল' }, presetId: 'fb-post', index: '/templates/sale/index.json', count: 2 },
  ],
};
const FILES: Record<string, unknown> = {
  '/templates/index.json': INDEX,
  '/templates/eid/index.json': EID,
  '/templates/sale/index.json': SALE,
  '/templates/eid/eid-a.json': { id: 'eid-a', doc: { v: 1 } },
};
let calls: string[] = [];

beforeEach(() => {
  _resetTemplates();
  calls = [];
  vi.stubGlobal('fetch', async (url: string) => {
    calls.push(url);
    const body = FILES[url];
    return { ok: body !== undefined, status: body ? 200 : 404, json: async () => structuredClone(body) } as Response;
  });
});
afterEach(() => vi.unstubAllGlobals());

describe('template loaders', () => {
  it('loads the index once', async () => {
    await loadTemplatesIndex();
    await loadTemplatesIndex();
    expect(calls).toEqual(['/templates/index.json']);
  });
  it('loads a category by id or object, cached', async () => {
    expect((await loadCategory('eid')).map((m) => m.id)).toEqual(['eid-a', 'eid-b']);
    expect((await loadCategory(INDEX.categories[0]!)).length).toBe(2);
    expect(calls.filter((c) => c.includes('eid/index')).length).toBe(1);
    expect(await loadCategory('nope')).toEqual([]);
  });
  it('loads a template by id, src or meta', async () => {
    expect((await loadTemplate('eid-a')).id).toBe('eid-a');
    expect((await loadTemplate('/templates/eid/eid-a.json')).id).toBe('eid-a');
    expect((await loadTemplate(EID[0]!)).id).toBe('eid-a');
    expect(calls.filter((c) => c.endsWith('eid-a.json')).length).toBe(1);
    await expect(loadTemplate('missing')).rejects.toThrow(/unknown template/);
  });
  it('searches titles (en + bn) and tags across categories', async () => {
    expect((await searchTemplates('sale')).map((m) => m.id).sort()).toEqual(['sale-a', 'sale-b']);
    expect((await searchTemplates('ঈদ')).map((m) => m.id).sort()).toEqual(['eid-a', 'eid-b', 'sale-b']);
    expect((await searchTemplates('eid sale')).map((m) => m.id)).toEqual(['sale-b']);
    expect((await searchTemplates('eid', { category: 'eid' })).length).toBe(2);
  });
  it('ranks title matches and preferred locale first', () => {
    const r = filterTemplates([...EID, ...SALE], 'eid', { locale: 'bn' });
    expect(r[0]!.locale).toBe('bn');
    expect(filterTemplates(SALE, '')).toHaveLength(2);
  });
});
