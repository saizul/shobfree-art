/**
 * Content adapter: uses the lazy loaders from @art/assets-client (WP3/4/5) when they are exported,
 * otherwise the tiny local fixtures. `?fixtures=1` forces fixtures.
 * Expected loader names (from the WP3/4 brief): loadFontsManifest, loadFont, loadIconsIndex,
 * loadIcon, searchIcons; templates (WP5, guessed): loadTemplatesIndex, loadTemplateCategory, loadTemplate.
 */
import type { FontsManifest, IconData, TemplateCategory, TemplateFile, TemplateMeta } from '@art/schema';
import { FONTS_FIXTURE } from '../fixtures/fonts';
import { fixtureIcon, ICON_CATEGORIES, ICON_ENTRIES } from '../fixtures/icons';
import { fixtureTemplate, TEMPLATE_CATEGORIES, TEMPLATE_METAS } from '../fixtures/templates';
import { registerFamilies } from './fonts';

type Client = Record<string, any>;
let clientP: Promise<Client> | null = null;
const forceFixtures = () => typeof location !== 'undefined' && new URLSearchParams(location.search).has('fixtures');

function client(): Promise<Client> {
  if (!clientP) clientP = forceFixtures() ? Promise.resolve({}) : import('@art/assets-client').then((m) => m as Client, () => ({}));
  return clientP;
}
async function call<T>(name: string, args: unknown[], fallback: () => T | Promise<T>): Promise<T> {
  const c = await client();
  if (typeof c[name] === 'function') {
    try { return await c[name](...args); } catch (e) { console.warn(`[ui] ${name} failed, using fixture`, e); }
  }
  return fallback();
}

let manifestP: Promise<FontsManifest> | null = null;
export function fontsManifest(): Promise<FontsManifest> {
  if (!manifestP) manifestP = call<FontsManifest>('loadFontsManifest', [], () => FONTS_FIXTURE).then((m) => { registerFamilies(m.families); return m; });
  return manifestP;
}

export async function loadFont(id: string, weight: number, italic: boolean, sample: string): Promise<void> {
  await fontsManifest();
  await call('loadFont', [id, weight, italic, sample], () => undefined);
}

export async function loadIcon(ref: string): Promise<IconData> {
  if (ref.startsWith('fx:')) {
    const d = fixtureIcon(ref);
    if (d) return d;
  }
  return call<IconData>('loadIcon', [ref], () => {
    const d = fixtureIcon(ref);
    if (!d) throw new Error('icon not found ' + ref);
    return d;
  });
}

export interface IconCategory { id: string; name: { en: string; bn: string } }
export async function iconCategories(): Promise<IconCategory[]> {
  return call('loadIconsIndex', [], () => ({ categories: ICON_CATEGORIES })).then((ix: any) => ix?.categories ?? ICON_CATEGORIES);
}

/** Returns "set:name" refs. */
export async function searchIcons(q: string, o: { category?: string; limit?: number } = {}): Promise<string[]> {
  const limit = o.limit ?? 600;
  const fx = () => {
    const ql = q.trim().toLowerCase();
    return ICON_ENTRIES.filter((e) => (!o.category || e[3] === o.category) && (!ql || e[0].includes(ql) || e[2].toLowerCase().includes(ql))).slice(0, limit).map((e) => e[0]);
  };
  const r = await call<any>('searchIcons', [q, { limit, category: o.category }], fx);
  if (!Array.isArray(r)) return fx();
  return r.map((x: any) => (typeof x === 'string' ? x : Array.isArray(x) ? x[0] : x.ref ?? x.id)).filter(Boolean);
}

export async function templateCategories(): Promise<TemplateCategory[]> {
  return call('loadTemplatesIndex', [], () => ({ categories: TEMPLATE_CATEGORIES })).then((ix: any) => ix?.categories ?? TEMPLATE_CATEGORIES);
}
export async function templatesIn(cat: TemplateCategory | null): Promise<TemplateMeta[]> {
  const fx = () => TEMPLATE_METAS.filter((m) => !cat || m.category === cat.id);
  if (!cat) {
    const cats = await templateCategories();
    if (cats === TEMPLATE_CATEGORIES) return fx();
    const all = await Promise.all(cats.map((c) => templatesIn(c)));
    return all.flat();
  }
  if (cat.index === 'fixture') return fx();
  return call<TemplateMeta[]>('loadTemplateCategory', [cat], fx);
}
export async function loadTemplate(meta: TemplateMeta): Promise<TemplateFile> {
  if (meta.src.startsWith('fixture:')) return fixtureTemplate(meta.id)!;
  return call<TemplateFile>('loadTemplate', [meta], async () => (await fetch(meta.src)).json());
}

/** Never-empty template search (assets-client worker); fixtures: plain filter with a popular fallback. */
export async function findTemplates(q: string, o: { category?: string; limit?: number } = {}): Promise<{ items: TemplateMeta[]; note: string; tier: string }> {
  const c = await client();
  if (typeof c.findTemplates === 'function') {
    try { return await c.findTemplates(q, o); } catch (e) { console.warn('[ui] findTemplates failed', e); }
  }
  const all = TEMPLATE_METAS.filter((m) => !o.category || m.category === o.category);
  const ql = q.trim().toLowerCase();
  const hit = all.filter((m) => m.title.en.toLowerCase().includes(ql) || m.tags.some((x) => x.includes(ql)));
  return hit.length ? { items: hit, note: '', tier: 'exact' } : { items: all, note: `No match for “${q.trim()}”. Here are popular templates.`, tier: 'popular' };
}
