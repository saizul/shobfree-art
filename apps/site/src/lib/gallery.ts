/**
 * Build-time model of the templates gallery: every listing (all templates + one per category),
 * its pages and URLs. Reads `/templates/index.json` + category chunks via lib/data (Node only).
 */
import { ALL_CATEGORIES, categoryById, type TemplateCategory, type TemplateMeta } from '@art/schema';
import { templatesFor, templatesIndex } from './data';
import { interleave, pageCount } from './paging';

export interface Listing {
  /** '' for all templates, else the category id */
  cat: string;
  /** English path of page 1, e.g. '/templates/' or '/templates/eid/' */
  base: string;
  items: TemplateMeta[];
  pages: number;
  category?: TemplateCategory;
}

let cache: { listings: Listing[]; categories: TemplateCategory[] } | null = null;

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
  const all = interleave(byCat);
  const listings: Listing[] = [
    { cat: '', base: '/templates/', items: all, pages: pageCount(all.length) },
    ...categories.map((c, i) => ({ cat: c.id, base: `/templates/${c.id}/`, items: byCat[i]!, pages: pageCount(byCat[i]!.length), category: c })),
  ];
  cache = { listings, categories };
  return cache;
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
