/**
 * Icon search (WP3). Runs as a module Web Worker (see icons.ts); the pure functions are also
 * exported so the same code runs inline when Workers are unavailable (tests, old browsers).
 *
 * Protocol: postMessage({ id, type: 'init', urls }) -> { id, ok, total }
 *           postMessage({ id, type: 'search', q, limit, offset, category }) -> { id, hits, total }
 */
import type { IconSearchEntry } from '@art/schema';

export interface IconHit {
  ref: string; // "set:name"
  set: string;
  name: string;
  shard: string; // shard file name under /icons/<set>/
  category: string;
}

export interface SearchOpts {
  limit?: number;
  offset?: number;
  category?: string;
}

export interface SearchIndex {
  entries: IconSearchEntry[];
  /** per entry: name tokens + keyword tokens, lower-cased, NFC */
  nameToks: string[][];
  kwToks: string[][];
}

const norm = (s: string) => s.normalize('NFC').toLowerCase();

export function buildIndex(entries: IconSearchEntry[]): SearchIndex {
  const nameToks: string[][] = [];
  const kwToks: string[][] = [];
  for (const e of entries) {
    const name = e[0].slice(e[0].indexOf(':') + 1);
    nameToks.push(norm(name).split(/[-_]+/).filter(Boolean));
    kwToks.push(e[2] ? norm(e[2]).split(/\s+/).filter(Boolean) : []);
  }
  return { entries, nameToks, kwToks };
}

/** Score one query token against an entry; 0 = no match. */
function tokScore(q: string, name: string[], kw: string[]): number {
  let best = 0;
  for (let i = 0; i < name.length; i++) {
    const t = name[i]!;
    if (t === q) return i === 0 ? 12 : 10;
    if (t.startsWith(q)) best = Math.max(best, i === 0 ? 6 : 5);
    else if (q.length >= 3 && t.includes(q)) best = Math.max(best, 2);
  }
  for (const t of kw) {
    if (t === q) best = Math.max(best, 7);
    else if (t.startsWith(q)) best = Math.max(best, 3);
  }
  return best;
}

export function search(ix: SearchIndex, q: string, o: SearchOpts = {}): { hits: IconHit[]; total: number } {
  const limit = o.limit ?? 60;
  const offset = o.offset ?? 0;
  const qt = norm(q).split(/[\s,]+/).filter(Boolean);
  const scored: { i: number; s: number }[] = [];
  const { entries, nameToks, kwToks } = ix;
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i]!;
    if (o.category && e[3] !== o.category) continue;
    if (!qt.length) {
      scored.push({ i, s: 0 });
      continue;
    }
    let s = 0;
    let ok = true;
    for (const t of qt) {
      const ts = tokScore(t, nameToks[i]!, kwToks[i]!);
      if (!ts) {
        ok = false;
        break;
      }
      s += ts;
    }
    if (!ok) continue;
    // prefer short/base names ("home" over "home-heart-outline")
    s -= nameToks[i]!.length * 0.5;
    scored.push({ i, s });
  }
  if (qt.length) scored.sort((a, b) => b.s - a.s || a.i - b.i);
  const hits = scored.slice(offset, offset + limit).map(({ i }) => {
    const e = entries[i]!;
    const c = e[0].indexOf(':');
    return { ref: e[0], set: e[0].slice(0, c), name: e[0].slice(c + 1), shard: e[1], category: e[3] };
  });
  return { hits, total: scored.length };
}

/* ---------------- worker side ---------------- */
declare const self: any;
declare const WorkerGlobalScope: any;
const isWorker = typeof WorkerGlobalScope !== 'undefined' && typeof self !== 'undefined' && self instanceof WorkerGlobalScope;

if (isWorker) {
  let ix: SearchIndex | null = null;
  let loading: Promise<SearchIndex> | null = null;
  const load = (urls: string[]) =>
    (loading ??= Promise.all(urls.map((u) => fetch(u).then((r) => r.json() as Promise<IconSearchEntry[]>))).then((parts) => {
      ix = buildIndex(parts.flat());
      return ix;
    }));
  self.onmessage = async (ev: MessageEvent) => {
    const m = ev.data as { id: number; type: string; urls?: string[]; q?: string } & SearchOpts;
    try {
      if (m.type === 'init') {
        const x = await load(m.urls ?? []);
        self.postMessage({ id: m.id, ok: true, total: x.entries.length });
      } else if (m.type === 'search') {
        const x = ix ?? (loading ? await loading : null);
        if (!x) throw new Error('search index not initialised');
        self.postMessage({ id: m.id, ...search(x, m.q ?? '', m) });
      }
    } catch (e) {
      self.postMessage({ id: m.id, error: String(e) });
    }
  };
}
