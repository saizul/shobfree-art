import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { walk } from '@art/schema';
import { PHOTOS, PHOTO_BY_TEMPLATE, coverCrop, pickPhoto, photoUrl } from '../src/photos.ts';
import { readTemplates } from '../src/run-build.ts';

const ART = join(import.meta.dirname, '..', '..', '..');
const credits = JSON.parse(readFileSync(join(ART, 'data', 'photos-credits.json'), 'utf8'));

describe('photo credits', () => {
  it('every photo is CC0 or public domain with a source, creator and unique id (<= 650)', () => {
    const ids = new Set<string>();
    expect(credits.photos.length).toBeLessThanOrEqual(650);
    for (const p of credits.photos) {
      expect(['CC0-1.0', 'Public domain', 'Public Domain Mark 1.0'], p.id).toContain(p.license);
      expect(p.source, p.id).toMatch(/^https:\/\//);
      expect(p.creator, p.id).toBeTruthy();
      expect(p.id).toMatch(/^[a-z0-9]+-\d{2}$/);
      expect(ids.has(p.id)).toBe(false);
      ids.add(p.id);
    }
  });
});

describe('photo matching', () => {
  const ph = { id: 'x-01', w: 1600, h: 1000, themes: ['x'] };
  it('cover crop keeps the box aspect and stays inside the source', () => {
    for (const [w, h] of [[100, 100], [300, 100], [100, 300], [1600, 1000]] as const) {
      const c = coverCrop(ph, w, h);
      expect(Math.abs(c.w / c.h - w / h)).toBeLessThan(0.01);
      expect(c.x).toBeGreaterThanOrEqual(0);
      expect(c.y).toBeGreaterThanOrEqual(0);
      expect(c.x + c.w).toBeLessThanOrEqual(ph.w);
      expect(c.y + c.h).toBeLessThanOrEqual(ph.h);
    }
  });
  it('hint "none" keeps the placeholder; picks are deterministic and avoid repeats', () => {
    expect(pickPhoto('none', 't', ['food'], 0, new Set())).toBeUndefined();
    if (!PHOTOS.length) return;
    const th = PHOTOS[0]!.themes[0]!;
    const a = pickPhoto(th, 'tpl', [], 0, new Set());
    expect(a).toBeDefined();
    expect(pickPhoto(th, 'tpl', [], 0, new Set())?.id).toBe(a!.id);
    const b = pickPhoto(th, 'tpl', [], 0, new Set([a!.id]));
    if (PHOTOS.filter((p) => p.themes.includes(th)).length > 1) expect(b?.id).not.toBe(a!.id);
    expect(photoUrl(a!)).toBe(`/templates/assets/${a!.id}.webp`);
  });
  it('per-template picks name known photos or themes', () => {
    const themes = new Set(PHOTOS.flatMap((p) => p.themes));
    const ids = new Set(PHOTOS.map((p) => p.id));
    for (const [t, v] of Object.entries(PHOTO_BY_TEMPLATE))
      for (const x of Array.isArray(v) ? v : [v]) expect(x === 'none' || ids.has(x) || themes.has(x), `${t}: ${x}`).toBe(true);
  });
});

describe('committed templates', () => {
  it('image objects reference doc.assets with /templates/assets URLs of credited photos', () => {
    const ids = new Set(credits.photos.map((p: { id: string }) => p.id));
    for (const f of readTemplates()) {
      for (const a of Object.values(f.doc.assets)) {
        expect(a.url, f.id).toBe(`/templates/assets/${a.id}.webp`);
        expect(ids.has(a.id), `${f.id}: ${a.id}`).toBe(true);
      }
      for (const pg of f.doc.pages) for (const o of walk(pg.objects)) if (o.type === 'image') expect(f.doc.assets[o.asset], f.id).toBeDefined();
    }
  }, 60_000);
});
