/**
 * Template search that never comes back empty (WP14; shared with the site, WP15).
 *
 * Tiers, first non-empty wins:
 *  1. exact / prefix  — every query word equals or prefixes a token of the title (en + bn), tags, category
 *                       (id + names) or topic (`topic:<id>` tags + topic names); a single letter works ("a").
 *  2. fuzzy           — typos: Damerau-Levenshtein ≤ 1 (≤ 2 for 6+ letters), or the word is an in-order
 *                       subsequence of a token with the same first letter ("biday" → birthday).
 *  3. synonyms        — built-in synonym table (cv → resume, bday → birthday, জন্মদিন → birthday, …).
 *  4. related         — nearest categories/topics by character-trigram similarity.
 *  5. popular         — "Popular templates" (popularity, else one per category round-robin) with a note.
 *
 * Pure and DOM-free: build the index once (`buildTemplateIndex`, ~O(tokens)), search many times. Runs in a Web
 * Worker in the editor (templates-search.worker.ts) and at build time / in the browser on the site.
 */
import { TAXONOMY, TOPICS } from '@art/schema';

/** The fields the matcher needs (TemplateMeta satisfies it). */
export interface SearchableTemplate {
  id: string;
  title: { en: string; bn?: string };
  tags: string[];
  category: string;
  popular?: number;
}

export type MatchTier = 'exact' | 'fuzzy' | 'synonym' | 'related' | 'popular';
export interface TemplateMatch<T> {
  items: T[];
  tier: MatchTier;
  /** Terms actually used (corrected word, synonym, related category/topic names). */
  terms: string[];
  /** Short English note for the UI ('' for exact matches). */
  note: string;
  total: number;
}

export interface TemplateSearchIndex<T extends SearchableTemplate> {
  docs: T[];
  /** token → doc indexes */
  post: Map<string, number[]>;
  /** sorted vocabulary (prefix search by binary search) */
  vocab: string[];
  /** per doc: token → weight (category 3.5, title 3, tag/topic 2) */
  weights: Map<string, number>[];
  /** category id / topic id → display name, for "related" */
  groups: { key: string; name: string; tris: Set<string>; docs: number[] }[];
  popular: number[];
}

export const SYNONYMS: Record<string, string[]> = {
  cv: ['resume'], 'curriculum vitae': ['resume'], biodata: ['resume'], job: ['resume', 'business'],
  bday: ['birthday'], 'b-day': ['birthday'], hbd: ['birthday'], 'জন্মদিন': ['birthday'],
  marriage: ['wedding'], shaadi: ['wedding'], biye: ['wedding'], 'বিয়ে': ['wedding'], engagement: ['wedding', 'invitation'],
  invite: ['invitation'], party: ['invitation', 'celebration'], card: ['greeting-card', 'business-card', 'invitation'],
  eid: ['eid', 'ramadan'], 'ঈদ': ['eid'], ramzan: ['ramadan'], iftar: ['ramadan'], 'রমজান': ['ramadan'],
  boishakh: ['pohela-boishakh'], baishakh: ['pohela-boishakh'], 'বৈশাখ': ['pohela-boishakh'], bengali: ['bangla'], bangladesh: ['victory-day', 'independence-day'],
  puja: ['durga-puja'], 'পূজা': ['durga-puja'], xmas: ['christmas'], 'new year': ['new-year'],
  sale: ['sale', 'coupon', 'discount'], offer: ['sale', 'coupon'], discount: ['sale', 'coupon'], deal: ['sale'], promo: ['sale', 'coupon', 'marketing'],
  ad: ['sale', 'flyer', 'poster', 'marketing'], advert: ['flyer', 'poster'], leaflet: ['flyer', 'brochure'], pamphlet: ['brochure', 'flyer'],
  restaurant: ['menu', 'food'], cafe: ['menu', 'food'], food: ['menu', 'food'], 'খাবার': ['food', 'menu'],
  bill: ['invoice'], receipt: ['invoice'], quotation: ['invoice'], letter: ['letterhead'],
  insta: ['instagram-post'], ig: ['instagram-post'], fb: ['facebook-post', 'facebook-cover'], yt: ['youtube-thumbnail', 'youtube-banner'], tweet: ['x-post'], twitter: ['x-post', 'x-header'],
  thumbnail: ['youtube-thumbnail'], cover: ['facebook-cover', 'book-cover', 'report-cover'], slides: ['presentation'], ppt: ['presentation'], deck: ['presentation'],
  rip: ['condolence'], death: ['condolence'], funeral: ['condolence'], sympathy: ['condolence'], 'শোক': ['condolence'],
  mom: ['mothers-day'], mother: ['mothers-day'], love: ['anniversary', 'wedding', 'love'], valentine: ['love', 'anniversary'],
  school: ['education', 'worksheet', 'certificate'], class: ['education'], course: ['education'], award: ['certificate'], diploma: ['certificate'],
  logo: ['logo'], brand: ['logo', 'business-card'], ticket: ['event-ticket'], event: ['event-ticket', 'invitation', 'poster'],
  quote: ['quote'], quotes: ['quote'], motivation: ['quote', 'motivation'], meme: ['meme', 'humor'], funny: ['meme', 'humor'],
  schedule: ['calendar', 'planner'], todo: ['planner'], notice: ['notice', 'announcement'], news: ['newsletter', 'news'],
  shirt: ['tshirt'], 't-shirt': ['tshirt'], tee: ['tshirt'], label: ['label'], sticker: ['label', 'gif-sticker'],
  // animated templates (WP20): wave-5 templates are tagged "animated"; the categories cover older ones
  animated: ['animated', 'video', 'reel', 'animated-post'], animation: ['animated', 'video', 'reel', 'animated-post'],
  motion: ['animated', 'video'], moving: ['animated', 'video'], gif: ['gif-sticker', 'animated'], video: ['video', 'reel', 'animated'],
  reel: ['reel', 'animated'], reels: ['reel', 'animated'], tiktok: ['reel', 'animated'], shorts: ['reel', 'animated'],
};

/** Query words that ask for moving templates (WP20). */
export const MOTION_INTENT = new Set(['animated', 'animation', 'motion', 'moving', 'gif', 'video', 'reel', 'reels', 'tiktok', 'shorts']);

const STOP = new Set(['the', 'and', 'for', 'of', 'a', 'an', 'to', 'in', 'with', 'my', 'your', 'template', 'templates', 'design', 'designs']);

export const normQ = (s: string) => s.normalize('NFC').toLowerCase().replace(/[“”"'’]/g, '').trim();
/** Splits into word tokens (Latin, digits and Bangla letters incl. marks). */
export function tokenize(s: string): string[] {
  return normQ(s).split(/[^a-z0-9ঀ-৿‌‍]+/).filter(Boolean);
}

function trigrams(s: string): Set<string> {
  const t = new Set<string>();
  const w = ` ${normQ(s)} `;
  for (let i = 0; i < w.length - 2; i++) t.add(w.slice(i, i + 3));
  return t;
}
function dice(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let n = 0;
  for (const x of a) if (b.has(x)) n++;
  return (2 * n) / (a.size + b.size);
}

/** Optimal string alignment (Damerau-Levenshtein, adjacent swaps), early exit above `max`. */
export function editDistance(a: string, b: string, max = 2): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const m = a.length, n = b.length;
  let prev2: number[] = [], prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j]! + 1, cur[j - 1]! + 1, prev[j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2]! + 1);
      cur.push(v);
      if (v < best) best = v;
    }
    if (best > max) return max + 1;
    prev2 = prev;
    prev = cur;
  }
  return prev[n]!;
}

/** `q` appears in order inside `tok`, same first letter, and covers at least half of it. */
export function isSubsequence(q: string, tok: string): boolean {
  if (q.length < 3 || q[0] !== tok[0] || q.length * 2 < tok.length || q.length >= tok.length) return false;
  let i = 0;
  for (const ch of tok) if (ch === q[i]) i++;
  return i === q.length;
}

const CAT_NAMES = new Map<string, { en: string; bn: string }>();
for (const g of TAXONOMY) for (const c of g.categories) CAT_NAMES.set(c.id, c.name);
const TOPIC_NAMES = new Map(TOPICS.map((t) => [t.id, t.name]));

export function buildTemplateIndex<T extends SearchableTemplate>(docs: T[]): TemplateSearchIndex<T> {
  const post = new Map<string, number[]>();
  const weights: Map<string, number>[] = [];
  const groups = new Map<string, { key: string; name: string; tris: Set<string>; docs: number[] }>();
  const addGroup = (key: string, name: string, i: number) => {
    let g = groups.get(key);
    if (!g) groups.set(key, (g = { key, name, tris: trigrams(`${name} ${key.replace(/^topic:/, '').replace(/-/g, ' ')}`), docs: [] }));
    g.docs.push(i);
  };
  docs.forEach((d, i) => {
    const w = new Map<string, number>();
    const put = (s: string, wt: number) => { for (const t of tokenize(s)) if (!((w.get(t) ?? 0) >= wt)) w.set(t, wt); };
    put(d.title.en, 3);
    if (d.title.bn) put(d.title.bn, 3);
    for (const tag of d.tags) {
      if (tag.startsWith('topic:')) {
        const id = tag.slice(6);
        put(id.replace(/-/g, ' '), 2);
        const nm = TOPIC_NAMES.get(id);
        if (nm) { put(nm, 2); addGroup('topic:' + id, nm, i); }
      } else put(tag.replace(/[-_:]/g, ' '), 2);
    }
    // naming a category is the strongest signal ("birthday" → the Birthday category before birthday invitations)
    put(d.category.replace(/-/g, ' '), 3.5);
    const cn = CAT_NAMES.get(d.category);
    if (cn) { put(cn.en, 3.5); put(cn.bn, 3.5); }
    addGroup(d.category, cn?.en ?? d.category.replace(/-/g, ' '), i);
    w.set(d.category, Math.max(w.get(d.category) ?? 0, 3.5)); // whole hyphenated id too ("greeting-card")
    weights.push(w);
    for (const t of w.keys()) { let p = post.get(t); if (!p) post.set(t, (p = [])); p.push(i); }
  });
  const order = docs.map((_, i) => i);
  const hasPop = docs.some((d) => d.popular);
  let popular: number[];
  if (hasPop) popular = order.sort((a, b) => (docs[b]!.popular ?? 0) - (docs[a]!.popular ?? 0));
  else {
    // one per category, round-robin, so "popular" shows variety
    const byCat = new Map<string, number[]>();
    // push (not spread-copy): the copy was quadratic per category at 10,000 templates
    order.forEach((i) => { const c = docs[i]!.category; let l = byCat.get(c); if (!l) byCat.set(c, (l = [])); l.push(i); });
    popular = [];
    const lists = [...byCat.values()];
    for (let k = 0; popular.length < docs.length; k++) for (const l of lists) if (l[k] !== undefined) popular.push(l[k]!);
  }
  return { docs, post, vocab: [...post.keys()].sort(), weights, groups: [...groups.values()], popular };
}

function prefixTokens(vocab: string[], p: string): string[] {
  let lo = 0, hi = vocab.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (vocab[mid]! < p) lo = mid + 1; else hi = mid; }
  const out: string[] = [];
  for (let i = lo; i < vocab.length && vocab[i]!.startsWith(p); i++) out.push(vocab[i]!);
  return out;
}

type Scores = Map<number, number>;
/** Doc scores for one word given matching tokens (score factor per token). */
function scoreTokens<T extends SearchableTemplate>(ix: TemplateSearchIndex<T>, toks: [string, number][]): Scores {
  const s: Scores = new Map();
  for (const [tok, f] of toks) for (const i of ix.post.get(tok) ?? []) {
    const v = (ix.weights[i]!.get(tok) ?? 1) * f;
    if (v > (s.get(i) ?? 0)) s.set(i, v);
  }
  return s;
}
/** AND across words (sum of scores); falls back to OR when `orFallback` and the AND is empty. */
function combine(per: Scores[], orFallback: boolean): Scores {
  if (!per.length) return new Map();
  let and: Scores = new Map(per[0]);
  for (const s of per.slice(1)) { const n: Scores = new Map(); for (const [i, v] of and) { const w = s.get(i); if (w !== undefined) n.set(i, v + w); } and = n; }
  if (and.size || !orFallback) return and;
  const or: Scores = new Map();
  for (const s of per) for (const [i, v] of s) or.set(i, (or.get(i) ?? 0) + v);
  return or;
}

export interface MatchOptions { category?: string; limit?: number; offset?: number }

export function searchTemplateIndex<T extends SearchableTemplate>(ix: TemplateSearchIndex<T>, query: string, o: MatchOptions = {}): TemplateMatch<T> {
  const limit = o.limit ?? 60, offset = o.offset ?? 0;
  const inCat = (i: number) => !o.category || ix.docs[i]!.category === o.category;
  const finish = (s: Scores | number[], tier: MatchTier, terms: string[], note: string): TemplateMatch<T> => {
    const ids = Array.isArray(s) ? s.filter(inCat) : [...s].filter(([i]) => inCat(i)).sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(([i]) => i);
    return { items: ids.slice(offset, offset + limit).map((i) => ix.docs[i]!), tier, terms, note, total: ids.length };
  };
  const nonEmpty = (s: Scores) => [...s.keys()].some(inCat);
  const q = normQ(query);
  let words = tokenize(q);
  if (words.length > 1) { const f = words.filter((w) => !STOP.has(w)); if (f.length) words = f; }
  if (!words.length) return finish(ix.popular, 'popular', [], '');

  // 0. animation intent ("gif", "animation", "reel" …): animated templates first, before look-alikes such as "gift"
  if (words.length === 1 && MOTION_INTENT.has(words[0]!)) {
    const syn = SYNONYMS[words[0]!]!;
    const s = combine(syn.map((x) => scoreTokens(ix, tokenize(x).concat(x).map((t): [string, number] => [t, 1]))), true);
    if (nonEmpty(s)) return finish(s, 'synonym', syn, '');
  }

  // 1. exact / prefix
  const exact = combine(words.map((w) => scoreTokens(ix, [[w, 2], ...prefixTokens(ix.vocab, w).filter((t) => t !== w).map((t): [string, number] => [t, w.length === 1 ? 0.6 : 1.2])])), false);
  if (nonEmpty(exact)) return finish(exact, 'exact', words, '');

  // 2. fuzzy (typos and dropped letters)
  const corrected: string[] = [];
  const fuzzyPer = words.map((w) => {
    const max = w.length >= 6 ? 2 : 1;
    const toks: [string, number][] = [];
    if (w.length >= 3) for (const t of ix.vocab) {
      const d = editDistance(w, t.length > w.length + 2 ? t.slice(0, w.length + 1) : t, max);
      if (d <= max) toks.push([t, d === 0 ? 1 : 0.8 - d * 0.15]);
      else if (isSubsequence(w, t)) toks.push([t, 0.5]);
    }
    if (toks.length) corrected.push(toks.sort((a, b) => b[1] - a[1] || (ix.post.get(b[0])?.length ?? 0) - (ix.post.get(a[0])?.length ?? 0))[0]![0]);
    return scoreTokens(ix, toks);
  });
  const fuzzy = combine(fuzzyPer, true);
  if (nonEmpty(fuzzy)) return finish(fuzzy, 'fuzzy', corrected, `Showing results for “${corrected.join(' ')}”`);

  // 3. synonyms (whole query first, then per word)
  const syn = SYNONYMS[q] ?? words.flatMap((w) => SYNONYMS[w] ?? []);
  if (syn.length) {
    const s = combine(syn.map((x) => scoreTokens(ix, tokenize(x).concat(x).map((t): [string, number] => [t, 1]))), true);
    if (nonEmpty(s)) return finish(s, 'synonym', syn, `Showing ${syn.slice(0, 3).map((x) => `“${x.replace(/-/g, ' ')}”`).join(', ')} templates`);
  }

  // 4. nearest categories / topics
  const qt = trigrams(q);
  const near = ix.groups.map((g) => ({ g, sim: dice(qt, g.tris) })).filter((x) => x.sim >= 0.2 && x.g.docs.some(inCat)).sort((a, b) => b.sim - a.sim).slice(0, 3);
  if (near.length) {
    const s: Scores = new Map();
    near.forEach(({ g, sim }) => g.docs.forEach((i) => s.set(i, Math.max(s.get(i) ?? 0, sim))));
    const names = near.map((x) => x.g.name);
    return finish(s, 'related', names, `No exact match for “${query.trim()}” — showing related: ${names.join(', ')}`);
  }

  // 5. popular
  return finish(ix.popular, 'popular', [], `No match for “${query.trim()}”. Here are popular templates.`);
}

/** One-shot convenience (builds the index each call — prefer buildTemplateIndex + searchTemplateIndex). */
export function matchTemplates<T extends SearchableTemplate>(docs: T[], query: string, o: MatchOptions = {}): TemplateMatch<T> {
  return searchTemplateIndex(buildTemplateIndex(docs), query, o);
}
