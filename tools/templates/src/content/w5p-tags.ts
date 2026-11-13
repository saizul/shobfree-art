/** W5-P tag helper: channel-art format words + synonyms, ≥ 1 topic:<id>, use case, size words, colour, mood, style. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

export type P5Cat = 'youtube-thumbnail' | 'youtube-banner' | 'facebook-cover' | 'linkedin-banner' | 'x-header' | 'podcast-cover';
const FORMAT: Record<P5Cat, string[]> = {
  'youtube-thumbnail': ['youtube thumbnail', 'video thumbnail', 'thumbnail', 'youtube', 'video cover', 'clickable thumbnail'],
  'youtube-banner': ['youtube banner', 'youtube channel art', 'channel art', 'channel banner', 'youtube header', 'youtube'],
  'facebook-cover': ['facebook cover', 'cover photo', 'facebook banner', 'facebook header', 'page cover', 'facebook'],
  'linkedin-banner': ['linkedin banner', 'linkedin background', 'linkedin cover', 'profile banner', 'professional header', 'linkedin'],
  'x-header': ['x header', 'twitter header', 'twitter banner', 'x banner', 'profile header', 'twitter'],
  'podcast-cover': ['podcast cover', 'podcast art', 'podcast artwork', 'show artwork', 'cover art', 'podcast'],
};
const SIZE: Record<string, string[]> = {
  'yt-thumb': ['16:9', '1280x720', 'landscape'],
  'yt-banner': ['2560x1440', 'channel art safe area', 'wide'],
  'fb-cover': ['1640x624', 'wide', 'banner size'],
  'fb-event': ['event cover', '1920x1005', 'facebook event'],
  'li-banner': ['1584x396', 'wide', 'profile background'],
  'x-header': ['1500x500', 'wide', '3:1'],
  'podcast-cover': ['square', '3000x3000', '1:1'],
};
const PRESET: Record<P5Cat, string> = {
  'youtube-thumbnail': 'yt-thumb', 'youtube-banner': 'yt-banner', 'facebook-cover': 'fb-cover', 'linkedin-banner': 'li-banner', 'x-header': 'x-header', 'podcast-cover': 'podcast-cover',
};

/** Entry factory per category. `theme` = use-case words added to every entry made by this factory. */
export const mk =
  (cat: P5Cat, theme: string[] = []) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset?: string): Entry => {
    const p = preset ?? PRESET[cat];
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags(FORMAT[cat], Array.isArray(topics) ? topics : [topics], [...theme, ...extra, ...(SIZE[p] ?? []), 'channel art', 'creator'], pal, fonts),
      locale: 'en', copy, ...(p !== PRESET[cat] ? { preset: p } : {}),
    };
  };
