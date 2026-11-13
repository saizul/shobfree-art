import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ART = join(__dirname, '..', '..', '..');
const read = <T>(p: string): T => JSON.parse(readFileSync(join(ART, p), 'utf8')) as T;

describe('WP25 icon sets', () => {
  const sources = read<{ sets: { id: string; version: string }[] }>('data/icons.sources.json').sets;
  const credits = read<{ sets: { set: string; license: string }[] }>('data/icons-credits.json');
  const stats = read<{ perSet: Record<string, number> }>('data/icons.stats.json');
  const deny = read<{ refs: string[]; tokens: string[] }>('data/icons-brand-deny.json');

  it('adds mingcute (Apache-2.0), carbon (Apache-2.0) and pixelarticons (MIT) with licence texts', () => {
    for (const [id, lic] of [['mingcute', 'Apache-2.0'], ['carbon', 'Apache-2.0'], ['pixelarticons', 'MIT']] as const) {
      expect(sources.some((s) => s.id === id), id).toBe(true);
      expect(credits.sets.find((s) => s.set === id)?.license, id).toBe(lic);
      expect(stats.perSet[id], id).toBeGreaterThan(500);
      const txt = readFileSync(join(ART, 'data', 'licenses', 'icons', `${id}.txt`), 'utf8');
      expect(txt).toMatch(lic === 'MIT' ? /Permission is hereby granted/ : /Apache License/);
    }
  });
  it('brand marks of the new sets are on the deny list', () => {
    for (const r of ['mingcute:meta-fill', 'mingcute:social-x-line', 'mingcute:mickeymouse-fill', 'carbon:java', 'pixelarticons:app-mac']) expect(deny.refs, r).toContain(r);
    for (const t of ['ibm', 'watsonx', 'zos', 'cics']) expect(deny.tokens, t).toContain(t);
  });
  it('generated shards (when built) contain no denied ref of the new sets', () => {
    const dir = join(ART, 'apps', 'site', 'public', 'icons');
    if (!existsSync(join(dir, 'index.json'))) return;
    const idx = read<{ sets: { id: string; shards: string[] }[] }>('apps/site/public/icons/index.json');
    for (const set of idx.sets.filter((s) => ['mingcute', 'carbon', 'pixelarticons'].includes(s.id))) {
      for (const sh of set.shards) {
        const names = Object.keys(JSON.parse(readFileSync(join(dir, set.id, sh), 'utf8')).icons);
        for (const n of names) {
          expect(deny.refs.includes(`${set.id}:${n}`), `${set.id}:${n}`).toBe(false);
          expect(/(^|-)(ibm|watsonx|logo)(-|$)/.test(n), `${set.id}:${n}`).toBe(false);
        }
      }
    }
  });
});
