import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  assertLicense,
  bnWords,
  Categorizer,
  isBrand,
  minifyBody,
  packShards,
  prefixIds,
  shapeHash,
  variantOf,
  type BrandDeny,
} from '../src/lib.ts';

const DATA = join(__dirname, '..', '..', '..', 'data');
const deny = JSON.parse(readFileSync(join(DATA, 'icons-brand-deny.json'), 'utf8')) as BrandDeny;
const cats = JSON.parse(readFileSync(join(DATA, 'icons-categories.json'), 'utf8'));

describe('licence gate', () => {
  it('accepts MIT/ISC/Apache/CC0', () => {
    for (const l of ['MIT', 'ISC', 'Apache-2.0', 'CC0-1.0']) expect(assertLicense('x', l)).toBe(l);
  });
  it('rejects everything else', () => {
    for (const l of ['CC-BY-4.0', 'CC-BY-SA-4.0', 'GPL-2.0-only', 'MPL-2.0', 'OFL-1.1', 'Unlicense', undefined]) {
      expect(() => assertLicense('x', l)).toThrow(/Licence gate/);
    }
  });
});

describe('brand filter', () => {
  it('drops brand logos', () => {
    expect(isBrand(deny, 'tabler', 'brand-facebook', [])).toBe(true);
    expect(isBrand(deny, 'ri', 'whatsapp-line', [])).toBe(true);
    expect(isBrand(deny, 'mdi', 'google-chrome', [])).toBe(true);
    expect(isBrand(deny, 'ph', 'apple-logo', [])).toBe(true);
    expect(isBrand(deny, 'bi', 'apple', [])).toBe(true);
    expect(isBrand(deny, 'mdi', 'anything', ['Brand / Logo'])).toBe(true);
    expect(isBrand(deny, 'ri', 'x', ['Logos'])).toBe(true);
  });
  it('keeps generic icons that only look like brand words', () => {
    expect(isBrand(deny, 'lucide', 'apple', [])).toBe(false);
    expect(isBrand(deny, 'lucide', 'zoom-in', [])).toBe(false);
    expect(isBrand(deny, 'mdi', 'office-building', [])).toBe(false);
    expect(isBrand(deny, 'tabler', 'git-branch', [])).toBe(false);
    expect(isBrand(deny, 'mdi', 'mosque', ['Religion'])).toBe(false);
  });
  it('multi-token entries match contiguous tokens only', () => {
    expect(isBrand(deny, 'x', 'apple-music', [])).toBe(true);
    expect(isBrand(deny, 'x', 'music-apple', [])).toBe(false);
  });
});

describe('variants', () => {
  const sfx = ['', 'thin', 'light', 'bold', 'fill', 'duotone', '20-solid', 'solid'];
  it('finds the longest suffix', () => {
    expect(variantOf('house', sfx)).toBe('');
    expect(variantOf('house-fill', sfx)).toBe('fill');
    expect(variantOf('x-20-solid', sfx)).toBe('20-solid');
    expect(variantOf('x-solid', sfx)).toBe('solid');
  });
});

describe('svg helpers', () => {
  it('minifies path numbers without changing them', () => {
    const b = '<path fill="none" d="M 0.50 1.0 L -0.25 , 3.100 Z"/>  <path d="M10.5 0.5"/>';
    const m = minifyBody(b);
    expect(m).toBe('<path fill="none" d="M.5 1L-.25 3.1Z"/><path d="M10.5 .5"/>');
  });
  it('prefixes ids and references', () => {
    const b = '<linearGradient id="a"/><path fill="url(#a)"/><use href="#a"/>';
    expect(prefixIds(b, 'noto-x-')).toBe('<linearGradient id="noto-x-a"/><path fill="url(#noto-x-a)"/><use href="#noto-x-a"/>');
  });
  it('dedupe hash ignores whitespace and tiny rounding', () => {
    expect(shapeHash('<path d="M1 2L3 4"/>', 24, 24)).toBe(shapeHash('<path  d="M1.001 2 L3 4.0"/>', 24, 24));
    expect(shapeHash('<path d="M1 2L3 4"/>', 24, 24)).not.toBe(shapeHash('<path d="M1 2L3 5"/>', 24, 24));
    expect(shapeHash('<path d="M1 2L3 4"/>', 24, 24)).not.toBe(shapeHash('<path d="M1 2L3 4"/>', 16, 16));
  });
});

describe('categories', () => {
  const c = new Categorizer(cats.categories);
  it('uses the main noun first', () => {
    expect(c.categorize('arrow-up', [])).toBe('arrows');
    expect(c.categorize('thumb-up', [])).toBe('social-media');
    expect(c.categorize('mosque', [])).toBe('religion');
    expect(c.categorize('circle-check', [])).toBe('interface');
    expect(c.categorize('pizza-slice', [])).toBe('food');
    expect(c.categorize('cloud-rain', [])).toBe('weather');
  });
  it('falls back to set category then misc', () => {
    expect(c.categorize('qwertyzz', ['Weather'])).toBe('weather');
    expect(c.categorize('qwertyzz', [])).toBe('misc');
  });
  it('has en + bn names for ~30 categories', () => {
    expect(cats.categories.length).toBeGreaterThanOrEqual(28);
    for (const k of cats.categories) expect(k.bn).toMatch(/[ঀ-৿]/);
  });
});

describe('bangla keywords', () => {
  const dict = JSON.parse(readFileSync(join(DATA, 'icons-bn-keywords.json'), 'utf8')).words;
  it('covers >= 500 common terms', () => expect(Object.keys(dict).length).toBeGreaterThanOrEqual(500));
  it('maps name tokens', () => {
    expect(bnWords('home-heart', dict)).toEqual(expect.arrayContaining(['বাড়ি', 'হৃদয়']));
  });
});

describe('packShards', () => {
  it('respects count and byte limits', () => {
    const items = Array.from({ length: 1000 }, (_, i) => i);
    const s = packShards(items, () => 10, 300, 1e9);
    expect(s.map((x) => x.length)).toEqual([300, 300, 300, 100]);
    const b = packShards(items, () => 10, 300, 1000);
    expect(Math.max(...b.map((x) => x.length))).toBe(100);
    expect(b.flat()).toEqual(items);
  });
});
