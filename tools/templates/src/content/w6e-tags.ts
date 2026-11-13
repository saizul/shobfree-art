/**
 * W6-E entry helper: id prefix per category, palette + font pair derived from the W6-E / W6-A theme and type systems
 * (labels.th / labels.ty), quality tier (`style:premium|professional|modern` + human style words), format / size / topic
 * synonyms, colour + mood words, animation words. No counts in any title, tag or copy.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { TH6, TY6 } from '../layouts/w6e-kit.ts';

export type Cat6e = 'logo' | 'letterhead' | 'invoice' | 'email-header';
export type Tier = 'premium' | 'professional' | 'modern';

const FORMAT: Record<Cat6e, string[]> = {
  logo: ['logo', 'logo design', 'brand logo', 'logo template', 'business logo', 'brand mark', 'brand identity'],
  letterhead: ['letterhead', 'company letterhead', 'letter template', 'business letter', 'stationery', 'letter paper'],
  invoice: ['invoice', 'invoice template', 'bill', 'billing', 'payment request', 'business invoice'],
  'email-header': ['email header', 'email banner', 'newsletter header', 'email marketing', 'mailchimp header', 'email design'],
};
const SIZE: Record<Cat6e, string[]> = {
  logo: ['square logo', '500 x 500', 'png logo', 'transparent ready'],
  letterhead: ['a4', 'printable', 'portrait document', 'print ready'],
  invoice: ['a4', 'printable', 'portrait document', 'pdf invoice'],
  'email-header': ['1200 x 400', 'wide banner', 'email width', 'web header'],
};
const TOPIC: Record<string, string[]> = {
  business: ['business', 'company', 'corporate', 'small business'],
  marketing: ['marketing', 'agency', 'campaign', 'promotion'],
  ecommerce: ['ecommerce', 'online shop', 'store', 'retail'],
  technology: ['technology', 'tech', 'software', 'startup', 'saas'],
  science: ['science', 'lab', 'research'],
  education: ['education', 'school', 'academy', 'learning'],
  health: ['health', 'medical', 'clinic', 'wellness'],
  fitness: ['fitness', 'gym', 'sports', 'training'],
  beauty: ['beauty', 'salon', 'skincare', 'cosmetics'],
  fashion: ['fashion', 'boutique', 'clothing', 'style'],
  lifestyle: ['lifestyle', 'home', 'living'],
  food: ['food', 'restaurant', 'cafe', 'drink'],
  travel: ['travel', 'tourism', 'hotel', 'trip'],
  'real-estate': ['real estate', 'property', 'realtor', 'homes'],
  finance: ['finance', 'accounting', 'money', 'investment'],
  music: ['music', 'events', 'studio'],
  kids: ['kids', 'family', 'children'],
  nature: ['nature', 'eco', 'green', 'outdoors'],
  nonprofit: ['nonprofit', 'charity', 'community', 'foundation'],
  religion: ['faith', 'community', 'church'],
  celebration: ['events', 'party', 'celebration'],
  news: ['news', 'media', 'newsletter'],
  minimal: ['minimal', 'simple', 'clean'],
  elegant: ['elegant', 'luxury', 'classy'],
  bold: ['bold', 'statement', 'eye catching'],
  retro: ['retro', 'vintage', 'classic'],
};
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'high end', 'refined'],
  professional: ['style:professional', 'professional', 'corporate', 'clean layout', 'trustworthy'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'bold design'],
};
const ANIM = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'animated email header', 'animated banner'];
const PREFIX: Record<Cat6e, string> = { logo: 'lg', letterhead: 'lh', invoice: 'in', 'email-header': 'eh' };
const PRESET: Record<Cat6e, string> = { logo: 'logo', letterhead: 'a4', invoice: 'a4', 'email-header': 'email-header' };

export interface Opt { anim?: boolean; ph?: string }

/** One W6-E entry. id = <lg|lh|in|eh>6e-<slug>. `th` theme id, `ty` type id (w6e-kit TH6 / TY6). */
export function e6(cat: Cat6e, slug: string, layout: string, th: string, tyId: string, title: string, topics: string | string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry {
  const T = TH6[th];
  const Y = TY6[tyId];
  if (!T) throw new Error(`w6e: unknown theme ${th}`);
  if (!Y) throw new Error(`w6e: unknown type ${tyId}`);
  const tl = Array.isArray(topics) ? topics : [topics];
  const tags = [
    ...FORMAT[cat], ...SIZE[cat], ...tl.map((t) => `topic:${t}`), ...tl.flatMap((t) => TOPIC[t] ?? [t]),
    ...TIER[tier], ...extra, ...T.words, T.mood, Y.word, 'english', 'editable', 'template',
    ...(o.anim ? ANIM : []),
  ];
  return {
    id: `${PREFIX[cat]}6e-${slug}`, cat, layout, pal: T.pal, fonts: Y.pair, preset: PRESET[cat],
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), th, ty: tyId, ...(o.anim ? { anim: '1' } : {}), ...(o.ph ? { ph: o.ph } : {}) } },
  };
}
