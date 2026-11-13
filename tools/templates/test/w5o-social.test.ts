/** W5-O: Instagram / Facebook posts and stories for thin topics — counts, sizes, rich tags, topics; animated ones keep the 50 % rule. */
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
const ig = load('instagram-post', /^ig5o-.*\.json$/);
const fb = load('facebook-post', /^fb5o-.*\.json$/);
const st = load('story', /^st5o-.*\.json$/);
const all = [...ig, ...fb, ...st];
const moving = all.filter((f) => docHasMotion(f.doc));
const THIN = ['gaming', 'humor', 'news', 'politics', 'fashion', 'religion', 'nonprofit', 'memorial', 'science', 'retro'];

describe('W5-O social posts and stories', () => {
  it('counts per category and animated share', () => {
    expect(ig.length).toBeGreaterThanOrEqual(98);
    expect(fb.length).toBeGreaterThanOrEqual(78);
    expect(st.length).toBeGreaterThanOrEqual(68);
    expect(moving.length).toBeGreaterThanOrEqual(60);
  });
  it('every thin topic is covered (>= 20 each)', () => {
    for (const t of THIN) expect(all.filter((f) => f.tags.includes(`topic:${t}`)).length, t).toBeGreaterThanOrEqual(20);
  });
  it('English, unique titles, >= 10 tags with a topic; animated ones carry the motion words', () => {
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
    for (const f of ig) expect(['ig-post', 'ig-portrait'], f.id).toContain(f.size.presetId);
    for (const f of fb) expect(['fb-post', 'fb-portrait'], f.id).toContain(f.size.presetId);
    for (const f of st) expect(['story', 'whatsapp-status'], f.id).toContain(f.size.presetId);
    for (const f of all) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      if (!docHasMotion(f.doc)) for (const p of f.doc.pages) expect(p.durationMs, f.id).toBeUndefined();
    }
  });
  it('animated: known presets, 3-15 s pages, entrances end / exits start by mid-page, >= 50 % of top-level objects move, settled poster', () => {
    const tr = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of moving) {
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        expect(D, f.id).toBeGreaterThanOrEqual(3000);
        expect(D, f.id).toBeLessThanOrEqual(15000);
        if (p.transition) expect(tr.has(p.transition.type), f.id).toBe(true);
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
