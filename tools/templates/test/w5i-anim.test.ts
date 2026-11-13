/** W5-I education decks: counts, 8–12 slides, rich tags; animated decks move with known presets, keep the 50 % rule and 3–15 s pages. */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { validateDoc, walk, TOPICS, type TemplateFile } from '@art/schema';
import { PRESET_BY_ID, TRANSITIONS, buildTimeline, docHasMotion, posterTime } from '../../../packages/media/src/anim';

const root = join(import.meta.dirname, '..', '..', '..', 'templates');
const load = (cat: string, rx: RegExp): TemplateFile[] => {
  const dir = join(root, cat);
  return existsSync(dir) ? readdirSync(dir).filter((f) => rx.test(f)).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8'))) : [];
};
const decks = load('presentation', /^pr5i-.*\.json$/);
const animated = decks.filter((f) => f.tags.includes('animated'));
const topics = new Set(TOPICS.map((t) => t.id));

describe('W5-I education decks', () => {
  it('counts: 55 decks, 20 animated', () => {
    expect(decks.length).toBeGreaterThanOrEqual(55);
    expect(animated.length).toBeGreaterThanOrEqual(20);
  });
  it('English, unique titles, 8–12 slides, >= 10 tags with a known topic', () => {
    const titles = new Set<string>();
    for (const f of decks) {
      expect(f.locale, f.id).toBe('en');
      expect(titles.has(f.title.en), f.title.en).toBe(false);
      titles.add(f.title.en);
      expect(f.size.presetId, f.id).toBe('presentation');
      expect(f.doc.pages.length, f.id).toBeGreaterThanOrEqual(8);
      expect(f.doc.pages.length, f.id).toBeLessThanOrEqual(12);
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      const tp = f.tags.filter((t) => t.startsWith('topic:'));
      expect(tp.length, f.id).toBeGreaterThan(0);
      for (const t of tp) expect(topics.has(t.slice(6)), `${f.id} ${t}`).toBe(true);
      expect(validateDoc(f.doc), f.id).toEqual([]);
    }
  });
  it('animated decks: tags, known presets / transitions, 3–15 s pages', () => {
    const tr = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of animated) {
      for (const t of ['animated', 'animation', 'motion']) expect(f.tags, `${f.id} ${t}`).toContain(t);
      expect(docHasMotion(f.doc), f.id).toBe(true);
      f.doc.pages.forEach((p, i) => {
        expect(p.durationMs, f.id).toBeGreaterThanOrEqual(3000);
        expect(p.durationMs, f.id).toBeLessThanOrEqual(15000);
        if (i > 0) expect(p.transition, `${f.id} page ${i + 1}`).toBeTruthy();
        if (p.transition) expect(tr.has(p.transition.type), `${f.id} ${p.transition.type}`).toBe(true);
        for (const o of walk(p.objects))
          for (const k of ['enter', 'exit', 'emphasis'] as const) {
            const s = o.anim?.[k];
            if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name} ${s.type}`).toContain(k);
          }
      });
    }
  });
  it('50 % rule, settled poster, >= 50 % of top-level objects animated', () => {
    for (const f of animated) {
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        let n = 0;
        for (const o of p.objects) {
          const a = o.anim;
          if (a) n++;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
        expect(n / p.objects.length, f.id).toBeGreaterThanOrEqual(0.5);
        if (p.transition) expect(p.transition.ms).toBeLessThanOrEqual(D / 2);
      }
      const tl = buildTimeline(f.doc);
      const t = posterTime(f.doc, tl);
      expect(t, f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
      expect(t, f.id).toBeLessThan(tl.total);
    }
  });
  it('static decks do not move', () => {
    for (const f of decks.filter((x) => !x.tags.includes('animated'))) expect(docHasMotion(f.doc), f.id).toBe(false);
  });
});
