/** W5-M: presentations, resumes, report covers, newsletters — counts, presets, pages, tags, and the 50 % animation rule for animated decks. */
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
const pr = load('presentation', /^pr5m-.*\.json$/);
const cv = load('resume', /^cv5m-.*\.json$/);
const rc = load('report-cover', /^rc5m-.*\.json$/);
const nl = load('newsletter', /^nl5m-.*\.json$/);
const all = [...pr, ...cv, ...rc, ...nl];
const animated = all.filter((f) => f.tags.includes('animated'));

describe('W5-M templates', () => {
  it('counts per category, >= 35 animated decks', () => {
    expect(pr.length).toBe(70);
    expect(cv.length).toBe(90);
    expect(rc.length).toBe(40);
    expect(nl.length).toBe(50);
    expect(animated.length).toBeGreaterThanOrEqual(35);
    expect(animated.every((f) => f.category === 'presentation')).toBe(true);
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
    for (const f of pr) { expect(f.size.presetId).toBe('presentation'); expect(f.pages, f.id).toBeGreaterThanOrEqual(8); expect(f.pages, f.id).toBeLessThanOrEqual(12); }
    for (const f of cv) { expect(f.size.presetId).toBe('resume'); expect(f.pages).toBe(1); }
    for (const f of [...rc, ...nl]) expect(f.size.presetId).toBe('a4');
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
