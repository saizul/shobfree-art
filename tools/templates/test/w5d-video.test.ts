/** W5-D: video / logo-animation / stream templates (*5d-*) obey the WP17 animation rules (static thumbnail == settled frame at 50 %). */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { validateDoc, walk, type TemplateFile } from '@art/schema';
import { PRESET_BY_ID, TRANSITIONS, buildTimeline, docHasMotion, posterTime } from '../../../packages/media/src/anim';

const root = join(import.meta.dirname, '..', '..', '..', 'templates');
const load = (cat: string): TemplateFile[] => {
  const dir = join(root, cat);
  return existsSync(dir) ? readdirSync(dir).filter((f) => /5d-/.test(f)).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8'))) : [];
};
const video = load('video'), logo = load('logo-animation'), stream = load('stream');
const files = [...video, ...logo, ...stream];

describe('W5-D video, logo animation, stream', () => {
  it('counts, presets, English, unique titles, rich tags', () => {
    expect(video.length).toBeGreaterThanOrEqual(145);
    expect(logo.length).toBeGreaterThanOrEqual(55);
    expect(stream.length).toBeGreaterThanOrEqual(38);
    for (const f of video) expect(f.size.presetId, f.id).toBe('video-landscape');
    expect(new Set(logo.map((f) => f.size.presetId))).toEqual(new Set(['video-landscape', 'logo']));
    expect(new Set(stream.map((f) => f.size.presetId))).toEqual(new Set(['video-landscape', 'twitch-banner']));
    expect(new Set(files.map((f) => f.title.en)).size).toBe(files.length);
    for (const f of files) {
      expect(f.locale, f.id).toBe('en');
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(10);
      for (const t of ['animated', 'animation', 'motion', 'gif', 'video']) expect(f.tags, `${f.id} ${t}`).toContain(t);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
    }
  });
  it('valid docs that move; only known presets and transitions; 3–15 s per page', () => {
    const trIds = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of files) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      expect(docHasMotion(f.doc), f.id).toBe(true);
      for (const p of f.doc.pages) {
        expect(p.durationMs, f.id).toBeGreaterThanOrEqual(3000);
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
