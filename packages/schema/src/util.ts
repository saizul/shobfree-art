import { SCHEMA_VERSION, type DesignDoc, type Obj, type Page } from './doc';
import { presetById } from './presets';

/** Short random id (url-safe). Uses crypto when available. */
export function uid(len = 12): string {
  const a = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = new Uint8Array(len);
  globalThis.crypto.getRandomValues(bytes);
  let s = '';
  for (const b of bytes) s += a[b % a.length];
  return s;
}

export function newPage(): Page {
  return { id: uid(), bg: { t: 'solid', c: '#ffffff' }, objects: [] };
}

export function newDoc(o: { w?: number; h?: number; presetId?: string; name?: string } = {}): DesignDoc {
  const p = o.presetId ? presetById(o.presetId) : undefined;
  const now = Date.now();
  return {
    v: SCHEMA_VERSION,
    id: uid(),
    name: o.name ?? 'Untitled design',
    createdAt: now,
    updatedAt: now,
    size: p ? { w: p.w, h: p.h, unit: p.unit, dpi: p.dpi, presetId: p.id } : { w: o.w ?? 1080, h: o.h ?? 1080, unit: 'px', dpi: 96 },
    pages: [newPage()],
    assets: {},
  };
}

export function clone<T>(v: T): T {
  return structuredClone(v);
}

/** Depth-first walk over objects (including group children). */
export function* walk(objs: Obj[]): Generator<Obj> {
  for (const o of objs) {
    yield o;
    if (o.type === 'group') yield* walk(o.children);
  }
}

/** All font family ids a doc uses (for preloading / QA). */
export function fontsUsed(doc: DesignDoc): string[] {
  const s = new Set<string>();
  for (const p of doc.pages)
    for (const o of walk(p.objects))
      if (o.type === 'text') {
        s.add(o.font);
        for (const r of o.runs) if (r.font) s.add(r.font);
      }
  return [...s];
}

export function iconsUsed(doc: DesignDoc): string[] {
  const s = new Set<string>();
  for (const p of doc.pages) for (const o of walk(p.objects)) if (o.type === 'icon') s.add(o.icon);
  return [...s];
}

/** Plain text of a text object. */
export const textOf = (o: { runs: { text: string }[] }) => o.runs.map((r) => r.text).join('');

/** True if a string contains Bengali script characters. */
export const hasBangla = (s: string) => /[ঀ-৿]/.test(s);
