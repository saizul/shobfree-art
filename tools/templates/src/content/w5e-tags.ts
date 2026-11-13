/** W5-E tag helpers: animated invitations + animated greetings (motion words, ≥ 1 topic:<id>, use case, size, colour, mood, style). */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const MOTION = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const SIZE: Record<string, string[]> = {
  'video-vertical': ['vertical video', '9:16', 'reel', 'tiktok', 'instagram story video', 'whatsapp video'],
  'ig-portrait': ['portrait 4:5', 'instagram portrait', 'instagram post', 'instagram video'],
  'fb-post': ['square', 'facebook post', 'instagram post', 'social media post'],
  story: ['story', 'instagram story', 'facebook story', '9:16', 'vertical', 'reel'],
  'invitation-5x7': ['5x7 card', 'card', 'printable', 'e-card'],
  'whatsapp-status': ['whatsapp status', 'status video', '9:16', 'vertical'],
};

type P = 'video-vertical' | 'ig-portrait';
/** Animated invitation entry (category `animated-invitation`); `theme` = occasion words added to every entry of a pack. */
export const inv =
  (theme: string[]) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset: P = 'video-vertical'): Entry => ({
    id, cat: 'animated-invitation', layout, pal, fonts,
    title: { en: title },
    tags: baseTags(['animated invitation', 'video invitation', 'invitation', 'invite', 'e-invite', 'digital invitation', ...MOTION], Array.isArray(topics) ? topics : [topics], [...theme, ...extra, ...(SIZE[preset] ?? [])], pal, fonts),
    locale: 'en', copy, preset,
  });

/** Animated greeting entry for an occasion category (birthday, christmas, …). */
export const greet =
  (cat: string, format: string[]) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset: string): Entry => ({
    id, cat, layout, pal, fonts,
    title: { en: title },
    tags: baseTags([...format, 'animated greeting', 'animated card', 'greeting', 'wishes', ...MOTION], Array.isArray(topics) ? topics : [topics], [...extra, ...(SIZE[preset] ?? [])], pal, fonts),
    locale: 'en', copy, preset,
  });
