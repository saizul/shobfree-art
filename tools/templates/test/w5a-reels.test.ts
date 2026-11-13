/** W5-A: animated 9:16 reels — every template moves, uses known presets, keeps the 50 % rule and has rich tags. */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { validateDoc, walk, type TemplateFile } from '@art/schema';
import { PRESET_BY_ID, TRANSITIONS, buildTimeline, docHasMotion, posterTime } from '../../../packages/media/src/anim';

const dir = join(import.meta.dirname, '..', '..', '..', 'templates', 'reel');
const files: TemplateFile[] = existsSync(dir)
  ? readdirSync(dir).filter((f) => /5a-.*\.json$/.test(f)).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')))
  : [];

describe('W5-A reels', () => {
  it('exist, are vertical video, English, unique titles, rich tags', () => {
    expect(files.length).toBeGreaterThan(0);
    const titles = new Set<string>();
    for (const f of files) {
      expect(f.size.presetId, f.id).toBe('video-vertical');
      expect(f.locale, f.id).toBe('en');
      expect(titles.has(f.title.en), f.title.en).toBe(false);
      titles.add(f.title.en);
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      for (const t of ['animated', 'animation', 'motion', 'reel']) expect(f.tags, `${f.id} ${t}`).toContain(t);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
    }
  });
  it('valid docs that move, with known presets / transitions and 3-15 s pages', () => {
    const tr = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of files) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      expect(docHasMotion(f.doc), f.id).toBe(true);
      for (const p of f.doc.pages) {
        expect(p.durationMs, f.id).toBeGreaterThanOrEqual(3000);
        expect(p.durationMs, f.id).toBeLessThanOrEqual(15000);
        if (p.transition) expect(tr.has(p.transition.type), `${f.id} ${p.transition.type}`).toBe(true);
        for (const o of walk(p.objects))
          for (const k of ['enter', 'exit', 'emphasis'] as const) {
            const s = o.anim?.[k];
            if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name} ${s.type}`).toContain(k);
          }
      }
    }
  });
  it('entrances end and exits start by the middle of each page; poster frame is settled', () => {
    for (const f of files) {
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        for (const o of walk(p.objects)) {
          const a = o.anim;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
        if (p.transition) expect(p.transition.ms).toBeLessThanOrEqual(D / 2);
      }
      const tl = buildTimeline(f.doc);
      const t = posterTime(f.doc, tl);
      expect(t, f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
      expect(t, f.id).toBeLessThan(tl.total);
    }
  });
});
