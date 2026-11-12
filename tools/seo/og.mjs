#!/usr/bin/env node
// Generates OpenGraph images (1200x630 PNG) for every built page that references /og/<slug>.png.
// Reads the H1 and lang from dist HTML, renders an original card with Playwright (headless Chromium,
// already a dev dependency), and writes dist/og/<slug>.png. Usage (from art/): node tools/seo/og.mjs [distDir]
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, parsePage, urlPathOf, walk } from './lib.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const dist = resolve(process.argv[2] ?? join(here, '../../dist'));
const fontsDir = join(here, '../../apps/site/public/site-fonts');

const font = (f) => `data:font/woff2;base64,${readFileSync(join(fontsDir, f)).toString('base64')}`;
const logo = `data:image/svg+xml;base64,${readFileSync(join(here, '../../apps/site/public/brand/shobfree-art-logo.svg')).toString('base64')}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function card({ h1, lang }) {
  const tag = lang === 'bn' ? 'ফ্রি · সাইন-আপ নেই · ওয়াটারমার্ক নেই · বাংলা প্রস্তুত' : 'Free · No sign-up · No watermark · Bangla ready';
  const size = h1.length > 70 ? 58 : h1.length > 45 ? 66 : 76;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;font-weight:700;src:url(${font('inter-latin-700-normal.woff2')}) format('woff2')}
@font-face{font-family:Inter;font-weight:400;src:url(${font('inter-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:'Hind Siliguri';font-weight:600;src:url(${font('hind-siliguri-bengali-600-normal.woff2')}) format('woff2');unicode-range:U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+25CC}
@font-face{font-family:'Hind Siliguri';font-weight:400;src:url(${font('hind-siliguri-bengali-400-normal.woff2')}) format('woff2');unicode-range:U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+25CC}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#fff;font-family:Inter,'Hind Siliguri',sans-serif;color:#111827;position:relative;overflow:hidden}
.brand{position:absolute;left:66px;top:52px}
.brand img{display:block;width:300px;height:auto}
h1{position:absolute;left:72px;top:170px;width:760px;font-size:${size}px;line-height:${lang === 'bn' ? 1.35 : 1.12};font-weight:${lang === 'bn' ? 600 : 700};letter-spacing:-.01em}
.tag{position:absolute;left:72px;bottom:64px;font-size:26px;color:#4b5563}
.art{position:absolute;right:-40px;top:90px;width:380px;height:460px}
.f1{position:absolute;right:120px;top:120px;width:220px;height:300px;border:4px solid #0696FF;border-radius:16px;background:#e8f4ff}
.f2{position:absolute;right:40px;top:300px;width:180px;height:180px;border-radius:50%;background:linear-gradient(135deg,#0738CA,#08CABF)}
.f3{position:absolute;right:250px;top:400px;width:110px;height:110px;border-radius:16px;background:#A7DA55}
.bar{position:absolute;left:0;top:0;width:12px;height:630px;background:linear-gradient(#0696FF,#08CABF,#A7DA55)}
</style></head><body>
<div class="bar"></div>
<div class="brand"><img src="${logo}" alt="" width="300" height="69"></div>
<h1>${esc(h1)}</h1>
<div class="f1"></div><div class="f2"></div><div class="f3"></div>
<div class="tag">${tag}</div>
</body></html>`;
}

// Several pages may share one card (gallery pages 2+ reuse page 1's image): one job per file,
// rendered from the page whose own slug matches the file name.
const slugOf = (path) => {
  const s = path.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  return s === '' ? 'home' : s === 'bn' ? 'bn-home' : s;
};
const byOut = new Map();
for (const f of walk(dist, '.html')) {
  const p = parsePage(readFileSync(f, 'utf8'));
  if (!p.ogImage || !p.ogImage.startsWith(`${SITE}/og/`)) continue;
  const rel = p.ogImage.slice(SITE.length);
  const own = rel === `/og/${slugOf(urlPathOf(dist, f))}.png`;
  if (byOut.has(rel) && !own) continue;
  byOut.set(rel, { out: join(dist, rel), h1: p.h1s[0] ?? p.title, lang: p.lang ?? 'en' });
}
const jobs = [...byOut.values()];
if (!jobs.length) {
  console.log('og: no pages reference /og/ images');
  process.exit(0);
}
let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error('og: playwright is not installed (npm install in art/)');
  process.exit(1);
}
mkdirSync(join(dist, 'og'), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const j of jobs) {
  await page.setContent(card(j), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: j.out, type: 'png' });
}
await browser.close();
console.log(`og: wrote ${jobs.length} images to ${join(dist, 'og')}${existsSync(join(dist, 'og')) ? '' : ' (missing!)'}`);
