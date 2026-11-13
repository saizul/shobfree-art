/** W6-C entry + tag helper: format synonyms, size words, topics, quality tier (style:premium|professional|modern), theme colours, mood, type style. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { theme6, style6 } from '../layouts/w6c-kit.ts';

export const ANIM = ['animated', 'animation', 'motion', 'slide transitions', 'animated presentation', 'video', 'mp4', 'gif'];
const F: Record<string, string[]> = {
  presentation: ['presentation', 'slides', 'slide deck', 'deck', 'powerpoint', 'keynote', 'google slides', '16:9', 'widescreen', 'business presentation'],
  'report-cover': ['report cover', 'cover page', 'report', 'title page', 'document cover', 'a4', 'printable', 'annual report cover'],
  infographic: ['infographic', 'info graphic', 'data visualization', 'chart', 'statistics', 'long graphic', 'visual guide', 'tall'],
  proposal: ['proposal', 'business proposal', 'project proposal', 'pitch document', 'quote', 'printable', 'document'],
};
export type Tier = 'premium' | 'professional' | 'modern';
const TIER_WORDS: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'high end', 'stylish'],
  professional: ['style:professional', 'professional', 'corporate', 'clean'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary'],
};
export interface Opt { th: string; st: string; tier: Tier; anim?: boolean; preset?: string; style?: string[] }
/** Entry with tags. Theme + type style go to labels.th / labels.st. */
export function entry(cat: string, id: string, layout: string, title: string, topics: string[], extra: string[], copy: Copy, o: Opt): Entry {
  const t = theme6(o.th), s = style6(o.st);
  const dark = /^#[0-3]/.test(t.bg);
  const tags = [...F[cat]!, ...topics.map((x) => `topic:${x}`), ...TIER_WORDS[o.tier], ...(o.style ?? []), ...extra, ...t.colours, t.mood, s.style, dark ? 'dark' : 'light', 'english', 'editable', 'template', ...(o.anim ? ANIM : [])];
  return {
    id, cat, layout, pal: t.pal, fonts: s.pair,
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), th: o.th, st: o.st, ...(o.anim ? { anim: '1' } : {}) } },
    ...(o.preset ? { preset: o.preset } : {}),
  };
}
