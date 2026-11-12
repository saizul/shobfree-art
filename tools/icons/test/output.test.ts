/** Validates the generated /icons output (skipped when the pipeline has not been run). */
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import type { IconsIndex, IconSearchEntry, IconShard } from '@art/schema';
import { isBrand, ALLOWED_LICENSES, type BrandDeny } from '../src/lib.ts';

const ART = join(__dirname, '..', '..', '..');
const OUT = join(ART, 'apps', 'site', 'public', 'icons');
const built = existsSync(join(OUT, 'index.json'));
const read = <T>(p: string) => JSON.parse(readFileSync(p, 'utf8')) as T;

describe.skipIf(!built)('generated icons', () => {
  const index = built ? read<IconsIndex>(join(OUT, 'index.json')) : (null as never);
  const search = built ? index.search.flatMap((u) => read<IconSearchEntry[]>(join(ART, 'apps', 'site', 'public', u))) : [];

  it('index has the right shape and >= 10,000 icons', () => {
    expect(index.v).toBe(1);
    expect(index.total).toBeGreaterThanOrEqual(10_000);
    expect(index.sets.reduce((a, s) => a + s.count, 0)).toBe(index.total);
    expect(index.categories.reduce((a, c) => a + c.count, 0)).toBe(index.total);
    expect(index.search.length).toBeLessThanOrEqual(4);
    for (const c of index.categories) expect(c.name.bn).toMatch(/[ঀ-৿]/);
  });

  it('every set passes the licence gate and ships its licence text', () => {
    for (const s of index.sets) {
      expect(ALLOWED_LICENSES as readonly string[]).toContain(s.license);
      expect(existsSync(join(OUT, 'licenses', `${s.id}.txt`))).toBe(true);
      expect(s.mode === 'fill' || s.mode === 'stroke').toBe(true);
    }
  });

  it('shards are valid, <= 300 icons, <= ~80 KB gz, and match the search index', () => {
    const inShards = new Map<string, string>();
    for (const s of index.sets) {
      for (const f of s.shards) {
        const txt = readFileSync(join(OUT, s.id, f), 'utf8');
        const sh = JSON.parse(txt) as IconShard;
        expect(sh.set).toBe(s.id);
        expect(sh.w).toBeGreaterThan(0);
        const names = Object.keys(sh.icons);
        expect(names.length).toBeLessThanOrEqual(300);
        expect(gzipSync(txt).length).toBeLessThanOrEqual(82_000);
        for (const n of names) {
          expect(sh.icons[n]!.body.length).toBeGreaterThan(10);
          inShards.set(`${s.id}:${n}`, f);
        }
      }
    }
    expect(inShards.size).toBe(index.total);
    expect(search.length).toBe(index.total);
    const catIds = new Set(index.categories.map((c) => c.id));
    for (const [ref, shard, , cat] of search) {
      expect(inShards.get(ref)).toBe(shard);
      expect(catIds.has(cat)).toBe(true);
    }
  });

  it('contains no brand logos', () => {
    const deny = read<BrandDeny>(join(ART, 'data', 'icons-brand-deny.json'));
    const bad = search.filter(([ref]) => {
      const [set, name] = ref.split(':') as [string, string];
      return isBrand(deny, set, name, []);
    });
    expect(bad.map((b) => b[0])).toEqual([]);
  });

  it('has Bangla keywords for common terms', () => {
    const withBn = search.filter((e) => /[ঀ-৿]/.test(e[2])).length;
    expect(withBn).toBeGreaterThan(5000);
  });

  it('committed credits match and contain no local paths', () => {
    const txt = readFileSync(join(ART, 'data', 'icons-credits.json'), 'utf8');
    expect(txt).not.toMatch(/\/Users\/|\/home\/|\\\\/);
    const cr = JSON.parse(txt);
    expect(cr.total).toBe(index.total);
  });
});
