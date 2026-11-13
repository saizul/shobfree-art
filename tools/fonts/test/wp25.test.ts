import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { FontsManifest } from '@art/schema';
import { invertTagGroups } from '../src/lib.ts';

const ART = join(__dirname, '..', '..', '..');
const read = <T>(p: string): T => JSON.parse(readFileSync(join(ART, p), 'utf8')) as T;

describe('WP25 font library', () => {
  const list = read<{ bn: string[]; latin: string[] }>('data/fonts.list.json');
  const ids = [...list.bn, ...list.latin];
  const manifest = read<FontsManifest>('data/fonts.manifest.json');
  const credits = read<{ families: { id: string; license: string; licenseText: string }[] }>('data/fonts-credits.json');
  const tags = read<{ groups: Record<string, string[]> }>('data/fonts-tags.json').groups;

  it('has at least 247 unique families, all in the manifest with a licence record', () => {
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBeGreaterThanOrEqual(247);
    const m = new Set(manifest.families.map((f) => f.id));
    const c = new Map(credits.families.map((f) => [f.id, f]));
    for (const id of ids) {
      expect(m.has(id), id).toBe(true);
      const cr = c.get(id);
      expect(!!cr && ['OFL-1.1', 'Apache-2.0'].includes(cr.license), id).toBe(true);
      expect(readFileSync(join(ART, 'data', cr!.licenseText), 'utf8')).toMatch(/SIL OPEN FONT LICENSE|Apache License/i);
    }
  });
  it('every manifest family has files and a preview cell; tags are merged', () => {
    for (const f of manifest.families) {
      expect(Object.keys(f.files).length, f.id).toBeGreaterThan(0);
      expect(f.preview?.sprite, f.id).toMatch(/^\/fonts\/_preview\//);
    }
    const byId = new Map(manifest.families.map((f) => [f.id, f as typeof f & { tags?: string[] }]));
    expect(byId.get('league-gothic')?.tags).toContain('condensed');
    expect(byId.get('sniglet')?.tags).toContain('rounded');
    expect(byId.get('aleo')?.tags).toContain('slab');
  });
  it('tag groups reference known families only', () => {
    expect(() => invertTagGroups(tags, ids)).not.toThrow();
    expect(() => invertTagGroups({ slab: ['nope'] }, ids)).toThrow(/unknown family/);
    expect(() => invertTagGroups({ Bad: ['inter'] }, ids)).toThrow(/kebab/);
  });
});
