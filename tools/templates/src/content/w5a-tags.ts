/** W5-A tag helper for animated 9:16 reels: reel / TikTok / shorts synonyms, animation words, topic, use case, colour, mood, style. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags } from './w4i-tags.ts';

const F_REEL = ['reel', 'instagram reel', 'tiktok', 'tiktok video', 'youtube shorts', 'shorts', 'short video', 'vertical video', 'video', 'animated', 'animation', 'motion', 'motion graphics', 'gif', 'mp4', '9:16'];

/** Reel entry: category `reel`, preset `video-vertical`, rich tags. `extra` = use case / synonyms / style words. */
export const reel = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy): Entry => ({
  id, cat: 'reel', layout, pal, fonts, preset: 'video-vertical',
  title: { en: title },
  tags: tags(F_REEL, Array.isArray(topics) ? topics : [topics], extra, pal, fonts),
  locale: 'en', copy,
});
