/** W6-B: stories, animated reels, Pinterest pins — counts, tiers, tags, sizes; animated ones keep the 50 % rule. */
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
const st = load('story', /^st6b-.*\.json$/);
const rl = load('reel', /^rl6b-.*\.json$/);
const pn = load('pinterest-pin', /^pn6b-.*\.json$/);
const all = [...st, ...rl, ...pn];
const moving = all.filter((f) => docHasMotion(f.doc));

describe('W6-B stories, reels and pins', () => {
  it('counts, animated shares and quality tiers', () => {
    expect(st.length).toBe(120);
    expect(rl.length).toBe(80);
    expect(pn.length).toBe(50);
    expect(rl.every((f) => docHasMotion(f.doc))).toBe(true);
    expect(st.filter((f) => docHasMotion(f.doc)).length).toBeGreaterThanOrEqual(24);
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
  it('sizes match the presets; valid docs; static templates carry no motion', () => {
    for (const f of st) expect(f.size.presetId, f.id).toBe('story');
    for (const f of rl) expect(f.size.presetId, f.id).toBe('video-vertical');
    for (const f of pn) expect(f.size.presetId, f.id).toBe('pinterest');
    for (const f of all) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      if (!docHasMotion(f.doc)) for (const p of f.doc.pages) expect(p.durationMs, f.id).toBeUndefined();
    }
  });
  it('animated: known presets, 3-15 s pages, entrances end / exits start by mid-page, settled poster', () => {
    const tr = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of moving) {
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        expect(D, f.id).toBeGreaterThanOrEqual(3000);
        expect(D, f.id).toBeLessThanOrEqual(15000);
        if (p.transition) {
          expect(tr.has(p.transition.type), f.id).toBe(true);
          expect(p.transition.ms, f.id).toBeLessThanOrEqual(D / 2);
        }
        for (const o of p.objects) {
          const a = o.anim;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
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
