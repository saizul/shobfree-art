/**
 * Hover-preview clips for animated templates (WP22). Run AFTER video-thumbs (build:all does):
 *   npm run video-clips -w @art/media [-- --only=5a,5b] [--workers=N] [--measure] [ids...]
 * For every template whose doc moves, renders the start of its timeline up to the poster moment, sped up into
 * ~2.6 s at 12 fps + a 0.6 s hold on the poster frame, 320 px on the long side, and writes an animated WebP
 * (lossy, libwebp via sharp) to apps/site/public/templates/clips/<id>.webp plus clips.json { v:1, ids:{ id: { b: bytes, h: hash8 } } }.
 * Frames come from the real engine (FrameRenderer, browser) exactly like the poster thumbnails; Node encodes.
 * Cached by template JSON + renderer/clip source hash in scripts/.cache/clips/ (git-ignored): a rebuild renders only
 * new or changed animated templates. Budget: average <= 80 KB, hard cap 150 KB (quality q62 steps down to q32 until a clip is <= 110 KB).
 * Parallel: N browser pages (default min(6, cpus - 2)); sharp encodes on libuv threads meanwhile.
 * --measure: also encodes an H.264 MP4 of the same frames (WebCodecs) and prints WebP vs MP4 sizes; writes nothing.
 * Port: MEDIA_PORT (default 4363; a second free port is not needed, the dev server is this process).
 */
import { createHash } from 'node:crypto';
import { cpus } from 'node:os';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hasMotion, matchesOnly } from './video-thumbs.ts';
import { budget, cacheName, CLIP_DEFAULTS, isOldCacheEntry, shard } from './clip-plan.ts';

const PKG = fileURLToPath(new URL('..', import.meta.url));
const ART = join(PKG, '..', '..');
const TEMPLATES = join(ART, 'templates');
const PUBLIC = join(ART, 'apps', 'site', 'public');
const CLIPS = join(PUBLIC, 'templates', 'clips');
const MANIFEST = join(PUBLIC, 'templates', 'clips.json');
const CACHE = join(PKG, 'scripts', '.cache', 'clips');
const PORT = Number(process.env.MEDIA_PORT || 4363);

/** Encoder settings; part of the cache key. */
export const CLIP_SETTINGS = { long: 320, fps: CLIP_DEFAULTS.fps, clipMs: CLIP_DEFAULTS.clipMs, holdMs: CLIP_DEFAULTS.holdMs, quality: [62, 52, 42, 32], effort: 5, target: 110_000, cap: 150_000 };

function sourceHash(): string {
  const h = createHash('sha256');
  const walk = (d: string) => {
    for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (e.isDirectory()) walk(join(d, e.name));
      else h.update(readFileSync(join(d, e.name)));
    }
  };
  walk(join(PKG, 'src', 'anim'));
  walk(join(ART, 'packages', 'engine', 'src'));
  walk(join(PKG, 'scripts', 'clips'));
  h.update(readFileSync(join(PKG, 'scripts', 'clip-plan.ts')));
  h.update(JSON.stringify(CLIP_SETTINGS));
  return h.digest('hex');
}

/** clips.json entry: bytes + first 8 hex of the file's sha256 (the site adds `?v=<h>` so long-cached URLs change with the clip). */
export interface ClipEntry { b: number; h: string }

interface Rendered { w: number; h: number; plan: { delays: number[]; times: number[]; speed: number; totalMs: number }; rgba: string }

/** Encode RGBA frames to an animated WebP; steps quality down until it is under `target` (hard cap checked by the caller). */
export async function encodeWebp(r: Rendered, settings = CLIP_SETTINGS): Promise<{ buf: Buffer; quality: number }> {
  const sharp = (await import('sharp')).default;
  const raw = Buffer.from(r.rgba, 'base64');
  const n = r.plan.delays.length;
  let out: Buffer | null = null, q = settings.quality[0]!;
  for (q of settings.quality) {
    out = await sharp(raw, { raw: { width: r.w, height: r.h * n, channels: 4, pageHeight: r.h } as any, animated: true })
      .webp({ quality: q, effort: settings.effort, loop: 0, delay: r.plan.delays, smartSubsample: true })
      .toBuffer();
    if (out.length <= settings.target) break;
  }
  return { buf: out!, quality: q };
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const only = args.filter((a) => a.startsWith('--only=')).flatMap((a) => a.slice(7).split(',')).filter(Boolean);
  const measure = args.includes('--measure');
  const workersArg = Number(args.find((a) => a.startsWith('--workers='))?.slice(10));
  const ids = args.filter((a) => !a.startsWith('--'));
  const files: string[] = [];
  for (const cat of readdirSync(TEMPLATES, { withFileTypes: true }))
    if (cat.isDirectory()) for (const f of readdirSync(join(TEMPLATES, cat.name))) if (f.endsWith('.json')) files.push(join(TEMPLATES, cat.name, f));
  if (!existsSync(join(PUBLIC, 'templates'))) throw new Error('apps/site/public/templates missing — run the template build first');
  mkdirSync(CACHE, { recursive: true });
  mkdirSync(CLIPS, { recursive: true });
  const src = sourceHash();
  const filtered = only.length > 0 || ids.length > 0;
  const manifest: Record<string, ClipEntry> = {};
  if (filtered && existsSync(MANIFEST)) Object.assign(manifest, JSON.parse(readFileSync(MANIFEST, 'utf8')).ids ?? {});
  const put = (id: string, buf: Buffer) => { manifest[id] = { b: buf.length, h: createHash('sha256').update(buf).digest('hex').slice(0, 8) }; };
  const all = new Set<string>();
  const todo: { t: any; cached: string }[] = [];
  let fromCache = 0;
  for (const f of files) {
    const raw = readFileSync(f, 'utf8');
    const t = JSON.parse(raw);
    if (!hasMotion(t.doc)) continue;
    all.add(t.id);
    if (!matchesOnly(t.id, only) || (ids.length && !ids.includes(t.id))) continue;
    const hash = createHash('sha256').update(raw).update(src).digest('hex');
    const cached = join(CACHE, cacheName(t.id, hash, 'webp'));
    if (!measure && existsSync(cached)) {
      const buf = readFileSync(cached);
      writeFileSync(join(CLIPS, `${t.id}.webp`), buf);
      put(t.id, buf);
      fromCache++;
    } else todo.push({ t, cached });
  }
  console.log(`video clips: ${fromCache + todo.length} animated templates selected, ${fromCache} from cache, ${todo.length} to render`);
  const t0 = Date.now();
  if (todo.length) {
    const [{ chromium }, { createServer }] = await Promise.all([import('@playwright/test'), import('vite')]);
    const server = await createServer({
      configFile: false,
      root: join(PKG, 'scripts', 'clips'),
      publicDir: PUBLIC,
      logLevel: 'warn',
      server: { port: PORT, strictPort: true, host: '127.0.0.1', fs: { allow: [ART] } },
      optimizeDeps: { exclude: ['onnxruntime-web', 'harfbuzzjs'] },
    });
    await server.listen(PORT);
    const browser = await chromium.launch();
    const workers = Math.max(1, Math.min(todo.length, workersArg || Math.min(6, cpus().length - 2)));
    let done = 0, failed = 0;
    const rows: string[] = [];
    try {
      await Promise.all(shard(todo, workers).map(async (jobs) => {
        const page = await browser.newPage();
        page.on('pageerror', (e) => console.log('[page error]', e.message));
        await page.goto(`http://127.0.0.1:${PORT}/index.html`);
        await page.waitForFunction(() => (window as any).__ready, null, { timeout: 180_000 });
        for (const { t, cached } of jobs) {
          try {
            const opts = { long: CLIP_SETTINGS.long, fps: CLIP_SETTINGS.fps, clipMs: CLIP_SETTINGS.clipMs, holdMs: CLIP_SETTINGS.holdMs };
            const r: Rendered = await page.evaluate(([doc, o]) => (window as any).__clip(doc, o), [t.doc, opts] as const);
            const { buf, quality } = await encodeWebp(r);
            if (measure) {
              const m = await page.evaluate(([doc, o]) => (window as any).__clipMp4(doc, { ...o, bitrate: 220_000 }), [t.doc, opts] as const);
              rows.push(`${t.id.padEnd(34)} ${r.w}x${r.h} ${r.plan.delays.length}f x${r.plan.speed.toFixed(2)} webp q${quality} ${(buf.length / 1024).toFixed(1)} KB | mp4 ${(m.bytes / 1024).toFixed(1)} KB`);
              put(t.id, buf);
              writeFileSync(join(CACHE, `measure-${t.id}.webp`), buf);
              writeFileSync(join(CACHE, `measure-${t.id}.mp4`), Buffer.from(m.mp4, 'base64'));
            } else {
              for (const old of readdirSync(CACHE)) if (isOldCacheEntry(old, t.id, 'webp')) rmSync(join(CACHE, old));
              writeFileSync(cached, buf);
              writeFileSync(join(CLIPS, `${t.id}.webp`), buf);
              put(t.id, buf);
              if (buf.length > CLIP_SETTINGS.cap) console.log(`  ! ${t.id} clip ${buf.length} B > ${CLIP_SETTINGS.cap} B at q${quality}`);
            }
          } catch (e) {
            failed++;
            console.log(`  ! ${t.id}: ${(e as Error).message.split('\n')[0]}`);
          }
          if (++done % 50 === 0 || todo.length < 50) console.log(`  ${t.id}: ${((manifest[t.id]?.b ?? 0) / 1024).toFixed(1)} KB (${done}/${todo.length})`);
        }
        await page.close();
      }));
    } finally {
      await browser.close();
      await server.close();
    }
    if (measure) console.log(rows.join('\n'));
    console.log(`video clips: ${todo.length - failed} rendered in ${((Date.now() - t0) / 1000).toFixed(1)} s with ${workers} worker(s)${failed ? `, ${failed} FAILED` : ''}`);
    if (failed && !measure) process.exitCode = 1;
  }
  if (!measure) {
    // drop clips of templates that no longer move (only on a full run)
    if (!filtered) for (const f of readdirSync(CLIPS)) if (f.endsWith('.webp') && !all.has(f.slice(0, -5))) rmSync(join(CLIPS, f));
    for (const id of Object.keys(manifest)) if (!all.has(id)) delete manifest[id];
    const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
    writeFileSync(MANIFEST, JSON.stringify({ v: 1, ids: sorted }));
  }
  const b = budget(Object.fromEntries(Object.entries(manifest).map(([id, e]) => [id, e.b])), CLIP_SETTINGS.cap);
  console.log(`video clips: avg ${(b.avg / 1024).toFixed(1)} KB, max ${(b.max / 1024).toFixed(1)} KB, total ${(b.total / 1048576).toFixed(1)} MB${b.over.length ? `, over cap: ${b.over.join(' ')}` : ''}`);
}
