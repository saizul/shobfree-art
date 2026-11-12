import { describe, expect, it } from 'vitest';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
// @ts-expect-error plain ESM helper without types
import { parsePage, resolves, urlPathOf, validJsonLd, sitemapLocs, jsClosure } from './lib.mjs';
// @ts-expect-error plain ESM helper without types
import { check } from './check.mjs';

const SITE = 'https://art.shobfree.com';

function page(path: string, lang: 'en' | 'bn', opts: { title?: string; desc?: string; noindex?: boolean; links?: string[]; hreflang?: boolean } = {}) {
  const en = path.replace(/^\/bn\//, '/');
  const bn = en === '/' ? '/bn/' : `/bn${en}`;
  const alts = opts.hreflang
    ? `<link rel="alternate" hreflang="en" href="${SITE}${en}"><link rel="alternate" hreflang="bn" href="${SITE}${bn}"><link rel="alternate" hreflang="x-default" href="${SITE}${en}">`
    : '';
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', offers: { price: '0' } });
  return `<!doctype html><html lang="${lang}"><head><title>${opts.title ?? `T ${path}`}</title>
<meta name="description" content="${opts.desc ?? `D ${path}`}">${opts.noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${SITE}${path}">${alts}
<meta property="og:image" content="${SITE}/og/x.png"><script type="application/ld+json">${ld}</script></head>
<body><h1>H ${path}</h1>${(opts.links ?? []).map((l) => `<a href="${l}">l</a>`).join('')}</body></html>`;
}

function site(files: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), 'seo-'));
  for (const [rel, body] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, rel)), { recursive: true });
    writeFileSync(join(dir, rel), body);
  }
  return dir;
}

const sitemap = (paths: string[]) => `<?xml version="1.0"?><urlset xmlns="x">${paths.map((p) => `<url><loc>${SITE}${p}</loc></url>`).join('')}</urlset>`;
const base = {
  'og/x.png': 'png',
  'robots.txt': `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap-index.xml\n`,
  'sitemap-index.xml': `<?xml version="1.0"?><sitemapindex><sitemap><loc>${SITE}/sitemap-pages.xml</loc></sitemap></sitemapindex>`,
  'sitemap-pages.xml': sitemap(['/', '/a/']),
};
/** WP15: former /bn/ URL -> noindex redirect page */
const redirect = (to: string) => `<!doctype html><html lang="en"><head><title>Moved ${to}</title><meta name="description" content="moved"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body></body></html>`;

describe('lib', () => {
  it('parses SEO facts', () => {
    const p = parsePage(page('/a/', 'en', { title: 'A &amp; B', hreflang: true }));
    expect(p.title).toBe('A & B');
    expect(p.lang).toBe('en');
    expect(p.hreflang.bn).toBe(`${SITE}/bn/a/`);
    expect(p.h1s).toEqual(['H /a/']);
    expect(validJsonLd(p.jsonld)).toEqual([]);
  });
  it('flags bad JSON-LD', () => {
    expect(validJsonLd(['{bad'])[0]).toMatch(/does not parse/);
    expect(validJsonLd([JSON.stringify({ '@context': 'x', '@type': 'WebApplication', offers: { price: '5' } })])[0]).toMatch(/price/);
  });
  it('maps files to URL paths and resolves links', () => {
    const dir = site({ 'index.html': 'x', 'a/index.html': 'x', 'f.png': 'x' });
    expect(urlPathOf(dir, join(dir, 'a/index.html'))).toBe('/a/');
    expect(urlPathOf(dir, join(dir, 'index.html'))).toBe('/');
    expect(resolves(dir, '/a/?x=1#y')).toBe(true);
    expect(resolves(dir, '/f.png')).toBe(true);
    expect(resolves(dir, '/nope/')).toBe(false);
  });
  it('reads sitemap locs and JS import closures', () => {
    expect(sitemapLocs(sitemap(['/x/']))).toEqual([`${SITE}/x/`]);
    const dir = site({ '_a/a.js': 'import{x}from"./b.js";import("./lazy.js")', '_a/b.js': 'export const x=1', '_a/lazy.js': '' });
    expect([...jsClosure(dir, '/_a/a.js')].sort()).toEqual(['/_a/a.js', '/_a/b.js']);
  });
});

describe('check', () => {
  it('passes a minimal correct site', () => {
    const dir = site({ ...base, 'index.html': page('/', 'en'), 'a/index.html': page('/a/', 'en'), 'bn/index.html': redirect('/'), 'bn/a/index.html': redirect('/a/') });
    const r = check(dir);
    expect(r.errors).toEqual([]);
  });
  it('rejects hreflang, indexable /bn/ pages and bad redirects (English-only)', () => {
    const dir = site({ ...base, 'index.html': page('/', 'en', { hreflang: true }), 'a/index.html': page('/a/', 'en'), 'bn/index.html': page('/bn/', 'bn'), 'bn/a/index.html': redirect('/b/') });
    const msg = check(dir).errors.join('\n');
    expect(msg).toMatch(/hreflang alternates found/);
    expect(msg).toMatch(/indexable \/bn\/ page/);
    expect(msg).toMatch(/meta refresh should point to \/a\//);
  });
  it('catches long titles, duplicate descriptions, broken links and missing mirrors', () => {
    const dir = site({
      ...base,
      'index.html': page('/', 'en', { title: 'x'.repeat(61), desc: 'same', links: ['/missing/'] }),
      'a/index.html': page('/a/', 'en', { desc: 'same' }),
      'sitemap-pages.xml': sitemap(['/', '/a/', '/gone/']),
    });
    const msg = check(dir).errors.join('\n');
    expect(msg).toMatch(/title 61 chars/);
    expect(msg).toMatch(/duplicate description/);
    expect(msg).toMatch(/broken internal link \/missing\//);
    expect(msg).toMatch(/sitemap URL not in dist/);
  });
  it('catches leaked local paths and third-party resources', () => {
    const dir = site({
      ...base,
      'index.html': page('/', 'en').replace('</head>', '<script src="https://cdn.example.com/x.js"></script></head>'),
      'a/index.html': page('/a/', 'en'),
      'leak.txt': '/Users/someone/project',
    });
    const msg = check(dir).errors.join('\n');
    expect(msg).toMatch(/third-party resource/);
    expect(msg).toMatch(/local filesystem path/);
  });
});
