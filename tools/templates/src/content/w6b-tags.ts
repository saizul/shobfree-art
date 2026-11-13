/**
 * W6-B entry factories: story (9:16 static or animated), reel (always animated), Pinterest pin (2:3).
 * Tags = format + synonyms + size words, topic:<id>, quality tier (style:premium / style:professional / style:modern
 * + human style words), use case, palette colours / mood / font style (W4-I `tags()`), tone colours, motion words.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags } from './w4i-tags.ts';

export type Tier = 'premium' | 'professional' | 'modern';
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'high end', 'elegant', 'refined'],
  professional: ['style:professional', 'professional', 'corporate', 'clean', 'business'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'bold'],
};
const TONE_WORDS: Record<string, string[]> = {
  sage: ['sage green', 'cream', 'muted'], noir: ['black', 'gold', 'champagne'], oat: ['beige', 'oat', 'rust'], cobalt: ['cobalt blue', 'cream'],
  plum: ['plum', 'peach'], glacier: ['icy blue', 'teal'], acid: ['neon', 'lime', 'dark'], tangerine: ['orange', 'tangerine', 'cream'],
  olive: ['olive green', 'khaki'], rosewood: ['burgundy', 'rose'], navy: ['navy', 'blue'], swiss: ['red', 'off white'], lilac: ['lilac', 'violet'],
  butter: ['butter yellow', 'blue'], forest: ['dark green', 'gold'], blush: ['blush pink', 'rose'], ocean: ['deep blue', 'yellow'],
  chalk: ['black and white', 'minimal'], mocha: ['brown', 'caramel'], mint: ['mint', 'green'],
};

const F_STORY = ['story', 'instagram story', 'facebook story', 'whatsapp status', 'story template', 'vertical', 'vertical story', '9:16', '1080x1920', 'social media'];
const F_REEL = ['reel', 'instagram reel', 'tiktok', 'tiktok video', 'youtube shorts', 'shorts', 'short video', 'vertical video', 'video', 'animated', 'animation', 'motion', 'motion graphics', 'gif', 'mp4', '9:16'];
const F_PIN = ['pinterest pin', 'pinterest', 'pin', 'pinterest graphic', 'idea pin', 'tall pin', 'vertical', '2:3', '1000x1500', 'social media'];
const MOTION = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];

interface Opt { tier: Tier; extra: string[]; anim?: boolean }
function build(cat: string, preset: string, format: string[], id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], o: Opt, copy: Copy, motionWords: string[]): Entry {
  const tone = copy.labels?.tone;
  const extra = [...TIER[o.tier], ...o.extra, ...(tone ? TONE_WORDS[tone] ?? [] : []), ...(o.anim ? motionWords : [])];
  const labels = { ...(copy.labels ?? {}), ...(o.anim ? { anim: '1' } : {}) };
  return {
    id, cat, layout, pal, fonts, preset,
    title: { en: title },
    tags: tags(format, Array.isArray(topics) ? topics : [topics], extra, pal, fonts),
    locale: 'en',
    copy: { ...copy, labels },
  };
}
/** Story: static unless o.anim. */
export const story = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], o: Opt, copy: Copy) =>
  build('story', 'story', F_STORY, id, layout, pal, fonts, title, topics, o, copy, [...MOTION, 'animated story', 'reel', 'tiktok']);
/** Reel: always animated. */
export const reel = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], o: Omit<Opt, 'anim'>, copy: Copy) =>
  build('reel', 'video-vertical', F_REEL, id, layout, pal, fonts, title, topics, { ...o, anim: true }, copy, []);
/** Pinterest pin: static unless o.anim (video / idea pin). */
export const pin = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], o: Opt, copy: Copy) =>
  build('pinterest-pin', 'pinterest', F_PIN, id, layout, pal, fonts, title, topics, o, copy, [...MOTION, 'video pin', 'animated pin']);
