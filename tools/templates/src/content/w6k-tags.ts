/**
 * W6-K entry helper: id prefix per category, palette + font pair derived from the W6-K theme / type system (labels.th /
 * labels.ty), quality tier (`style:premium|professional|modern` + human style words), format / size / topic synonyms,
 * colour + mood words, animation words. No counts in any title, tag or copy.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { K_THEMES, K_TYPES } from '../layouts/w6k-kit.ts';

export type Cat6 = 'certificate' | 'newsletter' | 'planner' | 'worksheet' | 'notice';
export type Tier = 'premium' | 'professional' | 'modern';

const FORMAT: Record<Cat6, string[]> = {
  certificate: ['certificate', 'certificate template', 'award', 'award certificate', 'diploma', 'recognition', 'printable certificate'],
  newsletter: ['newsletter', 'newsletter template', 'bulletin', 'company newsletter', 'email newsletter', 'news update'],
  planner: ['planner', 'planner page', 'printable planner', 'organizer', 'tracker', 'schedule'],
  worksheet: ['worksheet', 'printable worksheet', 'activity sheet', 'classroom', 'homework', 'teacher resource', 'education'],
  notice: ['notice', 'announcement', 'notice board', 'public notice', 'update', 'information sign'],
};
const SIZE: Record<string, string[]> = {
  certificate: ['a4 landscape', 'landscape', 'printable'],
  a4: ['a4', 'portrait', 'printable', 'print'],
  'fb-post': ['square', 'social media', 'facebook post'],
};
const TOPIC: Record<string, string[]> = {
  business: ['business', 'company', 'office', 'corporate'],
  marketing: ['marketing', 'social media', 'content'],
  ecommerce: ['online shop', 'store', 'orders'],
  technology: ['technology', 'tech', 'software', 'it'],
  science: ['science', 'stem', 'lab'],
  news: ['news', 'update', 'bulletin'],
  education: ['education', 'school', 'learning', 'students'],
  health: ['health', 'wellness', 'care'],
  fitness: ['fitness', 'workout', 'gym', 'sport'],
  beauty: ['beauty', 'salon', 'spa'],
  fashion: ['fashion', 'style'],
  lifestyle: ['lifestyle', 'everyday', 'home'],
  food: ['food', 'meals', 'kitchen', 'cooking'],
  travel: ['travel', 'trip'],
  'real-estate': ['real estate', 'property', 'residents', 'building'],
  finance: ['finance', 'money', 'budget'],
  music: ['music', 'band', 'choir'],
  kids: ['kids', 'children', 'primary school', 'elementary'],
  nature: ['nature', 'outdoors', 'environment', 'green'],
  celebration: ['celebration', 'achievement', 'event'],
  motivation: ['motivation', 'goals', 'productivity'],
  nonprofit: ['nonprofit', 'charity', 'volunteer', 'community'],
  religion: ['community', 'faith', 'congregation'],
  minimal: ['minimal', 'simple', 'clean'],
  elegant: ['elegant', 'classic', 'formal'],
  bold: ['bold', 'eye catching', 'statement'],
  retro: ['retro', 'vintage'],
  love: ['love', 'wedding', 'couple'],
  memorial: ['memorial', 'tribute'],
};
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'elegant design', 'high end'],
  professional: ['style:professional', 'professional', 'corporate', 'clean layout', 'business style'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'bold design'],
};
const ANIM = ['animated', 'animation', 'motion', 'gif', 'video', 'mp4', 'digital'];
const PREFIX: Record<Cat6, string> = { certificate: 'ce', newsletter: 'nl', planner: 'pl', worksheet: 'ws', notice: 'nt' };
const DEF_PRESET: Record<Cat6, string> = { certificate: 'certificate', newsletter: 'a4', planner: 'a4', worksheet: 'a4', notice: 'a4' };

export interface Opt { preset?: string; anim?: boolean; ph?: string }

/** One W6-K entry. id = <ce|nl|pl|ws|nt>6k-<slug>. */
export function k6(cat: Cat6, slug: string, layout: string, thId: string, tyId: string, title: string, topics: string | string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry {
  const T = K_THEMES[thId];
  const Y = K_TYPES[tyId];
  if (!T) throw new Error(`w6k: unknown theme ${thId}`);
  if (!Y) throw new Error(`w6k: unknown type ${tyId}`);
  const preset = o.preset ?? DEF_PRESET[cat];
  const tl = Array.isArray(topics) ? topics : [topics];
  const tags = [
    ...FORMAT[cat], ...(SIZE[preset] ?? []), ...tl.map((t) => `topic:${t}`), ...tl.flatMap((t) => TOPIC[t] ?? [t]),
    ...TIER[tier], ...extra, ...T.words, T.mood, Y.word, T.t.dark ? 'dark' : 'light', 'editable', 'template', 'english',
    ...(o.anim ? [...ANIM, `animated ${cat}`] : []),
  ];
  return {
    id: `${PREFIX[cat]}6k-${slug}`, cat, layout, pal: T.pal, fonts: Y.pair, preset,
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), th: thId, ty: tyId, ...(o.anim ? { anim: '1' } : {}), ...(o.ph ? { ph: o.ph } : {}) } },
  };
}
