#!/usr/bin/env node
// Deploy guard: every inline <script> in the build must be allowed by the live CSP on art.shobfree.com
// (nginx: /etc/nginx/snippets/art-csp.conf, script-src lists sha256 hashes, no 'unsafe-inline').
// An Astro upgrade can change the island-hydration scripts; without this check the editor would
// silently stop loading after a deploy. Also refuses source maps, dotfiles and private paths in dist.
// Usage: node art/tools/security/check-csp.mjs <dist> [site-url]
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = process.argv[2];
const site = process.argv[3] || 'https://art.shobfree.com';
if (!dist) { console.error('usage: check-csp.mjs <dist> [site-url]'); process.exit(2); }

const need = new Map(); // hash -> first file
const bad = [];
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (n.startsWith('.') && n !== '.well-known') bad.push(`dotfile in dist: ${p}`);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (n.endsWith('.map')) bad.push(`source map in dist: ${p}`);
    if (!n.endsWith('.html')) continue;
    const s = readFileSync(p, 'utf8');
    for (const m of s.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (/\bsrc=/.test(m[1]) || /application\/ld\+json/.test(m[1])) continue;
      const h = `'sha256-${createHash('sha256').update(m[2], 'utf8').digest('base64')}'`;
      if (!need.has(h)) need.set(h, p);
    }
    if (/\son[a-z]+\s*=\s*["']/i.test(s.replace(/<script[\s\S]*?<\/script>/g, ''))) bad.push(`inline event handler (blocked by CSP): ${p}`);
  }
};
walk(dist);

const res = await fetch(site + '/editor/', { method: 'HEAD' });
const csp = res.headers.get('content-security-policy') || res.headers.get('content-security-policy-report-only') || '';
if (!csp) bad.push(`no CSP header on ${site}/editor/ (was the nginx snippet removed?)`);
const scriptSrc = (csp.match(/script-src([^;]*)/) || [, ''])[1];
for (const [h, f] of need) if (csp && !scriptSrc.includes(h)) bad.push(`inline script not in live CSP: ${h} (${f})`);

if (bad.length) {
  console.error('CSP / dist security check FAILED:\n  ' + bad.join('\n  '));
  console.error('\nFix: add the new hash(es) to script-src in /etc/nginx/snippets/art-csp.conf on the server');
  console.error('(backup first, sudo nginx -t, reload) BEFORE deploying, or the editor will not load.');
  process.exit(1);
}
console.log(`CSP check ok: ${need.size} inline script hash(es) allowed by the live CSP; no maps/dotfiles in dist.`);
