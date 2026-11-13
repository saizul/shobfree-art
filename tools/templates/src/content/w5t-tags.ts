/** W5-T tag helper: format words + synonyms, ≥ 1 topic:<id>, use-case words, size words, colour, mood, style, 'english'. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const SIZE: Record<string, string[]> = {
  infographic: ['tall', 'vertical', 'long infographic', '1080 x 2700'],
  'calendar-a4': ['a4 landscape', 'landscape', 'printable', 'pdf'],
  a4: ['a4', 'printable', 'pdf', 'print'],
  newspaper: ['tabloid', '11 x 17', 'print'],
  pinterest: ['2:3', 'vertical', '1000 x 1500'],
  'fb-post': ['square', 'social media', 'facebook post'],
};
const HF: Record<string, string> = {
  'playfair-display': 'elegant serif', 'bodoni-moda': 'fashion serif', 'dm-serif-display': 'editorial serif', 'cormorant-garamond': 'classic serif',
  'space-grotesk': 'tech grotesk', archivo: 'bold sans', 'archivo-black': 'heavy sans', 'barlow-condensed': 'condensed', fraunces: 'soft serif',
  'libre-baskerville': 'traditional serif', 'abril-fatface': 'display serif', 'yeseva-one': 'display serif', prata: 'serif', 'fjalla-one': 'condensed',
  staatliches: 'condensed caps', teko: 'condensed', outfit: 'geometric sans', sora: 'geometric sans', urbanist: 'minimal sans', lexend: 'friendly sans',
  caveat: 'handwritten', kalam: 'handwritten', 'amatic-sc': 'hand drawn', 'shadows-into-light': 'handwritten', 'permanent-marker': 'marker',
  'unifraktur-cook': 'blackletter', 'old-standard-tt': 'old style', 'roboto-slab': 'slab serif', 'zilla-slab': 'slab serif', bitter: 'slab serif',
  quicksand: 'rounded', comfortaa: 'rounded', 'josefin-sans': 'geometric', 'red-hat-display': 'modern sans', manrope: 'modern sans', 'dm-sans': 'clean sans',
  'luckiest-guy': 'playful', 'titan-one': 'playful', 'bebas-neue': 'condensed caps', anton: 'bold condensed', 'special-elite': 'typewriter', 'courier-prime': 'typewriter',
};

/** Entry factory for a category with automatic tags. */
export const mk =
  (cat: string, format: string[], preset?: string, base: string[] = []) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, presetOverride?: string): Entry => {
    const p = presetOverride ?? preset ?? '';
    const hf = copy.labels?.hf ? HF[copy.labels.hf] : undefined;
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags([...format, ...base], Array.isArray(topics) ? topics : [topics], [...extra, ...(SIZE[p] ?? []), ...(hf ? [hf] : []), 'template', 'editable'], pal, fonts),
      locale: 'en', copy, ...(p ? { preset: p } : {}),
    };
  };

export const F_IG = ['infographic', 'info graphic', 'data visualization', 'chart', 'explainer', 'visual guide'];
export const F_CAL = ['calendar', 'printable calendar', 'wall calendar', 'planner calendar'];
export const F_PLAN = ['planner', 'printable planner', 'organizer', 'tracker', 'planner page'];
export const F_NOTICE = ['notice', 'announcement', 'sign', 'bulletin', 'public notice'];
export const F_NEWS = ['newspaper', 'front page', 'news', 'newsletter', 'headline'];
export const F_MAG = ['magazine cover', 'magazine', 'cover', 'editorial', 'publication'];
export const F_PIN = ['pinterest pin', 'pinterest', 'pin', 'pinterest graphic', 'vertical post'];
