import { describe, expect, it } from 'vitest';
import type { FontFamily, FontsManifest, IconSearchEntry } from '@art/schema';
import { buildIndex, search } from '../src/search.worker';
import { DEFAULT_RANGES, fontCss, fontStack, nearestWeight, subsetsFor } from '../src/fonts';
import { iconSvg } from '../src/icons';

const entries: IconSearchEntry[] = [
  ['lucide:house', '00-a.json', 'home বাড়ি ঘর', 'buildings'],
  ['lucide:house-plus', '00-a.json', 'home বাড়ি', 'buildings'],
  ['tabler:home', '01-b.json', 'বাড়ি ঘর হোম', 'buildings'],
  ['tabler:home-heart', '01-b.json', 'বাড়ি হৃদয়', 'buildings'],
  ['mdi:mosque', '02-c.json', 'islam religion মসজিদ ধর্ম', 'religion'],
  ['mdi:arrow-up', '03-d.json', 'উপরে তীর', 'arrows'],
  ['ph:smiley-wink', '04-e.json', 'emoji', 'emoji'],
];

describe('icon search', () => {
  const ix = buildIndex(entries);
  it('ranks exact name matches first, then prefix / keyword', () => {
    const r = search(ix, 'home').hits.map((h) => h.ref);
    expect(r[0]).toBe('tabler:home');
    expect(r).toEqual(expect.arrayContaining(['lucide:house', 'tabler:home-heart']));
  });
  it('finds icons by Bangla words', () => {
    expect(search(ix, 'মসজিদ').hits.map((h) => h.ref)).toEqual(['mdi:mosque']);
    expect(search(ix, 'বাড়ি').total).toBe(4);
  });
  it('requires all query words (AND) and supports prefixes', () => {
    expect(search(ix, 'home heart').hits.map((h) => h.ref)).toEqual(['tabler:home-heart']);
    expect(search(ix, 'mos').hits[0]!.ref).toBe('mdi:mosque');
  });
  it('filters by category and lists a category for an empty query', () => {
    expect(search(ix, '', { category: 'arrows' }).hits.map((h) => h.ref)).toEqual(['mdi:arrow-up']);
    expect(search(ix, 'home', { category: 'religion' }).total).toBe(0);
  });
  it('pages results', () => {
    const all = search(ix, '', { limit: 100 });
    expect(all.total).toBe(entries.length);
    expect(search(ix, '', { limit: 2, offset: 2 }).hits.map((h) => h.ref)).toEqual(all.hits.slice(2, 4).map((h) => h.ref));
  });
  it('returns shard + set for the loader', () => {
    expect(search(ix, 'smiley').hits[0]).toEqual({ ref: 'ph:smiley-wink', set: 'ph', name: 'smiley-wink', shard: '04-e.json', category: 'emoji' });
  });
});

const bn: FontFamily = {
  id: 'hind-siliguri',
  name: 'Hind Siliguri',
  script: 'bn',
  category: 'sans',
  license: 'OFL-1.1',
  source: '@fontsource/hind-siliguri@5.3.0',
  weights: [400, 700],
  italic: false,
  files: {
    '400': { bengali: '/fonts/h/400-bengali.woff2', latin: '/fonts/h/400-latin.woff2' },
    '700': { bengali: '/fonts/h/700-bengali.woff2', latin: '/fonts/h/700-latin.woff2' },
  },
  bytes: { '400': 1, '700': 1 },
  fallback: 'inter',
};
const latin: FontFamily = { ...bn, id: 'poppins', name: 'Poppins', script: 'latin', files: { '400': { latin: '/fonts/p/400-latin.woff2' } }, bytes: { '400': 1 }, weights: [400] };

describe('font subsets', () => {
  it('loads only the subsets the text needs', () => {
    expect(subsetsFor(bn, '400', 'আমার সোনার বাংলা', DEFAULT_RANGES)).toEqual({ subsets: ['bengali'], uncovered: false });
    expect(subsetsFor(bn, '400', 'র‍্যা ৫০%', DEFAULT_RANGES)).toEqual({ subsets: ['bengali', 'latin'], uncovered: false });
    expect(subsetsFor(bn, '400', '', DEFAULT_RANGES).subsets).toEqual(['bengali']);
    expect(subsetsFor(latin, '400', 'Hello', DEFAULT_RANGES)).toEqual({ subsets: ['latin'], uncovered: false });
  });
  it('flags characters the family lacks (fallback needed)', () => {
    expect(subsetsFor(latin, '400', 'Sale আজই', DEFAULT_RANGES)).toEqual({ subsets: ['latin'], uncovered: true });
  });
  it('builds font stacks and CSS', () => {
    expect(fontStack('poppins', latin)).toBe('"poppins", "inter", "noto-sans-bengali", sans-serif');
    expect(nearestWeight([400, 700], 650)).toBe(700);
    const m: FontsManifest = { v: 1, generated: '2026-11-12', families: [bn] };
    const css = fontCss([{ id: 'hind-siliguri', weights: [400] }], m);
    expect(css.split('\n')).toHaveLength(2);
    expect(css).toContain('font-family:"hind-siliguri";font-style:normal;font-weight:400;font-display:swap');
    expect(css).toContain('unicode-range:U+0951');
  });
});

describe('iconSvg', () => {
  it('wraps the body and substitutes currentColor', () => {
    const svg = iconSvg({ body: '<path fill="currentColor" d="M0 0h1"/>', w: 24, h: 24, mode: 'fill' }, '#f00', 32);
    expect(svg).toBe('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32"><path fill="#f00" d="M0 0h1"/></svg>');
  });
});
