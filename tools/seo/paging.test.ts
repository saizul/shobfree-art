import { describe, expect, it } from 'vitest';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { englishFirst, interleave, pageCount, pageHref, pageSlice, pageWindow, PER_PAGE } from '../../apps/site/src/lib/paging';
// @ts-expect-error plain ESM helper without types
import { check } from './check.mjs';

describe('gallery paging helpers', () => {
  it('splits into pages of 30', () => {
    expect(PER_PAGE).toBe(30);
    expect(pageCount(0)).toBe(1);
    expect(pageCount(30)).toBe(1);
    expect(pageCount(31)).toBe(2);
    expect(pageCount(310)).toBe(11);
    const list = Array.from({ length: 65 }, (_, i) => i);
    expect(pageSlice(list, 1)).toHaveLength(30);
    expect(pageSlice(list, 2)[0]).toBe(30);
    expect(pageSlice(list, 3)).toEqual([60, 61, 62, 63, 64]);
  });
  it('builds page URLs with page 1 at the base', () => {
    expect(pageHref('/templates/', 1)).toBe('/templates/');
    expect(pageHref('/templates/', 2)).toBe('/templates/page/2/');
    expect(pageHref('/templates/eid/', 3)).toBe('/templates/eid/page/3/');
  });
  it('windows page numbers with ellipses', () => {
    expect(pageWindow(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(pageWindow(1, 11)).toEqual([1, 2, 0, 11]);
    expect(pageWindow(6, 11)).toEqual([1, 0, 5, 6, 7, 0, 11]);
    expect(pageWindow(3, 11)).toEqual([1, 2, 3, 4, 0, 11]);
    expect(pageWindow(11, 11)).toEqual([1, 0, 10, 11]);
  });
  it('interleaves categories round-robin', () => {
    expect(interleave([[1, 2, 3], ['a'], [true, false]])).toEqual([1, 'a', true, 2, false, 3]);
  });
});

const SITE = 'https://art.shobfree.com';
function gpage(path: string, cards: number, prev?: string, next?: string) {
  const en = path.replace(/^\/bn\//, '/');
  return `<!doctype html><html lang="en"><head><title>T ${path}</title><meta name="description" content="D ${path}">
<link rel="canonical" href="${SITE}${path}"><link rel="alternate" hreflang="en" href="${SITE}${en}">
<link rel="alternate" hreflang="bn" href="${SITE}/bn${en}"><link rel="alternate" hreflang="x-default" href="${SITE}${en}">
${prev ? `<link rel="prev" href="${SITE}${prev}">` : ''}${next ? `<link rel="next" href="${SITE}${next}">` : ''}
<meta property="og:image" content="${SITE}/og/x.png"><script type="application/ld+json">{"@context":"https://schema.org","@type":"CollectionPage"}</script></head>
<body><h1>H ${path}</h1>${'<a href="/editor/" data-tpl-card="x">c</a>'.repeat(cards)}</body></html>`;
}
function site(files: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), 'gal-'));
  for (const [rel, body] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, rel)), { recursive: true });
    writeFileSync(join(dir, rel), body);
  }
  return dir;
}

describe('check.mjs gallery rules', () => {
  it('flags wrong card counts and non-reciprocal rel=prev/next', () => {
    const dir = site({
      'index.html': '<!doctype html><html lang="en"><head><title>x</title><meta name="description" content="x"></head><body></body></html>',
      'editor/index.html': '<!doctype html><html lang="en"><head><title>e</title><meta name="description" content="e"><meta name="robots" content="noindex"></head></html>',
      'templates/index.html': gpage('/templates/', 29, undefined, '/templates/page/2/'),
      'templates/page/2/index.html': gpage('/templates/page/2/', 5),
      'templates/eid/index.html': gpage('/templates/eid/', 7),
    });
    const msg = check(dir).errors.join('\n');
    expect(msg).toMatch(/\/templates\/: gallery page has 29 cards \(expected 30\)/);
    expect(msg).toMatch(/rel=next -> \/templates\/page\/2\/ is not reciprocal/);
    expect(msg).toMatch(/\/templates\/page\/2\/: paginated page without rel=prev/);
    expect(msg).not.toMatch(/\/templates\/eid\/: gallery/);
  });
});

describe('englishFirst (WP19)', () => {
  const isBn = (s: string) => s.startsWith('b');
  it('keeps at most 20 % Bangla in every prefix while English items remain', () => {
    const list = ['b1', 'b2', 'b3', 'e1', 'b4', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'b5', 'e9', 'e10'];
    const out = englishFirst(list, isBn);
    expect(out).toHaveLength(list.length);
    expect(new Set(out)).toEqual(new Set(list));
    const lastEn = out.lastIndexOf('e10');
    for (let n = 1; n <= lastEn + 1; n++) expect(out.slice(0, n).filter(isBn).length).toBeLessThanOrEqual(0.2 * n);
    // relative order is stable inside each language
    expect(out.filter(isBn)).toEqual(['b1', 'b2', 'b3', 'b4', 'b5']);
    expect(out.filter((x) => !isBn(x))).toEqual(list.filter((x) => !isBn(x)));
  });
  it('appends the rest when there are not enough English items', () => {
    expect(englishFirst(['b1', 'b2', 'e1'], isBn)).toEqual(['e1', 'b1', 'b2']);
    expect(englishFirst(['b1', 'b2'], isBn)).toEqual(['b1', 'b2']);
  });
});
