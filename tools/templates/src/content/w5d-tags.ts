/** W5-D tag helper: video / logo-animation / stream format words + motion synonyms, ≥ 1 topic:<id>, use case, size, colour, mood, style. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const MOTION = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const FORMAT: Record<string, string[]> = {
  video: ['video', 'youtube video', 'video template', 'landscape video', 'hd video', '1080p'],
  'logo-animation': ['logo animation', 'animated logo', 'logo reveal', 'logo intro', 'logo sting', 'brand animation'],
  stream: ['stream', 'streaming', 'live stream', 'twitch', 'streamer', 'stream graphics'],
};
const SIZE: Record<string, string[]> = {
  'video-landscape': ['16:9', 'landscape', 'widescreen', '1920x1080'],
  logo: ['square', '1:1', 'logo size'],
  'twitch-banner': ['twitch banner', 'profile banner', 'channel banner', 'header'],
};

/** Entry factory. `theme` = use-case words added to every entry of a pack (e.g. 'youtube intro', 'channel intro'). */
export const mk =
  (cat: 'video' | 'logo-animation' | 'stream', theme: string[], preset = 'video-landscape') =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, presetOverride?: string): Entry => {
    const p = presetOverride ?? preset;
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags([...FORMAT[cat]!, ...MOTION], Array.isArray(topics) ? topics : [topics], [...theme, ...extra, ...(SIZE[p] ?? [])], pal, fonts),
      locale: 'en', copy, preset: p,
    };
  };
