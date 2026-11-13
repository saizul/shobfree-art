/** W5-E: animated invitations + animated greetings (*5e-*) obey the WP17/WP21 animation rules (static thumbnail == settled frame at 50 %). */
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { validateDoc, walk, type TemplateFile } from '@art/schema';
import { PRESET_BY_ID, TRANSITIONS, buildTimeline, docHasMotion, posterTime } from '../../../packages/media/src/anim';

const root = join(import.meta.dirname, '..', '..', '..', 'templates');
const CATS: Record<string, number> = { 'animated-invitation': 80, birthday: 40, christmas: 25, 'new-year': 25, valentine: 20, eid: 20, 'mothers-day': 20, anniversary: 20 };
const files: TemplateFile[] = Object.keys(CATS).flatMap((cat) => {
  const dir = join(root, cat);
  return existsSync(dir) ? readdirSync(dir).filter((f) => /5e-/.test(f)).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as TemplateFile) : [];
});

describe('W5-E animated occasions', () => {
  it('per-category counts, English, unique titles, rich tags', () => {
    for (const [cat, n] of Object.entries(CATS)) expect(files.filter((f) => f.category === cat).length, cat).toBe(n);
    expect(new Set(files.map((f) => f.title.en)).size).toBe(files.length);
    for (const f of files) {
      expect(f.locale, f.id).toBe('en');
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      for (const t of ['animated', 'animation', 'motion', 'gif', 'video']) expect(f.tags, `${f.id} ${t}`).toContain(t);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
      expect(JSON.stringify(f.title) + f.tags.join(' '), f.id).not.toMatch(/\d[\d,]* templates/i);
    }
  });
  it('valid docs that move; only known presets and transitions; 1–15 s per page', () => {
    const trIds = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of files) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      expect(docHasMotion(f.doc), f.id).toBe(true);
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
  it('entrances end and exits start by the middle of each page; transitions too', () => {
    for (const f of files)
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        for (const o of walk(p.objects)) {
          const a = o.anim;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
        if (p.transition) expect(p.transition.ms, f.id).toBeLessThanOrEqual(D / 2);
      }
  });
  it('poster frame falls on a settled moment', () => {
    for (const f of files) {
      const tl = buildTimeline(f.doc);
      const t = posterTime(f.doc, tl);
      expect(t, f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
      expect(t, f.id).toBeLessThan(tl.total);
    }
  });
});
