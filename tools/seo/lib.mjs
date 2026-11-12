// Pure helpers for the SEO checker (no dependencies; regex-based HTML reading of our own output).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

export const SITE = 'https://art.shobfree.com';
export const LIMITS = { title: 60, description: 160, landingJsGz: 150 * 1024, editorJsGz: 600 * 1024 };

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'");

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? decode(m[2] ?? m[3] ?? m[4] ?? '') : null;
}

function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((m) => m[0]);
}

/** Extracts the SEO-relevant facts from one HTML document. */
export function parsePage(html) {
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim());
  const metas = tags(html, 'meta');
  const meta = (key, val) => metas.find((t) => (attr(t, key) ?? '').toLowerCase() === val);
  const links = tags(html, 'link');
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => decode(m[1].replace(/<[^>]+>/g, '').trim()));
  const hreflang = {};
  for (const l of links) {
    if ((attr(l, 'rel') ?? '').toLowerCase() === 'alternate' && attr(l, 'hreflang')) hreflang[attr(l, 'hreflang')] = attr(l, 'href');
  }
  const jsonld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const scripts = tags(html, 'script').map((t) => attr(t, 'src')).filter(Boolean);
  const modulepreload = links.filter((l) => (attr(l, 'rel') ?? '') === 'modulepreload').map((l) => attr(l, 'href'));
  // Astro islands load their component + renderer by URL; inline module scripts may import too.
  for (const t of tags(html, 'astro-island')) {
    for (const a of ['component-url', 'renderer-url']) if (attr(t, a)) modulepreload.push(attr(t, a));
  }
  for (const m of html.matchAll(/(?:from|import)\s*["'](\/[^"']+\.m?js)["']/g)) modulepreload.push(m[1]);
  const hrefs = [
    ...tags(html, 'a').map((t) => attr(t, 'href')),
    ...links.map((t) => attr(t, 'href')),
    ...tags(html, 'img').map((t) => attr(t, 'src')),
    ...scripts,
  ].filter(Boolean);
  const resources = [...links.filter((l) => !/alternate|canonical/i.test(attr(l, 'rel') ?? '')).map((l) => attr(l, 'href')), ...scripts, ...tags(html, 'img').map((t) => attr(t, 'src'))].filter(Boolean);
  return {
    lang: attr(tags(html, 'html')[0] ?? '', 'lang'),
    title,
    description: attr(meta('name', 'description') ?? '', 'content'),
    robots: attr(meta('name', 'robots') ?? '', 'content'),
    /** meta refresh target URL ("0; url=/x/" -> "/x/") */
    refresh: (attr(metas.find((t) => (attr(t, 'http-equiv') ?? '').toLowerCase() === 'refresh') ?? '', 'content') ?? '').replace(/^\s*\d+\s*;\s*url=/i, '') || null,
    canonical: attr(links.find((l) => (attr(l, 'rel') ?? '') === 'canonical') ?? '', 'href'),
    prev: attr(links.find((l) => (attr(l, 'rel') ?? '') === 'prev') ?? '', 'href'),
    next: attr(links.find((l) => (attr(l, 'rel') ?? '') === 'next') ?? '', 'href'),
    /** template gallery cards (`data-tpl-card`) */
    cards: (html.match(/\sdata-tpl-card=/g) ?? []).length,
    ogImage: attr(meta('property', 'og:image') ?? '', 'content'),
    h1s,
    hreflang,
    jsonld,
    scripts: [...new Set([...scripts, ...modulepreload])],
    hrefs,
    resources,
  };
}

/** dist-relative URL path for an html file: index.html -> /, a/index.html -> /a/, 404.html -> /404.html */
export function urlPathOf(distDir, file) {
  const rel = relative(distDir, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

/** Does an internal URL path resolve to a file in dist (like nginx try_files $uri $uri/ $uri.html)? */
export function resolves(distDir, urlPath) {
  const clean = decodeURI(urlPath.split('#')[0].split('?')[0]);
  if (clean === '' ) return true;
  const p = join(distDir, clean);
  if (clean.endsWith('/')) return existsSync(join(p, 'index.html'));
  return (existsSync(p) && statSync(p).isFile()) || existsSync(`${p}.html`) || existsSync(join(p, 'index.html'));
}

export function walk(dir, ext) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, ext));
    else if (!ext || e.name.endsWith(ext)) out.push(p);
  }
  return out;
}

export const gz = (buf) => gzipSync(buf, { level: 9 }).length;

/** Static import closure of a JS file in dist (dynamic `import()` is lazy and not counted). */
export function jsClosure(distDir, urlPath, seen = new Set()) {
  if (seen.has(urlPath)) return seen;
  const f = join(distDir, urlPath);
  if (!existsSync(f)) return seen;
  seen.add(urlPath);
  const src = readFileSync(f, 'utf8');
  const base = urlPath.slice(0, urlPath.lastIndexOf('/') + 1);
  for (const m of src.matchAll(/(?:^|[;\s}])(?:import|export)\s*(?:[\w$*{}\s,]+from\s*)?["']([^"']+\.m?js)["']/g)) {
    const spec = m[1];
    const next = spec.startsWith('/') ? spec : spec.startsWith('.') ? new URL(spec, `http://x${base}`).pathname : null;
    if (next) jsClosure(distDir, next, seen);
  }
  return seen;
}

export function sitemapLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

export function validJsonLd(blocks) {
  const errors = [];
  for (const b of blocks) {
    try {
      const o = JSON.parse(b);
      if (!o['@context'] || !o['@type']) errors.push('JSON-LD missing @context/@type');
      if (o['@type'] === 'FAQPage' && !(Array.isArray(o.mainEntity) && o.mainEntity.length)) errors.push('FAQPage without questions');
      if (o['@type'] === 'WebApplication' && String(o.offers?.price) !== '0') errors.push('WebApplication offers.price must be 0');
    } catch (e) {
      errors.push(`JSON-LD does not parse: ${e.message}`);
    }
  }
  return errors;
}

export const readText = (p) => readFileSync(p, 'utf8');
