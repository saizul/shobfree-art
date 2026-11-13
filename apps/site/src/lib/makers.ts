/**
 * Maker landing pages that are live: a page is built (and listed in menus, footer and sitemap) once the gallery has
 * templates for it — its own category, or one of its `strip` fallbacks (WP20: new pages for wave-5 categories appear
 * automatically when those templates land). Older makers have always had templates.
 */
import { MAKERS, type Maker } from '../data/makers';
import { listingFor, type Listing } from './gallery';

/** First gallery listing with templates for this maker's template strip. */
export function makerListing(m: Maker): Listing | undefined {
  for (const key of m.strip ?? [m.cat]) {
    const l = listingFor(key);
    if (l && l.items.length) return l;
  }
  return undefined;
}

let live: Maker[] | null = null;
/** Makers whose page is built (pages without any template stay unbuilt, like empty categories). */
export function liveMakers(): Maker[] {
  return (live ??= MAKERS.filter((m) => !m.strip || !!makerListing(m)));
}
