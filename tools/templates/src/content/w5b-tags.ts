/** W5-B tag helper: animated-post format words + motion synonyms, ≥ 1 topic:<id>, use-case keywords, size, colour, mood, style. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const MOTION = ['animated post', 'animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4', 'animated social post', 'social media post'];

/**
 * Entry factory for category `animated-post`. `theme` = use-case words (sale, launch, …) added to every entry of a pack.
 * Preset: 'ig-post' (1:1, default), 'ig-portrait' (4:5) or 'fb-post' (1:1 Facebook).
 */
export const mk =
  (theme: string[]) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset: 'ig-post' | 'ig-portrait' | 'fb-post' = 'ig-post'): Entry => {
    const size = preset === 'ig-portrait' ? ['portrait 4:5', 'instagram portrait', 'instagram post', 'instagram video'] : preset === 'fb-post' ? ['square', 'facebook post', 'facebook video', 'facebook'] : ['square', 'instagram post', 'instagram video', 'instagram'];
    return {
      id, cat: 'animated-post', layout, pal, fonts,
      title: { en: title },
      tags: baseTags(MOTION, Array.isArray(topics) ? topics : [topics], [...theme, ...extra, ...size], pal, fonts),
      locale: 'en', copy, preset,
    };
  };
