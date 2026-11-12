/** W4-M tag helper: format words + synonyms, ≥ 1 topic:<id>, personal/everyday use-case keywords, colour, mood, style, 'english'. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

/** Entry factory for a category with automatic tags. `extra` = occasion / use-case keywords and synonyms. */
export const mk =
  (cat: string, format: string[], preset?: string, base: string[] = []) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, presetOverride?: string): Entry => {
    const p = presetOverride ?? preset;
    const size = p === 'story' ? ['vertical 9:16'] : p === 'whatsapp-status' ? ['whatsapp status', 'whatsapp', 'status', 'vertical 9:16'] : p === 'ig-portrait' || p === 'fb-portrait' ? ['portrait 4:5'] : p === 'pinterest' ? ['vertical 2:3'] : p === 'a4' ? ['a4', 'printable', 'print'] : p === 'a3' ? ['a3', 'printable'] : p === 'a5' ? ['a5', 'printable'] : ['square'];
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags([...format, ...base], Array.isArray(topics) ? topics : [topics], [...extra, ...size], pal, fonts),
      locale: 'en', copy, ...(p ? { preset: p } : {}),
    };
  };

export const F_IG = ['instagram post', 'instagram', 'social media post'];
export const F_FB = ['facebook post', 'facebook', 'social media post'];
export const F_STORY = ['story', 'instagram story', 'facebook story'];
export const F_PIN = ['pinterest pin', 'pinterest', 'pin'];
export const F_COLLAGE = ['photo collage', 'collage', 'photo grid', 'picture collage', 'drag and drop photos', 'photo frame'];
export const F_PERSONAL = ['personal', 'everyday'];
export const F_PLANNER = ['planner', 'printable', 'organizer', 'template sheet'];
export const F_NOTICE = ['notice', 'sign', 'printable sign'];
export const F_POSTER = ['poster', 'print poster', 'wall poster'];
export const F_FLYER = ['flyer', 'leaflet', 'handout'];
export const F_BDAY = ['birthday', 'birthday wishes', 'happy birthday', 'birthday post'];
export const F_QUOTE = ['quote', 'quote card', 'inspirational quote', 'saying'];
export const F_ANN = ['announcement', 'news', 'life update'];
