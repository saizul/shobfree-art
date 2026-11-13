import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import type { FontsManifest, TemplateFile } from '@art/schema';
import { validateDoc, walk, hasBangla } from '@art/schema';
import { CATALOG } from '../src/catalog.ts';
import { CATEGORIES } from '../src/categories.ts';
import { PAIRS, facesOf } from '../src/fonts.ts';
import { LAYOUTS } from '../src/layouts/index.ts';
import { buildTemplate } from '../src/generate.ts';
import { roughMeasure, setMeasure } from '../src/kit.ts';
import { iconExists } from '../src/icons-check.ts';

const ART = join(import.meta.dirname, '..', '..', '..');
const manifest = JSON.parse(readFileSync(join(ART, 'data', 'fonts.manifest.json'), 'utf8')) as FontsManifest;
const fams = new Map(manifest.families.map((f) => [f.id, f]));
const MAKER_CATS = ['facebook-post', 'instagram-post', 'story', 'youtube-thumbnail', 'poster', 'flyer', 'invitation', 'wedding', 'business-card', 'resume', 'certificate', 'quote', 'banner', 'logo', 'presentation', 'eid', 'pohela-boishakh'];

describe('design system', () => {
  it('has >= 40 layouts, >= 15 font pairings of all three kinds', () => {
    expect(Object.keys(LAYOUTS).length).toBeGreaterThanOrEqual(40);
    expect(PAIRS.length).toBeGreaterThanOrEqual(15);
    for (const k of ['latin+latin', 'bangla+latin', 'bangla+bangla']) expect(PAIRS.some((p) => p.kind === k)).toBe(true);
  });
  it('font pairings use manifest families with existing weights; Bangla faces are Bangla fonts', () => {
    for (const p of PAIRS) {
      for (const f of facesOf(p)) expect(fams.has(f.font), `${p.id}: ${f.font}`).toBe(true);
      expect(fams.get(p.bnHead.font)!.script).toBe('bn');
      expect(fams.get(p.bnBody.font)!.script).toBe('bn');
    }
  });
  it('category ids include every maker category of the site', () => {
    const ids = CATEGORIES.map((c) => c.id);
    for (const c of MAKER_CATS) expect(ids).toContain(c);
  });
});

describe('catalogue', () => {
  it('has unique ids, known layouts and >= 6 entries per category', () => {
    const ids = CATALOG.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of CATALOG) expect(LAYOUTS[e.layout], e.id).toBeTypeOf('function');
    // Categories added in a wave may be empty while builders work (hidden on the site until filled); filled ones need >= 6.
    for (const c of CATEGORIES) {
      const n = CATALOG.filter((e) => e.cat === c.id).length;
      if (n > 0) expect(n, c.id).toBeGreaterThanOrEqual(6);
    }
  });
  it('every entry builds a valid doc (rough measurer)', () => {
    setMeasure(roughMeasure);
    for (const e of CATALOG) {
      const b = buildTemplate(e);
      expect(validateDoc(b.file.doc), e.id).toEqual([]);
      for (const p of b.file.doc.pages) for (const o of walk(p.objects)) expect(o.name, `${e.id} ${o.id}`).toBeTruthy();
    }
  }, 60_000); // thousands of entries: give it room (W5-C request)
});

describe('committed templates (art/templates)', () => {
  const dir = join(ART, 'templates');
  const files: TemplateFile[] = [];
  if (existsSync(dir))
    for (const c of readdirSync(dir, { withFileTypes: true })) if (c.isDirectory()) for (const f of readdirSync(join(dir, c.name))) files.push(JSON.parse(readFileSync(join(dir, c.name, f), 'utf8')));
  const icons = join(ART, 'apps', 'site', 'public', 'icons');
  it('match the catalogue', () => {
    expect(files.map((f) => f.id).sort()).toEqual(CATALOG.map((e) => e.id).sort());
  });
  it('are valid, use manifest fonts, Bangla in Bangla fonts, no local paths', () => {
    for (const f of files) {
      expect(validateDoc(f.doc), f.id).toEqual([]);
      for (const id of f.fonts) expect(fams.has(id), `${f.id} ${id}`).toBe(true);
      for (const p of f.doc.pages)
        for (const o of walk(p.objects)) {
          if (o.type === 'text') for (const r of o.runs) if (hasBangla(r.text.replace(/৳/g, ''))) expect(fams.get(r.font ?? o.font)!.script, `${f.id} ${o.id}`).toBe('bn');
          if (o.type === 'icon' && existsSync(icons)) expect(iconExists(icons, o.icon), `${f.id} ${o.icon}`).toBe(true);
        }
      expect(JSON.stringify(f)).not.toMatch(/\/Users\/|[A-Z]:\\\\/);
    }
  });
});
