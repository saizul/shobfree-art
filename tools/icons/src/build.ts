/**
 * Icon pipeline (WP3). Run from art/: `npm run build -w @art/tool-icons`.
 * Reads art/data/icons.sources.json, fetches pinned @iconify-json packages into tools/icons/.cache,
 * applies the licence gate + brand filter + dedupe, assigns categories, writes:
 *   art/apps/site/public/icons/index.json                 (IconsIndex)
 *   art/apps/site/public/icons/<set>/<n>-<hash>.json      (IconShard, <= 300 icons)
 *   art/apps/site/public/icons/search-<n>-<hash>.json     (IconSearchEntry[])
 *   art/apps/site/public/icons/licenses/<set>.txt         (licence text, copied from art/data/licenses/icons)
 *   art/data/icons-credits.json                           (committed)
 *   art/data/icons.stats.json                             (committed; counts and sizes)
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import type { IconsIndex, IconSearchEntry, IconSetInfo, IconShard } from '@art/schema';
import { fetchPkg, pool } from './npm-cache.ts';
import {
  assertLicense,
  bnWords,
  Categorizer,
  contentHash,
  isBrand,
  minifyBody,
  packShards,
  prefixIds,
  shapeHash,
  tokens,
  variantOf,
  type BrandDeny,
  type CategoryRule,
} from './lib.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const ART = join(HERE, '..', '..', '..');
const DATA = join(ART, 'data');
const OUT = join(ART, 'apps', 'site', 'public', 'icons');
const CACHE = join(HERE, '..', '.cache');
const MAX_SHARD_ICONS = 300;
const MAX_SHARD_BYTES = 240_000; // raw; ~60-80 KB gz
const SEARCH_CHUNKS = 4;

interface SourceSet {
  id: string;
  version: string;
  mode: 'fill' | 'stroke';
  variants?: string[];
  colored?: boolean;
  /** Names start with an ISO region code (flag sets): add en + bn country names as keywords. */
  regionNames?: boolean;
}

const regionEn = new Intl.DisplayNames(['en'], { type: 'region' });
const regionBn = new Intl.DisplayNames(['bn'], { type: 'region' });
function regionWords(code: string): string[] {
  if (!/^[a-z]{2}$/.test(code)) return [];
  try {
    const en = regionEn.of(code.toUpperCase());
    const bn = regionBn.of(code.toUpperCase());
    if (!en || en.toUpperCase() === code.toUpperCase()) return [];
    return [...tokens(en.replace(/[^a-z0-9]+/gi, '-')), ...(bn ? bn.split(/\s+/) : [])];
  } catch {
    return [];
  }
}

interface IconifyJSON {
  prefix: string;
  width?: number;
  height?: number;
  icons: Record<string, { body: string; width?: number; height?: number; hidden?: boolean }>;
  aliases?: Record<string, { parent: string; hidden?: boolean }>;
}

interface Item {
  set: string;
  name: string;
  body: string;
  w: number;
  h: number;
  cat: string;
  kw: Set<string>;
}

const MAX_SHARD_GZ = 80_000;

/** Halve any shard whose gzip size exceeds MAX_SHARD_GZ (colour emoji / flags compress worse). */
function splitByGz(groups: Item[][], W: number, H: number): Item[][] {
  const out: Item[][] = [];
  const gz = (g: Item[]) =>
    gzipSync(JSON.stringify({ set: '', w: W, h: H, icons: Object.fromEntries(g.map((i) => [i.name, { body: i.body }])) })).length;
  const visit = (g: Item[]) => {
    if (g.length > 1 && gz(g) > MAX_SHARD_GZ) {
      const mid = Math.ceil(g.length / 2);
      visit(g.slice(0, mid));
      visit(g.slice(mid));
    } else out.push(g);
  };
  groups.forEach(visit);
  return out;
}

const readJson =<T>(p: string): T => JSON.parse(readFileSync(p, 'utf8')) as T;

function numbersOf(d: string): number[] {
  return (d.match(/-?\d*\.?\d+(?:e-?\d+)?/gi) ?? []).map(Number);
}

/** Safety net for minifyBody: path numbers must be identical before/after. */
function sameNumbers(a: string, b: string): boolean {
  const na = numbersOf(a);
  const nb = numbersOf(b);
  return na.length === nb.length && na.every((v, i) => v === nb[i]);
}

async function main() {
  const sources = readJson<{ sets: SourceSet[] }>(join(DATA, 'icons.sources.json')).sets;
  const deny = readJson<BrandDeny>(join(DATA, 'icons-brand-deny.json'));
  const catCfg = readJson<{ categories: CategoryRule[]; fallback: { id: string; en: string; bn: string } }>(join(DATA, 'icons-categories.json'));
  const bnDict = readJson<{ words: Record<string, string> }>(join(DATA, 'icons-bn-keywords.json')).words;
  const categorizer = new Categorizer(catCfg.categories);
  mkdirSync(CACHE, { recursive: true });

  const pkgs = await pool(sources, 5, (s) => fetchPkg(CACHE, `@iconify-json/${s.id}`, s.version));

  const seen = new Map<string, Item>(); // shapeHash -> kept item
  const kept: Item[] = [];
  const credits: Record<string, unknown>[] = [];
  const setMeta: { src: SourceSet; info: any; json: IconifyJSON; pkg: string; integrity: string }[] = [];
  const stats = { brand: 0, variant: 0, dup: 0, hidden: 0, minifyFallback: 0 };

  for (let si = 0; si < sources.length; si++) {
    const src = sources[si]!;
    const pkg = pkgs[si]!;
    const info = readJson<any>(join(pkg.dir, 'info.json'));
    const json = readJson<IconifyJSON>(join(pkg.dir, 'icons.json'));
    const meta = existsSync(join(pkg.dir, 'metadata.json')) ? readJson<any>(join(pkg.dir, 'metadata.json')) : {};
    assertLicense(src.id, info.license?.spdx);
    const pkgLicense = readJson<any>(join(pkg.dir, 'package.json')).license;
    if (pkgLicense && pkgLicense !== info.license.spdx) throw new Error(`Licence mismatch for ${src.id}: ${pkgLicense} vs ${info.license.spdx}`);
    if (!existsSync(join(DATA, 'licenses', 'icons', `${src.id}.txt`))) {
      throw new Error(`Missing licence text art/data/licenses/icons/${src.id}.txt (run: npm run licenses -w @art/tool-icons)`);
    }
    setMeta.push({ src, info, json, pkg: `@iconify-json/${src.id}@${src.version}`, integrity: pkg.integrity });

    // icon -> set categories
    const catsOf = new Map<string, string[]>();
    for (const [c, names] of Object.entries<string[]>(meta.categories ?? {})) {
      for (const n of names) catsOf.set(n, [...(catsOf.get(n) ?? []), c]);
    }
    const suffixes = Object.keys(meta.suffixes ?? {});
    // aliases become extra keywords of their parent
    const aliasKw = new Map<string, string[]>();
    for (const [a, v] of Object.entries(json.aliases ?? {})) {
      if (v.hidden) continue;
      aliasKw.set(v.parent, [...(aliasKw.get(v.parent) ?? []), a]);
    }
    const W = json.width ?? 16;
    const H = json.height ?? 16;

    for (const name of Object.keys(json.icons).sort()) {
      const ic = json.icons[name]!;
      if (ic.hidden) {
        stats.hidden++;
        continue;
      }
      const setCats = catsOf.get(name) ?? [];
      if (isBrand(deny, src.id, name, setCats) || (aliasKw.get(name) ?? []).some((a) => isBrand(deny, src.id, a, setCats))) {
        stats.brand++;
        continue;
      }
      if (src.variants && !src.variants.includes(variantOf(name, suffixes))) {
        stats.variant++;
        continue;
      }
      const w = ic.width ?? W;
      const h = ic.height ?? H;
      const h1 = shapeHash(ic.body, w, h);
      const dup = seen.get(h1);
      if (dup) {
        stats.dup++;
        for (const t of tokens(name)) dup.kw.add(t);
        continue;
      }
      let body = minifyBody(ic.body);
      if (!sameNumbers(ic.body.replace(/\sid="[^"]*"/g, ''), body.replace(/\sid="[^"]*"/g, ''))) {
        stats.minifyFallback++;
        body = ic.body.replace(/>\s+</g, '><').trim();
      }
      body = prefixIds(body, `${src.id}-${name}-`);
      const kw = new Set<string>();
      for (const a of aliasKw.get(name) ?? []) for (const t of tokens(a)) kw.add(t);
      for (const c of setCats) for (const t of tokens(c.replace(/[^a-z0-9]+/gi, '-'))) kw.add(t);
      if (src.regionNames) {
        for (const t of regionWords(tokens(name)[0] ?? '')) kw.add(t);
        kw.add('flag');
        kw.add('পতাকা');
      }
      const cat = src.regionNames ? 'flags' : categorizer.categorize(name, setCats, catCfg.fallback.id);
      const it: Item = { set: src.id, name, body, w, h, cat, kw };
      seen.set(h1, it);
      kept.push(it);
    }
  }

  // ---- write output
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(join(OUT, 'licenses'), { recursive: true });
  const sets: IconSetInfo[] = [];
  const search: IconSearchEntry[] = [];
  const catOrder = new Map(catCfg.categories.map((c, i) => [c.id, i]));
  const shardStats: { raw: number; gz: number; n: number }[] = [];

  for (const { src, info, json, pkg, integrity } of setMeta) {
    const items = kept
      .filter((k) => k.set === src.id)
      .sort((a, b) => (catOrder.get(a.cat) ?? 999) - (catOrder.get(b.cat) ?? 999) || a.name.localeCompare(b.name));
    const W = json.width ?? 16;
    const H = json.height ?? 16;
    const groups = splitByGz(packShards(items, (i) => i.body.length + i.name.length + 24, MAX_SHARD_ICONS, MAX_SHARD_BYTES), W, H);
    const shardNames: string[] = [];
    mkdirSync(join(OUT, src.id), { recursive: true });
    groups.forEach((g, gi) => {
      const shard: IconShard = { set: src.id, w: W, h: H, icons: {} };
      for (const it of g) {
        const e: { body: string; w?: number; h?: number } = { body: it.body };
        if (it.w !== W) e.w = it.w;
        if (it.h !== H) e.h = it.h;
        shard.icons[it.name] = e;
      }
      const txt = JSON.stringify(shard);
      const file = `${String(gi).padStart(2, '0')}-${contentHash(txt)}.json`;
      writeFileSync(join(OUT, src.id, file), txt);
      shardNames.push(file);
      shardStats.push({ raw: txt.length, gz: gzipSync(txt, { level: 9 }).length, n: g.length });
      for (const it of g) {
        const nameToks = new Set(tokens(it.name));
        const extra = [...it.kw].filter((k) => !nameToks.has(k) && !/^\d+$/.test(k));
        const bn = bnWords([it.name, ...it.kw].join('-'), bnDict);
        search.push([`${it.set}:${it.name}`, file, [...new Set([...extra, ...bn])].join(' '), it.cat]);
      }
    });
    // name -> shard lookup for loadIcon("set:name") without the search index (names[i] lives in shards[i])
    writeFileSync(join(OUT, src.id, 'names.json'), JSON.stringify({ shards: shardNames, names: groups.map((g) => g.map((i) => i.name)) }));
    writeFileSync(join(OUT, 'licenses', `${src.id}.txt`), readFileSync(join(DATA, 'licenses', 'icons', `${src.id}.txt`)));
    const entry: IconSetInfo = {
      id: src.id,
      name: info.name,
      license: info.license.spdx,
      author: info.author?.name ?? '',
      url: info.author?.url ?? '',
      count: items.length,
      mode: src.mode,
      shards: shardNames,
    };
    sets.push(entry);
    credits.push({
      set: src.id,
      name: info.name,
      license: info.license.spdx,
      licenseUrl: info.license.url ?? '',
      licenseText: `licenses/icons/${src.id}.txt`,
      author: info.author?.name ?? '',
      url: info.author?.url ?? '',
      count: items.length,
      colored: !!src.colored,
      source: pkg,
      integrity,
    });
  }

  // search chunks (split evenly, keep set priority order inside)
  const per = Math.ceil(search.length / SEARCH_CHUNKS);
  const searchUrls: string[] = [];
  let searchRaw = 0;
  let searchGz = 0;
  for (let i = 0; i < SEARCH_CHUNKS; i++) {
    const part = search.slice(i * per, (i + 1) * per);
    if (!part.length) break;
    const txt = JSON.stringify(part);
    const f = `search-${i}-${contentHash(txt)}.json`;
    writeFileSync(join(OUT, f), txt);
    searchUrls.push(`/icons/${f}`);
    searchRaw += txt.length;
    searchGz += gzipSync(txt, { level: 9 }).length;
  }

  const catCount = new Map<string, number>();
  for (const k of kept) catCount.set(k.cat, (catCount.get(k.cat) ?? 0) + 1);
  const allCats = [...catCfg.categories, { ...catCfg.fallback, setCats: [], words: [] }];
  const index: IconsIndex = {
    v: 1,
    generated: new Date().toISOString().slice(0, 10),
    total: kept.length,
    sets,
    categories: allCats
      .filter((c) => catCount.get(c.id))
      .map((c) => ({ id: c.id, name: { en: c.en, bn: c.bn }, count: catCount.get(c.id) ?? 0 })),
    search: searchUrls,
  };
  const indexTxt = JSON.stringify(index);
  writeFileSync(join(OUT, 'index.json'), indexTxt);
  writeFileSync(join(DATA, 'icons-credits.json'), JSON.stringify({ generated: index.generated, total: kept.length, sets: credits }, null, 1) + '\n');

  const gzs = shardStats.map((s) => s.gz);
  const statsOut = {
    generated: index.generated,
    total: kept.length,
    perSet: Object.fromEntries(sets.map((s) => [s.id, s.count])),
    perCategory: Object.fromEntries(index.categories.map((c) => [c.id, c.count])),
    dropped: stats,
    shards: shardStats.length,
    shardGzAvg: Math.round(gzs.reduce((a, b) => a + b, 0) / gzs.length),
    shardGzMax: Math.max(...gzs),
    shardRawTotal: shardStats.reduce((a, s) => a + s.raw, 0),
    shardGzTotal: gzs.reduce((a, b) => a + b, 0),
    indexBytes: indexTxt.length,
    indexGz: gzipSync(indexTxt).length,
    searchRaw,
    searchGz,
    searchChunks: searchUrls.length,
  };
  writeFileSync(join(DATA, 'icons.stats.json'), JSON.stringify(statsOut, null, 1) + '\n');
  console.log(JSON.stringify(statsOut, null, 1));
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
