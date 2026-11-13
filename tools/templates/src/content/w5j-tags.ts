/** W5-J tag helper: format words + synonyms, ≥ 1 topic:<id>, use case, size words, colour, mood, style, 'english'. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const SIZE: Record<string, string[]> = {
  postcard: ['6x4 card', 'postcard size', 'landscape', 'printable'],
  'invitation-5x7': ['5x7 card', 'portrait', 'printable'],
  'door-hanger': ['door hanger 4.25 x 11', 'die cut', 'printable'],
  'table-tent': ['4x6 table card', 'tent card', 'printable'],
  'place-card': ['place card 3.5 x 2', 'escort card', 'printable'],
  'name-tag': ['4x3 badge', 'badge insert', 'printable'],
  'business-card': ['business card size', 'wallet card', 'two sided'],
  'business-card-eu': ['85 x 55 mm', 'wallet card', 'two sided'],
  a5: ['a5', 'half page', 'printable'],
  'a4-landscape': ['a4 landscape', 'landscape', 'printable'],
};
const HF: Record<string, string> = {
  'great-vibes': 'script', allura: 'script', parisienne: 'calligraphy', sacramento: 'script', 'pinyon-script': 'calligraphy', 'alex-brush': 'brush script',
  caveat: 'handwritten', kalam: 'handwritten', 'homemade-apple': 'handwritten', 'amatic-sc': 'hand drawn', 'archivo-black': 'heavy sans', anton: 'bold condensed',
  'bebas-neue': 'condensed', 'abril-fatface': 'fat serif', 'dm-serif-display': 'editorial serif', 'playfair-display': 'elegant serif', 'bodoni-moda': 'fashion serif',
  'luckiest-guy': 'playful', 'titan-one': 'chunky', shrikhand: 'retro', 'fredoka': 'rounded', 'yeseva-one': 'elegant serif', 'cinzel': 'classic',
};

/** Entry factory for a category with automatic tags. */
export const mk =
  (cat: string, format: string[], preset?: string, base: string[] = []) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, presetOverride?: string): Entry => {
    const p = presetOverride ?? preset ?? '';
    const style = [copy.labels?.sf, copy.labels?.df, copy.labels?.nf].map((x) => (x ? HF[x] : undefined)).filter((x): x is string => !!x);
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags([...format, ...base], Array.isArray(topics) ? topics : [topics], [...extra, ...(SIZE[p] ?? []), ...style, 'template', 'editable'], pal, fonts),
      locale: 'en', copy, ...(p ? { preset: p } : {}),
    };
  };

export const F_TY = ['thank you card', 'thank-you card', 'thanks card', 'gratitude card', 'appreciation card'];
export const F_SD = ['save the date', 'save-the-date card', 'date announcement', 'wedding save the date'];
export const F_DH = ['door hanger', 'door hanger card', 'door sign', 'hanging sign'];
export const F_TB = ['table card', 'table number', 'tent card'];
export const F_PL = ['place card', 'name card', 'seating card', 'escort card'];
export const F_NT = ['name tag', 'name badge', 'badge', 'hello my name is'];
export const F_LC = ['loyalty card', 'punch card', 'stamp card', 'reward card', 'membership card'];
export const F_RC = ['recipe card', 'recipe', 'cooking card', 'kitchen card'];
export const F_SB = ['storyboard', 'story board', 'shot list', 'video planning', 'film planning'];
