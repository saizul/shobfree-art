/** Pure helpers for the font picker (filtering, tabs, flattened rows for the virtual list). */
import type { FontFamily } from '@art/schema';

export type FontTab = 'all' | 'recent' | 'bn' | 'sans' | 'serif' | 'display' | 'handwriting' | 'mono';
export const FONT_TABS: FontTab[] = ['all', 'recent', 'bn', 'sans', 'serif', 'display', 'handwriting', 'mono'];

export type FontRowItem =
  | { k: 'fam'; f: FontFamily; open: boolean }
  | { k: 'weight'; f: FontFamily; w: number; italic: boolean };

export const ROW_H = 36;
export const WROW_H = 30;

const WEIGHT_NAMES: Record<number, string> = { 100: 'Thin', 200: 'Extra light', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'Semi bold', 700: 'Bold', 800: 'Extra bold', 900: 'Black' };
export const weightName = (w: number) => WEIGHT_NAMES[w] ?? String(w);

/** Can this family render Bangla? (Bangla families, or any family with a bengali subset file.) */
export const bnCapable = (f: FontFamily) => f.script === 'bn' || Object.values(f.files ?? {}).some((x) => x && 'bengali' in x);

/** Style tags from the manifest (WP25: 'condensed', 'rounded', 'slab', 'retro', 'brush', 'elegant', …; extra field). */
export const fontTags = (f: FontFamily): string[] => (f as FontFamily & { tags?: string[] }).tags ?? [];

export function filterFonts(fams: FontFamily[], tab: FontTab, q: string, recent: string[]): FontFamily[] {
  const ql = q.trim().toLowerCase();
  let list: FontFamily[];
  if (tab === 'recent') list = recent.map((id) => fams.find((f) => f.id === id)).filter((f): f is FontFamily => !!f);
  else list = fams.filter((f) => tab === 'all' || (tab === 'bn' ? bnCapable(f) : f.category === tab));
  if (ql) list = list.filter((f) => f.name.toLowerCase().includes(ql) || f.id.includes(ql) || f.category.includes(ql) || fontTags(f).some((t) => t.startsWith(ql)) || (ql === 'bangla' && bnCapable(f)));
  if (tab !== 'recent') list = [...list].sort((a, b) => (b.popular ?? 0) - (a.popular ?? 0) || a.name.localeCompare(b.name));
  return list;
}

/** Flattens families (+ expanded weight rows) for the virtual list. */
export function flattenRows(list: FontFamily[], expanded: string | null): FontRowItem[] {
  const out: FontRowItem[] = [];
  for (const f of list) {
    const open = expanded === f.id && (f.weights.length > 1 || f.italic);
    out.push({ k: 'fam', f, open });
    if (open) for (const w of f.weights) {
      out.push({ k: 'weight', f, w, italic: false });
      if (f.italic && f.files[`${w}i`]) out.push({ k: 'weight', f, w, italic: true });
    }
  }
  return out;
}

export const rowHeight = (r: FontRowItem) => (r.k === 'fam' ? ROW_H : WROW_H);

/** Offsets of every row (prefix sums) and the visible index range for a scroll window. */
export function visibleRange(rows: FontRowItem[], scroll: number, viewH: number, overscan = 4): { first: number; last: number; tops: number[]; total: number } {
  const tops: number[] = new Array(rows.length);
  let y = 0;
  for (let i = 0; i < rows.length; i++) { tops[i] = y; y += rowHeight(rows[i]!); }
  let first = 0;
  while (first < rows.length && tops[first]! + rowHeight(rows[first]!) <= scroll) first++;
  let last = first;
  while (last < rows.length && tops[last]! < scroll + viewH) last++;
  return { first: Math.max(0, first - overscan), last: Math.min(rows.length, last + overscan), tops, total: y };
}
