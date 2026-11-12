/**
 * Bulk create: one CSV row → one copy of a page, filling text placeholders.
 * A text object is filled when (a) its runs contain `{{field}}` placeholders, or (b) its layer name equals a
 * column name (then its whole text is replaced). Field names match case-insensitively, spaces/underscores alike.
 */
import { uid, type Obj, type Page, type TextObj } from '@art/schema';

const key = (s: string) => s.trim().toLowerCase().replace(/[\s_-]+/g, ' ');
const PH = /\{\{\s*([^{}]+?)\s*\}\}/g;

/** Field names a page can be filled with (placeholders + named text layers). */
export function pageFields(p: Page): string[] {
  const out = new Set<string>();
  const visit = (objs: Obj[]) => {
    for (const o of objs) {
      if (o.type === 'group') visit(o.children);
      if (o.type !== 'text') continue;
      for (const r of o.runs) for (const m of r.text.matchAll(PH)) out.add(m[1]!.trim());
    }
  };
  visit(p.objects);
  return [...out];
}

function fillText(o: TextObj, row: Map<string, string>): TextObj {
  const named = o.name ? row.get(key(o.name)) : undefined;
  if (named !== undefined) return { ...o, runs: [{ ...o.runs[0], text: named }] };
  let hit = false;
  const runs = o.runs.map((r) => {
    const text = r.text.replace(PH, (all, f: string) => { const v = row.get(key(f)); if (v === undefined) return all; hit = true; return v; });
    return text === r.text ? r : { ...r, text };
  });
  return hit ? { ...o, runs } : o;
}

function reIdObj(o: Obj): Obj {
  const n = { ...o, id: uid() } as Obj;
  if (n.type === 'group') n.children = n.children.map(reIdObj);
  return n;
}

function fillObjs(objs: Obj[], row: Map<string, string>): Obj[] {
  return objs.map((o) => {
    if (o.type === 'group') return { ...o, children: fillObjs(o.children, row) };
    if (o.type === 'text') return fillText(o, row);
    return o;
  });
}

/** New pages (fresh ids) for every data row. `header` = column names, `rows` = data rows. */
export function bulkPages(template: Page, header: string[], rows: string[][]): Page[] {
  const keys = header.map(key);
  return rows.map((r) => {
    const row = new Map<string, string>();
    keys.forEach((k, i) => row.set(k, r[i] ?? ''));
    const objs = fillObjs(template.objects.map(reIdObj), row);
    return { ...structuredClone({ ...template, objects: [] }), id: uid(), objects: objs };
  });
}
