/**
 * Build-time model of the templates gallery: every listing (all templates + one per category),
 * its pages and URLs. Reads `/templates/index.json` + category chunks via lib/data (Node only).
 */
import { ALL_CATEGORIES, TOPICS, categoryById, groupOfCategory, type TaxTopic, type TemplateCategory, type TemplateMeta } from '@art/schema';
import { clipIds, motionIds, publicFileExists, templatesFor, templatesIndex } from './data';
import { englishFirst, interleave, pageCount } from './paging';

/** Template with Bangla copy (bn or bilingual). */
export const isBangla = (m: TemplateMeta) => m.locale !== 'en';
import { topicsOf } from './topics';

/** Listing key + URL of the "animated templates" listing (every template whose doc moves, WP20). */
export const ANIMATED = 'animated';
export const ANIMATED_BASE = '/templates/animated/';
/** Template has motion (animations or page transitions): card badge, Play preview, /templates/animated/. */
export const isAnimated = (m: Pick<TemplateMeta, 'id'>) => motionIds().has(m.id);
/**
 * URL of the template's hover-preview clip (animated WebP, WP22) or undefined. `?v=<hash>` changes with the clip,
 * so the long-cached static file is never stale. Cards put it in `data-clip`; /site-js/hover.js plays it.
 */
export const clipUrl = (m: Pick<TemplateMeta, 'id'>): string | undefined => {
  const h = isAnimated(m) ? clipIds().get(m.id) : undefined;
  return h ? `/templates/clips/${m.id}.webp?v=${h}` : undefined;
};
/** Total animation length in ms (0 for static templates). */
export const motionMs = (m: Pick<TemplateMeta, 'id'>) => motionIds().get(m.id) ?? 0;

/** topicsOf() memoised per template object (gallery building calls it for every template many times). */
const topicMemo = new WeakMap<TemplateMeta, string[]>();
export function topicsFor(m: TemplateMeta): string[] {
  let t = topicMemo.get(m);
  if (!t) topicMemo.set(m, (t = topicsOf(m)));
  return t;
}

export interface Listing {
  /** '' for all templates, else the category id */
  cat: string;
  /** English path of page 1, e.g. '/templates/' or '/templates/eid/' */
  base: string;
  items: TemplateMeta[];
  pages: number;
  category?: TemplateCategory;
  topic?: TaxTopic;
}

let cache: { listings: Listing[]; categories: TemplateCategory[]; topics: { topic: TaxTopic; count: number }[] } | null = null;

function build() {
  if (cache) return cache;
  const idx = templatesIndex();
  // Order and names come from the taxonomy (single source of truth); only categories with ≥ 1 template get a page.
  // Index categories missing from the taxonomy (should not happen) are kept at the end.
  const fromIdx = new Map((idx?.categories ?? []).filter((c) => c.count > 0).map((c) => [c.id, c]));
  const categories: TemplateCategory[] = [
    ...ALL_CATEGORIES.filter((t) => fromIdx.has(t.id)).map((t) => ({ ...fromIdx.get(t.id)!, name: t.name })),
    ...[...fromIdx.values()].filter((c) => !categoryById(c.id)),
  ];
  const byCat = categories.map((c) => templatesFor(c.id, 10_000));
  // English site: mixed listings lead with English templates (≤ 20 % Bangla in every prefix while English remain).
  const all = englishFirst(interleave(byCat), isBangla);
  // Topic listings: every topic with >= 1 template, formats mixed (round-robin over categories).
  const topicLists = TOPICS.map((topic) => ({
    topic,
    items: englishFirst(interleave(byCat.map((list) => list.filter((m) => topicsFor(m).includes(topic.id)))), isBangla),
  })).filter((x) => x.items.length > 0);
  // Animated listing: every template with motion, formats mixed, English first (WP20).
  const animated = englishFirst(interleave(byCat.map((list) => list.filter(isAnimated))), isBangla);
  const listings: Listing[] = [
    { cat: '', base: '/templates/', items: all, pages: pageCount(all.length) },
    ...categories.map((c, i) => ({ cat: c.id, base: `/templates/${c.id}/`, items: byCat[i]!, pages: pageCount(byCat[i]!.length), category: c })),
    ...topicLists.map((x) => ({ cat: `topic:${x.topic.id}`, base: `/templates/topic/${x.topic.id}/`, items: x.items, pages: pageCount(x.items.length), topic: x.topic })),
    ...(animated.length ? [{ cat: ANIMATED, base: ANIMATED_BASE, items: animated, pages: pageCount(animated.length) }] : []),
  ];
  cache = { listings, categories, topics: topicLists.map((x) => ({ topic: x.topic, count: x.items.length })) };
  return cache;
}

/** Topics that have at least one template, taxonomy order, with counts. */
export const liveTopics = () => build().topics.map((x) => ({ ...x.topic, count: x.count }));
export const topicListing = (id: string) => listingFor(`topic:${id}`);

const byId = new Map<string, TemplateMeta>();
export function templateById(id: string): TemplateMeta | undefined {
  if (!byId.size) for (const m of allTemplates()) byId.set(m.id, m);
  return byId.get(id);
}

/** Page thumbnails of a multi-page template, when generated (tools/seo/page-thumbs.mjs): page 1 is the normal thumb. */
export function pageThumbs(m: TemplateMeta): string[] {
  const out = [m.thumb];
  for (let p = 2; p <= m.pages; p++) {
    const u = `/templates/pages/${m.id}-p${p}.webp`;
    if (!publicFileExists(u)) return [m.thumb];
    out.push(u);
  }
  return out;
}

/**
 * 20 related templates: same category + shared topics first, then same topic, then same group of formats.
 * Deterministic (ties keep gallery order). Uses per-category / per-topic buckets, so building every preview page
 * stays ~linear in the catalogue size (the old version scored all templates for each one: quadratic at 10,000).
 */
export function relatedTo(m: TemplateMeta, n = 20): TemplateMeta[] {
  const ix = relIndex();
  const mine = topicsFor(m);
  const mineSet = new Set(mine);
  const group = groupOfCategory(m.category)?.id;
  const score = new Map<number, number>();
  const consider = (i: number) => {
    const t = ix.all[i]!;
    if (t.id === m.id || score.has(i)) return;
    const shared = topicsFor(t).filter((x) => mineSet.has(x)).length;
    const same = t.category === m.category;
    const s = same && shared ? 100 + shared * 10 : same ? 80 : shared ? 40 + shared * 10 : group && ix.group[i] === group ? 5 : 0;
    if (s) score.set(i, s);
  };
  // same category: every candidate; shared topics: enough to fill n after better tiers; group: first few only
  for (const i of ix.byCat.get(m.category) ?? []) consider(i);
  const need = () => [...score.values()].filter((s) => s >= 40).length < n;
  for (const tp of mine) if (need()) for (const i of ix.byTopic.get(tp) ?? []) consider(i);
  if ([...score.values()].length < n && group) for (const i of ix.byGroup.get(group) ?? []) { consider(i); if (score.size >= n * 3) break; }
  return [...score.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, n).map(([i]) => ix.all[i]!);
}

let rel: { all: TemplateMeta[]; group: (string | undefined)[]; byCat: Map<string, number[]>; byTopic: Map<string, number[]>; byGroup: Map<string, number[]> } | null = null;
function relIndex() {
  if (rel) return rel;
  const all = allTemplates();
  const byCat = new Map<string, number[]>(), byTopic = new Map<string, number[]>(), byGroup = new Map<string, number[]>();
  const push = (m: Map<string, number[]>, k: string, i: number) => { let a = m.get(k); if (!a) m.set(k, (a = [])); a.push(i); };
  const group = all.map((t, i) => {
    push(byCat, t.category, i);
    for (const tp of topicsFor(t)) push(byTopic, tp, i);
    const g = groupOfCategory(t.category)?.id;
    if (g) push(byGroup, g, i);
    return g;
  });
  return (rel = { all, group, byCat, byTopic, byGroup });
}

export const galleryCategories = () => build().categories;
export const allListings = () => build().listings;
export const listingFor = (cat: string) => build().listings.find((l) => l.cat === cat);
export const allTemplates = () => build().listings[0]!.items;

/** Every gallery URL (English paths), page 1 first then /page/N/. */
export function galleryPaths(): string[] {
  return allListings().flatMap((l) => Array.from({ length: l.pages }, (_, i) => (i === 0 ? l.base : `${l.base}page/${i + 1}/`)));
}

/** Static paths for `[n].astro` page routes (2..N). */
export function pagedParams(cat: string) {
  const l = listingFor(cat);
  if (!l) return [];
  return Array.from({ length: Math.max(0, l.pages - 1) }, (_, i) => ({ params: { n: String(i + 2) } }));
}
