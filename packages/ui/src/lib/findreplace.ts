/** Find & replace across every page's text (inside runs; a match may not span two differently styled runs). Pure. */
import type { Command, DesignDoc, Obj, TextObj } from '@art/schema';

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const findRe = (q: string, matchCase: boolean, whole: boolean) => new RegExp((whole ? '(?<![\\p{L}\\p{N}])' : '') + esc(q.normalize('NFC')) + (whole ? '(?![\\p{L}\\p{N}])' : ''), matchCase ? 'gu' : 'giu');

export interface FindHit { pageId: string; pageIndex: number; id: string; count: number; text: string }

function texts(objs: Obj[], out: TextObj[] = []): TextObj[] {
  for (const o of objs) { if (o.type === 'text') out.push(o); else if (o.type === 'group') texts(o.children, out); }
  return out;
}

export function findAll(doc: DesignDoc, q: string, matchCase = false, whole = false): FindHit[] {
  if (!q) return [];
  const re = findRe(q, matchCase, whole);
  const hits: FindHit[] = [];
  doc.pages.forEach((p, pi) => {
    for (const o of texts(p.objects)) {
      const n = o.runs.reduce((a, r) => a + (r.text.match(re)?.length ?? 0), 0);
      if (n) hits.push({ pageId: p.id, pageIndex: pi, id: o.id, count: n, text: o.runs.map((r) => r.text).join('') });
    }
  });
  return hits;
}

/** One batch command that replaces every match (undoable as one step). */
export function replaceAllCmd(doc: DesignDoc, q: string, rep: string, matchCase = false, whole = false): Command | null {
  if (!q) return null;
  const re = findRe(q, matchCase, whole);
  const cmds: Command[] = [];
  for (const p of doc.pages) {
    const patches: { id: string; patch: Partial<Obj> }[] = [];
    for (const o of texts(p.objects)) {
      let hit = false;
      const runs = o.runs.map((r) => { const t = r.text.replace(re, () => { hit = true; return rep; }); return t === r.text ? r : { ...r, text: t }; });
      if (hit) patches.push({ id: o.id, patch: { runs } as Partial<Obj> });
    }
    if (patches.length) cmds.push({ type: 'obj.updateMany', pageId: p.id, patches });
  }
  return cmds.length ? { type: 'batch', label: 'replace all', cmds } : null;
}
