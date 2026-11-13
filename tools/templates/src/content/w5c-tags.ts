/** W5-C tag helpers: animated posts, GIF stickers, animated quotes (format synonyms + animation words + topic + colour/mood/style). */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags } from './w4i-tags.ts';

const ANIM = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const F_POST = ['animated post', 'animated social post', 'moving post', 'video post', 'instagram post', 'facebook post', 'social media post', ...ANIM];
const F_STICK = ['gif sticker', 'sticker', 'animated sticker', 'gif', 'transparent', 'transparent background', 'png sticker', 'reaction', 'loop', 'looping', 'animated', 'animation', 'motion', 'whatsapp sticker', 'story sticker', 'emoji'];
const F_QUOTE = ['quote', 'quote card', 'quote post', 'quotes', 'saying', 'words', ...ANIM];
const SIZE: Record<string, string> = { 'ig-post': 'square 1:1', 'ig-portrait': 'portrait 4:5', 'fb-post': 'square 1:1', story: 'vertical 9:16', sticker: 'square sticker 500' };

const topicList = (t: string | string[]) => (Array.isArray(t) ? t : [t]);

/** Animated post (category animated-post; preset ig-post / ig-portrait / fb-post). */
export const ap = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset = 'ig-post'): Entry => ({
  id, cat: 'animated-post', layout, pal, fonts, preset,
  title: { en: title },
  tags: tags([...F_POST, SIZE[preset]!, ...(preset === 'ig-portrait' ? ['instagram portrait'] : [])], topicList(topics), extra, pal, fonts),
  locale: 'en', copy,
});
/** GIF sticker (category gif-sticker; preset sticker; transparent background). */
export const gs = (id: string, layout: string, pal: string, title: string, topics: string | string[], extra: string[], copy: Copy): Entry => ({
  id, cat: 'gif-sticker', layout, pal, fonts: 'fredoka-nunito', preset: 'sticker',
  title: { en: title },
  tags: tags([...F_STICK, SIZE.sticker!], topicList(topics), extra, pal, 'fredoka-nunito'),
  locale: 'en', copy,
});
/** Animated quote (category quote; preset ig-post / story). */
export const aq = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset = 'ig-post'): Entry => ({
  id, cat: 'quote', layout, pal, fonts, preset,
  title: { en: title },
  tags: tags([...F_QUOTE, SIZE[preset]!, ...(preset === 'story' ? ['instagram story', 'reel', 'tiktok'] : ['instagram post'])], topicList(topics), extra, pal, fonts),
  locale: 'en', copy,
});
