/**
 * W6-I entry helper: id prefix per category, palette + font pair derived from the W6-I theme / type systems
 * (labels.th / labels.ty), quality tier (`style:premium|professional|modern` + human style words), format / size /
 * topic synonyms, colour + mood words, animation words. No counts in any title, tag or copy.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { THEMES6, TYPES6 } from '../layouts/w6i-kit.ts';

/** Taxonomy topic ids (mirrors @art/schema TOPICS; checked here so a typo fails at generation). */
const TOPIC_IDS = new Set('business marketing ecommerce technology science news politics education health fitness beauty fashion lifestyle food travel real-estate finance music gaming kids nature love celebration memorial motivation humor religion nonprofit minimal bold elegant retro'.split(' '));

export type Cat6i = 'sale' | 'display-ad' | 'product-photo' | 'coupon' | 'price-list';
export type Tier = 'premium' | 'professional' | 'modern';

const FORMAT: Record<Cat6i, string[]> = {
  sale: ['sale', 'sale post', 'discount', 'promotion', 'offer', 'deal', 'shop sale', 'social media post', 'sale banner'],
  'display-ad': ['display ad', 'banner ad', 'web banner', 'ad banner', 'google ads banner', 'online ad', 'advertising', 'programmatic ad'],
  'product-photo': ['product image', 'product photo', 'product listing', 'ecommerce image', 'marketplace image', 'listing image', 'online store'],
  coupon: ['coupon', 'voucher', 'discount coupon', 'gift voucher', 'promo code', 'printable coupon'],
  'price-list': ['price list', 'pricing', 'rate card', 'price menu', 'service menu', 'prices'],
};
const SIZE: Record<string, string[]> = {
  'fb-post': ['square', 'square 1:1', 'facebook post', 'instagram post'], 'fb-portrait': ['portrait', 'portrait 4:5', 'facebook portrait post'],
  story: ['story', 'vertical 9:16', 'instagram story', 'facebook story'],
  'ad-mrec': ['300x250', 'medium rectangle', 'mrec'], 'ad-leaderboard': ['728x90', 'leaderboard', 'header banner'],
  'ad-skyscraper': ['160x600', 'wide skyscraper', 'skyscraper', 'sidebar banner'], 'ad-halfpage': ['300x600', 'half page', 'half page ad'],
  'ad-billboard': ['970x250', 'billboard', 'wide banner'], 'product-photo': ['square', '2000x2000', 'high resolution'],
  'envelope-dl': ['dl', 'long coupon', 'printable', 'print'], postcard: ['postcard', '6x4', 'printable', 'print'],
  a4: ['a4', 'printable', 'print', 'document'],
};
const TOPIC: Record<string, string[]> = {
  ecommerce: ['ecommerce', 'online shop', 'store', 'shopping'], fashion: ['fashion', 'clothing', 'boutique', 'apparel'],
  beauty: ['beauty', 'skincare', 'cosmetics', 'salon'], food: ['food', 'restaurant', 'cafe', 'bakery'],
  technology: ['technology', 'tech', 'gadgets', 'electronics', 'software'], business: ['business', 'small business', 'company', 'brand'],
  marketing: ['marketing', 'campaign', 'advertising', 'promo'], travel: ['travel', 'trip', 'hotel', 'holiday'],
  'real-estate': ['real estate', 'home', 'property'], finance: ['finance', 'money', 'bank'], health: ['health', 'wellness', 'clinic', 'care'],
  fitness: ['fitness', 'gym', 'workout'], education: ['education', 'course', 'learning', 'class'], lifestyle: ['lifestyle', 'home decor', 'living'],
  nature: ['nature', 'plants', 'garden', 'eco'], music: ['music', 'audio', 'concert'], celebration: ['celebration', 'holiday', 'festive', 'season'],
  automotive: ['automotive', 'car', 'garage'], pets: ['pets', 'pet shop', 'dog', 'cat'], kids: ['kids', 'children', 'toys'],
  elegant: ['elegant', 'luxury', 'classy'], bold: ['bold', 'statement', 'eye catching'], minimal: ['minimal', 'simple', 'clean'], retro: ['retro', 'vintage'],
};
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'high end', 'aesthetic', 'elegant design'],
  professional: ['style:professional', 'professional', 'corporate', 'clean layout', 'business style'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'bold graphic'],
};
const ANIM = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const PREFIX: Record<Cat6i, string> = { sale: 'sa6i', 'display-ad': 'da6i', 'product-photo': 'pp6i', coupon: 'cp6i', 'price-list': 'pl6i' };
const DEF_PRESET: Record<Cat6i, string> = { sale: 'fb-post', 'display-ad': 'ad-mrec', 'product-photo': 'product-photo', coupon: 'postcard', 'price-list': 'a4' };

export interface Opt { preset?: string; anim?: boolean; ph?: string; lab?: Record<string, string> }

/** One W6-I entry. id = <prefix>-<slug>; `th` theme id, `ty` type id (w6i-kit), `ph` photo hints (comma list). */
export function i6(cat: Cat6i, slug: string, layout: string, th: string, tyId: string, title: string, topics: string | string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry {
  const T = THEMES6[th];
  const Y = TYPES6[tyId];
  if (!T) throw new Error(`w6i: unknown theme ${th}`);
  if (!Y) throw new Error(`w6i: unknown type ${tyId}`);
  const preset = o.preset ?? DEF_PRESET[cat];
  const tl = Array.isArray(topics) ? topics : [topics];
  for (const x of tl) if (!TOPIC_IDS.has(x)) throw new Error(`w6i: unknown topic ${x}`);
  const tags = [
    ...FORMAT[cat], ...(SIZE[preset] ?? []), ...tl.map((t) => `topic:${t}`), ...tl.flatMap((t) => TOPIC[t] ?? [t]),
    ...TIER[tier], ...extra, ...T.words, T.mood, Y.word, 'english',
    ...(o.anim ? [...ANIM, cat === 'display-ad' ? 'animated banner' : cat === 'sale' ? 'animated post' : 'animated', ...(cat === 'display-ad' ? ['html5 banner'] : ['reel'])] : cat === 'display-ad' ? ['static banner', 'image ad'] : []),
  ];
  return {
    id: `${PREFIX[cat]}-${slug}`, cat, layout, pal: T.pal, fonts: Y.pair, preset,
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), ...(o.lab ?? {}), th, ty: tyId, ...(o.anim ? { anim: '1' } : {}), ...(o.ph ? { ph: o.ph } : {}) } },
  };
}
