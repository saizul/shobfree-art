import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { validateDoc, walk, hasBangla, textOf, type TemplateFile } from '@art/schema';
import { PRESET_BY_ID, buildTimeline, docHasMotion, posterTime, TRANSITIONS } from '../src/anim';

const dir = new URL('../../../templates/video/', import.meta.url);
const files: TemplateFile[] = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(new URL(f, dir), 'utf8')));

describe('video templates (WP17)', () => {
  it('40 templates, landscape 1080p and vertical reels, Bangla and English', () => {
    expect(files.length).toBeGreaterThanOrEqual(40);
    const presets = new Set(files.map((f) => f.size.presetId));
    expect([...presets].sort()).toEqual(['video-landscape', 'video-vertical']);
    expect(files.filter((f) => f.locale === 'bn').length).toBeGreaterThanOrEqual(15);
    expect(files.filter((f) => f.locale === 'en').length).toBeGreaterThanOrEqual(15);
    expect(new Set(files.map((f) => f.id)).size).toBe(files.length);
  });
  it('valid docs; every template moves; only known presets and transitions', () => {
    const trIds = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of files) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      expect(docHasMotion(f.doc), f.id).toBe(true);
      for (const p of f.doc.pages) {
        if (p.transition) expect(trIds.has(p.transition.type), `${f.id} ${p.transition.type}`).toBe(true);
        expect(p.durationMs, f.id).toBeGreaterThanOrEqual(500);
        for (const o of walk(p.objects)) {
          for (const k of ['enter', 'exit', 'emphasis'] as const) {
            const s = o.anim?.[k];
            if (s) expect(PRESET_BY_ID[s.type]?.kinds, `${f.id} ${o.name} ${s.type}`).toContain(k);
          }
          if (o.type === 'text' && f.locale === 'bn' && /Headline|Quote/.test(o.name ?? '')) expect(hasBangla(textOf(o))).toBe(true);
        }
      }
    }
  });
  it('entrances end and exits start by the middle of each page (static thumbnail == settled frame)', () => {
    for (const f of files)
      for (const p of f.doc.pages) {
        const D = p.durationMs!;
        for (const o of walk(p.objects)) {
          const a = o.anim;
          if (a?.enter) expect((a.enter.delayMs ?? 0) + a.enter.ms, `${f.id} ${o.name}`).toBeLessThanOrEqual(D / 2);
          if (a?.exit) expect(D - (a.exit.delayMs ?? 0) - a.exit.ms, `${f.id} ${o.name}`).toBeGreaterThanOrEqual(D / 2);
        }
        if (p.transition) expect(p.transition.ms).toBeLessThanOrEqual(D / 2);
      }
  });
  it('poster frame falls on a settled moment of the timeline', () => {
    for (const f of files) {
      const tl = buildTimeline(f.doc);
      const t = posterTime(f.doc, tl);
      expect(t, f.id).toBeGreaterThanOrEqual(tl.total * 0.5);
      expect(t, f.id).toBeLessThan(tl.total);
    }
  });
});
