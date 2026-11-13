/** W6-H: invitations, wedding stationery, save the dates, greeting cards — counts, tiers, tags, sizes, frames; animated ones keep the 50 % rule. */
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
const iv = load('invitation', /^iv6h-.*\.json$/);
const wd = load('wedding', /^wd6h-.*\.json$/);
const sd = load('save-the-date', /^sd6h-.*\.json$/);
const gc = load('greeting-card', /^gc6h-.*\.json$/);
const all = [...iv, ...wd, ...sd, ...gc];
const moving = all.filter((f) => docHasMotion(f.doc));

describe('W6-H invitations, weddings, save the dates, greeting cards', () => {
  it('counts, quality tiers and a share of animated ones per format', () => {
    expect(iv.length).toBe(80);
    expect(wd.length).toBe(70);
    expect(sd.length).toBe(40);
    expect(gc.length).toBe(60);
    for (const set of [iv, wd, sd, gc]) expect(set.filter((f) => docHasMotion(f.doc)).length / set.length).toBeGreaterThanOrEqual(0.05);
    const tier = (t: string) => all.filter((f) => f.tags.includes(`style:${t}`)).length / all.length;
    expect(tier('premium')).toBeGreaterThanOrEqual(0.37);
    expect(tier('professional')).toBeGreaterThanOrEqual(0.3);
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
  it('sizes, valid docs, drop-in frames carry the frame app flag, static ones do not move', () => {
    for (const f of [...iv, ...wd]) expect(f.size.presetId, f.id).toBe('invitation-5x7');
    for (const f of [...sd, ...gc]) expect(['invitation-5x7', 'postcard'], f.id).toContain(f.size.presetId);
    for (const f of all) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      for (const p of f.doc.pages) for (const o of walk(p.objects)) if (/frame$/i.test(o.name ?? '') && o.name?.includes('photo')) expect(o.app?.kind, `${f.id} ${o.name}`).toBe('frame');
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
