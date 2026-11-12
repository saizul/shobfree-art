/**
 * Template search worker (WP14). Loads every category index once (lazily, on the first search), builds the
 * matcher index, then answers searches off the main thread.
 * Protocol: postMessage({ id, base, q, category?, limit?, offset? }) -> { id, items, tier, terms, note, total } | { id, error }
 */
import type { TemplateMeta, TemplatesIndex } from '@art/schema';
import { buildTemplateIndex, searchTemplateIndex, type TemplateSearchIndex } from './search-templates';

let ixP: Promise<TemplateSearchIndex<TemplateMeta>> | null = null;

async function getJson<T>(url: string): Promise<T> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return (await r.json()) as T;
}

function load(base: string) {
  return (ixP ??= (async () => {
    const ix = await getJson<TemplatesIndex>(base + '/templates/index.json');
    const lists = await Promise.all(ix.categories.map((c) => getJson<TemplateMeta[]>(base + c.index).catch(() => [] as TemplateMeta[])));
    return buildTemplateIndex(lists.flat());
  })().catch((e) => { ixP = null; throw e; }));
}

self.onmessage = async (ev: MessageEvent<{ id: number; base: string; q: string; category?: string; limit?: number; offset?: number }>) => {
  const { id, base, q, ...o } = ev.data;
  try {
    const ix = await load(base);
    const r = searchTemplateIndex(ix, q, o);
    (self as unknown as Worker).postMessage({ id, items: r.items, tier: r.tier, terms: r.terms, note: r.note, total: r.total });
  } catch (e) {
    (self as unknown as Worker).postMessage({ id, error: e instanceof Error ? e.message : String(e) });
  }
};
