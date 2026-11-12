/** Builds TemplateFiles from catalog entries (runs in the harness page so text is measured with real fonts). */
import type { DesignDoc, TemplateFile } from '@art/schema';
import { fontsUsed, walk } from '@art/schema';
import { Ctx, type Problem } from './kit.ts';
import { catById } from './categories.ts';
import { minFontFor, preset } from './sizes.ts';
import { palette } from './palettes.ts';
import { pair } from './fonts.ts';
import { LAYOUTS } from './layouts/index.ts';
import type { Entry } from './catalog.ts';

/** Fixed timestamps keep the committed JSON stable between runs. */
export const TEMPLATE_EPOCH = Date.UTC(2026, 10, 12);

export interface Built {
  file: TemplateFile;
  problems: Problem[];
  /** text ids that may overlap other text by design */
  overlapOk: string[];
  layout: string;
}

export function buildTemplate(e: Entry): Built {
  const cat = catById(e.cat);
  const pid = e.preset ?? cat.presetId;
  if (!cat.presets.includes(pid)) throw new Error(`${e.id}: preset ${pid} not allowed for ${e.cat}`);
  const p = preset(pid);
  const layout = LAYOUTS[e.layout];
  if (!layout) throw new Error(`${e.id}: unknown layout ${e.layout}`);
  const pal = palette(e.pal);
  const c = new Ctx(e.id, p.w, p.h, pal, pair(e.fonts), minFontFor(p));
  c.tags = e.tags;
  layout(c, e.copy);
  const doc: DesignDoc = {
    v: 1,
    id: e.id,
    name: e.title.en,
    createdAt: TEMPLATE_EPOCH,
    updatedAt: TEMPLATE_EPOCH,
    size: { w: p.w, h: p.h, unit: p.unit, dpi: p.dpi, presetId: p.id },
    pages: c.pages,
    assets: c.assets,
    meta: { templateId: e.id, locale: e.locale === 'bn' ? 'bn' : 'en', tags: e.tags },
  };
  // every object must have a layer name
  for (const pg of doc.pages) for (const o of walk(pg.objects)) if (!o.name) c.problems.push({ id: o.id, msg: 'object without name' });
  const file: TemplateFile = {
    id: e.id,
    title: e.title,
    category: e.cat,
    size: { w: p.w, h: p.h, presetId: p.id },
    tags: e.tags,
    locale: e.locale,
    fonts: fontsUsed(doc),
    pages: doc.pages.length,
    palette: [...new Set([pal.bg, pal.ink, pal.accent, pal.accent2, pal.muted])],
    doc,
  };
  return { file, problems: c.problems, overlapOk: [...c.overlapOk], layout: e.layout };
}
