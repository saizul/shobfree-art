/** W6-C: premium decks, report covers, infographics, proposals — counts, tiers, tags, pages, and the 50 % animation rule for the animated decks. */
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
const pr = load('presentation', /^pr6c-.*\.json$/);
const rc = load('report-cover', /^rc6c-.*\.json$/);
const ig = load('infographic', /^ig6c-.*\.json$/);
const pp = load('proposal', /^pp6c-.*\.json$/);
const all = [...pr, ...rc, ...ig, ...pp];
const animated = all.filter((f) => f.tags.includes('animated'));

describe('W6-C templates', () => {
  it('counts per category, 40 animated decks', () => {
    expect(pr.length).toBe(90);
    expect(rc.length).toBe(40);
    expect(ig.length).toBe(60);
    expect(pp.length).toBe(60);
    expect(animated.length).toBe(40);
    expect(animated.every((f) => f.category === 'presentation')).toBe(true);
  });
  it('quality tier mix (~40 % premium, ~35 % professional, ~25 % modern)', () => {
    const n = (t: string) => all.filter((f) => f.tags.includes(`style:${t}`)).length / all.length;
    expect(all.every((f) => ['premium', 'professional', 'modern'].filter((t) => f.tags.includes(`style:${t}`)).length === 1)).toBe(true);
    expect(n('premium')).toBeGreaterThan(0.33);
    expect(n('professional')).toBeGreaterThan(0.28);
    expect(n('modern')).toBeGreaterThan(0.2);
  });
  it('English, unique titles, >= 10 tags incl. a topic, valid docs, no counts in copy', () => {
    const titles = new Set<string>();
    for (const f of all) {
      expect(f.locale, f.id).toBe('en');
      expect(titles.has(f.title.en), f.title.en).toBe(false);
      titles.add(f.title.en);
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
      expect(validateDoc(f.doc), f.id).toEqual([]);
      expect(/\d[\d,]* templates/i.test(JSON.stringify(f)), f.id).toBe(false);
    }
  });
  it('presets and pages', () => {
    for (const f of pr) { expect(f.size.presetId).toBe('presentation'); expect(f.pages, f.id).toBeGreaterThanOrEqual(10); expect(f.pages, f.id).toBeLessThanOrEqual(14); }
    for (const f of rc) { expect(f.size.presetId).toBe('a4'); expect(f.pages).toBe(1); }
    for (const f of ig) { expect(f.size.presetId).toBe('infographic'); expect(f.pages).toBe(1); }
    for (const f of pp) { expect(['a4', 'letter']).toContain(f.size.presetId); expect([1, 5]).toContain(f.pages); }
  });
  it('static templates do not move', () => {
    for (const f of all) expect(docHasMotion(f.doc), f.id).toBe(f.tags.includes('animated'));
  });
  it('animated decks: transitions, known presets, 3-15 s pages, 50 % rule, >= 50 % objects animated, settled poster', () => {
    const tr = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of animated) {
      for (const t of ['animation', 'motion', 'slide transitions']) expect(f.tags, `${f.id} ${t}`).toContain(t);
      f.doc.pages.forEach((p, pi) => {
        const D = p.durationMs!;
        expect(D, f.id).toBeGreaterThanOrEqual(3000);
        expect(D, f.id).toBeLessThanOrEqual(15000);
        if (pi > 0) { expect(p.transition, f.id).toBeTruthy(); expect(tr.has(p.transition!.type)).toBe(true); expect(p.transition!.ms).toBeLessThanOrEqual(D / 2); }
        let n = 0;
        for (const o of p.objects) {
          const a = o.anim;
          if (a) n++;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
        expect(n / p.objects.length, `${f.id} p${pi + 1}`).toBeGreaterThanOrEqual(0.5);
        for (const o of walk(p.objects))
          for (const k of ['enter', 'exit', 'emphasis'] as const) {
            const s = o.anim?.[k];
            if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name} ${s.type}`).toContain(k);
          }
      });
      const tl = buildTimeline(f.doc);
      expect(posterTime(f.doc, tl), f.id).toBeGreaterThanOrEqual(tl.total * 0.5 - 1);
    }
  });
});
