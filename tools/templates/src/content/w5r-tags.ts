/** W5-R tag helpers (shop: sale, coupon, gift card, price list, label, t-shirt, e-mail header). */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const SIZE: Record<string, string[]> = {
  'fb-post': ['square', 'facebook post', '1:1'],
  'fb-portrait': ['portrait', 'facebook portrait', '4:5', 'instagram portrait'],
  story: ['story', 'vertical 9:16', 'instagram story', 'whatsapp status'],
  a4: ['a4', 'printable', 'a4 printable', 'print'],
  'envelope-dl': ['dl', 'dl voucher', 'print', 'rack size'],
  postcard: ['postcard', '6x4', 'print', 'landscape card'],
  'gift-tag': ['gift tag', 'hang tag', '2x3.5', 'print'],
  label: ['4x4', 'square label', 'print', 'sticker sheet'],
  tshirt: ['t-shirt print', 'apparel', 'print on demand', 'transparent background', 'png', 'screen print'],
  'email-header': ['1200x400', 'email banner', 'newsletter'],
};
const MOTION = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4', 'reel', 'animated post'];

/**
 * Entry factory for one W5-R category. `anim` true -> animated (motion words in tags); false -> static
 * (labels.still = '1' strips any motion the layout adds).
 */
export const mk =
  (cat: string, format: string[], preset?: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, o: { preset?: string; anim?: boolean } = {}): Entry => {
    const p = o.preset ?? preset;
    const anim = !!o.anim;
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags(format, Array.isArray(topics) ? topics : [topics], [...extra, ...(p ? SIZE[p] ?? [] : []), ...(anim ? MOTION : [])], pal, fonts),
      locale: 'en',
      copy: anim ? copy : { ...copy, labels: { ...(copy.labels ?? {}), still: '1' } },
      ...(p ? { preset: p } : {}),
    };
  };
