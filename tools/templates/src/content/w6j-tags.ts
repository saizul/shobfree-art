/**
 * W6-J entry helper: id prefix per category, palette + font pair derived from the W6-J theme / type system (labels.th /
 * labels.ty), quality tier (`style:premium|professional|modern` + human style words), format / size / topic synonyms,
 * colour + mood words, animation words. No counts in any title, tag or copy.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { THEMESJ, TYPESJ } from '../layouts/w6j-kit.ts';

export type CatJ = 'linkedin-post' | 'x-post' | 'quote' | 'hiring' | 'facebook-cover';
export type Tier = 'premium' | 'professional' | 'modern';

const FORMAT: Record<CatJ, string[]> = {
  'linkedin-post': ['linkedin post', 'linkedin', 'professional post', 'business social post', 'social media post'],
  'x-post': ['x post', 'twitter post', 'tweet image', 'x image', 'social media post'],
  quote: ['quote card', 'quote', 'quote post', 'quotes', 'saying', 'social media post'],
  hiring: ["we're hiring", 'hiring post', 'job post', 'job ad', 'recruitment', 'careers', 'vacancy'],
  'facebook-cover': ['facebook cover', 'facebook banner', 'fb cover', 'page cover', 'header image', 'cover photo'],
};
const SIZE: Record<string, string[]> = {
  'li-post': ['square', 'square 1:1', '1200x1200'], 'x-post': ['landscape', 'widescreen', '16:9'], 'x-post-sq': ['square', 'square 1:1'],
  'ig-post': ['square', 'square 1:1', 'instagram'], story: ['story', 'vertical', '9:16', 'instagram story'], 'fb-post': ['square', 'facebook post'],
  'fb-cover': ['wide banner', 'page header', 'facebook page'], 'fb-event': ['event cover', 'facebook event', 'landscape'],
};
const TOPIC: Record<string, string[]> = {
  business: ['business', 'company', 'corporate', 'brand'],
  marketing: ['marketing', 'growth', 'brand awareness', 'campaign'],
  ecommerce: ['ecommerce', 'online shop', 'product', 'store'],
  technology: ['technology', 'tech', 'software', 'saas', 'startup'],
  science: ['science', 'research', 'lab'],
  news: ['news', 'update', 'announcement', 'media'],
  education: ['education', 'learning', 'course', 'training'],
  health: ['health', 'wellness', 'healthcare', 'clinic'],
  fitness: ['fitness', 'sport', 'gym', 'training'],
  beauty: ['beauty', 'skincare', 'salon'],
  fashion: ['fashion', 'style', 'boutique'],
  lifestyle: ['lifestyle', 'everyday', 'wellbeing'],
  food: ['food', 'restaurant', 'cafe', 'bakery'],
  travel: ['travel', 'trip', 'holiday', 'hotel'],
  'real-estate': ['real estate', 'property', 'home', 'realtor'],
  finance: ['finance', 'money', 'investing', 'fintech'],
  music: ['music', 'events', 'live music', 'festival'],
  nature: ['nature', 'outdoors', 'environment', 'sustainability'],
  love: ['love', 'romance', 'relationships'],
  celebration: ['celebration', 'milestone', 'anniversary'],
  motivation: ['motivation', 'inspiration', 'mindset', 'self improvement'],
  nonprofit: ['nonprofit', 'charity', 'community', 'volunteer'],
  religion: ['faith', 'spiritual', 'reflection'],
  memorial: ['memorial', 'tribute', 'remembrance'],
  kids: ['kids', 'family', 'parenting'],
  humor: ['humor', 'funny', 'light hearted'],
  minimal: ['minimal', 'simple', 'clean'],
  elegant: ['elegant', 'luxury', 'classy'],
  bold: ['bold', 'statement', 'eye catching'],
  retro: ['retro', 'vintage', 'throwback'],
};
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'high end', 'refined', 'aesthetic'],
  professional: ['style:professional', 'professional', 'corporate', 'business style', 'clean layout'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'bold type'],
};
const ANIM = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const PREFIX: Record<CatJ, string> = { 'linkedin-post': 'li', 'x-post': 'x', quote: 'qu', hiring: 'hr', 'facebook-cover': 'fbc' };
const DEF_PRESET: Record<CatJ, string> = { 'linkedin-post': 'li-post', 'x-post': 'x-post', quote: 'ig-post', hiring: 'li-post', 'facebook-cover': 'fb-cover' };
const ANIM_WORD: Record<CatJ, string> = { 'linkedin-post': 'animated linkedin post', 'x-post': 'animated tweet', quote: 'animated quote', hiring: 'animated hiring post', 'facebook-cover': 'animated cover' };

export interface Opt { preset?: string; anim?: boolean; ph?: string; labels?: Record<string, string> }

/**
 * One W6-J entry. id = <li|x|qu|hr|fbc>6j-<slug>. `th` theme id, `ty` type id (both from w6j-kit), `ph` photo hint(s)
 * for the layout (comma list: theme, photo id or 'none').
 */
export function j6(cat: CatJ, slug: string, layout: string, th: string, tyId: string, title: string, topics: string | string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry {
  const T = THEMESJ[th];
  const Y = TYPESJ[tyId];
  if (!T) throw new Error(`w6j: unknown theme ${th}`);
  if (!Y) throw new Error(`w6j: unknown type ${tyId}`);
  const preset = o.preset ?? DEF_PRESET[cat];
  const tl = Array.isArray(topics) ? topics : [topics];
  const tags = [
    ...FORMAT[cat], ...(SIZE[preset] ?? []), ...tl.map((t) => `topic:${t}`), ...tl.flatMap((t) => TOPIC[t] ?? [t]),
    ...TIER[tier], ...extra, ...T.words, T.mood, Y.word, 'english', 'editable',
    ...(o.anim ? [...ANIM, ANIM_WORD[cat]] : []),
  ];
  return {
    id: `${PREFIX[cat]}6j-${slug}`, cat, layout, pal: T.pal, fonts: Y.pair, preset,
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), ...(o.labels ?? {}), th, ty: tyId, ...(o.anim ? { anim: '1' } : {}), ...(o.ph ? { ph: o.ph } : {}) } },
  };
}
