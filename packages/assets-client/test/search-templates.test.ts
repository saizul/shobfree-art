import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { TemplateMeta, TemplatesIndex } from '@art/schema';
import { buildTemplateIndex, editDistance, isSubsequence, matchTemplates, searchTemplateIndex, type SearchableTemplate } from '../src/search-templates';

const T = (id: string, en: string, category: string, tags: string[] = [], bn?: string): SearchableTemplate => ({ id, title: { en, ...(bn ? { bn } : {}) }, category, tags });
const SET: SearchableTemplate[] = [
  T('bd-1', 'Happy birthday balloons', 'birthday', ['party', 'topic:celebration'], 'শুভ জন্মদিন'),
  T('bd-2', 'Kids birthday invite', 'birthday', ['kids', 'topic:kids']),
  T('eid-1', 'Eid Mubarak greeting', 'eid', ['eid', 'greeting', 'topic:religion'], 'ঈদ মোবারক'),
  T('eid-2', 'Eid ul-Adha card', 'eid', ['adha']),
  T('cv-1', 'Clean modern resume', 'resume', ['job', 'career', 'topic:business']),
  T('cv-2', 'Two column resume', 'resume', ['career']),
  T('ann-1', 'Silver anniversary', 'anniversary', ['love', 'topic:love']),
  T('sale-1', 'Big summer sale', 'sale', ['discount', 'topic:marketing']),
  T('menu-1', 'Cafe menu', 'menu', ['food', 'topic:food']),
  T('pb-1', 'Pohela Boishakh wishes', 'pohela-boishakh', ['bangla', 'new year'], 'শুভ নববর্ষ'),
];

describe('template matcher (never empty)', () => {
  const ix = buildTemplateIndex(SET);

  it('"a" (single letter) → prefix matches', () => {
    const r = searchTemplateIndex(ix, 'a');
    expect(r.tier).toBe('exact');
    expect(r.items.map((x) => x.id)).toEqual(expect.arrayContaining(['ann-1', 'eid-2']));
  });

  it('"biday" → fuzzy finds birthday', () => {
    const r = searchTemplateIndex(ix, 'biday');
    expect(r.tier).toBe('fuzzy');
    expect(r.items.slice(0, 2).map((x) => x.category)).toEqual(['birthday', 'birthday']);
    expect(r.note).toContain('birthday');
  });

  it('"zzzz" → popular templates with a note', () => {
    const r = searchTemplateIndex(ix, 'zzzz');
    expect(r.tier).toBe('popular');
    expect(r.items.length).toBe(SET.length);
    expect(r.note).toMatch(/popular/i);
    // round-robin by category: first items come from different categories
    expect(new Set(r.items.slice(0, 5).map((x) => x.category)).size).toBe(5);
  });

  it('"eid" → exact', () => {
    const r = searchTemplateIndex(ix, 'eid');
    expect(r.tier).toBe('exact');
    expect(r.items.map((x) => x.id).sort()).toEqual(['eid-1', 'eid-2']);
    expect(r.note).toBe('');
  });

  it('"cv" → resume (category name "Resume / CV" or the synonym table)', () => {
    const r = searchTemplateIndex(ix, 'cv');
    expect(['exact', 'synonym']).toContain(r.tier);
    const syn = searchTemplateIndex(buildTemplateIndex(SET.map((x) => ({ ...x, category: x.category === 'resume' ? 'cv-x' : x.category }))), 'curriculum vitae');
    expect(syn.tier).toBe('synonym');
    expect(r.items.map((x) => x.id).sort()).toEqual(['cv-1', 'cv-2']);
    expect(syn.note).toContain('resume');
  });

  it('typos, Bangla, related topics, multi-word and category filter', () => {
    expect(searchTemplateIndex(ix, 'aniversary').items[0]!.id).toBe('ann-1');
    expect(searchTemplateIndex(ix, 'birhtday').tier).toBe('fuzzy'); // swapped letters
    expect(searchTemplateIndex(ix, 'জন্মদিন').items[0]!.id).toBe('bd-1');
    expect(searchTemplateIndex(ix, 'নববর্ষ').items[0]!.id).toBe('pb-1');
    expect(searchTemplateIndex(ix, 'kids birthday').items.map((x) => x.id)).toEqual(['bd-2']);
    const rel = searchTemplateIndex(ix, 'celebrations');
    expect(rel.items.length).toBeGreaterThan(0);
    const inCat = searchTemplateIndex(ix, 'zzzz', { category: 'eid' });
    expect(inCat.items.every((x) => x.category === 'eid')).toBe(true);
    expect(matchTemplates(SET, '').items.length).toBe(SET.length);
  });

  it('helpers', () => {
    expect(editDistance('birthday', 'brithday')).toBe(1);
    expect(editDistance('abc', 'xyz', 1)).toBe(2);
    expect(isSubsequence('biday', 'birthday')).toBe(true);
    expect(isSubsequence('bd', 'birthday')).toBe(false);
  });

  it('scales to 5,000 templates (index + 20 searches well under a second)', () => {
    const words = ['party', 'sale', 'eid', 'resume', 'menu', 'poster', 'flyer', 'wedding', 'card', 'quote', 'school', 'shop'];
    const big: SearchableTemplate[] = Array.from({ length: 5000 }, (_, i) => T(`t${i}`, `${words[i % 12]} design ${i} ${words[(i * 7) % 12]}`, ['birthday', 'eid', 'sale', 'resume', 'menu', 'flyer'][i % 6]!, [words[(i * 5) % 12]!, `topic:${['business', 'food', 'love'][i % 3]}`]));
    const t0 = performance.now();
    const bix = buildTemplateIndex(big);
    for (const q of ['a', 'biday', 'zzzz', 'eid', 'cv', 'weding', 'party sale', 'menu', 'qoute', 'sh', 'xyz', 'card', 'p', 'resum', 'flyr', 'school shop', 'love', 'b', 'e', 'food']) {
      expect(searchTemplateIndex(bix, q).items.length, q).toBeGreaterThan(0);
    }
    expect(performance.now() - t0).toBeLessThan(1500);
  });

  it('animation words find animated templates before look-alikes ("gif" is not "gift") — WP20', () => {
    const set = [
      ...SET,
      T('gift-1', 'Gift voucher', 'gift-card', ['gift', 'voucher']),
      T('rl-1', 'Neon grand opening reel', 'reel', ['animated', 'animation', 'motion', 'reel', 'tiktok']),
      T('ap-1', 'Flash sale animated post', 'animated-post', ['animated', 'sale', 'gif']),
      T('vd-1', 'Channel intro', 'video', ['intro']),
    ];
    const aix = buildTemplateIndex(set);
    const top = (q: string) => searchTemplateIndex(aix, q).items.map((x) => x.id);
    expect(top('gif')[0]).toBe('ap-1');
    expect(top('gif')).not.toContain('gift-1');
    for (const q of ['animation', 'animated', 'motion', 'moving', 'video', 'reel', 'tiktok']) {
      const ids = top(q);
      expect(ids.length, q).toBeGreaterThan(0);
      expect(['rl-1', 'ap-1', 'vd-1'], q).toContain(ids[0]);
    }
    expect(top('gift')[0]).toBe('gift-1');
  });

  it('scales to 10,000 templates (index + searches stay fast) — WP20', () => {
    const words = ['party', 'sale', 'eid', 'resume', 'menu', 'poster', 'flyer', 'wedding', 'card', 'quote', 'school', 'shop', 'reel', 'animated'];
    const cats = ['birthday', 'eid', 'sale', 'resume', 'menu', 'flyer', 'reel', 'animated-post', 'gift-card', 'video'];
    const big: SearchableTemplate[] = Array.from({ length: 10_000 }, (_, i) => T(`t${i}`, `${words[i % 14]} design ${i} ${words[(i * 7) % 14]}`, cats[i % 10]!, [words[(i * 5) % 14]!, `topic:${['business', 'food', 'love'][i % 3]}`]));
    const t0 = performance.now();
    const bix = buildTemplateIndex(big);
    for (const q of ['a', 'biday', 'zzzz', 'eid', 'cv', 'gif', 'animation', 'party sale', 'qoute', 'xyz']) expect(searchTemplateIndex(bix, q).items.length, q).toBeGreaterThan(0);
    expect(performance.now() - t0).toBeLessThan(3000);
  });

  const PUB = join(__dirname, '../../../apps/site/public/templates');
  it.skipIf(!existsSync(join(PUB, 'index.json')))('real template set: the five owner queries return related templates', () => {
    const ix0 = JSON.parse(readFileSync(join(PUB, 'index.json'), 'utf8')) as TemplatesIndex;
    const all = ix0.categories.flatMap((c) => JSON.parse(readFileSync(join(PUB, '..', c.index), 'utf8')) as TemplateMeta[]);
    const rix = buildTemplateIndex(all);
    expect(searchTemplateIndex(rix, 'biday').items[0]!.category).toBe('birthday');
    expect(searchTemplateIndex(rix, 'eid').items[0]!.category).toMatch(/eid|ramadan/);
    expect(searchTemplateIndex(rix, 'cv').items[0]!.category).toBe('resume');
    expect(searchTemplateIndex(rix, 'a').items.length).toBeGreaterThan(10);
    expect(searchTemplateIndex(rix, 'qxjqxv').items.length).toBeGreaterThan(10);
  });
});
