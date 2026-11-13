/** W6-J: LinkedIn posts, X posts, quote cards, hiring posts, Facebook covers — counts, tiers, tags, motion rules. */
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
const li = load('linkedin-post', /^li6j-.*\.json$/);
const xp = load('x-post', /^x6j-.*\.json$/);
const qu = load('quote', /^qu6j-.*\.json$/);
const hr = load('hiring', /^hr6j-.*\.json$/);
const fc = load('facebook-cover', /^fbc6j-.*\.json$/);
const all = [...li, ...xp, ...qu, ...hr, ...fc];
const moving = all.filter((f) => docHasMotion(f.doc));

describe('W6-J social posts, quotes, hiring, covers', () => {
  it('counts per category, animated share >= 25 % social / >= 5 % covers, tier mix', () => {
    expect(li.length).toBe(80);
    expect(xp.length).toBe(60);
    expect(qu.length).toBe(50);
    expect(hr.length).toBe(30);
    expect(fc.length).toBe(30);
    const share = (l: TemplateFile[]) => l.filter((f) => docHasMotion(f.doc)).length / l.length;
    for (const l of [li, xp, qu, hr]) expect(share(l)).toBeGreaterThanOrEqual(0.25);
    expect(share(fc)).toBeGreaterThanOrEqual(0.05);
    const tier = (t: string) => all.filter((f) => f.tags.includes(`style:${t}`)).length / all.length;
    expect(tier('premium')).toBeGreaterThanOrEqual(0.35);
    expect(tier('modern')).toBeLessThanOrEqual(0.3);
    expect(tier('professional')).toBeGreaterThanOrEqual(0.3);
    expect(tier('modern')).toBeGreaterThanOrEqual(0.2);
    for (const f of all) expect(['premium', 'professional', 'modern'].filter((t) => f.tags.includes(`style:${t}`)).length, f.id).toBe(1);
  });
  it('English, unique titles, >= 10 tags with a topic, no counts; animated ones carry motion words', () => {
    const titles = new Set<string>();
    for (const f of all) {
      expect(f.locale, f.id).toBe('en');
      expect(titles.has(f.title.en), f.title.en).toBe(false);
      titles.add(f.title.en);
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
      expect(JSON.stringify(f).match(/\b\d[\d,]* templates\b/i), f.id).toBeNull();
    }
    for (const f of moving) for (const t of ['animated', 'animation', 'motion', 'gif']) expect(f.tags, `${f.id} ${t}`).toContain(t);
  });
  it('sizes match the category presets; static templates carry no motion', () => {
    for (const f of li) expect(['li-post'], f.id).toContain(f.size.presetId);
    for (const f of xp) expect(['x-post', 'x-post-sq'], f.id).toContain(f.size.presetId);
    for (const f of qu) expect(['ig-post', 'story'], f.id).toContain(f.size.presetId);
    for (const f of hr) expect(['li-post', 'fb-post', 'story'], f.id).toContain(f.size.presetId);
    for (const f of fc) expect(['fb-cover', 'fb-event'], f.id).toContain(f.size.presetId);
    for (const f of all) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      if (!docHasMotion(f.doc)) for (const p of f.doc.pages) { expect(p.durationMs, f.id).toBeUndefined(); expect(p.transition, f.id).toBeUndefined(); }
    }
  });
  it('animated: known presets, 3-15 s pages, 50 % rule, >= 50 % of top-level objects move, settled poster', () => {
    const tr = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of moving) {
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        expect(D, f.id).toBeGreaterThanOrEqual(3000);
        expect(D, f.id).toBeLessThanOrEqual(15000);
        if (p.transition) { expect(tr.has(p.transition.type), f.id).toBe(true); expect(p.transition.ms, f.id).toBeLessThanOrEqual(D / 2); }
        let n = 0;
        for (const o of p.objects) {
          const a = o.anim;
          if (a) n++;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
        expect(n / p.objects.length, f.id).toBeGreaterThanOrEqual(0.5);
        for (const o of walk(p.objects))
          for (const kk of ['enter', 'exit', 'emphasis'] as const) {
            const s = o.anim?.[kk];
            if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name} ${s.type}`).toContain(kk);
          }
      }
      const tl = buildTimeline(f.doc);
      const t = posterTime(f.doc, tl);
      expect(t, f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
      expect(t, f.id).toBeLessThan(tl.total);
    }
  });
});
