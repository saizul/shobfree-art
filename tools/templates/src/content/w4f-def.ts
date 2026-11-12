/** W4-F entry helper: English entries with enriched search tags (format synonyms + colour words), >= 6 tags each. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';

const CAT_TAGS: Record<string, string[]> = {
  'instagram-post': ['instagram post', 'social media post', 'square post'],
  'facebook-post': ['facebook post', 'social media post', 'feed post'],
  story: ['instagram story', 'vertical story', 'status'],
  'pinterest-pin': ['pinterest pin', 'pin graphic', 'tall graphic'],
  'x-post': ['x post', 'twitter post', 'social graphic'],
  'linkedin-post': ['linkedin post', 'professional post', 'social graphic'],
  flyer: ['flyer', 'leaflet', 'printable'],
  poster: ['poster', 'wall poster', 'printable'],
  banner: ['web banner', 'header banner', 'website'],
  'facebook-cover': ['facebook cover', 'cover photo', 'page header'],
  'youtube-thumbnail': ['youtube thumbnail', 'video thumbnail', 'video cover'],
  'podcast-cover': ['podcast cover', 'cover art', 'audio show'],
  'rollup-banner': ['roll-up banner', 'pull-up banner', 'standing banner'],
  presentation: ['presentation', 'slides', 'slide deck'],
  certificate: ['certificate', 'award', 'printable'],
  invitation: ['invitation', 'invite card', 'printable'],
  'event-ticket': ['event ticket', 'admission ticket', 'pass'],
  worksheet: ['worksheet', 'printable activity', 'classroom'],
  notice: ['notice', 'announcement', 'printable'],
  planner: ['planner', 'printable planner', 'organiser'],
  infographic: ['infographic', 'tall infographic', 'visual guide'],
  announcement: ['announcement', 'social media post', 'update'],
  calendar: ['calendar', 'printable calendar', 'schedule'],
  quote: ['quote card', 'quote post', 'inspiration'],
};
const PAL_TAGS: Record<string, string[]> = {
  paper: ['cream', 'warm neutral'], midnight: ['navy', 'dark'], forest: ['green', 'gold'], coral: ['coral', 'peach'], ocean: ['teal', 'calm'],
  royal: ['purple', 'dark'], blush: ['pink', 'soft'], emerald: ['emerald', 'gold'], boishakh: ['red', 'white'], mono: ['black and white', 'monochrome'],
  sunshine: ['yellow', 'bright'], lavender: ['lavender', 'pastel'], terracotta: ['terracotta', 'earthy'], lime: ['neon', 'dark'], sky: ['blue', 'light'],
  stone: ['grey', 'neutral'], flag: ['green', 'red'], ekushey: ['black', 'red'], puja: ['orange', 'festive'], mint: ['mint', 'fresh'],
  candy: ['pink', 'playful'], slate: ['white', 'clean'], ivory: ['ivory', 'gold'], dusk: ['purple', 'sunset'], crimson: ['red', 'gold'],
};

/** mk(cat)(id, layout, palette, fonts, title, tags, copy, preset?) — English entry; tags enriched to >= 6. */
export const mk =
  (cat: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, tags: string[], copy: Copy, preset?: string): Entry => {
    const all = [...new Set([...tags, ...(CAT_TAGS[cat] ?? [cat]), ...(PAL_TAGS[pal] ?? [])].map((t) => t.toLowerCase()))];
    return { id, cat, layout, pal, fonts, title: { en: title }, tags: all, locale: 'en', copy, ...(preset ? { preset } : {}) };
  };
