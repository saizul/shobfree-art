/** W6-L: animated posts, video invitations, logo animations, GIF stickers — counts, tiers, tags, motion rules, WP25 use. */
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
const ap = load('animated-post', /^ap6l-.*\.json$/);
const ai = load('animated-invitation', /^ai6l-.*\.json$/);
const la = load('logo-animation', /^la6l-.*\.json$/);
const gs = load('gif-sticker', /^gs6l-.*\.json$/);
const all = [...ap, ...ai, ...la, ...gs];
const WP25_PRESETS = new Set(['blur-in', 'scale-down', 'zoom-out', 'flip', 'flip-up', 'drop-bounce', 'elastic', 'spin-in', 'swing-in', 'skid', 'float-in', 'mask-up', 'mask-down', 'iris', 'words', 'words-rise', 'glitch', 'float', 'heartbeat', 'shimmer', 'swing', 'jelly', 'flash', 'tada']);
const WP25_TR = new Set(['slide-up', 'push-up', 'zoom-out', 'wipe-down', 'iris', 'blinds', 'split', 'dip', 'dip-black']);
const WP25_FONTS = new Set(['fraunces', 'libre-caslon-display', 'gilda-display', 'italiana', 'marcellus', 'bellefair', 'forum', 'instrument-serif', 'newsreader', 'syne', 'unbounded', 'bricolage-grotesque', 'inter-tight', 'funnel-display', 'dela-gothic-one', 'bowlby-one', 'schibsted-grotesk', 'league-gothic', 'antonio', 'big-shoulders-display', 'smooch-sans', 'young-serif', 'limelight', 'rye', 'lobster-two', 'patua-one', 'aleo', 'grandstander', 'gluten', 'm-plus-rounded-1c', 'sedgwick-ave-display', 'michroma', 'pixelify-sans']);

describe('W6-L animated set', () => {
  it('counts, everything moves, tier mix', () => {
    expect(ap.length).toBe(100);
    expect(ai.length).toBe(50);
    expect(la.length).toBe(50);
    expect(gs.length).toBe(50);
    for (const f of all) expect(docHasMotion(f.doc), f.id).toBe(true);
    const tier = (t: string) => all.filter((f) => f.tags.includes(`style:${t}`)).length / all.length;
    expect(tier('premium')).toBeGreaterThanOrEqual(0.38);
    expect(tier('professional')).toBeGreaterThanOrEqual(0.33);
    expect(tier('modern')).toBeGreaterThanOrEqual(0.22);
    for (const f of all) expect(['premium', 'professional', 'modern'].filter((t) => f.tags.includes(`style:${t}`)).length, f.id).toBe(1);
  });
  it('English, unique titles, >= 20 tags with topic + motion words, no counts', () => {
    const titles = new Set<string>();
    for (const f of all) {
      expect(f.locale, f.id).toBe('en');
      expect(titles.has(f.title.en), f.title.en).toBe(false);
      titles.add(f.title.en);
      expect(f.tags.length, f.id).toBeGreaterThanOrEqual(20);
      expect(f.tags.some((t) => t.startsWith('topic:')), f.id).toBe(true);
      for (const t of ['animated', 'animation', 'motion', 'gif', 'video']) expect(f.tags, `${f.id} ${t}`).toContain(t);
      expect(JSON.stringify(f).match(/\b\d[\d,]* templates\b/i), f.id).toBeNull();
    }
  });
  it('presets per category; valid docs; stickers have a transparent page and loop out at the end', () => {
    for (const f of ap) expect(['ig-post', 'ig-portrait', 'fb-post'], f.id).toContain(f.size.presetId);
    for (const f of ai) expect(['video-vertical', 'ig-portrait'], f.id).toContain(f.size.presetId);
    for (const f of la) expect(['video-landscape', 'logo'], f.id).toContain(f.size.presetId);
    for (const f of gs) {
      expect(f.size.presetId, f.id).toBe('sticker');
      for (const p of f.doc.pages) {
        expect(p.bg, f.id).toEqual({ t: 'none' });
        for (const o of p.objects) if (o.anim?.enter) expect(o.anim.exit, `${f.id} ${o.name}`).toBeTruthy();
      }
    }
    for (const f of all) expect(validateDoc(f.doc), f.id).toEqual([]);
  });
  it('showcases WP25: new presets in most templates, new transitions on multi-page ones, new font families', () => {
    const usesNew = all.filter((f) => f.doc.pages.some((p) => [...walk(p.objects)].some((o) => ['enter', 'emphasis', 'exit'].some((k) => WP25_PRESETS.has((o.anim as Record<string, { type: string }> | undefined)?.[k]?.type ?? '')))));
    expect(usesNew.length / all.length).toBeGreaterThanOrEqual(0.9);
    const multi = all.filter((f) => f.doc.pages.length > 1);
    expect(multi.length).toBeGreaterThanOrEqual(20);
    for (const f of multi) expect(f.doc.pages.slice(1).every((p) => p.transition && WP25_TR.has(p.transition.type)), f.id).toBe(true);
    const newFont = all.filter((f) => f.doc.pages.some((p) => [...walk(p.objects)].some((o) => o.type === 'text' && WP25_FONTS.has(o.font))));
    expect(newFont.length / all.length).toBeGreaterThanOrEqual(0.6);
  });
  it('motion rules: known presets, 3-15 s pages, 50 % rule, >= 50 % of top-level objects move, settled poster', () => {
    const tr = new Set<string>(TRANSITIONS.map((t) => t.id));
    for (const f of all) {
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
