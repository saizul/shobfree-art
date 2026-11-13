/** W6-E: logos, letterheads, invoices, email headers — counts, tiers, tags, sizes, motion rules, invoice maths. */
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
const lg = load('logo', /^lg6e-.*\.json$/);
const lh = load('letterhead', /^lh6e-.*\.json$/);
const inv = load('invoice', /^in6e-.*\.json$/);
const eh = load('email-header', /^eh6e-.*\.json$/);
const all = [...lg, ...lh, ...inv, ...eh];
const moving = all.filter((f) => docHasMotion(f.doc));

describe('W6-E brand templates', () => {
  it('counts per category, tier mix, animated email headers >= 5 %', () => {
    expect(lg.length).toBe(150);
    expect(lh.length).toBe(30);
    expect(inv.length).toBe(30);
    expect(eh.length).toBe(40);
    const tier = (t: string) => all.filter((f) => f.tags.includes(`style:${t}`)).length / all.length;
    expect(tier('premium')).toBeGreaterThanOrEqual(0.38);
    expect(tier('professional')).toBeGreaterThanOrEqual(0.33);
    expect(tier('modern')).toBeGreaterThanOrEqual(0.23);
    for (const f of all) expect(['premium', 'professional', 'modern'].filter((t) => f.tags.includes(`style:${t}`)).length, f.id).toBe(1);
    expect(eh.filter((f) => docHasMotion(f.doc)).length / eh.length).toBeGreaterThanOrEqual(0.05);
    for (const f of [...lg, ...lh, ...inv]) expect(docHasMotion(f.doc), f.id).toBe(false);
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
  it('sizes match the category presets; documents are valid; static templates carry no motion', () => {
    for (const f of lg) expect(f.size.presetId, f.id).toBe('logo');
    for (const f of [...lh, ...inv]) expect(f.size.presetId, f.id).toBe('a4');
    for (const f of eh) expect(f.size.presetId, f.id).toBe('email-header');
    for (const f of all) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      if (!docHasMotion(f.doc)) for (const p of f.doc.pages) { expect(p.durationMs, f.id).toBeUndefined(); expect(p.transition, f.id).toBeUndefined(); }
    }
  });
  it('invoice totals equal the sum of the line amounts (plus tax / minus discount and paid)', () => {
    for (const f of inv) {
      const texts = [...walk(f.doc.pages[0]!.objects)].filter((o) => o.type === 'text') as { name: string; runs: { text: string }[] }[];
      const num = (s: string) => Number(s.replace(/[^0-9.−-]/g, '').replace('−', '-'));
      const amounts = texts.filter((t) => /^Row \d+ amount$/.test(t.name)).map((t) => num(t.runs[0]!.text));
      const sub = texts.find((t) => t.name === 'Subtotal');
      expect(sub, f.id).toBeTruthy();
      expect(Math.abs(num(sub!.runs[0]!.text) - amounts.reduce((a, b) => a + b, 0)), f.id).toBeLessThan(0.01);
      const total = texts.find((t) => t.name === 'Total')!;
      const adj = ['Discount', 'Tax', 'Paid'].map((n) => texts.find((t) => t.name === n)).filter(Boolean).reduce((a, t) => a + num(t!.runs[0]!.text), 0);
      expect(Math.abs(num(total.runs[0]!.text) - (num(sub!.runs[0]!.text) + adj)), f.id).toBeLessThan(0.02);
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
