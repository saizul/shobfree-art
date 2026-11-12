/**
 * Build-time model of the templates gallery: every listing (all templates + one per category),
 * its pages and URLs. Reads `/templates/index.json` + category chunks via lib/data (Node only).
 */
import { ALL_CATEGORIES, TOPICS, categoryById, groupOfCategory, type TaxTopic, type TemplateCategory, type TemplateMeta } from '@art/schema';
import { publicFileExists, templatesFor, templatesIndex } from './data';
import { englishFirst, interleave, pageCount } from './paging';

/** Template with Bangla copy (bn or bilingual). */
export const isBangla = (m: TemplateMeta) => m.locale !== 'en';
import { topicsOf } from './topics';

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
    items: englishFirst(interleave(byCat.map((list) => list.filter((m) => topicsOf(m).includes(topic.id)))), isBangla),
  })).filter((x) => x.items.length > 0);
  const listings: Listing[] = [
    { cat: '', base: '/templates/', items: all, pages: pageCount(all.length) },
    ...categories.map((c, i) => ({ cat: c.id, base: `/templates/${c.id}/`, items: byCat[i]!, pages: pageCount(byCat[i]!.length), category: c })),
    ...topicLists.map((x) => ({ cat: `topic:${x.topic.id}`, base: `/templates/topic/${x.topic.id}/`, items: x.items, pages: pageCount(x.items.length), topic: x.topic })),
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
 * Deterministic (ties keep gallery order).
 */
export function relatedTo(m: TemplateMeta, n = 20): TemplateMeta[] {
  const all = allTemplates();
  const mine = new Set(topicsOf(m));
  const group = groupOfCategory(m.category)?.id;
  const scored: { t: TemplateMeta; s: number; i: number }[] = [];
  all.forEach((t, i) => {
    if (t.id === m.id) return;
    const shared = topicsOf(t).filter((x) => mine.has(x)).length;
    const same = t.category === m.category;
    let s = 0;
    if (same && shared) s = 100 + shared * 10;
    else if (same) s = 80;
    else if (shared) s = 40 + shared * 10;
    else if (group && groupOfCategory(t.category)?.id === group) s = 5;
    if (s) scored.push({ t, s, i });
  });
  scored.sort((a, b) => b.s - a.s || a.i - b.i);
  return scored.slice(0, n).map((x) => x.t);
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
