/**
 * Verifies every background-removal model we offer and writes art/data/models.json + art/data/licenses/models/.
 * For each model: reads the Hugging Face API at the PINNED revision (file size + LFS sha256), downloads the
 * model card (README.md) at that revision and runs the licence gate (permissive only; refuses NC/copyleft).
 * The model files themselves are never downloaded or stored by us — users' browsers fetch them on first use.
 *
 * Run: node packages/media/scripts/verify-models.ts   (from art/, Node >= 23 strips the types)
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { checkModelCard } from '../src/bg/licence.ts';

interface Def {
  id: string;
  name: string;
  purpose: string;
  licence: string;
  upstream: string;
  repo: string;
  revision: string;
  file: string;
  input: { size: number; mean: number[]; std: number[] };
  output?: string;
  recommended?: boolean;
}

const DEFS: Def[] = [
  {
    id: 'u2netp', name: 'U²-Netp (fast)', purpose: 'Small and quick; good for simple photos and products.', licence: 'apache-2.0',
    upstream: 'https://github.com/xuebinqin/U-2-Net', repo: 'BritishWerewolf/U-2-Netp', revision: '7112208dbac3a3642496c8d54e2f0f9bb3dc1dc8',
    file: 'onnx/model.onnx', input: { size: 320, mean: [0.485, 0.456, 0.406], std: [0.229, 0.224, 0.225] },
  },
  {
    id: 'isnet-general', name: 'ISNet general-use (best quality)', purpose: 'Large, sharp edges on people, products, pets and hair.', licence: 'apache-2.0',
    upstream: 'https://github.com/xuebinqin/DIS', repo: 'BritishWerewolf/IS-Net', revision: '9783722d9f964c0286a411e7e8e6fede947d5a53',
    file: 'onnx/model.onnx', input: { size: 1024, mean: [0.5, 0.5, 0.5], std: [1, 1, 1] }, recommended: true,
  },
];

const artRoot = fileURLToPath(new URL('../../../', import.meta.url));

async function json(url: string) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}
async function text(url: string) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.text();
}

const models = [];
mkdirSync(`${artRoot}data/licenses/models`, { recursive: true });
let failed = 0;
for (const d of DEFS) {
  const api = await json(`https://huggingface.co/api/models/${d.repo}/revision/${d.revision}?blobs=true`);
  const sib = (api.siblings as any[]).find((s) => s.rfilename === d.file);
  if (!sib) throw new Error(`${d.repo}@${d.revision}: ${d.file} missing`);
  const cardUrl = `https://huggingface.co/${d.repo}/raw/${d.revision}/README.md`;
  const card = await text(cardUrl);
  const v = checkModelCard(card, d.licence);
  const tags: string[] = api.tags ?? [];
  const tagOk = tags.includes(`license:${d.licence}`);
  console.log(`${d.id}: ${v.ok && tagOk ? 'OK' : 'REFUSED'} licence=${v.licence} tag=${tagOk} ${(sib.size / 1e6).toFixed(1)} MB ${v.reason ?? ''}`);
  if (!v.ok || !tagOk) { failed++; continue; }
  writeFileSync(`${artRoot}data/licenses/models/${d.id}.md`, `<!-- model card of ${d.repo} at ${d.revision}, fetched ${new Date().toISOString().slice(0, 10)} -->\n${card}`);
  models.push({
    id: d.id, name: d.name, purpose: d.purpose, licence: 'Apache-2.0', upstream: d.upstream,
    repo: d.repo, revision: d.revision, file: d.file,
    url: `https://huggingface.co/${d.repo}/resolve/${d.revision}/${d.file}`,
    card: cardUrl, bytes: sib.size, sha256: sib.lfs?.sha256 ?? null,
    input: d.input, ...(d.output ? { output: d.output } : {}), ...(d.recommended ? { recommended: true } : {}),
    verified: { at: new Date().toISOString().slice(0, 10), cardLicence: v.licence, hfTag: `license:${d.licence}` },
  });
}
const out = {
  v: 1,
  note: 'Background-removal models offered in the editor. Fetched by the user\'s browser from Hugging Face on first use (size shown first), cached in Cache Storage; never bundled or hosted by ShobFree. Regenerate with packages/media/scripts/verify-models.ts.',
  models,
};
writeFileSync(`${artRoot}data/models.json`, JSON.stringify(out, null, 2) + '\n');
if (failed) { console.error(`${failed} model(s) refused`); process.exit(1); }
