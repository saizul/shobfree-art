/** W4-K tag helper: format words + synonyms, ≥ 1 topic:<id>, business type + use-case keywords, colour, mood, style, 'english'. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

/** Entry factory for a category with automatic tags (adds 'local business' / 'small business'). */
export const mk =
  (cat: string, format: string[], preset?: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, presetOverride?: string): Entry => {
    const p = presetOverride ?? preset;
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags([...format, 'local business', 'small business'], Array.isArray(topics) ? topics : [topics], extra, pal, fonts),
      locale: 'en', copy, ...(p ? { preset: p } : {}),
    };
  };

/* format vocabularies */
export const F_MENU = ['menu', 'food menu', 'restaurant menu', 'printable menu'];
export const F_DL = ['dl', 'rack card', 'menu card'];
export const F_PRICE = ['price list', 'price menu', 'rates', 'service menu'];
export const F_FLYER = ['flyer', 'leaflet', 'handout', 'print'];
export const F_POSTER = ['poster', 'print poster', 'wall poster'];
export const F_CARD = ['business card', 'visiting card', 'print card'];
export const F_PUNCH = ['loyalty card', 'punch card', 'stamp card', 'rewards card'];
export const F_REVIEW = ['review card', 'review request', 'feedback card', 'qr card'];
export const F_COUPON = ['coupon', 'voucher', 'gift voucher', 'gift certificate'];
export const F_GIFT = ['gift card', 'gift certificate', 'gift voucher'];
export const F_POSTCARD = ['postcard', 'thank you card', 'print card'];
export const F_NOTICE = ['notice', 'sign', 'printable sign', 'announcement'];
export const F_BANNER = ['web banner', 'banner', 'website banner'];
export const F_FBC = ['facebook cover', 'cover photo', 'facebook banner'];
export const F_IG = ['instagram post', 'instagram', 'social media post'];
export const F_FB = ['facebook post', 'facebook', 'social media post'];
export const F_STORY = ['story', 'instagram story', 'vertical'];
