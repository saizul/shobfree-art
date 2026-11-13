/**
 * npm run qa -w @art/tool-templates  [ids...]  [--only=5a[,5b…]]  [--cat=reel[,…]]  [--report]
 * Structural + rendered QA for every template in art/templates (real engine in the harness page), incl. the motion
 * rules for animated templates (web/motion-qa.ts: known presets, 50 % rule, page lengths).
 * --only=<s>: ids that start with <s> or whose first dash segment ends with it (`--only=5a` → `rl5a-…`, `ap5a-…`),
 *   so a builder can QA just their own set; catalogue checks then cover only the categories in that set.
 * --report rewrites docs/art/templates-qa.md. Exit code 1 when any error is found.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import type { TemplateFile } from '@art/schema';
import { iconExists } from './icons-check.ts';
import { CATEGORIES } from './categories.ts';
import { PUBLIC, REPO, TEMPLATES, openHarness } from './harness.ts';
import { readTemplates } from './run-build.ts';
import type { Issue } from './qa-checks.ts';

export interface QaArgs { ids: string[]; only: string[]; cats: string[]; report: boolean }
export function parseQaArgs(argv: string[]): QaArgs {
  const list = (k: string) => argv.filter((a) => a.startsWith(`--${k}=`)).flatMap((a) => a.slice(k.length + 3).split(',')).map((x) => x.trim()).filter(Boolean);
  return { ids: argv.filter((a) => !a.startsWith('--')), only: list('only'), cats: list('cat'), report: argv.includes('--report') };
}
/** `--only` matcher: id prefix, or suffix of the first dash segment (`5a` matches `rl5a-neon-reel`). */
export const matchesOnly = (id: string, only: string[]) => !only.length || only.some((s) => id.startsWith(s) || (id.split('-')[0] ?? '').endsWith(s));
export function selectTemplates(all: TemplateFile[], a: QaArgs): TemplateFile[] {
  return all.filter((f) => (!a.ids.length || a.ids.includes(f.id)) && matchesOnly(f.id, a.only) && (!a.cats.length || a.cats.includes(f.category)));
}
/** Catalogue checks (unique ids; >= 6 templates per category). Filtered runs only check the categories they touch. */
export function catalogIssues(all: TemplateFile[], files: TemplateFile[], filtered: boolean): string[] {
  const out: string[] = [];
  const ids = new Set<string>();
  for (const f of all) {
    if (ids.has(f.id)) out.push(`duplicate id ${f.id}`);
    ids.add(f.id);
  }
  const touched = new Set(files.map((f) => f.category));
  for (const c of CATEGORIES) {
    if (filtered && !touched.has(c.id)) continue;
    const n = all.filter((f) => f.category === c.id).length;
    if (n > 0 && n < 6) out.push(`category ${c.id} has only ${n} templates (< 6)`); // empty = not built yet (hidden on the site)
  }
  return out;
}

if (import.meta.main) await main();

async function main() {
const args = parseQaArgs(process.argv.slice(2));
const report = args.report;
const all = readTemplates();
const filtered = !!(args.ids.length || args.only.length || args.cats.length);
const files = selectTemplates(all, args);
if (filtered) console.log(`QA filter: ${files.length} of ${all.length} templates${args.only.length ? ` (--only=${args.only.join(',')})` : ''}${args.cats.length ? ` (--cat=${args.cats.join(',')})` : ''}`);
if (!files.length) { console.log('no templates match the filter'); process.exit(1); }
const allowFile = join(TEMPLATES, 'qa-allow.json');
const allow: Record<string, string[]> = existsSync(allowFile) ? JSON.parse(readFileSync(allowFile, 'utf8')) : {};

const results = new Map<string, Issue[]>();
const global: string[] = catalogIssues(all, files, filtered);
const absPath = /\/Users\/|[A-Z]:\\\\/;

const { page, close } = await openHarness();
try {
  let i = 0;
  for (const f of files) {
    const issues: Issue[] = await page.evaluate(([file, al]) => window.__qa(file, al), [f, allow[f.id] ?? []] as const);
    const raw = JSON.stringify(f);
    if (absPath.test(raw)) issues.push({ level: 'error', check: 'privacy', msg: 'absolute local path in template' });
    for (const p of f.doc.pages)
      for (const o of p.objects) if (o.type === 'icon' && !iconExists(join(PUBLIC, 'icons'), o.icon)) issues.push({ level: 'error', check: 'icons', msg: `icon ${o.icon} not in shards` });
    // photos: site-relative URL under /templates/assets/, file built by scripts/photos-build.mjs
    for (const a of Object.values(f.doc.assets ?? {})) {
      if (!a.url || !/^\/templates\/assets\/[a-z0-9-]+\.webp$/.test(a.url)) issues.push({ level: 'error', check: 'assets', msg: `asset ${a.id} has no template URL` });
      else if (!existsSync(join(PUBLIC, a.url))) issues.push({ level: 'error', check: 'assets', msg: `asset file missing ${a.url} (run scripts/photos-build.mjs)` });
    }
    results.set(f.id, issues);
    if (++i % 25 === 0) console.log(`  ${i}/${files.length}`);
  }
} finally {
  await close();
}

let errors = global.length, warns = 0;
const byCheck = new Map<string, number>();
for (const [id, issues] of results) {
  for (const x of issues) {
    if (x.level === 'error') errors++;
    else warns++;
    byCheck.set(`${x.level}:${x.check}`, (byCheck.get(`${x.level}:${x.check}`) ?? 0) + 1);
    console.log(`${x.level === 'error' ? 'E' : 'w'} ${id} [${x.check}] ${x.msg}`);
  }
}
for (const g of global) console.log(`E [catalog] ${g}`);
const passed = [...results.values()].filter((v) => !v.some((x) => x.level === 'error')).length;
console.log(`\nQA: ${files.length} templates, ${passed} pass, ${errors} errors, ${warns} warnings`);

if (report) {
  const counts = CATEGORIES.map((c) => `| ${c.id} | ${all.filter((f) => f.category === c.id).length} |`).join('\n');
  const locales = ['en', 'bn', 'both'].map((l) => `${l}: ${all.filter((f) => f.locale === l).length}`).join(' · ');
  const failing = [...results].filter(([, v]) => v.length);
  const md = `# Template QA report (WP5)

Generated by \`npm run qa -w @art/tool-templates -- --report\` on ${new Date().toISOString().slice(0, 10)}.
Renders go through the real engine (\`@art/engine\` createEngine + renderPage) in headless Chromium.

## Result
- Templates checked: **${files.length}** — pass: **${passed}**, errors: **${errors}**, warnings: **${warns}**
- Locales: ${locales}
- Catalogue checks: ${global.length ? global.join('; ') : 'ids unique, every category has >= 6 templates'}

## Checks
| Check | What it verifies |
|---|---|
| schema | \`validateDoc\` passes (ids, numbers, fills) |
| preset | size equals the preset, preset allowed for the category |
| ids | doc.id = meta.templateId = template id; ids unique across the catalogue |
| fonts | every family id is in \`fonts.manifest.json\`; weights exist |
| icons | every icon ref resolves through \`loadIcon\` and is in the shard name lists |
| names | every object has a layer name |
| fit | text height equals the engine layout height (autoH, also after \`engine.load\`); no word wider than its box |
| bounds | text boxes inside the page |
| overlap | no line box of one text object overlaps another (allow-list in \`art/templates/qa-allow.json\`) |
| min-size | font size >= 2.2 % of the short side (social/screen; 24 px on 1080 px) or 7.5 pt (print) |
| contrast | 10th-percentile contrast of text colour vs the rendered background under each line: >= 4.5 (body) / 3 (large) |
| blank | every page renders non-blank |
| bangla | bn/both templates contain Bangla, every Bangla run is set in a Bangla family |
| conjunct | ক্ষ ত্র শ্রী ঙ্গ shape as conjuncts (narrower than the parts) in every Bangla font used |
| photo | photo placeholder art layers sit exactly on their placeholder |
| privacy | no absolute local paths in the JSON |

## Issues by check
${byCheck.size ? [...byCheck].map(([k, n]) => `- ${k}: ${n}`).join('\n') : '- none'}

${failing.length ? '## Templates with issues\n' + failing.map(([id, v]) => `- **${id}**: ` + v.map((x) => `[${x.level}/${x.check}] ${x.msg}`).join('; ')).join('\n') : ''}

## Templates per category
| Category | Templates |
|---|---|
${counts}
| **total** | **${all.length}** |
`;
  writeFileSync(join(REPO, 'docs', 'art', 'templates-qa.md'), md);
  console.log('report -> docs/art/templates-qa.md');
}
process.exit(errors ? 1 : 0);
}
