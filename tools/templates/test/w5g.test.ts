/** W5-G: carousels, album covers, digital signage, video-call backgrounds, wallpapers — counts, presets, pages, tags, and the 50 % animation rule for the animated ones. */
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
const car = load('carousel', /^cr5g-.*\.json$/);
const alb = load('album-cover', /^al5g-.*\.json$/);
const sig = load('digital-signage', /^ds5g-.*\.json$/);
const vbg = load('virtual-background', /^vb5g-.*\.json$/);
const wal = load('wallpaper', /^wp5g-.*\.json$/);
const all = [...car, ...alb, ...sig, ...vbg, ...wal];
const animated = all.filter((f) => f.tags.includes('animated'));

describe('W5-G templates', () => {
  it('counts per category', () => {
    expect(car.length).toBe(80);
    expect(alb.length).toBe(40);
    expect(sig.length).toBe(50);
    expect(vbg.length).toBe(40);
    expect(wal.length).toBe(40);
    expect(sig.filter((f) => f.tags.includes('animated')).length).toBeGreaterThanOrEqual(20);
  });
  it('English, unique titles, >= 10 tags incl. a topic, valid docs', () => {
    const titles = new Set<string>();
    for (const f of all) {
      expect(f.locale, f.id).toBe('en');
      expect(titles.has(f.title.en), f.title.en).toBe(false);
      titles.add(f.title.en);
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
      expect(validateDoc(f.doc), f.id).toEqual([]);
    }
  });
  it('presets and pages', () => {
    for (const f of car) {
      expect(['ig-portrait', 'ig-post', 'li-post'], f.id).toContain(f.size.presetId);
      expect(f.pages, f.id).toBeGreaterThanOrEqual(5);
      expect(f.pages, f.id).toBeLessThanOrEqual(10);
    }
    for (const f of alb) expect(f.size.presetId, f.id).toBe('album-cover');
    for (const f of sig) expect(['tv-landscape', 'tv-portrait'], f.id).toContain(f.size.presetId);
    for (const f of vbg) expect(f.size.presetId, f.id).toBe('virtual-bg');
    for (const f of wal) expect(['phone-wallpaper', 'desktop-wallpaper'], f.id).toContain(f.size.presetId);
  });
  it('every video-call background is animated; static categories do not move', () => {
    for (const f of vbg) expect(f.tags, f.id).toContain('animated');
    for (const f of [...car, ...alb, ...wal]) expect(docHasMotion(f.doc), f.id).toBe(false);
    for (const f of sig) expect(docHasMotion(f.doc), f.id).toBe(f.tags.includes('animated'));
  });
  it('animated: known presets, 3-15 s pages, entrances end / exits start by mid-page, >= 50 % animated, settled poster', () => {
    const tr = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of animated) {
      expect(docHasMotion(f.doc), f.id).toBe(true);
      for (const t of ['animation', 'motion', 'gif']) expect(f.tags, `${f.id} ${t}`).toContain(t);
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        expect(D, f.id).toBeGreaterThanOrEqual(3000);
        expect(D, f.id).toBeLessThanOrEqual(15000);
        if (p.transition) { expect(tr.has(p.transition.type)).toBe(true); expect(p.transition.ms).toBeLessThanOrEqual(D / 2); }
        let n = 0;
        for (const o of p.objects) {
          const a = o.anim;
          if (a) n++;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
        expect(n / p.objects.length, f.id).toBeGreaterThanOrEqual(0.5);
        for (const o of walk(p.objects))
          for (const k of ['enter', 'exit', 'emphasis'] as const) {
            const s = o.anim?.[k];
            if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name} ${s.type}`).toContain(k);
          }
      }
      const tl = buildTimeline(f.doc);
      const t = posterTime(f.doc, tl);
      expect(t, f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
    }
  });
});
