/**
 * Compact search index for /templates/search/ (fetched lazily by /site-js/search.js; SFSearch.unpack() expands it).
 * { v: 2, c: [[catId, name]], o: [[topicId, name]], t: [[id, title, catIndex, w, h, pages, "topic indexes", "tags"], ...] }
 * ~26 B gz per template (1,140 -> 29 KB gz; 5,000 -> ~125 KB gz). Bangla words are covered by the synonym map in search-core.js.
 */
import { ALL_CATEGORIES, TOPICS } from '@art/schema';
import { allTemplates } from '../../lib/gallery';
import { topicsOf } from '../../lib/topics';

export const GET = () => {
  const c = ALL_CATEGORIES.map((x) => [x.id, x.name.en]);
  const o = TOPICS.map((x) => [x.id, x.name]);
  const ci = new Map(c.map(([id], i) => [id, i]));
  const oi = new Map(o.map(([id], i) => [id, i]));
  const t = allTemplates().map((m) => [
    m.id, m.title.en, ci.get(m.category) ?? m.category, m.size.w, m.size.h, m.pages,
    topicsOf(m).map((x) => oi.get(x)).join(' '),
    slimTags(m.tags, `${m.title.en} ${c[ci.get(m.category) ?? -1]?.[1] ?? ''}`),
  ]);
  return new Response(JSON.stringify({ v: 2, c, o, t }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};

/** Unique tag words not already in the title/category (those are searched anyway), max 8 words. Keeps the index small at 5,000+ templates. */
function slimTags(tags: string[], known: string): string {
  const seen = new Set(known.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
  const out: string[] = [];
  for (const tag of tags) {
    if (tag.startsWith('topic:') || /[\u0980-\u09FF]/.test(tag)) continue;
    for (const w of tag.toLowerCase().split(/[^a-z0-9]+/)) {
      if (w.length < 2 || seen.has(w)) continue;
      seen.add(w); out.push(w);
      if (out.length >= 8) return out.join(' ');
    }
  }
  return out.join(' ');
}
