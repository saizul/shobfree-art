/**
 * W4-H entry helper: English title, and rich search tags added automatically from the category (format words +
 * synonyms), palette (colour words), font pair (style words) and size, plus 'english' and 'printable' for print.
 */
import type { Entry } from '../catalog.ts';
import type { Copy, Slide } from '../copy.ts';

const PAL: Record<string, string[]> = {
  paper: ['cream', 'neutral'], midnight: ['navy', 'dark blue'], forest: ['green', 'gold'], coral: ['coral', 'peach', 'warm'], ocean: ['teal', 'aqua'],
  royal: ['navy', 'gold', 'indigo'], blush: ['pink', 'rose', 'soft'], emerald: ['emerald', 'green'], boishakh: ['red', 'white'], mono: ['black and white', 'monochrome'],
  sunshine: ['yellow', 'bright'], lavender: ['purple', 'lilac'], terracotta: ['terracotta', 'earthy', 'brown'], lime: ['charcoal', 'lime', 'neon'], sky: ['blue', 'light blue'],
  stone: ['grey', 'neutral'], puja: ['orange', 'warm'], mint: ['mint', 'green', 'fresh'], candy: ['pink', 'pastel'], slate: ['teal', 'grey', 'clean'],
  ivory: ['ivory', 'navy', 'gold'], dusk: ['purple', 'violet'], crimson: ['red', 'burgundy'],
};
const FONT: Record<string, string[]> = {
  'cormorant-vibes': ['elegant', 'script'], 'cinzel-garamond': ['classic', 'formal'], 'playfair-lato': ['serif', 'classic'], 'dmserif-dmsans': ['serif', 'modern'],
  'montserrat-opensans': ['bold', 'modern'], 'poppins-dmsans': ['modern', 'clean'], 'bebas-inter': ['bold', 'condensed'], 'anton-roboto': ['bold', 'impact'],
  'fredoka-nunito': ['playful', 'rounded'], 'grotesk-plex': ['modern', 'tech'], 'alfa-worksans': ['retro', 'slab'], 'jakarta-jakarta': ['modern', 'minimal'],
  'oswald-sourcesans': ['bold', 'condensed'], 'notoserif-playfair': ['serif', 'classic'], 'baloo-fredoka': ['playful', 'fun'], 'hind-poppins': ['clean', 'simple'],
  'anek-montserrat': ['bold', 'modern'], 'tiro-cormorant': ['elegant', 'serif'],
};
const CAT: Record<string, string[]> = {
  presentation: ['presentation', 'slides', 'slide deck', 'powerpoint alternative', '16:9'],
  worksheet: ['worksheet', 'printable worksheet', 'activity sheet', 'kids', 'homeschool'],
  planner: ['planner', 'printable planner', 'organizer', 'template'],
  notice: ['notice', 'school notice', 'announcement', 'printable'],
  calendar: ['calendar', '2027 calendar', 'printable calendar', '2027'],
  'report-cover': ['report', 'document', 'multi-page', 'a4 report'],
  menu: ['menu', 'restaurant menu', 'food menu', 'printable'],
  'price-list': ['price list', 'pricing', 'rates', 'service menu'],
  brochure: ['brochure', 'tri-fold brochure', 'trifold', 'leaflet', 'pamphlet'],
  flyer: ['flyer', 'leaflet', 'printable flyer', 'handout'],
  poster: ['poster', 'printable poster', 'wall poster'],
  letterhead: ['letterhead', 'stationery', 'letter template', 'company letter'],
  invoice: ['invoice', 'bill', 'receipt', 'billing template'],
  certificate: ['certificate', 'award', 'printable certificate'],
  'id-card': ['id card', 'badge', 'name badge', 'lanyard'],
  label: ['label', 'sticker', 'printable label', 'tag'],
  bookmark: ['bookmark', 'printable bookmark', 'reading'],
};
const PRESET: Record<string, string> = { a4: 'a4', 'calendar-a4': 'a4 landscape', 'fb-post': 'square post', dl: 'dl rack card', a5: 'a5', a3: 'a3', 'brochure-trifold': 'a4 landscape' };

/** hh(cat)(id, layout, palette, fonts, title, tags, copy, preset?) — English entry with enriched tags. */
export const hh =
  (cat: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, tags: string[], copy: Copy, preset?: string): Entry => {
    const all = [...tags, ...(CAT[cat] ?? []), ...(PAL[pal] ?? []), ...(FONT[fonts] ?? []), ...(preset && PRESET[preset] ? [PRESET[preset]] : []), 'english'];
    return { id, cat, layout, pal, fonts, title: { en: title }, tags: [...new Set(all.map((t) => t.toLowerCase()))], locale: 'en', copy, ...(preset ? { preset } : {}) };
  };

/** Slide helper: allows the extra W4-H kinds (section, steps, vocab, quiz, timeline). */
export const S = (kind: string, head: string, sub?: string, items?: string[], stats?: { v: string; l: string }[]): Slide =>
  ({ kind: kind as Slide['kind'], head, ...(sub ? { sub } : {}), ...(items ? { items } : {}), ...(stats ? { stats } : {}) });
