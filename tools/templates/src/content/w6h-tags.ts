/**
 * W6-H entry helper: id prefix per category, palette + font pair derived from the W6-H theme / type system (labels.th /
 * labels.ty), quality tier (`style:premium|professional|modern` + human style words), format / size / occasion synonyms,
 * colour + mood words, animation words. No counts in any title, tag or copy.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { THEMES, TYPES } from '../layouts/w6h-kit.ts';

export type Cat = 'invitation' | 'wedding' | 'save-the-date' | 'greeting-card';
export type Tier = 'premium' | 'professional' | 'modern';

const FORMAT: Record<Cat, string[]> = {
  invitation: ['invitation', 'invite', 'invitation card', 'party invitation', 'event invitation', 'printable invitation'],
  wedding: ['wedding', 'wedding card', 'wedding stationery', 'wedding invitation', 'marriage', 'bride and groom'],
  'save-the-date': ['save the date', 'save-the-date card', 'date announcement', 'wedding announcement', 'mark your calendar'],
  'greeting-card': ['greeting card', 'card', 'note card', 'printable card', 'message card'],
};
const SIZE: Record<string, string[]> = {
  'invitation-5x7': ['5x7', '5 x 7 in', 'portrait card', 'print ready'],
  postcard: ['postcard', '6x4', 'landscape card', 'print ready'],
};
const TOPIC: Record<string, string[]> = {
  love: ['love', 'romance', 'couple'],
  celebration: ['celebration', 'party', 'event'],
  kids: ['kids', 'children', 'family'],
  elegant: ['elegant', 'luxury', 'classy'],
  minimal: ['minimal', 'simple', 'clean'],
  nature: ['nature', 'botanical', 'garden'],
  business: ['business', 'corporate', 'company event'],
  food: ['food', 'dinner', 'menu'],
  travel: ['travel', 'destination', 'getaway'],
  education: ['education', 'school', 'graduation'],
  retro: ['retro', 'vintage', 'seventies'],
  bold: ['bold', 'colorful', 'statement'],
  memorial: ['memorial', 'sympathy', 'condolence'],
  music: ['music', 'dancing', 'live music'],
  lifestyle: ['lifestyle', 'home', 'everyday'],
  health: ['health', 'get well', 'recovery'],
};
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'high end', 'fine stationery'],
  professional: ['style:professional', 'professional', 'classic', 'clean layout', 'formal'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'minimalist'],
};
const ANIM = ['animated', 'animation', 'motion', 'gif', 'video', 'mp4', 'digital invitation', 'e-invite', 'e-card', 'online card'];
const PREFIX: Record<Cat, string> = { invitation: 'iv', wedding: 'wd', 'save-the-date': 'sd', 'greeting-card': 'gc' };
const DEF_PRESET: Record<Cat, string> = { invitation: 'invitation-5x7', wedding: 'invitation-5x7', 'save-the-date': 'postcard', 'greeting-card': 'invitation-5x7' };

export interface Opt { preset?: string; anim?: boolean; ph?: string; labels?: Record<string, string> }

/** One W6-H entry. id = <iv|wd|sd|gc>6h-<slug>. `th` theme id, `ty` type id (from w6h-kit). */
export function h6(cat: Cat, slug: string, layout: string, th: string, tyId: string, title: string, topics: string | string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry {
  const T = THEMES[th];
  const Y = TYPES[tyId];
  if (!T) throw new Error(`w6h: unknown theme ${th}`);
  if (!Y) throw new Error(`w6h: unknown type ${tyId}`);
  const preset = o.preset ?? DEF_PRESET[cat];
  const tl = Array.isArray(topics) ? topics : [topics];
  const tags = [
    ...FORMAT[cat], ...(SIZE[preset] ?? []), ...tl.map((t) => `topic:${t}`), ...tl.flatMap((t) => TOPIC[t] ?? [t]),
    ...TIER[tier], ...extra, ...T.words, T.mood, Y.word, 'editable', 'free template', 'english',
    ...(o.anim ? ANIM : []),
  ];
  return {
    id: `${PREFIX[cat]}6h-${slug}`, cat, layout, pal: T.pal, fonts: Y.pair, preset,
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), ...(o.labels ?? {}), th, ty: tyId, ...(o.anim ? { anim: '1' } : {}), ...(o.ph ? { ph: o.ph } : {}) } },
  };
}
