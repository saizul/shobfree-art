/**
 * One-off helper: downloads each icon set's upstream LICENSE text (URL from the package's
 * info.json) into art/data/licenses/icons/<set>.txt. Those texts are committed and shipped
 * next to the generated icons. Run: `npm run licenses -w @art/tool-icons`.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchPkg } from './npm-cache.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const ART = join(HERE, '..', '..', '..');
const DATA = join(ART, 'data');
const CACHE = join(HERE, '..', '.cache');

function rawUrl(u: string): string {
  const m = u.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
  return m ? `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${m[3]}` : u;
}

async function get(u: string): Promise<string | null> {
  const res = await fetch(u);
  return res.ok ? (await res.text()).trim() : null;
}

const sources = JSON.parse(readFileSync(join(DATA, 'icons.sources.json'), 'utf8')).sets as { id: string; version: string; licenseUrl?: string; canonical?: string }[];
mkdirSync(join(DATA, 'licenses', 'icons'), { recursive: true });
const apache = await get('https://www.apache.org/licenses/LICENSE-2.0.txt');
if (!apache || !apache.includes('TERMS AND CONDITIONS')) throw new Error('could not fetch the Apache-2.0 text');
writeFileSync(join(DATA, 'licenses', 'Apache-2.0.txt'), apache + '\n');
for (const s of sources) {
  const pkg = await fetchPkg(CACHE, `@iconify-json/${s.id}`, s.version);
  const info = JSON.parse(readFileSync(join(pkg.dir, 'info.json'), 'utf8'));
  const url = s.licenseUrl ?? (info.license?.url as string | undefined);
  if (!url) throw new Error(`${s.id}: no licence URL in info.json`);
  let text = await get(rawUrl(url));
  if (text === null && s.canonical === 'Apache-2.0' && info.license.spdx === 'Apache-2.0') {
    // upstream file moved; the set's metadata says Apache-2.0, so ship the canonical text with the author line
    text = `Copyright ${info.author?.name ?? ''} (${info.author?.url ?? ''}).\nLicensed under the Apache License, Version 2.0 (per ${url}).\n\n${apache}`;
  }
  if (text === null) throw new Error(`${s.id}: cannot fetch ${rawUrl(url)} (set "licenseUrl" in icons.sources.json)`);
  if (!/licen[cs]e|permission/i.test(text) || text.length < 200) throw new Error(`${s.id}: licence text looks wrong`);
  // Apache-2.0 requires shipping the full licence; some repos only carry a short notice.
  if (info.license.spdx === 'Apache-2.0' && !text.includes('TERMS AND CONDITIONS')) text += `\n\n---- Full text of the Apache License 2.0 ----\n\n${apache}`;
  const header = `${info.name} (${s.id}) - ${info.license.spdx}\nSource: ${url}\nPackage: @iconify-json/${s.id}@${s.version}\n\n`;
  writeFileSync(join(DATA, 'licenses', 'icons', `${s.id}.txt`), header + text + '\n');
  console.log(s.id, text.length);
}
