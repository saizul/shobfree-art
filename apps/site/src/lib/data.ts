/**
 * Build-time readers for optional generated data. Every reader returns `null` when the file
 * does not exist yet (other work packages generate it), so the site always builds.
 * Runs only in Astro frontmatter (Node), never in the browser.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { FontsManifest, IconsIndex, TemplateMeta, TemplatesIndex } from '@art/schema';

declare const __ART_ROOT__: string;
const ROOT: string = typeof __ART_ROOT__ === 'string' ? __ART_ROOT__ : join(process.cwd(), '../..');
const PUBLIC = join(ROOT, 'apps/site/public');

/**
 * Build-time override of the templates folder (absolute path; default apps/site/public/templates). Used to measure the
 * build with a synthetic 10,000-template catalogue in a temp dir (tools/seo/synth-catalog.mjs, WP20). Not for production.
 */
const TPL_DIR = process.env.ART_TEMPLATES_DIR;
const tplRel = (rel: string) => (TPL_DIR && rel.startsWith('apps/site/public/templates/') ? join(TPL_DIR, rel.slice('apps/site/public/templates/'.length)) : rel);

function readJson<T>(...candidates: string[]): T | null {
  for (const rel0 of candidates) {
    const rel = tplRel(rel0);
    const p = rel.startsWith('/') ? rel : join(ROOT, rel);
    if (!existsSync(p)) continue;
    try {
      return JSON.parse(readFileSync(p, 'utf8')) as T;
    } catch {
      console.warn(`[site] could not parse ${rel}`);
    }
  }
  return null;
}

export function fontsManifest(): FontsManifest | null {
  const m = readJson<FontsManifest>('data/fonts.manifest.json', 'apps/site/public/data/fonts.json');
  return m && Array.isArray(m.families) ? m : null;
}

export interface IconCredit { set: string; name: string; license: string; author: string; url: string; count: number }

/** Accepts `IconCredit[]`, `{ sets: [...] }` or `{ credits: [...] }`; tolerant of field names. */
export function iconCredits(): IconCredit[] | null {
  const raw = readJson<unknown>('data/icons-credits.json');
  let list: unknown = raw;
  if (raw && !Array.isArray(raw) && typeof raw === 'object') {
    const o = raw as Record<string, unknown>;
    list = o.sets ?? o.credits ?? null;
  }
  if (Array.isArray(list)) {
    return list.map((e: Record<string, unknown>) => ({
      set: String(e.set ?? e.id ?? ''),
      name: String(e.name ?? e.set ?? e.id ?? ''),
      license: String(e.license ?? e.licence ?? e.spdx ?? ''),
      author: String(e.author ?? ''),
      url: String(e.url ?? ''),
      count: Number(e.count ?? 0),
    }));
  }
  // Fallback: the generated icons index carries the same set info.
  const idx = iconsIndex();
  if (idx) return idx.sets.map((s) => ({ set: s.id, name: s.name, license: s.license, author: s.author, url: s.url, count: s.count }));
  return null;
}

export function iconsIndex(): IconsIndex | null {
  const i = readJson<IconsIndex>('apps/site/public/icons/index.json');
  return i && Array.isArray(i.sets) ? i : null;
}

export function templatesIndex(): TemplatesIndex | null {
  const t = readJson<TemplatesIndex>('apps/site/public/templates/index.json');
  return t && Array.isArray(t.categories) ? t : null;
}

/** Templates of one category (reads the per-category chunk named in the index). */
export function templatesFor(categoryId: string, limit = 12): TemplateMeta[] {
  const idx = templatesIndex();
  const cat = idx?.categories.find((c) => c.id === categoryId);
  if (!cat) return [];
  const rel = cat.index.replace(/^\//, '');
  const list = readJson<TemplateMeta[]>(join('apps/site/public', rel));
  return Array.isArray(list) ? list.slice(0, limit) : [];
}

let motionCache: Map<string, number> | null = null;
/**
 * Animated templates: id -> total timeline ms (WP20). Read from `/templates/motion.json` (written by the template
 * build); older builds without it are scanned once from the template JSON files (any page transition or object anim).
 */
export function motionIds(): Map<string, number> {
  if (motionCache) return motionCache;
  const m = readJson<{ v: 1; ids: Record<string, number> }>('apps/site/public/templates/motion.json');
  if (m && m.ids) return (motionCache = new Map(Object.entries(m.ids)));
  motionCache = new Map();
  const idx = templatesIndex();
  for (const c of idx?.categories ?? []) {
    for (const meta of templatesFor(c.id, 1e9)) {
      const f = readJson<{ doc?: { pages: { durationMs?: number; transition?: { type: string }; objects: { anim?: object }[] }[] } }>(join('apps/site/public', meta.src.replace(/^\//, '')));
      const pages = f?.doc?.pages ?? [];
      if (pages.some((p) => (p.transition && p.transition.type !== 'none') || p.objects.some((o) => !!o.anim)))
        motionCache.set(meta.id, pages.reduce((n, p) => n + (p.durationMs ?? 5000), 0));
    }
  }
  return motionCache;
}

let clipCache: Map<string, string> | null = null;
/**
 * Hover-preview clips (WP22): id -> short content hash, from `/templates/clips.json` (written by
 * `npm run video-clips -w @art/media`). Empty when the clips step has not run (cards then have no hover clip).
 */
export function clipIds(): Map<string, string> {
  if (clipCache) return clipCache;
  const m = readJson<{ v: 1; ids: Record<string, { b: number; h: string }> }>('apps/site/public/templates/clips.json');
  clipCache = new Map();
  for (const [id, e] of Object.entries(m?.ids ?? {})) if (e && typeof e.h === 'string') clipCache.set(id, e.h);
  return clipCache;
}

export interface PhotoCredit { id: string; title: string; creator: string; license: string; licenseUrl: string; source: string; provider: string }

/** Template photo credits (CC0 / public domain), written by tools/templates/scripts/photos-*.mjs (WP10-A). */
export function photoCredits(): PhotoCredit[] | null {
  const raw = readJson<{ photos?: PhotoCredit[] }>('data/photos-credits.json');
  return Array.isArray(raw?.photos) ? raw!.photos : null;
}

export interface ModelInfo { id: string; name: string; purpose: string; licence: string; upstream: string; repo: string; revision: string; url: string; card: string; bytes: number; sha256: string }

/** Background-remover models offered in the editor (art/data/models.json, WP17). */
export function bgModels(): ModelInfo[] {
  const raw = readJson<{ models?: ModelInfo[] }>('data/models.json');
  return Array.isArray(raw?.models) ? raw!.models : [];
}

export function publicFileExists(urlPath: string): boolean {
  return existsSync(join(PUBLIC, urlPath.replace(/^\//, '')));
}

/** Licence of an installed npm package, if present. */
export function packageLicense(name: string): { version: string; license: string; homepage: string } | null {
  for (const base of ['node_modules', 'apps/site/node_modules']) {
    const p = join(ROOT, base, name, 'package.json');
    if (!existsSync(p)) continue;
    try {
      const j = JSON.parse(readFileSync(p, 'utf8'));
      const lic = typeof j.license === 'string' ? j.license : j.license?.type ?? 'see package';
      const repo = typeof j.repository === 'string' ? j.repository : j.repository?.url ?? '';
      const homepage = String(j.homepage ?? repo).replace(/^git\+/, '').replace(/\.git$/, '');
      return { version: String(j.version), license: lic, homepage };
    } catch {
      return null;
    }
  }
  return null;
}
