/** W6-D: resumes, matching cover letters, business cards — counts, tiers, tags, sizes, frames; animated ones keep the 50 % rule. */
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
const cv = load('resume', /^cv6d-.*\.json$/);
const cl = load('cover-letter', /^cl6d-.*\.json$/);
const bc = load('business-card', /^bc6d-.*\.json$/);
const all = [...cv, ...cl, ...bc];
const moving = all.filter((f) => docHasMotion(f.doc));

describe('W6-D resumes, cover letters and business cards', () => {
  it('counts, quality tiers and a few animated ones per format', () => {
    expect(cv.length).toBe(120);
    expect(cl.length).toBe(60);
    expect(bc.length).toBe(70);
    for (const set of [cv, cl, bc]) expect(set.filter((f) => docHasMotion(f.doc)).length / set.length).toBeGreaterThanOrEqual(0.05);
    const tier = (t: string) => all.filter((f) => f.tags.includes(`style:${t}`)).length / all.length;
    expect(tier('premium')).toBeGreaterThanOrEqual(0.37);
    expect(tier('professional')).toBeGreaterThanOrEqual(0.32);
    expect(tier('modern')).toBeGreaterThanOrEqual(0.22);
  });
  it('English, unique titles, >= 10 tags with a topic and a tier; no counts in copy', () => {
    const titles = new Set<string>();
    for (const f of all) {
      expect(f.locale, f.id).toBe('en');
      expect(titles.has(f.title.en), f.title.en).toBe(false);
      titles.add(f.title.en);
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
      expect(f.tags.some((t) => t.startsWith('style:')), f.id).toBe(true);
      expect(JSON.stringify(f).match(/\b\d[\d,]* templates\b/i), f.id).toBeNull();
    }
    for (const f of moving) for (const t of ['animated', 'animation', 'motion', 'gif']) expect(f.tags, `${f.id} ${t}`).toContain(t);
  });
  it('sizes, pages and drop-in portrait frames (no photos of people)', () => {
    for (const f of cv) { expect(f.size.presetId, f.id).toBe('resume'); expect(f.pages, f.id).toBe(1); }
    for (const f of cl) expect(['a4', 'letter'], f.id).toContain(f.size.presetId);
    for (const f of bc) { expect(['business-card', 'business-card-eu'], f.id).toContain(f.size.presetId); expect(f.pages, f.id).toBe(2); }
    for (const f of all) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      for (const p of f.doc.pages) for (const o of walk(p.objects)) {
        expect(o.type, `${f.id} ${o.name}`).not.toBe('image');
        if (o.name === 'Photo frame') expect(o.app?.kind, f.id).toBe('frame');
      }
      if (!docHasMotion(f.doc)) for (const p of f.doc.pages) expect(p.durationMs, f.id).toBeUndefined();
    }
  });
  it('animated: known presets, 3-15 s pages, entrances end by mid-page, settled poster', () => {
    const tr = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of moving) {
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        expect(D, f.id).toBeGreaterThanOrEqual(3000);
        expect(D, f.id).toBeLessThanOrEqual(15000);
        if (p.transition) { expect(tr.has(p.transition.type), f.id).toBe(true); expect(p.transition.ms, f.id).toBeLessThanOrEqual(D / 2); }
        for (const o of p.objects) {
          const a = o.anim;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
          for (const kk of ['enter', 'exit', 'emphasis'] as const) { const s = a?.[kk]; if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name} ${s.type}`).toContain(kk); }
        }
      }
      const tl = buildTimeline(f.doc);
      const t = posterTime(f.doc, tl);
      expect(t, f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
      expect(t, f.id).toBeLessThan(tl.total);
    }
  });
});
