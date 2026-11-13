/** W6-I: sale posts, display ads, product images, coupons, price lists — counts, tiers, tags, sizes, motion rules. */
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
const sale = load('sale', /^sa6i-.*\.json$/);
const ads = load('display-ad', /^da6i-.*\.json$/);
const prod = load('product-photo', /^pp6i-.*\.json$/);
const cpn = load('coupon', /^cp6i-.*\.json$/);
const pl = load('price-list', /^pl6i-.*\.json$/);
const all = [...sale, ...ads, ...prod, ...cpn, ...pl];
const moving = all.filter((f) => docHasMotion(f.doc));
const moves = (l: TemplateFile[]) => l.filter((f) => docHasMotion(f.doc)).length / l.length;

describe('W6-I commerce templates', () => {
  it('counts per category, animated shares, tier mix', () => {
    expect([sale.length, ads.length, prod.length, cpn.length, pl.length]).toEqual([70, 70, 50, 30, 30]);
    expect(moves(sale)).toBeGreaterThanOrEqual(0.25);
    expect(moves(ads)).toBeGreaterThanOrEqual(0.25);
    for (const l of [prod, cpn, pl]) expect(moves(l)).toBeGreaterThanOrEqual(0.05);
    const tier = (t: string) => all.filter((f) => f.tags.includes(`style:${t}`)).length / all.length;
    expect(tier('premium')).toBeGreaterThanOrEqual(0.35);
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
  it('presets per category, every ad campaign in all five sizes, static templates carry no motion', () => {
    for (const f of sale) expect(['fb-post', 'fb-portrait', 'story'], f.id).toContain(f.size.presetId);
    for (const f of prod) expect(f.size.presetId, f.id).toBe('product-photo');
    for (const f of cpn) expect(['postcard', 'envelope-dl'], f.id).toContain(f.size.presetId);
    for (const f of pl) expect(['a4', 'fb-post'], f.id).toContain(f.size.presetId);
    const sets = new Map<string, Set<string>>();
    for (const f of ads) { const k = f.id.replace(/-(box|lb|sky|half|bill)$/, ''); if (!sets.has(k)) sets.set(k, new Set()); sets.get(k)!.add(f.size.presetId!); }
    for (const [k, v] of sets) expect([...v].sort(), k).toEqual(['ad-billboard', 'ad-halfpage', 'ad-leaderboard', 'ad-mrec', 'ad-skyscraper']);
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
