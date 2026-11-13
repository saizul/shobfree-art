/** W5-N tag helper: format words + synonyms, ≥ 1 topic:<id>, industry, layout style, colours (incl. labels.np), mood, font style, size words. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';
/** Colour words of the extra brand palettes in layouts/w5n-kit.ts XPAL (kept here: content must not import layout code). */
const XPAL: Record<string, { words: string[] }> = Object.fromEntries(Object.entries({
  sage: ['sage green', 'olive', 'natural'], navycream: ['navy', 'cream', 'classic'], mustard: ['black', 'mustard', 'dark'], tealpeach: ['teal', 'peach', 'warm'],
  plum: ['plum', 'pink', 'dark'], cobalt: ['cobalt blue', 'white', 'yellow'], olive: ['olive', 'khaki', 'earthy'], bordeaux: ['burgundy', 'wine', 'gold'],
  ice: ['ice blue', 'blue', 'fresh'], graphite: ['graphite', 'charcoal', 'orange'], rust: ['rust', 'orange', 'earthy'], lilac: ['lilac', 'purple', 'soft'],
  espresso: ['brown', 'coffee', 'tan'], citrus: ['orange', 'citrus', 'green'], deepsea: ['deep teal', 'aqua', 'dark'], cherry: ['cherry red', 'red', 'bright'],
  pine: ['pine green', 'dark green', 'gold'], blushgrey: ['dusty pink', 'grey', 'soft'],
}).map(([k, v]) => [k, { words: v }]));

const STYLE: Record<string, string[]> = {
  n5LogoGridBox: ['swiss style', 'boxed logo', 'grid'], n5LogoDiamond: ['diamond logo', 'monogram', 'symmetrical'], n5LogoTicket: ['ticket badge', 'vintage badge', 'label logo'],
  n5LogoHexBand: ['hexagon logo', 'badge', 'emblem'], n5LogoBanner: ['banner logo', 'pennant', 'club crest'], n5LogoSunburst: ['sunburst', 'vintage seal', 'retro badge'],
  n5LogoOffset: ['retro wordmark', 'drop shadow', 'playful type'], n5LogoGlass: ['abstract mark', 'overlapping shapes', 'modern minimal'], n5LogoBrackets: ['bracket frame', 'tech wordmark', 'minimal'],
  n5LogoArch: ['arch logo', 'landscape scene', 'boho'], n5LogoVertical: ['vertical monogram', 'luxury', 'fashion monogram'], n5LogoSplit: ['split circle', 'monogram', 'two tone'],
  n5LogoBrush: ['script logo', 'brush stroke', 'signature'], n5LogoEditorial: ['editorial type', 'stacked wordmark', 'typographic'], n5LogoBlock: ['color block', 'app style', 'bold'],
  n5LogoOutline: ['outline letter', 'initial logo', 'architectural'], n5LogoTiles: ['letter tiles', 'block letters', 'colorful'], n5LogoPatch: ['patch logo', 'embroidered patch', 'stitched badge'],
};
const SIZE: Record<string, string[]> = {
  logo: ['square logo', '500 x 500', 'png logo'], 'business-card': ['us business card', '3.5 x 2 in', 'two sided', 'printable'],
  'business-card-eu': ['85 x 55 mm', 'eu business card', 'two sided', 'printable'], a4: ['a4', 'printable', 'portrait document'],
};

const BASE: Record<string, string> = {
  ice: 'sky', tealpeach: 'coral', navycream: 'ivory', bordeaux: 'blush', pine: 'forest', sage: 'mint', plum: 'dusk', cobalt: 'sky', olive: 'terracotta',
  graphite: 'lime', rust: 'terracotta', lilac: 'lavender', espresso: 'paper', citrus: 'sunshine', deepsea: 'ocean', cherry: 'coral', blushgrey: 'stone', mustard: 'lime',
};
/** Entry factory for a category with automatic tags. */
export const mk =
  (cat: string, format: string[], preset: string, base: string[] = []) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, presetOverride?: string): Entry => {
    const p = presetOverride ?? preset;
    // an extra palette id used as `pal` -> nearest base palette + labels.np
    if (BASE[pal]) { copy = { ...copy, labels: { np: pal, ...copy.labels } }; pal = BASE[pal]!; }
    const np =copy.labels?.np ? XPAL[copy.labels.np]?.words ?? [] : [];
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags([...format, ...base], Array.isArray(topics) ? topics : [topics], [...extra, ...np, ...(STYLE[layout] ?? []), ...(SIZE[p] ?? []), 'template', 'editable'], np.length ? '_np' : pal, fonts),
      locale: 'en', copy, preset: p,
    };
  };

export const F_LOGO = ['logo', 'logo design', 'brand logo', 'logo template', 'business logo'];
export const F_BC = ['business card', 'visiting card', 'name card', 'contact card'];
export const F_LH = ['letterhead', 'company letterhead', 'letter template', 'stationery', 'business letter'];
export const F_INV = ['invoice', 'invoice template', 'bill', 'billing', 'payment request'];
