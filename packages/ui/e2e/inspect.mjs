// Ad-hoc layout probe (not a test). Usage: node e2e/inspect.mjs '<url>' '<js expression>' [w] [h]
import { chromium } from '@playwright/test';
const [url, expr, w = '1440', h = '900'] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +h } });
p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
p.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text()));
await p.goto('http://localhost:4332' + url);
await p.waitForSelector('canvas[data-engine]');
await p.waitForTimeout(1500);
console.log(JSON.stringify(await p.evaluate(expr), null, 1));
await b.close();
