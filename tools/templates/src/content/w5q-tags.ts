/** W5-Q tag helper: format words + synonyms, ≥ 1 topic:<id>, use case, size words, colour, mood, font style, 'english'. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const SIZE: Record<string, string[]> = {
  a5: ['a5', 'a5 flyer', 'half page', 'printable', 'portrait'],
  a4: ['a4', 'a4 printable', 'full page', 'printable', 'portrait'],
  dl: ['dl', 'dl flyer', 'rack card', '99 x 210 mm', 'slim', 'printable'],
  a3: ['a3', 'a3 poster', 'large print', 'printable', 'portrait'],
  'brochure-trifold': ['tri-fold', 'trifold', 'three panel', 'a4 landscape', 'folded', 'two sided', 'printable'],
  'rollup-banner': ['roll-up', 'pull up banner', '850 x 2000 mm', 'trade show', 'exhibition stand', 'vertical', 'large format'],
  'web-banner': ['1200 x 628', 'landscape', 'website header', 'social link image', 'digital'],
  'fb-cover': ['facebook cover', 'cover photo', '1640 x 624', 'page header', 'landscape', 'digital'],
};
const HF: Record<string, string> = {
  'archivo-black': 'heavy sans', anton: 'bold condensed', 'bebas-neue': 'condensed', 'abril-fatface': 'fat serif', 'dm-serif-display': 'editorial serif',
  'playfair-display': 'elegant serif', 'bodoni-moda': 'fashion serif', 'luckiest-guy': 'playful', 'titan-one': 'chunky', shrikhand: 'retro', fredoka: 'rounded',
  'yeseva-one': 'elegant serif', cinzel: 'classic', monoton: 'retro neon', bungee: 'signage', righteous: 'retro', 'alfa-slab-one': 'slab serif', ultra: 'slab serif',
  'space-grotesk': 'tech grotesk', 'fjalla-one': 'condensed', staatliches: 'condensed', 'passion-one': 'bold display', 'poiret-one': 'art deco', 'prata': 'serif',
  caveat: 'handwritten', 'permanent-marker': 'marker', 'kaushan-script': 'brush script', 'great-vibes': 'script', 'josefin-sans': 'geometric', teko: 'condensed',
  'russo-one': 'sporty', 'black-ops-one': 'stencil', 'syne': 'modern', 'chewy': 'playful', 'rubik': 'rounded sans', 'oswald': 'condensed sans', 'sora': 'modern sans',
};

/** Entry factory for a category with automatic tags (format words + `base` + extra + size + font style). */
export const mk =
  (cat: string, format: string[], preset?: string, base: string[] = []) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, presetOverride?: string): Entry => {
    const p = presetOverride ?? preset ?? '';
    const style = [copy.labels?.df, copy.labels?.hf].map((x) => (x ? HF[x] : undefined)).filter((x): x is string => !!x);
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags([...format, ...base], Array.isArray(topics) ? topics : [topics], [...extra, ...(SIZE[p] ?? []), ...style, 'template', 'editable', 'print ready'], pal, fonts),
      locale: 'en', copy, ...(p ? { preset: p } : {}),
    };
  };

export const F_FLY = ['flyer', 'leaflet', 'handout', 'flier', 'print flyer'];
export const F_POS = ['poster', 'print poster', 'wall poster', 'placard'];
export const F_BRO = ['brochure', 'pamphlet', 'leaflet', 'booklet', 'folded flyer'];
export const F_RU = ['roll-up banner', 'rollup banner', 'pull-up banner', 'standee', 'banner stand', 'display banner'];
export const F_BN = ['web banner', 'banner', 'website banner', 'header image', 'hero banner'];
export const F_MN = ['menu', 'restaurant menu', 'food menu', 'menu card', 'price list'];
