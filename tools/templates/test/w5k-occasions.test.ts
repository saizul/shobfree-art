/** W5-K: new occasions (*5k-*) — counts, tags, and the WP17/WP21 animation rules for the animated share (static thumbnail == settled frame at 50 %). */
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { validateDoc, walk, type TemplateFile } from '@art/schema';
import { PRESET_BY_ID, TRANSITIONS, buildTimeline, docHasMotion, posterTime } from '../../../packages/media/src/anim';

const root = join(import.meta.dirname, '..', '..', '..', 'templates');
const CATS: Record<string, number> = { graduation: 40, 'baby-shower': 35, 'black-friday': 45, 'back-to-school': 35, easter: 25, 'womens-day': 25, 'lunar-new-year': 20, diwali: 25, holi: 15 };
const files: TemplateFile[] = Object.keys(CATS).flatMap((cat) => {
  const dir = join(root, cat);
  return existsSync(dir) ? readdirSync(dir).filter((f) => /5k-/.test(f)).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as TemplateFile) : [];
});
const moving = files.filter((f) => f.tags.includes('animated'));

describe('W5-K new occasions', () => {
  it('per-category counts, English, unique titles, rich tags, no counts in copy', () => {
    for (const [cat, n] of Object.entries(CATS)) expect(files.filter((f) => f.category === cat).length, cat).toBe(n);
    expect(new Set(files.map((f) => f.title.en)).size).toBe(files.length);
    for (const f of files) {
      expect(f.locale, f.id).toBe('en');
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
      expect(JSON.stringify(f.title) + f.tags.join(' '), f.id).not.toMatch(/\d[\d,]* templates/i);
    }
  });
  it('at least 50 animated; tags match motion; static ones have no timeline', () => {
    expect(moving.length).toBeGreaterThanOrEqual(50);
    for (const f of files) {
      const anim = f.tags.includes('animated');
      expect(docHasMotion(f.doc), f.id).toBe(anim);
      if (anim) for (const t of ['animation', 'motion', 'gif', 'video']) expect(f.tags, `${f.id} ${t}`).toContain(t);
      else for (const p of f.doc.pages) expect(p.durationMs, f.id).toBeUndefined();
    }
  });
  it('valid docs; only known presets and transitions; 1–15 s per animated page', () => {
    const trIds = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of files) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      if (!f.tags.includes('animated')) continue;
      for (const p of f.doc.pages) {
        expect(p.durationMs, f.id).toBeGreaterThanOrEqual(1000);
        expect(p.durationMs, f.id).toBeLessThanOrEqual(15000);
        if (p.transition) expect(trIds.has(p.transition.type), `${f.id} ${p.transition.type}`).toBe(true);
        for (const o of walk(p.objects))
          for (const k of ['enter', 'exit', 'emphasis'] as const) {
            const s = o.anim?.[k];
            if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name} ${s.type}`).toContain(k);
          }
      }
    }
  });
  it('entrances end and exits start by the middle of each page; poster frame settled', () => {
    for (const f of moving) {
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        for (const o of walk(p.objects)) {
          const a = o.anim;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
      }
      const tl = buildTimeline(f.doc);
      const t = posterTime(f.doc, tl);
      expect(t, f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
      expect(t, f.id).toBeLessThan(tl.total);
    }
  });
});
