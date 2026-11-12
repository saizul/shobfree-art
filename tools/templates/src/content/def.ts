import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';

/** Compact entry helper: def(cat)(id, layout, palette, fonts, [en, bn], tags, locale, copy, preset?) */
export const def =
  (cat: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: [string, string], tags: string[], locale: Entry['locale'], copy: Copy, preset?: string): Entry => ({
    id,
    cat,
    layout,
    pal,
    fonts,
    title: { en: title[0], bn: title[1] },
    tags,
    locale,
    copy,
    ...(preset ? { preset } : {}),
  });
