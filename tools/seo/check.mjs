#!/usr/bin/env node
// SEO + budget checker for the built site. Usage (from art/): node tools/seo/check.mjs [distDir] [--json]
// Exit code 1 on any error. Warnings do not fail.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LIMITS, SITE, gz, jsClosure, parsePage, resolves, sitemapLocs, urlPathOf, validJsonLd, walk } from './lib.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const dist = resolve(args.find((a) => !a.startsWith('--')) ?? join(here, '../../dist'));
const asJson = args.includes('--json');

/** Routes owned by other work packages that may legitimately not exist yet (reported as warnings). */
const PENDING_ROUTES = [];
/** Home page JS budget (WP15: <= 30 KB gz). */
const HOME_JS_GZ = 30 * 1024;
/** On-demand animation player iframe (/templates/play/, WP20): engine + renderer, loaded only after "Play preview". */
const PLAY_JS_GZ = 300 * 1024;

export function check(distDir) {
  const errors = [];
  const warnings = [];
  const err = (page, msg) => errors.push(`${page}: ${msg}`);
  if (!existsSync(join(distDir, 'index.html'))) return { errors: [`no index.html in ${distDir}`], warnings, pages: [] };

  const files = walk(distDir, '.html');
  const pages = files.map((f) => {
    const html = readFileSync(f, 'utf8');
    return { file: f, path: urlPathOf(distDir, f), html, ...parsePage(html) };
  });
  const byPath = new Map(pages.map((p) => [p.path, p]));
  const htmlByFile = new Map(pages.map((p) => [p.file, p.html]));
  // WP20 (10,000+ templates): link targets repeat across thousands of pages -> resolve each path once
  const resolved = new Map();
  const resolvesOnce = (path) => {
    let r = resolved.get(path);
    if (r === undefined) resolved.set(path, (r = resolves(distDir, path)));
    return r;
  };
  const isEditor = (p) => /^\/(bn\/)?editor\//.test(p);
  const indexable = pages.filter((p) => !(p.robots ?? '').includes('noindex'));

  // 1. Per-page meta
  const seenTitle = new Map();
  const seenDesc = new Map();
  for (const p of pages) {
    if (!p.title) err(p.path, 'missing <title>');
    if (!p.description) err(p.path, 'missing meta description');
    if (!p.lang) err(p.path, 'missing <html lang>');
    if (isEditor(p.path) && !(p.robots ?? '').includes('noindex')) err(p.path, 'editor route must be noindex');
  }
  for (const p of indexable) {
    if (p.title.length > LIMITS.title) err(p.path, `title ${p.title.length} chars > ${LIMITS.title}: "${p.title}"`);
    if ((p.description ?? '').length > LIMITS.description) err(p.path, `description ${p.description.length} chars > ${LIMITS.description}`);
    if (p.h1s.length !== 1) err(p.path, `expected exactly one <h1>, found ${p.h1s.length}`);
    if (seenTitle.has(p.title)) err(p.path, `duplicate title with ${seenTitle.get(p.title)}`);
    else seenTitle.set(p.title, p.path);
    if (seenDesc.has(p.description)) err(p.path, `duplicate description with ${seenDesc.get(p.description)}`);
    else seenDesc.set(p.description, p.path);
    if (p.canonical !== `${SITE}${p.path}`) err(p.path, `canonical "${p.canonical}" should be ${SITE}${p.path}`);
    // English-only site (WP15): no hreflang alternates, every indexable page is lang="en"
    if (Object.keys(p.hreflang).length) err(p.path, 'hreflang alternates found (site is English-only)');
    if (p.lang !== 'en') err(p.path, `lang="${p.lang}" (site is English-only)`);
    if (p.path.startsWith('/bn/')) err(p.path, 'indexable /bn/ page (must be a noindex redirect)');
    if (!p.ogImage) err(p.path, 'missing og:image');
    else if (!resolves(distDir, p.ogImage.replace(SITE, ''))) err(p.path, `og:image file missing: ${p.ogImage} (run tools/seo/og.mjs)`);
    if (p.jsonld.length === 0) err(p.path, 'no JSON-LD');
  }
  for (const p of pages) for (const e of validJsonLd(p.jsonld)) err(p.path, e);

  // 1a. Former /bn/ URLs: noindex redirect pages to the English URL; template preview pages are noindex,follow
  for (const p of pages.filter((x) => x.path.startsWith('/bn/') && !isEditor(x.path))) {
    const to = p.path.slice(3);
    if (!(p.robots ?? '').includes('noindex')) err(p.path, '/bn/ redirect page must be noindex');
    if (p.canonical !== `${SITE}${to}`) err(p.path, `/bn/ redirect canonical should be ${SITE}${to}`);
    if (p.refresh !== to) err(p.path, `/bn/ redirect meta refresh should point to ${to} (got ${p.refresh})`);
    if (!byPath.has(to)) err(p.path, `/bn/ redirect target ${to} not built`);
  }
  for (const p of pages.filter((x) => x.path.startsWith('/templates/t/'))) {
    if (p.robots !== 'noindex,follow') err(p.path, 'template preview page must be noindex,follow');
    if (p.h1s.length !== 1) err(p.path, `expected exactly one <h1>, found ${p.h1s.length}`);
    if (!/\/editor\/\?template=/.test(p.html)) err(p.path, 'no "Edit this template" editor link');
    // Play preview is on demand only: preview pages must not load any module script (the player lives in an iframe)
    if (/<script[^>]+type="module"/.test(p.html)) err(p.path, 'template preview page loads a module script (Play preview must stay on demand)');
  }
  const play = byPath.get('/templates/play/');
  if (play && !(play.robots ?? '').includes('noindex')) err('/templates/play/', 'animation player page must be noindex');

  // 1b. Templates gallery pagination: 30 cards per page (last page 1..30), reciprocal rel=prev/next
  const PER_PAGE = 30;
  const gallery = pages.filter((p) => /^\/templates\//.test(p.path) && !/^\/templates\/(t|search|play)\//.test(p.path));
  for (const p of gallery) {
    if (p.cards === 0) { err(p.path, 'gallery page without template cards'); continue; }
    if (p.next ? p.cards !== PER_PAGE : p.cards > PER_PAGE) err(p.path, `gallery page has ${p.cards} cards (expected ${p.next ? PER_PAGE : `1-${PER_PAGE}`})`);
    for (const [rel, back] of [['next', 'prev'], ['prev', 'next']]) {
      const href = p[rel];
      if (!href) continue;
      const target = byPath.get(href.replace(SITE, ''));
      if (!target) err(p.path, `rel=${rel} target ${href} not built`);
      else if (target[back] !== `${SITE}${p.path}`) err(p.path, `rel=${rel} -> ${target.path} is not reciprocal`);
    }
    if (/\/page\/\d+\/$/.test(p.path) && !p.prev) err(p.path, 'paginated page without rel=prev');
  }

  // 2. Internal links and third-party resources
  const missing = new Map();
  for (const p of pages) {
    for (const h of p.hrefs) {
      if (/^(mailto:|tel:|#|data:|javascript:)/.test(h)) continue;
      let path = null;
      if (h.startsWith(SITE)) path = h.slice(SITE.length) || '/';
      else if (h.startsWith('/') && !h.startsWith('//')) path = h;
      if (path === null) continue;
      if (!resolvesOnce(path)) {
        const key = path.split('?')[0].split('#')[0];
        if (!missing.has(key)) missing.set(key, new Set());
        missing.get(key).add(p.path);
      }
    }
    for (const r of p.resources) {
      if (/^(https?:)?\/\//.test(r) && !r.startsWith(SITE)) err(p.path, `third-party resource loaded: ${r}`);
    }
  }
  for (const [path, from] of missing) {
    const msg = `broken internal link ${path} (from ${[...from].slice(0, 3).join(', ')}${from.size > 3 ? ` +${from.size - 3}` : ''})`;
    if (PENDING_ROUTES.includes(path)) warnings.push(`${msg} — owned by another work package, pending`);
    else errors.push(msg);
  }

  // 3. Sitemaps
  const idxFile = join(distDir, 'sitemap-index.xml');
  const sitemapPaths = new Set();
  if (!existsSync(idxFile)) errors.push('sitemap-index.xml missing');
  else {
    for (const loc of sitemapLocs(readFileSync(idxFile, 'utf8'))) {
      const f = join(distDir, loc.replace(SITE, ''));
      if (!existsSync(f)) { errors.push(`sitemap index lists missing file ${loc}`); continue; }
      const xml = readFileSync(f, 'utf8');
      if (!xml.startsWith('<?xml') || !/<urlset[\s>]/.test(xml)) errors.push(`${loc} is not a urlset`);
      for (const u of sitemapLocs(xml)) {
        const path = u.replace(SITE, '');
        if (sitemapPaths.has(path)) errors.push(`sitemap lists ${path} twice`);
        sitemapPaths.add(path);
        const pg = byPath.get(path);
        if (!pg) errors.push(`sitemap URL not in dist: ${u}`);
        else if ((pg.robots ?? '').includes('noindex')) errors.push(`sitemap lists noindex page ${path}`);
        if (isEditor(path)) errors.push(`editor route in sitemap: ${path}`);
        if (path.startsWith('/bn/')) errors.push(`/bn/ URL in sitemap: ${path}`);
      }
    }
    for (const p of indexable) if (!sitemapPaths.has(p.path)) warnings.push(`${p.path} indexable but not in any sitemap`);
  }
  const robots = join(distDir, 'robots.txt');
  if (!existsSync(robots) || !readFileSync(robots, 'utf8').includes(`Sitemap: ${SITE}/sitemap-index.xml`)) errors.push('robots.txt missing or has no sitemap line');

  // 4. Budgets (gzipped JS per page)
  const jsCache = new Map();
  const jsGz = (src) => {
    if (!jsCache.has(src)) {
      const f = join(distDir, src.replace(SITE, ''));
      jsCache.set(src, existsSync(f) ? gz(readFileSync(f)) : 0);
    }
    return jsCache.get(src);
  };
  const budgets = [];
  const closures = new Map();
  const closureOf = (src) => {
    let c = closures.get(src);
    if (!c) closures.set(src, (c = jsClosure(distDir, src, new Set())));
    return c;
  };
  for (const p of pages) {
    const local = p.scripts.filter((s) => s.startsWith('/') || s.startsWith(SITE)).map((s) => s.replace(SITE, ''));
    const all = new Set();
    for (const s of local) for (const x of closureOf(s)) all.add(x);
    const total = [...all].reduce((a, s) => a + jsGz(s), 0);
    const limit = isEditor(p.path) ? LIMITS.editorJsGz : p.path === '/' ? HOME_JS_GZ : p.path === '/templates/play/' ? PLAY_JS_GZ : LIMITS.landingJsGz;
    // gzip size of every page is costly at 10,000+ pages: template preview pages report 0 (same layout for all)
    budgets.push({ path: p.path, jsGz: total, htmlGz: p.path.startsWith('/templates/t/') ? 0 : gz(Buffer.from(p.html)) });
    if (total > limit) err(p.path, `JS ${Math.round(total / 1024)} KB gz > ${limit / 1024} KB budget`);
  }

  // 4b. Search index budget: the first shard (titles/formats/themes) must stay <= 150 KB gz at 10,000+ templates;
  // the second shard (remaining rows + tags) is fetched afterwards (WP20) and only reported.
  const sidx = join(distDir, 'site-data/templates.json');
  if (existsSync(sidx)) {
    const size = gz(readFileSync(sidx));
    budgets.push({ path: '/site-data/templates.json', jsGz: 0, htmlGz: size });
    if (size > 150 * 1024) errors.push(`search index (first shard) ${Math.round(size / 1024)} KB gz > 150 KB`);
  }
  const tidx = join(distDir, 'site-data/templates-more.json');
  if (existsSync(tidx)) budgets.push({ path: '/site-data/templates-more.json', jsGz: 0, htmlGz: gz(readFileSync(tidx)) });
  // 4c. Owner rule (2026-11-13): never show a template count. Flags "1,234 templates" / "5000 designs" style text
  // (numbers >= 100) in page text and in the site scripts.
  const COUNT = /(?<![\d.,:×x-])\b(\d{1,3}(?:,\d{3})+|\d{3,})\+?\s+(?:free\s+|original\s+|editable\s+)?(?:templates|designs)\b/i;
  for (const p of pages) {
    const text = p.html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
    const m = text.match(COUNT);
    if (m) err(p.path, `shows a template count ("${m[0]}") — owner rule: no counts on the site`);
  }

  // 5. No local paths or private data leaked into the output
  for (const f of walk(distDir).filter((f) => /\.(html|js|css|json|xml|txt|webmanifest|svg)$/.test(f))) {
    const s = htmlByFile.get(f) ?? readFileSync(f, 'utf8');
    // /home/web_user is the Emscripten virtual HOME inside onnxruntime-web / harfbuzz wasm glue, not a leak
    if (/\/Users\/|\/home\/(?!web_user\b)[a-z]/.test(s)) errors.push(`local filesystem path leaked in ${f.replace(distDir, '')}`);
  }

  return { errors, warnings, galleryPages: gallery.length, pages: pages.map((p) => p.path), indexable: indexable.length, sitemapUrls: sitemapPaths.size, budgets };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = check(dist);
  if (asJson) console.log(JSON.stringify(r, null, 2));
  else {
    const isEd = (b) => /^\/(bn\/)?editor\//.test(b.path);
    const maxLanding = Math.max(0, ...r.budgets.filter((b) => !isEd(b) && b.path !== '/templates/play/').map((b) => b.jsGz));
    const play = r.budgets.find((b) => b.path === '/templates/play/');
    const editor = r.budgets.filter(isEd).map((b) => `${b.path} ${Math.round(b.jsGz / 1024)} KB`);
    console.log(`pages: ${r.pages.length} (indexable ${r.indexable}), sitemap URLs: ${r.sitemapUrls}, gallery pages: ${r.galleryPages}`);
    console.log(`max landing JS: ${(maxLanding / 1024).toFixed(1)} KB gz; editor JS: ${editor.join(', ') || 'n/a'}${play ? `; on-demand animation player: ${(play.jsGz / 1024).toFixed(1)} KB gz` : ''}`);
    for (const w of r.warnings) console.log(`WARN  ${w}`);
    for (const e of r.errors) console.log(`ERROR ${e}`);
    console.log(r.errors.length ? `FAILED with ${r.errors.length} error(s)` : 'OK');
  }
  process.exit(r.errors.length ? 1 : 0);
}
