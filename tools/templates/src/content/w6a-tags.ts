/**
 * W6-A entry helper: id prefix per category, palette + font pair derived from the W6-A theme / type system (labels.th /
 * labels.ty), quality tier (`style:premium|professional|modern` + human style words), format / size / topic synonyms,
 * colour + mood words, animation words. No counts in any title, tag or copy.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { THEMES, TYPES } from '../layouts/w6a-kit.ts';

export type Cat6 = 'instagram-post' | 'facebook-post' | 'carousel';
export type Tier = 'premium' | 'professional' | 'modern';

const FORMAT: Record<Cat6, string[]> = {
  'instagram-post': ['instagram post', 'instagram', 'ig post', 'social media post', 'social post'],
  'facebook-post': ['facebook post', 'facebook', 'fb post', 'social media post', 'social post'],
  carousel: ['carousel', 'carousel post', 'instagram carousel', 'multi slide post', 'swipe post', 'slides'],
};
const SIZE: Record<string, string[]> = {
  'ig-post': ['square', 'square 1:1'], 'ig-portrait': ['portrait', 'portrait 4:5'], 'fb-post': ['square', 'square 1:1'],
  'fb-portrait': ['portrait', 'portrait 4:5'], 'li-post': ['square', 'linkedin carousel'],
};
const TOPIC: Record<string, string[]> = {
  business: ['business', 'company', 'small business', 'brand'],
  marketing: ['marketing', 'promotion', 'brand awareness', 'campaign'],
  ecommerce: ['ecommerce', 'online shop', 'product', 'store'],
  lifestyle: ['lifestyle', 'everyday', 'living', 'wellbeing'],
  fashion: ['fashion', 'style', 'clothing', 'boutique'],
  beauty: ['beauty', 'skincare', 'cosmetics', 'self care'],
  food: ['food', 'restaurant', 'cafe', 'menu'],
  travel: ['travel', 'trip', 'holiday', 'hotel'],
  'real-estate': ['real estate', 'property', 'home', 'listing'],
  finance: ['finance', 'money', 'investing', 'budget'],
  technology: ['technology', 'tech', 'app', 'software', 'saas'],
  health: ['health', 'wellness', 'clinic', 'care'],
  fitness: ['fitness', 'gym', 'workout', 'training'],
  education: ['education', 'learning', 'course', 'class'],
  music: ['music', 'concert', 'live music', 'gig'],
  nature: ['nature', 'outdoors', 'green', 'botanical'],
  motivation: ['motivation', 'inspiration', 'mindset', 'quote'],
  celebration: ['celebration', 'event', 'party', 'anniversary'],
  minimal: ['minimal', 'simple', 'clean'],
  elegant: ['elegant', 'luxury', 'classy'],
  bold: ['bold', 'statement', 'eye catching'],
  retro: ['retro', 'vintage', 'throwback'],
  nonprofit: ['nonprofit', 'charity', 'community'],
};
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'high end', 'aesthetic'],
  professional: ['style:professional', 'professional', 'corporate', 'business style', 'clean layout'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'gen z'],
};
const ANIM = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const PREFIX: Record<Cat6, string> = { 'instagram-post': 'ig', 'facebook-post': 'fb', carousel: 'cr' };
const DEF_PRESET: Record<Cat6, string> = { 'instagram-post': 'ig-post', 'facebook-post': 'fb-post', carousel: 'ig-portrait' };

export interface Opt { preset?: string; anim?: boolean; ph?: string }

/**
 * One W6-A entry. id = <ig|fb|cr>6a-<slug>. `th` theme id, `ty` type id (both from w6a-kit), `ph` photo hint(s) for
 * the layout (comma list: theme, photo id or 'none').
 */
export function a6(cat: Cat6, slug: string, layout: string, th: string, tyId: string, title: string, topics: string | string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry {
  const T = THEMES[th];
  const Y = TYPES[tyId];
  if (!T) throw new Error(`w6a: unknown theme ${th}`);
  if (!Y) throw new Error(`w6a: unknown type ${tyId}`);
  const p0 = o.preset ?? DEF_PRESET[cat];
  const preset = cat === 'facebook-post' && p0 === 'ig-portrait' ? 'fb-portrait' : cat === 'instagram-post' && p0 === 'fb-portrait' ? 'ig-portrait' : p0;
  const tl = Array.isArray(topics) ? topics : [topics];
  const tags = [
    ...FORMAT[cat], ...(SIZE[preset] ?? []), ...tl.map((t) => `topic:${t}`), ...tl.flatMap((t) => TOPIC[t] ?? [t]),
    ...TIER[tier], ...extra, ...T.words, T.mood, Y.word, 'english',
    ...(o.anim ? [...ANIM, cat === 'carousel' ? 'animated carousel' : 'animated post'] : []),
  ];
  return {
    id: `${PREFIX[cat]}6a-${slug}`, cat, layout, pal: T.pal, fonts: Y.pair, preset,
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), th, ty: tyId, ...(o.anim ? { anim: '1' } : {}), ...(o.ph ? { ph: o.ph } : {}) } },
  };
}
