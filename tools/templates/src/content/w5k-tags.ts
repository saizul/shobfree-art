/**
 * W5-K tag helper: occasion format words + synonyms, ≥ 1 topic:<id>, use case, size words, palette colours, mood,
 * font style (w4i-tags `tags()`); animated entries also get the motion words and labels.anim = '1' (layouts keep their motion).
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const MOTION = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const SIZE: Record<string, string[]> = {
  'fb-post': ['square', 'facebook post', 'instagram post', 'social media post', '1:1'],
  story: ['story', 'instagram story', 'facebook story', '9:16', 'vertical', 'whatsapp status'],
  'invitation-5x7': ['5x7 card', 'printable', 'card', 'invitation card', 'print'],
  'web-banner': ['web banner', 'website banner', 'banner', 'header', '1200x628', 'landscape'],
  a4: ['a4', 'printable', 'a4 printable', 'print', 'document'],
};
const MOTION_SIZE: Record<string, string[]> = { story: ['reel', 'tiktok', 'instagram reel'], 'fb-post': ['animated post', 'instagram video'], 'web-banner': ['animated banner', 'html5 banner'], 'invitation-5x7': ['e-card', 'video card'], a4: [] };

export interface Opt { anim?: boolean }
/** Entry factory for one occasion category; the last argument `true` makes the template animated. */
export const occ =
  (cat: string, format: string[]) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset: string, anim = false): Entry => ({
    id, cat, layout, pal, fonts,
    title: { en: title },
    tags: baseTags([...format, ...(anim ? MOTION : [])], Array.isArray(topics) ? topics : [topics], [...extra, ...(SIZE[preset] ?? []), ...(anim ? MOTION_SIZE[preset] ?? [] : [])], pal, fonts),
    locale: 'en',
    copy: anim ? { ...copy, labels: { ...(copy.labels ?? {}), anim: '1' } } : copy,
    preset,
  });
