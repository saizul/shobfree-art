/** W5-F: display ads (5 sizes, ≥ 80 animated), blog graphics, product images, hiring posts (*5f-*). */
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { validateDoc, walk, type TemplateFile } from '@art/schema';
import { PRESET_BY_ID, TRANSITIONS, buildTimeline, docHasMotion, posterTime } from '../../../packages/media/src/anim';

const root = join(import.meta.dirname, '..', '..', '..', 'templates');
const load = (cat: string): TemplateFile[] => {
  const dir = join(root, cat);
  return existsSync(dir) ? readdirSync(dir).filter((f) => /5f-/.test(f)).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8'))) : [];
};
const ads = load('display-ad'), blog = load('blog-graphic'), prod = load('product-photo'), hire = load('hiring');
const all = [...ads, ...blog, ...prod, ...hire];
const moving = all.filter((f) => docHasMotion(f.doc));

describe('W5-F templates', () => {
  it('counts per category, all five ad sizes, ≥ 80 animated ads', () => {
    expect(ads.length).toBe(120);
    expect(blog.length).toBe(50);
    expect(prod.length).toBe(60);
    expect(hire.length).toBe(20);
    expect(new Set(ads.map((f) => f.size.presetId))).toEqual(new Set(['ad-mrec', 'ad-leaderboard', 'ad-skyscraper', 'ad-halfpage', 'ad-billboard']));
    expect(ads.filter((f) => docHasMotion(f.doc)).length).toBeGreaterThanOrEqual(80);
  });
  it('English, unique titles, topic tag, ≥ 10 tags; motion words exactly on templates that move', () => {
    expect(new Set(all.map((f) => f.title.en)).size).toBe(all.length);
    for (const f of all) {
      expect(f.locale, f.id).toBe('en');
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
      expect(f.tags.includes('animated'), f.id).toBe(docHasMotion(f.doc));
      expect(validateDoc(f.doc), f.id).toEqual([]);
    }
  });
  it('animated: known presets/transitions, 3–15 s pages, 6–15 s total, 50 % rule, settled poster', () => {
    const trIds = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of moving) {
      let total = 0;
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        total += D;
        expect(D, f.id).toBeGreaterThanOrEqual(3000);
        expect(D, f.id).toBeLessThanOrEqual(15000);
        if (p.transition) { expect(trIds.has(p.transition.type), f.id).toBe(true); expect(p.transition.ms, f.id).toBeLessThanOrEqual(D / 2); }
        for (const o of walk(p.objects)) {
          for (const k of ['enter', 'exit', 'emphasis'] as const) { const s = o.anim?.[k]; if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name}`).toContain(k); }
          const a = o.anim;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
      }
      if (f.category === 'display-ad') { expect(total, f.id).toBeGreaterThanOrEqual(6000); expect(total, f.id).toBeLessThanOrEqual(15000); }
      const tl = buildTimeline(f.doc);
      const t = posterTime(f.doc, tl);
      expect(t, f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
    }
  });
  it('static variants carry no motion at all', () => {
    for (const f of all.filter((x) => !docHasMotion(x.doc)))
      for (const p of f.doc.pages) { expect(p.durationMs, f.id).toBeUndefined(); for (const o of walk(p.objects)) expect(o.anim, f.id).toBeUndefined(); }
  });
});
