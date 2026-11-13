/** W5-L tag + entry helper: occasion words, ≥ 1 topic:<id>, use case, size words, colour, mood, style; motion words for animated ones. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const MOTION = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const SIZE: Record<string, string[]> = {
  'fb-post': ['square', '1:1', 'facebook post', 'instagram post', 'social media post'],
  story: ['story', 'instagram story', 'facebook story', '9:16', 'vertical', 'whatsapp status', 'poster'],
  'invitation-5x7': ['5x7 card', 'greeting card', 'printable', 'card', 'e-card'],
};
const MOTION_SIZE: Record<string, string[]> = { 'fb-post': ['animated post'], story: ['reel', 'tiktok', 'story video'], 'invitation-5x7': ['animated card', 'e-card video'] };

export type P = 'fb-post' | 'story' | 'invitation-5x7';
/** Entry factory for one category; pass `true` as the last argument for an animated template. */
export const mk =
  (cat: string, format: string[]) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset: P = 'fb-post', anim = false): Entry => ({
    id, cat, layout, pal, fonts,
    title: { en: title },
    tags: baseTags(
      [...format, ...(anim ? ['animated greeting', ...MOTION] : ['greeting', 'template', 'editable'])],
      Array.isArray(topics) ? topics : [topics],
      [...extra, ...(SIZE[preset] ?? []), ...(anim ? MOTION_SIZE[preset] ?? [] : [])],
      pal, fonts,
    ),
    locale: 'en',
    copy: anim ? { ...copy, labels: { ...(copy.labels ?? {}), anim: '1' } } : copy,
    preset,
  });
