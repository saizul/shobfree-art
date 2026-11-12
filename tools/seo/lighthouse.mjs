#!/usr/bin/env node
// Runs Lighthouse (mobile, default throttling) against a running preview server and prints scores.
// Usage (from art/): node tools/seo/lighthouse.mjs <outDir> [baseUrl] [paths...]
// Needs Google Chrome installed and network access for `npx lighthouse` (not a project dependency).
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [outArg, baseArg, ...rest] = process.argv.slice(2);
const out = resolve(outArg ?? 'lighthouse');
const base = baseArg ?? 'http://localhost:4334';
const paths = rest.length ? rest : ['/', '/facebook-post-maker/', '/bn/'];
mkdirSync(out, { recursive: true });
const rows = [];
for (const p of paths) {
  const file = join(out, `lh${p.replace(/\//g, '_')}.json`);
  execFileSync('npx', ['-y', 'lighthouse@13.6.0', base + p, '--form-factor=mobile', '--only-categories=performance,accessibility,best-practices,seo',
    '--chrome-flags=--headless=new', '--output=json', `--output-path=${file}`, '--quiet'], { stdio: 'inherit' });
  const r = JSON.parse(readFileSync(file, 'utf8'));
  const a = r.audits;
  rows.push({
    path: p,
    perf: Math.round(r.categories.performance.score * 100),
    a11y: Math.round(r.categories.accessibility.score * 100),
    bp: Math.round(r.categories['best-practices'].score * 100),
    seo: Math.round(r.categories.seo.score * 100),
    fcp: a['first-contentful-paint'].displayValue,
    lcp: a['largest-contentful-paint'].displayValue,
    tbt: a['total-blocking-time'].displayValue,
    cls: a['cumulative-layout-shift'].displayValue,
    bytes: Math.round(a['total-byte-weight'].numericValue / 1024) + ' KB',
  });
}
console.table(rows);
