/**
 * Template categories — derived from the site taxonomy (packages/schema/src/taxonomy.ts, lead-owned),
 * which also drives the site's mega menu and gallery. Imported by relative path because these
 * scripts run directly under Node (taxonomy.ts has no imports).
 */
import { ALL_CATEGORIES } from '../../../packages/schema/src/taxonomy.ts';

export interface CatDef {
  id: string;
  name: { en: string; bn: string };
  presetId: string; // default size
  /** Presets a template of this category may use (first = default). */
  presets: string[];
  /** Minimum number of templates we aim for. */
  target: number;
}

export const CATEGORIES: CatDef[] = ALL_CATEGORIES.map((c) => ({ id: c.id, name: c.name, presetId: c.presets[0]!, presets: c.presets, target: c.target }));

export const catById = (id: string) => {
  const c = CATEGORIES.find((x) => x.id === id);
  if (!c) throw new Error(`unknown category ${id}`);
  return c;
};
