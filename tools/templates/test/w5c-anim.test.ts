/** W5-C: animated posts, GIF stickers and animated quotes — every template moves, uses known presets, keeps the 50 % rule, has rich tags; stickers are transparent. */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { validateDoc, walk, type TemplateFile } from '@art/schema';
import { PRESET_BY_ID, TRANSITIONS, buildTimeline, docHasMotion, posterTime } from '../../../packages/media/src/anim';

const root = join(import.meta.dirname, '..', '..', '..', 'templates');
const load = (cat: string, rx: RegExp): TemplateFile[] => {
  const dir = join(root, cat);
  return existsSync(dir) ? readdirSync(dir).filter((f) => rx.test(f)).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8'))) : [];
};
const posts = load('animated-post', /^ap5c-.*\.json$/);
const stickers = load('gif-sticker', /^gs5c-.*\.json$/);
const quotes = load('quote', /^qt5c-.*\.json$/);
const all = [...posts, ...stickers, ...quotes];

describe('W5-C animated templates', () => {
  it('counts per category', () => {
    expect(posts.length).toBeGreaterThanOrEqual(145);
    expect(stickers.length).toBeGreaterThanOrEqual(75);
    expect(quotes.length).toBeGreaterThanOrEqual(18);
  });
  it('English, unique titles, rich tags with topic + animation words', () => {
    const titles = new Set<string>();
    for (const f of all) {
      expect(f.locale, f.id).toBe('en');
      expect(titles.has(f.title.en), f.title.en).toBe(false);
      titles.add(f.title.en);
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      for (const t of ['animated', 'animation', 'motion', 'gif']) expect(f.tags, `${f.id} ${t}`).toContain(t);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
    }
  });
  it('sizes: posts 1:1 / 4:5, stickers 500 px transparent, quotes 1:1 / 9:16', () => {
    for (const f of posts) expect(['ig-post', 'ig-portrait', 'fb-post'], f.id).toContain(f.size.presetId);
    for (const f of quotes) expect(['ig-post', 'story'], f.id).toContain(f.size.presetId);
    for (const f of stickers) {
      expect(f.size.presetId, f.id).toBe('sticker');
      for (const p of f.doc.pages) expect(p.bg, f.id).toEqual({ t: 'none' });
      expect(f.tags, f.id).toContain('transparent');
    }
  });
  it('valid docs that move, with known presets / transitions and 3-15 s pages', () => {
    const tr = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of all) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      expect(docHasMotion(f.doc), f.id).toBe(true);
      for (const p of f.doc.pages) {
        expect(p.durationMs, f.id).toBeGreaterThanOrEqual(3000);
        expect(p.durationMs, f.id).toBeLessThanOrEqual(15000);
        if (p.transition) expect(tr.has(p.transition.type), `${f.id} ${p.transition.type}`).toBe(true);
        for (const o of walk(p.objects))
          for (const k of ['enter', 'exit', 'emphasis'] as const) {
            const s = o.anim?.[k];
            if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name} ${s.type}`).toContain(k);
          }
      }
    }
  });
  it('entrances end and exits start by the middle of each page; poster frame is settled; >= 50 % of top-level objects animated', () => {
    for (const f of all) {
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        let animated = 0;
        for (const o of p.objects) {
          const a = o.anim;
          if (a) animated++;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
        expect(animated / p.objects.length, f.id).toBeGreaterThanOrEqual(0.5);
        if (p.transition) expect(p.transition.ms).toBeLessThanOrEqual(D / 2);
      }
      const tl = buildTimeline(f.doc);
      const t = posterTime(f.doc, tl);
      expect(t, f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
      expect(t, f.id).toBeLessThan(tl.total);
    }
  });
});
