/** W5-O tag helper: format words + synonyms, topic + topic synonyms, use case, size word, colours / mood / style (w4i `tags()`), animation words. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags } from './w4i-tags.ts';

const FORMAT: Record<string, string[]> = {
  'instagram-post': ['instagram post', 'instagram', 'ig post', 'social media post', 'social post'],
  'facebook-post': ['facebook post', 'facebook', 'fb post', 'social media post', 'social post'],
  story: ['story', 'instagram story', 'facebook story', 'vertical', 'social media story'],
};
const SIZE: Record<string, string[]> = {
  'ig-post': ['square', 'square 1:1'], 'ig-portrait': ['portrait', 'portrait 4:5'], 'fb-post': ['square', 'square 1:1'], 'fb-portrait': ['portrait', 'portrait 4:5'],
  story: ['vertical 9:16', '1080x1920'], 'whatsapp-status': ['vertical 9:16', 'whatsapp status', 'status'],
};
const TOPIC: Record<string, string[]> = {
  gaming: ['gaming', 'gamer', 'esports', 'video games', 'streamer'],
  humor: ['humor', 'funny', 'meme', 'joke', 'relatable'],
  news: ['news', 'media', 'journalism', 'update', 'headline'],
  politics: ['politics', 'civic', 'election', 'community', 'campaign'],
  fashion: ['fashion', 'style', 'clothing', 'outfit', 'apparel'],
  religion: ['faith', 'religion', 'worship', 'spiritual', 'community'],
  nonprofit: ['nonprofit', 'charity', 'donate', 'volunteer', 'fundraising'],
  memorial: ['memorial', 'tribute', 'remembrance', 'in loving memory', 'condolence'],
  science: ['science', 'stem', 'facts', 'research', 'education'],
  retro: ['retro', 'vintage', 'throwback', 'nostalgia', 'old school'],
};
const ANIM = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const PREFIX: Record<string, string> = { 'instagram-post': 'ig', 'facebook-post': 'fb', story: 'st' };
const DEF_PRESET: Record<string, string> = { 'instagram-post': 'ig-post', 'facebook-post': 'fb-post', story: 'story' };

/**
 * One W5-O entry. `cat` = instagram-post | facebook-post | story; `slug` without prefix (id = <ig|fb|st>5o-<slug>);
 * `anim` adds motion (labels.anim) and the animation search words.
 */
export function o(cat: 'instagram-post' | 'facebook-post' | 'story', slug: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset?: string, anim = false): Entry {
  const p = preset ?? DEF_PRESET[cat]!;
  const tl = Array.isArray(topics) ? topics : [topics];
  const fmt = [...FORMAT[cat]!, ...SIZE[p]!, ...tl.flatMap((t) => TOPIC[t] ?? []), ...(anim ? [...ANIM, ...(cat === 'story' ? ['reel', 'tiktok'] : ['animated post'])] : [])];
  return {
    id: `${PREFIX[cat]}5o-${slug}`, cat, layout, pal, fonts, preset: p,
    title: { en: title },
    tags: tags(fmt, tl, extra, pal, fonts),
    locale: 'en',
    copy: anim ? { ...copy, labels: { ...(copy.labels ?? {}), anim: '1' } } : copy,
  };
}
