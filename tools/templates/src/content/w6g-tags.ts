/**
 * W6-G entry helper: id prefix per category, palette + font pair from the W6-G theme / type systems (labels.th /
 * labels.ty), quality tier (`style:premium|professional|modern` + human words), format / size / topic synonyms,
 * colour + mood words, animation words. No counts in any title, tag or copy.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { G6THEMES, G6TYPES } from '../layouts/w6g-kit.ts';

export type Cat6 = 'youtube-thumbnail' | 'youtube-banner' | 'podcast-cover' | 'video';
export type Tier = 'premium' | 'professional' | 'modern';

const FORMAT: Record<Cat6, string[]> = {
  'youtube-thumbnail': ['youtube thumbnail', 'thumbnail', 'video thumbnail', 'yt thumbnail', 'video cover', 'clickable thumbnail'],
  'youtube-banner': ['youtube banner', 'channel art', 'youtube channel art', 'channel banner', 'header', 'cover image'],
  'podcast-cover': ['podcast cover', 'podcast artwork', 'podcast art', 'show cover', 'audio cover', 'episode art'],
  video: ['video', 'video template', 'youtube video', 'motion graphics', 'animated video', 'mp4', 'gif', 'animation', 'animated', 'motion'],
};
const SIZE: Record<Cat6, string[]> = {
  'youtube-thumbnail': ['16:9', '1280 x 720', 'landscape', 'hd'],
  'youtube-banner': ['2560 x 1440', 'wide', 'channel header', 'safe area'],
  'podcast-cover': ['square', '3000 x 3000', '1:1'],
  video: ['16:9', '1920 x 1080', 'full hd', 'landscape video'],
};
const TOPIC: Record<string, string[]> = {
  business: ['business', 'entrepreneur', 'startup', 'company'], marketing: ['marketing', 'growth', 'brand', 'promotion'],
  ecommerce: ['ecommerce', 'product', 'online shop', 'unboxing'], technology: ['technology', 'tech', 'gadgets', 'software', 'coding'],
  science: ['science', 'space', 'experiment', 'explainer'], news: ['news', 'explainer', 'update', 'current affairs'],
  education: ['education', 'tutorial', 'how to', 'study', 'lesson'], health: ['health', 'wellness', 'nutrition', 'self care'],
  fitness: ['fitness', 'workout', 'gym', 'training', 'sport'], beauty: ['beauty', 'makeup', 'skincare', 'routine'],
  fashion: ['fashion', 'style', 'outfit', 'lookbook'], lifestyle: ['lifestyle', 'vlog', 'daily life', 'home'],
  food: ['food', 'recipe', 'cooking', 'kitchen'], travel: ['travel', 'trip', 'vlog', 'adventure', 'destination'],
  'real-estate': ['real estate', 'property', 'house tour', 'home tour'], finance: ['finance', 'money', 'budget', 'investing'],
  music: ['music', 'song', 'playlist', 'audio'], gaming: ['gaming', 'gameplay', 'streamer', 'esports'],
  kids: ['kids', 'family', 'children', 'learning'], nature: ['nature', 'outdoors', 'hiking', 'wildlife'],
  motivation: ['motivation', 'mindset', 'productivity', 'self improvement'], celebration: ['celebration', 'event', 'party'],
  humor: ['comedy', 'funny', 'humor', 'sketch'], nonprofit: ['nonprofit', 'community', 'charity'], elegant: ['elegant', 'luxury', 'classy'],
  minimal: ['minimal', 'clean', 'simple'], bold: ['bold', 'eye catching', 'high contrast'], retro: ['retro', 'vintage', 'throwback'],
  love: ['love', 'relationships', 'couple'], religion: ['faith', 'reflection', 'spiritual'],
};
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'high end', 'cinematic', 'aesthetic'],
  professional: ['style:professional', 'professional', 'corporate', 'clean layout', 'business style'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'gen z'],
};
const ANIM = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const PREFIX: Record<Cat6, string> = { 'youtube-thumbnail': 'yt', 'youtube-banner': 'ytb', 'podcast-cover': 'pod', video: 'vd' };
const PRESET: Record<Cat6, string> = { 'youtube-thumbnail': 'yt-thumb', 'youtube-banner': 'yt-banner', 'podcast-cover': 'podcast-cover', video: 'video-landscape' };
const USE: Record<Cat6, string[]> = {
  'youtube-thumbnail': ['youtube', 'creator', 'content creator', 'click through'],
  'youtube-banner': ['youtube', 'creator', 'channel', 'profile header'],
  'podcast-cover': ['podcast', 'show art', 'spotify style', 'audio show'],
  video: ['youtube', 'creator', 'video intro', 'social video'],
};

export interface Opt { anim?: boolean; ph?: string }

/** One W6-G entry. id = <yt|ytb|pod|vd>6g-<slug>. */
export function g6(cat: Cat6, slug: string, layout: string, th: string, tyId: string, title: string, topics: string | string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry {
  const T = G6THEMES[th];
  const Y = G6TYPES[tyId];
  if (!T) throw new Error(`w6g: unknown theme ${th}`);
  if (!Y) throw new Error(`w6g: unknown type ${tyId}`);
  const anim = cat === 'video' || !!o.anim;
  const tl = Array.isArray(topics) ? topics : [topics];
  const tags = [
    ...FORMAT[cat], ...SIZE[cat], ...USE[cat], ...tl.map((t) => `topic:${t}`), ...tl.flatMap((t) => TOPIC[t] ?? [t]),
    ...TIER[tier], ...extra, ...T.words, T.mood, Y.word, T.t.dark ? 'dark' : 'light', 'english', 'editable',
    ...(anim ? ANIM : []), ...(anim && cat !== 'video' ? [`animated ${cat.replace('-', ' ')}`] : []),
  ];
  return {
    id: `${PREFIX[cat]}6g-${slug}`, cat, layout, pal: T.pal, fonts: Y.pair, preset: PRESET[cat],
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), th, ty: tyId, ...(anim ? { anim: '1' } : {}), ...(o.ph ? { ph: o.ph } : {}) } },
  };
}
