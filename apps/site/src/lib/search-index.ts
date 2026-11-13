/**
 * Template search index in two shards (WP20, scales to 10,000+ templates; check.mjs keeps shard 1 ≤ 150 KB gz):
 *   /site-data/templates.json       first payload, fetched as soon as search is used
 *     { v: 3, n: totalRows, c: [[catId, name]], o: [[topicId, name]], s: [[w, h]],
 *       t: [[id, title, catIndex, sizeIndex, pages, "topic indexes", flags?], ...] }        flags: 1 = animated
 *     t = the first FIRST_ROWS rows in gallery order (every format interleaved, English first), so results and the
 *     "never empty" fallbacks work at once.
 *   /site-data/templates-more.json  fetched right after: { v: 3, n: totalRows, t: [rows after the first shard], g: ["tag words" per row, all rows] }
 * ~17 B gz per row in shard 1 (ids + titles dominate), tags ~9 B gz per row. Ids double as thumbnail names
 * (/templates/thumbs/<id>.webp). Bangla words are covered by the synonym map in /site-js/search-core.js.
 */
import { ALL_CATEGORIES, TOPICS, type TemplateMeta } from '@art/schema';
import { allTemplates, isAnimated, topicsFor } from './gallery';

export const FLAG_ANIMATED = 1;
/** Rows in the first shard: 6,000 × ~17 B ≈ 105 KB gz (+ tables), under the 150 KB budget with room to spare. */
export const FIRST_ROWS = 6000;

let cache: { main: object; more: object } | null = null;

export function searchShards(first = FIRST_ROWS): { main: object; more: object } {
  if (cache && first === FIRST_ROWS) return cache;
  const c = ALL_CATEGORIES.map((x) => [x.id, x.name.en]);
  const o = TOPICS.map((x) => [x.id, x.name]);
  const ci = new Map(c.map(([id], i) => [id, i]));
  const oi = new Map(o.map(([id], i) => [id, i]));
  const sizes: [number, number][] = [];
  const si = new Map<string, number>();
  const sizeIdx = (m: TemplateMeta) => {
    const k = `${m.size.w}x${m.size.h}`;
    let i = si.get(k);
    if (i === undefined) { si.set(k, (i = sizes.length)); sizes.push([m.size.w, m.size.h]); }
    return i;
  };
  const all = allTemplates();
  const rows = all.map((m) => {
    const row: (string | number)[] = [m.id, m.title.en, ci.get(m.category) ?? m.category, sizeIdx(m), m.pages, topicsFor(m).map((x) => oi.get(x)).join(' ')];
    if (isAnimated(m)) row.push(FLAG_ANIMATED);
    return row;
  });
  const g = all.map((m) => slimTags(m.tags, `${m.title.en} ${c[ci.get(m.category) ?? -1]?.[1] ?? ''}`));
  const out = { main: { v: 3, n: rows.length, c, o, s: sizes, t: rows.slice(0, first) }, more: { v: 3, n: rows.length, t: rows.slice(first), g } };
  if (first === FIRST_ROWS) cache = out;
  return out;
}

/** Unique tag words not already in the title/category (those are searched anyway), max 8 words. */
export function slimTags(tags: string[], known: string): string {
  const seen = new Set(known.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
  const out: string[] = [];
  for (const tag of tags) {
    if (tag.startsWith('topic:') || /[ঀ-৿]/.test(tag)) continue;
    for (const w of tag.toLowerCase().split(/[^a-z0-9]+/)) {
      if (w.length < 2 || seen.has(w)) continue;
      seen.add(w); out.push(w);
      if (out.length >= 8) return out.join(' ');
    }
  }
  return out.join(' ');
}
