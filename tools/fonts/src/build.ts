/**
 * Font pipeline (WP4), step 1. Run from art/: `npm run build -w @art/tool-fonts` (also runs preview.ts).
 * Reads art/data/fonts.sources.json, fetches pinned @fontsource packages into tools/fonts/.cache,
 * applies the licence gate, copies <= 4 weights (+400 italic for text families) and the needed
 * subsets to art/apps/site/public/fonts/<id>/<weight>[i]-<subset>.woff2 with the family's LICENSE,
 * and writes FontsManifest to public/data/fonts.json + art/data/fonts.manifest.json, plus
 * public/data/fonts-ranges.json (unicode-range per subset) and art/data/fonts-credits.json.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { FontFamily, FontsManifest } from '@art/schema';
import { fetchPkg, pool } from '../../icons/src/npm-cache.ts';
import { assertFontLicense, authorFromAttribution, invertTagGroups, mapCategory, pickWeights } from './lib.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const ART = join(HERE, '..', '..', '..');
const DATA = join(ART, 'data');
const PUB = join(ART, 'apps', 'site', 'public');
const OUT = join(PUB, 'fonts');
const CACHE = join(HERE, '..', '.cache');
const LATIN_EXT_MAX = 30_000; // include latin-ext only when its 400 file is this small

interface Src {
  id: string;
  script: 'bn' | 'latin';
  version: string;
}
interface Meta {
  id: string;
  family: string;
  subsets: string[];
  weights: number[];
  styles: string[];
  category: string;
  license: { type: string; url?: string; attribution?: string };
}

export interface RangesFile {
  /** subset -> unicode-range used by most families */
  subsets: Record<string, string>;
  /** "<familyId>:<subset>" -> unicode-range where a family differs */
  overrides: Record<string, string>;
}

const readJson = <T>(p: string): T => JSON.parse(readFileSync(p, 'utf8')) as T;
const BN_SAMPLE = 'আমার সোনার বাংলা';

async function main() {
  const srcs = readJson<{ families: Src[] }>(join(DATA, 'fonts.sources.json')).families;
  // WP25: style tags (fonts-tags.json) -> FontFamily.tags (extra manifest field, searched by the picker)
  const tagsById = invertTagGroups(readJson<{ groups: Record<string, string[]> }>(join(DATA, 'fonts-tags.json')).groups, srcs.map((s) => s.id));
  mkdirSync(CACHE, { recursive: true });
  const pkgs = await pool(srcs, 6, (s) => fetchPkg(CACHE, `@fontsource/${s.id}`, s.version));
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  mkdirSync(join(DATA, 'licenses', 'fonts'), { recursive: true });
  mkdirSync(join(PUB, 'data'), { recursive: true });

  const families: FontFamily[] = [];
  const credits: Record<string, unknown>[] = [];
  const rangeVotes = new Map<string, Map<string, number>>();
  const famRanges: { id: string; subset: string; range: string }[] = [];
  let totalBytes = 0;
  let bnRank = 0;
  let latinRank = 0;

  for (let i = 0; i < srcs.length; i++) {
    const s = srcs[i]!;
    const pkg = pkgs[i]!;
    const meta = readJson<Meta>(join(pkg.dir, 'metadata.json'));
    const pj = readJson<{ license: string; version: string }>(join(pkg.dir, 'package.json'));
    if (pj.version !== s.version) throw new Error(`${s.id}: version mismatch`);
    const license = assertFontLicense(s.id, pj.license, meta.license.type);
    const licText = readFileSync(join(pkg.dir, 'LICENSE'), 'utf8');
    if (license === 'OFL-1.1' && !/SIL OPEN FONT LICENSE/i.test(licText)) throw new Error(`${s.id}: LICENSE is not the OFL text`);
    if (license === 'Apache-2.0' && !/Apache License/i.test(licText)) throw new Error(`${s.id}: LICENSE is not the Apache text`);
    const unicode = readJson<Record<string, string>>(join(pkg.dir, 'unicode.json'));
    const fileOf = (sub: string, w: number, st: string) => join(pkg.dir, 'files', `${s.id}-${sub}-${w}-${st}.woff2`);

    const weights = pickWeights(meta.weights.filter((w) => existsSync(fileOf(s.script === 'bn' ? 'bengali' : 'latin', w, 'normal'))));
    if (!weights.length) throw new Error(`${s.id}: no usable weights`);
    const category = mapCategory(meta.category);
    const italic =
      (category === 'sans' || category === 'serif' || category === 'mono') &&
      meta.styles.includes('italic') &&
      weights.includes(400) &&
      existsSync(fileOf('latin', 400, 'italic'));

    const subsets: string[] = s.script === 'bn' ? ['bengali'] : [];
    if (meta.subsets.includes('latin')) subsets.push('latin');
    if (meta.subsets.includes('latin-ext')) {
      const probe = fileOf('latin-ext', weights.includes(400) ? 400 : weights[0]!, 'normal');
      if (existsSync(probe) && statSync(probe).size <= LATIN_EXT_MAX) subsets.push('latin-ext');
    }
    if (s.script === 'bn' && !meta.subsets.includes('bengali')) throw new Error(`${s.id}: no bengali subset`);

    const files: FontFamily['files'] = {};
    const bytes: FontFamily['bytes'] = {};
    mkdirSync(join(OUT, s.id), { recursive: true });
    const variants: [number, 'normal' | 'italic'][] = weights.map((w) => [w, 'normal']);
    if (italic) variants.push([400, 'italic']);
    for (const [w, st] of variants) {
      const key = st === 'italic' ? `${w}i` : `${w}`;
      files[key] = {};
      bytes[key] = 0;
      for (const sub of subsets) {
        const src = fileOf(sub, w, st);
        if (!existsSync(src)) continue; // e.g. italic without latin-ext
        const name = `${key}-${sub}.woff2`;
        copyFileSync(src, join(OUT, s.id, name));
        files[key]![sub] = `/fonts/${s.id}/${name}`;
        const b = statSync(src).size;
        bytes[key]! += b;
        totalBytes += b;
      }
    }
    writeFileSync(join(OUT, s.id, 'LICENSE.txt'), licText);
    writeFileSync(join(DATA, 'licenses', 'fonts', `${s.id}.txt`), licText);
    for (const sub of subsets) {
      const r = unicode[sub];
      if (!r) throw new Error(`${s.id}: no unicode range for ${sub}`);
      const votes = rangeVotes.get(sub) ?? new Map<string, number>();
      votes.set(r, (votes.get(r) ?? 0) + 1);
      rangeVotes.set(sub, votes);
      famRanges.push({ id: s.id, subset: sub, range: r });
    }

    const author = authorFromAttribution(meta.license.attribution);
    const fam: FontFamily = {
      id: s.id,
      name: meta.family,
      script: s.script,
      category,
      license,
      source: `@fontsource/${s.id}@${s.version}`,
      ...(author ? { author } : {}),
      weights,
      italic: !!italic && !!files['400i'] && Object.keys(files['400i']!).length > 0,
      files,
      bytes,
      fallback: s.script === 'bn' ? 'inter' : 'noto-sans-bengali',
      ...(s.script === 'bn' ? { sample: BN_SAMPLE } : {}),
      popular: s.script === 'bn' ? 1000 - bnRank++ : 500 - latinRank++,
    };
    const tags = tagsById.get(s.id);
    if (tags?.length) (fam as FontFamily & { tags?: string[] }).tags = tags;
    if (!fam.italic) {
      delete fam.files['400i'];
      delete fam.bytes['400i'];
    }
    families.push(fam);
    credits.push({
      id: s.id,
      name: meta.family,
      license,
      licenseUrl: meta.license.url ?? '',
      copyright: (meta.license.attribution ?? '').replace(/\s*\(?[\w.+-]+@[\w.-]+\)?/g, '').slice(0, 300),
      licenseText: `licenses/fonts/${s.id}.txt`,
      source: `@fontsource/${s.id}@${s.version}`,
      integrity: pkg.integrity,
    });
  }

  const ranges: RangesFile = { subsets: {}, overrides: {} };
  for (const [sub, votes] of rangeVotes) {
    ranges.subsets[sub] = [...votes.entries()].sort((a, b) => b[1] - a[1])[0]![0];
  }
  for (const r of famRanges) if (ranges.subsets[r.subset] !== r.range) ranges.overrides[`${r.id}:${r.subset}`] = r.range;

  const manifest: FontsManifest = { v: 1, generated: new Date().toISOString().slice(0, 10), families };
  writeManifest(manifest);
  writeFileSync(join(PUB, 'data', 'fonts-ranges.json'), JSON.stringify(ranges));
  writeFileSync(join(DATA, 'fonts-ranges.json'), JSON.stringify(ranges, null, 1) + '\n');
  writeFileSync(join(DATA, 'fonts-credits.json'), JSON.stringify({ generated: manifest.generated, families: credits }, null, 1) + '\n');
  const bn = families.filter((f) => f.script === 'bn').length;
  console.log(JSON.stringify({ families: families.length, bn, latin: families.length - bn, files: families.reduce((a, f) => a + Object.values(f.files).reduce((b, x) => b + Object.keys(x).length, 0), 0), totalBytes }));
}

export function writeManifest(m: FontsManifest): void {
  const txt = JSON.stringify(m);
  writeFileSync(join(PUB, 'data', 'fonts.json'), txt);
  writeFileSync(join(DATA, 'fonts.manifest.json'), JSON.stringify(m, null, 1) + '\n');
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('build.ts')) {
  main().catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exit(1);
  });
}
