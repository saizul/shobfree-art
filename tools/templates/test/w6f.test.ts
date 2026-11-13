/** W6-F: premium / professional / modern flyers, posters, brochures, menus — counts, tiers, tags, presets, motion rules. */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { validateDoc, walk, type TemplateFile } from '@art/schema';
import { PRESET_BY_ID, buildTimeline, docHasMotion, posterTime } from '../../../packages/media/src/anim';

const root = join(import.meta.dirname, '..', '..', '..', 'templates');
const load = (cat: string, rx: RegExp): TemplateFile[] => {
  const dir = join(root, cat);
  return existsSync(dir) ? readdirSync(dir).filter((f) => rx.test(f)).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8'))) : [];
};
const fl = load('flyer', /^fl6f-.*\.json$/);
const po = load('poster', /^po6f-.*\.json$/);
const br = load('brochure', /^br6f-.*\.json$/);
const mn = load('menu', /^mn6f-.*\.json$/);
const all = [...fl, ...po, ...br, ...mn];
const moving = all.filter((f) => docHasMotion(f.doc));

describe('W6-F flyers, posters, brochures, menus', () => {
  it('counts per category, tier mix, >= 5 % animated flyers and posters, print formats stay static', () => {
    expect(fl.length).toBe(90);
    expect(po.length).toBe(90);
    expect(br.length).toBe(40);
    expect(mn.length).toBe(30);
    const tier = (t: string) => all.filter((f) => f.tags.includes(`style:${t}`)).length / all.length;
    expect(tier('premium')).toBeGreaterThanOrEqual(0.35);
    expect(tier('professional')).toBeGreaterThanOrEqual(0.3);
    expect(tier('modern')).toBeGreaterThanOrEqual(0.2);
    for (const f of all) expect(['premium', 'professional', 'modern'].filter((t) => f.tags.includes(`style:${t}`)).length, f.id).toBe(1);
    expect(fl.filter((f) => docHasMotion(f.doc)).length / fl.length).toBeGreaterThanOrEqual(0.05);
    expect(po.filter((f) => docHasMotion(f.doc)).length / po.length).toBeGreaterThanOrEqual(0.05);
    for (const f of [...br, ...mn]) expect(docHasMotion(f.doc), f.id).toBe(false);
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
  it('presets and pages per format; valid docs; static templates carry no motion', () => {
    for (const f of fl) expect(['a5', 'a4', 'dl'], f.id).toContain(f.size.presetId);
    for (const f of po) expect(['a3', 'a4'], f.id).toContain(f.size.presetId);
    for (const f of mn) expect(['a4', 'dl'], f.id).toContain(f.size.presetId);
    for (const f of br) {
      const pid = f.size.presetId;
      expect(['brochure-trifold', 'a4', 'dl'], f.id).toContain(pid);
      expect(f.pages, f.id).toBe(pid === 'a4' ? 4 : 2);
    }
    for (const f of all) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      if (!docHasMotion(f.doc)) for (const p of f.doc.pages) { expect(p.durationMs, f.id).toBeUndefined(); for (const o of p.objects) expect(o.anim, f.id).toBeUndefined(); }
    }
  });
  it('animated: known presets, 3-15 s pages, 50 % rule, >= 50 % of top-level objects move, settled poster', () => {
    for (const f of moving) {
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        expect(D, f.id).toBeGreaterThanOrEqual(3000);
        expect(D, f.id).toBeLessThanOrEqual(15000);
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
