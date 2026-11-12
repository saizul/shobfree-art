import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { FontsManifest } from '@art/schema';
import { assertFontLicense, authorFromAttribution, mapCategory, nearestWeight, parseRanges, pickWeights } from '../src/lib.ts';

const ART = join(__dirname, '..', '..', '..');

describe('font licence gate', () => {
  it('accepts OFL-1.1 and Apache-2.0 when all sources agree', () => {
    expect(assertFontLicense('x', 'OFL-1.1', 'OFL-1.1')).toBe('OFL-1.1');
    expect(assertFontLicense('x', 'Apache-2.0', 'Apache-2.0')).toBe('Apache-2.0');
  });
  it('rejects UFL, GPL, unknown, and disagreeing sources', () => {
    expect(() => assertFontLicense('x', 'UFL-1.0', 'UFL-1.0')).toThrow(/Licence gate/);
    expect(() => assertFontLicense('x', 'GPL-3.0')).toThrow(/Licence gate/);
    expect(() => assertFontLicense('x', undefined)).toThrow(/Licence gate/);
    expect(() => assertFontLicense('x', 'OFL-1.1', 'Apache-2.0')).toThrow(/Licence gate/);
  });
});

describe('weights', () => {
  it('picks at most 4, preferring 400/700/500/900', () => {
    expect(pickWeights([100, 200, 300, 400, 500, 600, 700, 800, 900])).toEqual([400, 500, 700, 900]);
    expect(pickWeights([300, 400, 500, 600, 700])).toEqual([400, 500, 700]);
    expect(pickWeights([400, 600, 800])).toEqual([400, 600, 800]);
    expect(pickWeights([400])).toEqual([400]);
    expect(pickWeights([300])).toEqual([300]);
  });
  it('nearest weight follows CSS-like tie breaking', () => {
    expect(nearestWeight([400, 700], 600)).toBe(700);
    expect(nearestWeight([400, 500, 700, 900], 600)).toBe(700);
    expect(nearestWeight([300, 500], 400)).toBe(500);
    expect(nearestWeight([400, 700], 100)).toBe(400);
  });
});

describe('misc helpers', () => {
  it('maps categories', () => {
    expect(mapCategory('sans-serif')).toBe('sans');
    expect(mapCategory('monospace')).toBe('mono');
    expect(() => mapCategory('weird')).toThrow();
  });
  it('extracts authors without e-mails', () => {
    expect(authorFromAttribution('Copyright (c) 2015 Indian Type Foundry (info@indiantypefoundry.com) Foo.ttf: x')).toBe('Indian Type Foundry');
    expect(authorFromAttribution('Copyright 2010 by Brian J. Bonislawsky DBA Astigmatic (AOETI). All rights reserved.')).toBe('Brian J. Bonislawsky');
    expect(authorFromAttribution('Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter)')).toBe('The Inter Project Authors');
  });
  it('parses unicode ranges', () => {
    expect(parseRanges('U+0000-00FF,U+0131')).toEqual([
      [0, 255],
      [0x131, 0x131],
    ]);
  });
});

const manifestPath = join(ART, 'data', 'fonts.manifest.json');
describe.skipIf(!existsSync(manifestPath))('committed font manifest', () => {
  const m = JSON.parse(readFileSync(manifestPath, 'utf8')) as FontsManifest;
  it('meets the family targets', () => {
    expect(m.v).toBe(1);
    expect(m.families.filter((f) => f.script === 'latin').length).toBeGreaterThanOrEqual(100);
    expect(m.families.filter((f) => f.script === 'bn').length).toBeGreaterThanOrEqual(10);
    for (const c of ['sans', 'serif', 'display', 'handwriting', 'mono']) expect(m.families.some((f) => f.category === c)).toBe(true);
  });
  it('every family is well formed', () => {
    const ids = new Set<string>();
    for (const f of m.families) {
      expect(f.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(ids.has(f.id)).toBe(false);
      ids.add(f.id);
      expect(['OFL-1.1', 'Apache-2.0']).toContain(f.license);
      expect(f.source).toMatch(/^@fontsource\/[a-z0-9-]+@\d+\.\d+\.\d+$/);
      expect(f.weights.length).toBeGreaterThan(0);
      expect(f.weights.length).toBeLessThanOrEqual(4);
      const keys = Object.keys(f.files);
      expect(keys.sort()).toEqual(Object.keys(f.bytes).sort());
      expect(keys).toEqual(expect.arrayContaining(f.weights.map(String)));
      expect(keys.includes('400i')).toBe(f.italic);
      for (const k of keys) {
        expect(f.bytes[k]).toBeGreaterThan(0);
        for (const [subset, url] of Object.entries(f.files[k]!)) {
          expect(['latin', 'latin-ext', 'bengali']).toContain(subset);
          expect(url).toBe(`/fonts/${f.id}/${k}-${subset}.woff2`);
        }
      }
      if (f.script === 'bn') {
        expect(f.files[String(f.weights[0])]!.bengali).toBeTruthy();
        expect(f.sample).toMatch(/[ঀ-৿]/);
      }
      expect(f.preview?.sprite).toMatch(/^\/fonts\/_preview\/sprite-\d+-[0-9a-f]+\.webp$/);
      expect(existsSync(join(ART, 'data', 'licenses', 'fonts', `${f.id}.txt`))).toBe(true);
    }
  });
  it('generated files (when present) match the recorded bytes', () => {
    const pub = join(ART, 'apps', 'site', 'public');
    if (!existsSync(join(pub, 'fonts'))) return;
    for (const f of m.families) {
      for (const [k, files] of Object.entries(f.files)) {
        const sum = Object.values(files).reduce((a, u) => a + statSync(join(pub, u)).size, 0);
        expect(sum).toBe(f.bytes[k]);
      }
      expect(existsSync(join(pub, 'fonts', f.id, 'LICENSE.txt'))).toBe(true);
    }
  });
  it('committed data has no local paths or e-mail addresses in credits', () => {
    for (const file of ['fonts.manifest.json', 'fonts-credits.json', 'fonts.sources.json', 'icons-credits.json']) {
      const txt = readFileSync(join(ART, 'data', file), 'utf8');
      expect(txt).not.toMatch(/\/Users\/|\/home\/|[A-Z]:\\\\/);
    }
    expect(readFileSync(join(ART, 'data', 'fonts-credits.json'), 'utf8')).not.toMatch(/[\w.+-]+@[a-z][\w-]*\.[a-z]{2,}\b/i);
  });
});
