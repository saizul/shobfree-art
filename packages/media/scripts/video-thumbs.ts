/**
 * Thumbnails for animated templates = the poster frame (50 % of the timeline, nudged to a settled moment),
 * rendered by @art/media's FrameRenderer with the real engine. Run AFTER the template build (build:all does):
 *   npm run build -w @art/tool-templates && npm run video-thumbs -w @art/media [-- --only=5a,5b] [ids...]
 * Covers EVERY template whose doc has motion (any category: reels, animated posts, invitations, logo reveals …,
 * not only `video`), overwriting apps/site/public/templates/thumbs/<id>.webp (400 px long side, WebP <= 20 KB,
 * like the template harness). Results are cached by template JSON + renderer source hash in scripts/.cache/
 * (git-ignored), so a rebuild only renders new or changed animated templates. Port: MEDIA_PORT (default 4363).
 * --only=<s>[,<s>…]: ids that start with <s> or whose first segment ends with it (`--only=5a` → `rl5a-…`).
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PKG = fileURLToPath(new URL('..', import.meta.url));
const ART = join(PKG, '..', '..');
const TEMPLATES = join(ART, 'templates');
const THUMBS = join(ART, 'apps', 'site', 'public', 'templates', 'thumbs');
const CACHE = join(PKG, 'scripts', '.cache', 'thumbs');
const PORT = Number(process.env.MEDIA_PORT || 4363);

/** Same rule as the template build's motion.json and @art/media docHasMotion (page transition or any object anim). */
export const hasMotion = (d: any) => d.pages.some((p: any) => (p.transition && p.transition.type !== 'none') || p.objects.some((o: any) => o.anim && (o.anim.enter || o.anim.exit || o.anim.emphasis)));

/** `--only` matcher shared with run-qa: prefix of the id, or suffix of its first dash segment. */
export const matchesOnly = (id: string, only: string[]) => !only.length || only.some((s) => id.startsWith(s) || (id.split('-')[0] ?? '').endsWith(s));

/** Hash of the renderer sources (anim + engine): cached posters are redrawn when either changes. */
function rendererHash(): string {
  const h = createHash('sha256');
  const walk = (d: string) => {
    for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (e.isDirectory()) walk(join(d, e.name));
      else h.update(readFileSync(join(d, e.name)));
    }
  };
  walk(join(PKG, 'src', 'anim'));
  walk(join(ART, 'packages', 'engine', 'src'));
  h.update(readFileSync(join(PKG, 'playground', 'thumbs.ts')));
  return h.digest('hex');
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const only = args.filter((a) => a.startsWith('--only=')).flatMap((a) => a.slice(7).split(',')).filter(Boolean);
  const ids = args.filter((a) => !a.startsWith('--'));
  const files: string[] = [];
  for (const cat of readdirSync(TEMPLATES, { withFileTypes: true }))
    if (cat.isDirectory()) for (const f of readdirSync(join(TEMPLATES, cat.name))) if (f.endsWith('.json')) files.push(join(TEMPLATES, cat.name, f));
  if (!existsSync(THUMBS)) throw new Error(`${THUMBS} missing — run the template build first`);
  mkdirSync(CACHE, { recursive: true });
  const engine = rendererHash();
  const todo: { t: any; cached: string }[] = [];
  let fromCache = 0, animated = 0;
  for (const f of files) {
    const raw = readFileSync(f, 'utf8');
    const t = JSON.parse(raw);
    if (!hasMotion(t.doc) || !matchesOnly(t.id, only) || (ids.length && !ids.includes(t.id))) continue;
    animated++;
    const hash = createHash('sha256').update(raw).update(engine).digest('hex').slice(0, 16);
    const cached = join(CACHE, `${t.id}-${hash}.webp`);
    if (existsSync(cached)) { writeFileSync(join(THUMBS, `${t.id}.webp`), readFileSync(cached)); fromCache++; }
    else todo.push({ t, cached });
  }
  console.log(`video thumbs: ${animated} animated templates, ${fromCache} from cache, ${todo.length} to render`);
  if (todo.length) {
    const [{ chromium }, { createServer }] = await Promise.all([import('@playwright/test'), import('vite')]);
    const server = await createServer({ configFile: join(PKG, 'playground', 'vite.config.ts'), server: { port: PORT } });
    await server.listen(PORT);
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage();
      page.on('pageerror', (e) => console.log('[page error]', e.message));
      await page.goto(`http://127.0.0.1:${PORT}/thumbs.html`);
      await page.waitForFunction(() => (window as any).__ready, null, { timeout: 120_000 });
      let max = 0, i = 0;
      const t0 = Date.now();
      for (const { t, cached } of todo) {
        const r = await page.evaluate((doc) => (window as any).__thumb(doc), t.doc);
        const buf = Buffer.from(r.webp.split(',')[1], 'base64');
        for (const old of readdirSync(CACHE)) if (old.startsWith(`${t.id}-`) && old.length === t.id.length + 22) rmSync(join(CACHE, old));
        writeFileSync(cached, buf);
        writeFileSync(join(THUMBS, `${t.id}.webp`), buf);
        max = Math.max(max, r.bytes);
        if (r.bytes > 20000) console.log(`  ! ${t.id} poster ${r.bytes} B > 20 KB`);
        if (++i % 50 === 0 || todo.length < 50) console.log(`  ${t.id}: poster at ${(r.t / 1000).toFixed(2)} / ${(r.total / 1000).toFixed(1)} s, ${r.bytes} B (${i}/${todo.length})`);
      }
      console.log(`video thumbs: ${todo.length} rendered in ${((Date.now() - t0) / 1000).toFixed(1)} s, max ${max} bytes`);
    } finally {
      await browser.close();
      await server.close();
    }
  }
}
