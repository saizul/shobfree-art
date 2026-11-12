/** W4-I tag helper: format words + synonyms, ≥ 1 topic:<id>, campaign/use-case keywords, style, colour, mood, 'english'. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';

const COLOURS: Record<string, string[]> = {
  paper: ['cream', 'orange'], midnight: ['navy', 'dark blue'], forest: ['green', 'gold'], coral: ['coral', 'peach'], ocean: ['teal', 'aqua'],
  royal: ['purple', 'gold'], blush: ['pink', 'rose'], emerald: ['emerald green', 'gold'], boishakh: ['red', 'white'], mono: ['black and white', 'monochrome'],
  sunshine: ['yellow', 'black'], lavender: ['lavender', 'purple'], terracotta: ['terracotta', 'brown'], lime: ['black', 'lime green'], sky: ['blue', 'light blue'],
  stone: ['grey', 'neutral'], flag: ['green', 'red'], ekushey: ['black', 'red'], puja: ['red', 'orange'], mint: ['mint green', 'green'], candy: ['pink', 'magenta'],
  slate: ['teal', 'grey'], ivory: ['ivory', 'navy', 'gold'], dusk: ['purple', 'orange'], crimson: ['red', 'maroon'],
};
const MOOD: Record<string, string> = {
  paper: 'warm', midnight: 'techy', forest: 'natural', coral: 'friendly', ocean: 'calm', royal: 'premium', blush: 'soft', emerald: 'rich', boishakh: 'bold',
  mono: 'minimal', sunshine: 'bold', lavender: 'gentle', terracotta: 'earthy', lime: 'energetic', sky: 'trustworthy', stone: 'understated', flag: 'bold',
  ekushey: 'edgy', puja: 'festive', mint: 'fresh', candy: 'playful', slate: 'professional', ivory: 'elegant', dusk: 'moody', crimson: 'bold',
};
const STYLE_BY_FONT: Record<string, string> = {
  'bebas-inter': 'condensed type', 'playfair-lato': 'elegant serif', 'montserrat-opensans': 'modern sans', 'poppins-dmsans': 'clean modern', 'cormorant-vibes': 'script',
  'cinzel-garamond': 'classic', 'anton-roboto': 'bold condensed', 'fredoka-nunito': 'rounded playful', 'grotesk-plex': 'tech grotesk', 'alfa-worksans': 'slab serif',
  'dmserif-dmsans': 'editorial serif', 'jakarta-jakarta': 'geometric sans', 'oswald-sourcesans': 'condensed sans', 'notoserif-playfair': 'serif',
};

/** Build the tag list (lower-case, unique). */
export function tags(format: string[], topics: string[], extra: string[], pal: string, fonts: string): string[] {
  const t = [...format, ...topics.map((x) => `topic:${x}`), ...extra, ...(COLOURS[pal] ?? []), MOOD[pal] ?? 'clean', STYLE_BY_FONT[fonts] ?? 'modern', 'english'];
  return [...new Set(t.map((x) => x.toLowerCase()))];
}

/** Entry factory for a category with automatic tags. */
export const mk =
  (cat: string, format: string[], preset?: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, presetOverride?: string): Entry => {
    const p = presetOverride ?? preset;
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: tags(format, Array.isArray(topics) ? topics : [topics], extra, pal, fonts),
      locale: 'en', copy, ...(p ? { preset: p } : {}),
    };
  };

/* shared format vocabularies */
export const F_SALE = ['sale', 'sale post', 'discount', 'promotion', 'offer'];
export const F_IG = ['instagram post', 'instagram', 'social media post'];
export const F_FB = ['facebook post', 'facebook', 'social media post'];
export const F_STORY = ['story', 'instagram story', 'vertical'];
export const F_YT = ['youtube thumbnail', 'video thumbnail', 'thumbnail', 'youtube'];
export const F_PIN = ['pinterest pin', 'pinterest', 'pin', 'vertical'];
export const F_LI = ['linkedin post', 'linkedin', 'professional post'];
export const F_POD = ['podcast cover', 'podcast art', 'podcast', 'show artwork'];
export const F_BANNER = ['web banner', 'banner', 'display ad', 'website banner'];
export const F_FBC = ['facebook cover', 'cover photo', 'facebook banner'];
export const F_EMAIL = ['email header', 'email banner', 'newsletter header', 'email marketing'];
export const F_FLYER = ['flyer', 'leaflet', 'handout', 'print'];
export const F_POSTER = ['poster', 'print poster', 'wall poster'];
export const F_ANN = ['announcement', 'news post', 'update'];
export const F_COUPON = ['coupon', 'voucher', 'promo code', 'discount card'];
export const F_X = ['x post', 'twitter post', 'social media post'];
