/**
 * npm run build -w @art/tool-templates
 * art/templates/**.json -> art/apps/site/public/templates/
 *   index.json (TemplatesIndex), <cat>/index.json (TemplateMeta[]), <cat>/<id>.json, thumbs/<id>.webp (<= 20 KB, 400 px),
 *   motion.json ({ v: 1, ids: { <id>: total ms } } for every template whose doc moves — site badge, /templates/animated/, Play)
 * Thumbnails are rendered by the real engine (engine.renderPage) in the harness page and cached by content hash.
 * Also writes contact sheets: docs/art/shots/WP5/*.png (grouped) and tools/templates/.cache/sheets/<cat>.png (review).
 * Flags: --no-sheets
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { TemplateCategory, TemplateFile, TemplateMeta, TemplatesIndex } from '@art/schema';
import { CATEGORIES } from './categories.ts';
import { OUT, SHOTS, TEMPLATES, TOOL, openHarness } from './harness.ts';

export function readTemplates(): TemplateFile[] {
  const out: TemplateFile[] = [];
  for (const c of CATEGORIES) {
    const dir = join(TEMPLATES, c.id);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).sort()) if (f.endsWith('.json')) out.push(JSON.parse(readFileSync(join(dir, f), 'utf8')));
  }
  return out;
}

/** Page length used when a page has no durationMs (same default as @art/media's timeline). */
const DEFAULT_PAGE_MS = 5000;
/** True when any page has a transition or any object carries an enter/exit/emphasis animation. */
export function docMoves(doc: TemplateFile['doc']): boolean {
  return doc.pages.some((p) => (p.transition && p.transition.type !== 'none') || p.objects.some((o) => !!(o.anim && (o.anim.enter || o.anim.exit || o.anim.emphasis))));
}
/** motion.json payload: id -> total timeline length in ms, for templates that move. */
export function motionIndex(files: TemplateFile[]): { v: 1; ids: Record<string, number> } {
  const ids: Record<string, number> = {};
  for (const f of files) if (docMoves(f.doc)) ids[f.id] = f.doc.pages.reduce((n, p) => n + (p.durationMs ?? DEFAULT_PAGE_MS), 0);
  return { v: 1, ids };
}

export const SHEET_GROUPS: { file: string; title: string; cats: string[] }[] = [
  { file: '1-social-posts.png', title: 'Facebook, Instagram, announcement, sale', cats: ['facebook-post', 'instagram-post', 'announcement', 'sale'] },
  { file: '2-story-quote.png', title: 'Story and quote', cats: ['story', 'quote'] },
  { file: '3-wide.png', title: 'YouTube, banner, LinkedIn, X', cats: ['youtube-thumbnail', 'banner', 'linkedin-banner', 'x-header'] },
  { file: '4-print.png', title: 'Poster and flyer', cats: ['poster', 'flyer'] },
  { file: '5-cards.png', title: 'Invitation, wedding, ticket', cats: ['invitation', 'wedding', 'event-ticket'] },
  { file: '6-business.png', title: 'Business card, logo, certificate, resume', cats: ['business-card', 'logo', 'certificate', 'resume'] },
  { file: '7-presentation.png', title: 'Presentation (first slide)', cats: ['presentation'] },
  { file: '8-occasions-a.png', title: 'Eid, Pohela Boishakh, Durga Puja, birthday', cats: ['eid', 'pohela-boishakh', 'durga-puja', 'birthday'] },
  { file: '9-occasions-b.png', title: 'Victory Day, Ekushey, Independence Day, condolence', cats: ['victory-day', 'ekushey-february', 'independence-day', 'condolence'] },
];

if (import.meta.main) {
  const noSheets = process.argv.includes('--no-sheets');
  const ENGINE = statEngine();
  const files = readTemplates();
  const ids = new Set<string>();
  for (const f of files) {
    if (ids.has(f.id)) throw new Error(`duplicate template id ${f.id}`);
    ids.add(f.id);
  }
  // keep assets/ (CC0 photos written by scripts/photos-build.mjs)
  for (const e of existsSync(OUT) ? readdirSync(OUT) : []) if (e !== 'assets') rmSync(join(OUT, e), { recursive: true, force: true });
  mkdirSync(join(OUT, 'thumbs'), { recursive: true });
  const cacheDir = join(TOOL, '.cache', 'thumbs');
  mkdirSync(cacheDir, { recursive: true });
  const { page, close } = await openHarness();
  const thumbs = new Map<string, string>();
  try {
    let rendered = 0, maxBytes = 0;
    for (const f of files) {
      const json = JSON.stringify(f);
      const hash = createHash('sha256').update(json).update(ENGINE).digest('hex').slice(0, 16);
      const cached = join(cacheDir, `${f.id}-${hash}.webp`);
      let buf: Buffer;
      if (existsSync(cached)) buf = readFileSync(cached);
      else {
        const r = await page.evaluate((file) => window.__render(file, { long: 400, maxBytes: 20000 }), f);
        buf = Buffer.from(r.webp.split(',')[1]!, 'base64');
        for (const old of readdirSync(cacheDir)) if (old.startsWith(f.id + '-') && old.length === f.id.length + 22) rmSync(join(cacheDir, old));
        writeFileSync(cached, buf);
        rendered++;
      }
      if (buf.length > 20000) console.log(`  ! ${f.id} thumb ${buf.length} bytes > 20 KB`);
      maxBytes = Math.max(maxBytes, buf.length);
      writeFileSync(join(OUT, 'thumbs', `${f.id}.webp`), buf);
      thumbs.set(f.id, 'data:image/webp;base64,' + buf.toString('base64'));
      mkdirSync(join(OUT, f.category), { recursive: true });
      writeFileSync(join(OUT, f.category, `${f.id}.json`), json);
    }
    console.log(`thumbs: ${rendered} rendered, ${files.length - rendered} cached, max ${maxBytes} bytes`);

    const cats: TemplateCategory[] = [];
    for (const c of CATEGORIES) {
      const list = files.filter((f) => f.category === c.id);
      if (!list.length) continue;
      const metas: TemplateMeta[] = list.map((f) => ({
        id: f.id, title: f.title, category: f.category, size: f.size, tags: f.tags, locale: f.locale,
        thumb: `/templates/thumbs/${f.id}.webp`, src: `/templates/${c.id}/${f.id}.json`, fonts: f.fonts, pages: f.pages,
      }));
      writeFileSync(join(OUT, c.id, 'index.json'), JSON.stringify(metas));
      cats.push({ id: c.id, name: c.name, presetId: c.presetId, index: `/templates/${c.id}/index.json`, count: list.length });
    }
    const index: TemplatesIndex = { v: 1, generated: new Date().toISOString().slice(0, 10), total: files.length, categories: cats };
    writeFileSync(join(OUT, 'index.json'), JSON.stringify(index));
    const motion = motionIndex(files);
    writeFileSync(join(OUT, 'motion.json'), JSON.stringify(motion));
    console.log(`index: ${files.length} templates in ${cats.length} categories, ${Object.keys(motion.ids).length} animated`);

    if (!noSheets) {
      const review = join(TOOL, '.cache', 'sheets');
      mkdirSync(review, { recursive: true });
      mkdirSync(SHOTS, { recursive: true });
      const item = (f: TemplateFile) => ({ title: `${f.id}`, img: thumbs.get(f.id)!, w: f.size.w, h: f.size.h });
      for (const c of CATEGORIES) {
        const list = files.filter((f) => f.category === c.id);
        if (!list.length) continue;
        const png = await page.evaluate(([items, title]) => window.__sheet(items, { title, cols: 4, cell: 300 }), [list.map(item), `${c.name.en} (${list.length})`] as const);
        writeFileSync(join(review, `${c.id}.png`), Buffer.from(png.split(',')[1]!, 'base64'));
      }
      for (const g of SHEET_GROUPS) {
        const list = files.filter((f) => g.cats.includes(f.category));
        if (!list.length) continue;
        const cols = list[0]!.size.w / list[0]!.size.h > 1.6 ? 5 : 8;
        const png = await page.evaluate(([items, title, cols]) => window.__sheet(items, { title, cols, cell: cols === 5 ? 230 : 150 }), [list.map(item), `${g.title} (${list.length})`, cols] as const);
        writeFileSync(join(SHOTS, g.file), Buffer.from(png.split(',')[1]!, 'base64'));
      }
      console.log(`contact sheets -> ${SHOTS} and ${review}`);
    }
  } finally {
    await close();
  }
}

/** Engine source fingerprint so cached thumbs are re-rendered when the engine changes. */
function statEngine(): string {
  const dir = join(TOOL, '..', '..', 'packages', 'engine', 'src');
  const h = createHash('sha256');
  const walk = (d: string) => {
    for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (e.isDirectory()) walk(join(d, e.name));
      else h.update(readFileSync(join(d, e.name)));
    }
  };
  walk(dir);
  return h.digest('hex');
}
