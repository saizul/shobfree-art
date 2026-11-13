/**
 * W6-L entry helper: animated posts, video invitations, logo animations, GIF stickers (all animated).
 * id = <ap|ai|la|gs>6l-<slug>; palette + font pair derived from the W6-L theme / type system (labels.th / labels.ty);
 * motion mood in labels.mv; quality tier tag (`style:premium|professional|modern` + human words); format, size, topic,
 * colour, mood, motion words. No counts in any title, tag or copy.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { L6THEMES, L6TYPES, MOODS } from '../layouts/w6l-kit.ts';

export type Cat6l = 'animated-post' | 'animated-invitation' | 'logo-animation' | 'gif-sticker';
export type Tier = 'premium' | 'professional' | 'modern';

const FORMAT: Record<Cat6l, string[]> = {
  'animated-post': ['animated post', 'animated social media post', 'motion post', 'instagram animation', 'social media video', 'post animation'],
  'animated-invitation': ['video invitation', 'animated invitation', 'e-invite', 'evite', 'digital invitation', 'invitation video', 'invite'],
  'logo-animation': ['logo animation', 'animated logo', 'logo reveal', 'logo intro', 'brand intro', 'logo sting', 'motion logo'],
  'gif-sticker': ['gif sticker', 'animated sticker', 'sticker', 'transparent background', 'transparent gif', 'loop', 'story sticker'],
};
const SIZE: Record<string, string[]> = {
  'ig-post': ['square', 'square 1:1', 'instagram'], 'ig-portrait': ['portrait', 'portrait 4:5', 'instagram'], 'fb-post': ['square', 'facebook'],
  'video-vertical': ['vertical video', '9:16', 'reel', 'tiktok', 'story', 'whatsapp status'], 'video-landscape': ['16:9', 'landscape', 'youtube', 'video intro', '1080p'],
  logo: ['square logo', 'profile picture', 'avatar'], sticker: ['500x500', 'square sticker'],
};
const TOPIC: Record<string, string[]> = {
  business: ['business', 'company', 'brand'], marketing: ['marketing', 'promotion', 'campaign'], ecommerce: ['ecommerce', 'online shop', 'product', 'store'],
  technology: ['technology', 'tech', 'app', 'software'], science: ['science', 'lab'], education: ['education', 'learning', 'school', 'course'],
  health: ['health', 'wellness', 'clinic'], fitness: ['fitness', 'gym', 'sport', 'workout'], beauty: ['beauty', 'skincare', 'cosmetics'],
  fashion: ['fashion', 'style', 'boutique'], lifestyle: ['lifestyle', 'everyday'], food: ['food', 'restaurant', 'cafe', 'drink'],
  travel: ['travel', 'trip', 'holiday', 'hotel'], 'real-estate': ['real estate', 'property', 'home'], finance: ['finance', 'money', 'bank'],
  music: ['music', 'concert', 'event', 'nightlife'], gaming: ['gaming', 'gamer', 'esports'], kids: ['kids', 'children', 'family'],
  nature: ['nature', 'eco', 'green'], love: ['love', 'romance', 'wedding'], celebration: ['celebration', 'party', 'event'],
  motivation: ['motivation', 'inspiration', 'quote'], humor: ['humor', 'funny', 'reaction'], nonprofit: ['nonprofit', 'charity', 'community'],
  minimal: ['minimal', 'simple', 'clean'], bold: ['bold', 'vibrant', 'eye catching'], elegant: ['elegant', 'luxury', 'classy'], retro: ['retro', 'vintage'],
  news: ['news', 'update', 'announcement'],
};
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'high end', 'refined'],
  professional: ['style:professional', 'professional', 'corporate', 'clean layout', 'business style'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'gen z'],
};
const ANIM = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const PREFIX: Record<Cat6l, string> = { 'animated-post': 'ap', 'animated-invitation': 'ai', 'logo-animation': 'la', 'gif-sticker': 'gs' };
const DEF_PRESET: Record<Cat6l, string> = { 'animated-post': 'ig-post', 'animated-invitation': 'video-vertical', 'logo-animation': 'video-landscape', 'gif-sticker': 'sticker' };

export interface Opt { preset?: string; mv?: string; ph?: string }

/** One W6-L entry. `th` theme id, `ty` type id, `o.mv` motion mood (else the layout's default), `o.ph` photo hint(s). */
export function l6(cat: Cat6l, slug: string, layout: string, th: string, tyId: string, title: string, topics: string | string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry {
  const T = L6THEMES[th];
  const Y = L6TYPES[tyId];
  if (!T) throw new Error(`w6l: unknown theme ${th}`);
  if (!Y) throw new Error(`w6l: unknown type ${tyId}`);
  if (o.mv && !MOODS[o.mv]) throw new Error(`w6l: unknown mood ${o.mv}`);
  const preset = o.preset ?? DEF_PRESET[cat];
  const tl = Array.isArray(topics) ? topics : [topics];
  const tags = [
    ...FORMAT[cat], ...(SIZE[preset] ?? []), ...tl.map((t) => `topic:${t}`), ...tl.flatMap((t) => TOPIC[t] ?? [t]),
    ...TIER[tier], ...extra, ...(cat === 'gif-sticker' ? [] : T.words), T.mood, Y.word, 'english', ...ANIM,
    ...(o.mv ? [`${MOODS[o.mv]!.word} animation`] : []),
  ];
  return {
    id: `${PREFIX[cat]}6l-${slug}`, cat, layout, pal: T.pal, fonts: Y.pair, preset,
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), th, ty: tyId, ...(o.mv ? { mv: o.mv } : {}), ...(o.ph ? { ph: o.ph } : {}) } },
  };
}
