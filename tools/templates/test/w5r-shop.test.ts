/** W5-R: shop templates — sale (20 animated), coupon, gift card, price list, label, t-shirt, e-mail header (*5r-*). */
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { validateDoc, walk, type TemplateFile } from '@art/schema';
import { PRESET_BY_ID, TRANSITIONS, buildTimeline, docHasMotion, posterTime } from '../../../packages/media/src/anim';

const root = join(import.meta.dirname, '..', '..', '..', 'templates');
const load = (cat: string): TemplateFile[] => {
  const dir = join(root, cat);
  return existsSync(dir) ? readdirSync(dir).filter((f) => /^[a-z]{2}5r-/.test(f)).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8'))) : [];
};
const COUNTS: Record<string, number> = { sale: 50, coupon: 40, 'gift-card': 40, 'price-list': 30, label: 40, tshirt: 30, 'email-header': 20 };
const by = Object.fromEntries(Object.keys(COUNTS).map((c) => [c, load(c)])) as Record<string, TemplateFile[]>;
const all = Object.values(by).flat();
const moving = all.filter((f) => docHasMotion(f.doc));

describe('W5-R shop templates', () => {
  it('counts per category; 20 animated sale posts and nothing else moves', () => {
    for (const [c, n] of Object.entries(COUNTS)) expect(by[c]!.length, c).toBe(n);
    expect(moving.length).toBe(20);
    expect(moving.every((f) => f.category === 'sale')).toBe(true);
  });
  it('English, unique titles, topic tag, ≥ 10 tags, motion words exactly on templates that move, valid docs', () => {
    expect(new Set(all.map((f) => f.title.en)).size).toBe(all.length);
    for (const f of all) {
      expect(f.locale, f.id).toBe('en');
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
      expect(f.tags.includes('animated'), f.id).toBe(docHasMotion(f.doc));
      expect(validateDoc(f.doc), f.id).toEqual([]);
    }
  });
  it('t-shirt prints have a transparent page', () => {
    for (const f of by.tshirt!) expect(f.doc.pages[0]!.bg, f.id).toEqual({ t: 'none' });
  });
  it('animated: known presets/transitions, 3–15 s pages, 50 % rule, settled poster', () => {
    const trIds = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of moving) {
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        expect(D, f.id).toBeGreaterThanOrEqual(3000);
        expect(D, f.id).toBeLessThanOrEqual(15000);
        if (p.transition) { expect(trIds.has(p.transition.type), f.id).toBe(true); expect(p.transition.ms, f.id).toBeLessThanOrEqual(D / 2); }
        for (const o of walk(p.objects)) {
          for (const k of ['enter', 'exit', 'emphasis'] as const) { const s = o.anim?.[k]; if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name}`).toContain(k); }
          const a = o.anim;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
      }
      const tl = buildTimeline(f.doc);
      expect(posterTime(f.doc, tl), f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
    }
  });
  it('static templates carry no motion at all', () => {
    for (const f of all.filter((x) => !docHasMotion(x.doc)))
      for (const p of f.doc.pages) { expect(p.durationMs, f.id).toBeUndefined(); for (const o of walk(p.objects)) expect(o.anim, f.id).toBeUndefined(); }
  });
});
