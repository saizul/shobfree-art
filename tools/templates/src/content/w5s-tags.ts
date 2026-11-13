/** W5-S tag helper: format words + synonyms, ≥ 1 topic:<id>, use case, size words, colour, mood, style, 'english'. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const SIZE: Record<string, string[]> = {
  certificate: ['a4 landscape', '297 x 210 mm', 'printable', 'horizontal'],
  ticket: ['200 x 70 mm', 'ticket size', 'printable', 'tear off'],
  'id-card': ['54 x 86 mm', 'cr80', 'portrait badge', 'printable'],
  postcard: ['6x4 postcard', '4x6', 'printable', 'landscape'],
  bookmark: ['2x6 bookmark', 'tall', 'printable', 'vertical'],
  'envelope-dl': ['dl envelope', '220 x 110 mm', 'printable', 'stationery'],
  'book-cover': ['6x9 book cover', 'paperback', 'kdp', 'ebook cover', 'portrait'],
};
const FONT_STYLE: Record<string, string> = {
  'great-vibes': 'script', allura: 'script', parisienne: 'calligraphy', 'pinyon-script': 'calligraphy', 'alex-brush': 'brush script', 'homemade-apple': 'handwritten',
  caveat: 'handwritten', 'archivo-black': 'heavy sans', anton: 'bold condensed', 'bebas-neue': 'condensed', 'abril-fatface': 'fat serif', 'dm-serif-display': 'editorial serif',
  'playfair-display': 'elegant serif', 'bodoni-moda': 'fashion serif', 'luckiest-guy': 'playful', 'titan-one': 'chunky', shrikhand: 'retro', fredoka: 'rounded', cinzel: 'classic',
  'courier-prime': 'typewriter', 'special-elite': 'typewriter', orbitron: 'futuristic', monoton: 'retro neon', 'black-ops-one': 'stencil', 'ibm-plex-mono': 'monospace',
  'cormorant-garamond': 'literary serif', 'eb-garamond': 'literary serif', 'yeseva-one': 'elegant serif', 'righteous': 'retro', 'lobster': 'retro script', bungee: 'display',
};

/** Entry factory for a category with automatic tags. */
export const mk =
  (cat: string, format: string[], preset: string, base: string[] = []) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy): Entry => {
    const style = Object.entries(copy.labels ?? {}).filter(([k]) => /^(hf|nf|df|sf|mf|gf|bf2)$/.test(k)).map(([, v]) => FONT_STYLE[v]).filter((x): x is string => !!x);
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags([...format, ...base], Array.isArray(topics) ? topics : [topics], [...extra, ...(SIZE[preset] ?? []), ...style, 'template', 'editable', 'print'], pal, fonts),
      locale: 'en', copy, preset,
    };
  };

export const F_CERT = ['certificate', 'certificate template', 'award certificate', 'diploma', 'printable certificate'];
export const F_TK = ['event ticket', 'ticket', 'admission ticket', 'entry pass', 'admit one'];
export const F_ID = ['id card', 'identity card', 'badge', 'lanyard badge', 'photo id'];
export const F_PC = ['postcard', 'post card', 'greeting postcard', 'mail card'];
export const F_BM = ['bookmark', 'book mark', 'reading bookmark', 'page marker'];
export const F_ENV = ['envelope', 'dl envelope', 'mailing envelope', 'envelope design'];
export const F_BK = ['book cover', 'book cover design', 'ebook cover', 'novel cover', 'paperback cover'];
