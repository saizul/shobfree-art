/**
 * W4-D entry helper: like def(), English title only, plus rich search tags added automatically
 * (category/format words, colour words from the palette, style words from the font pair, size words, 'english').
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';

const PAL: Record<string, string[]> = {
  paper: ['cream', 'neutral'], midnight: ['navy', 'dark'], forest: ['green', 'gold'], coral: ['coral', 'peach'], ocean: ['teal', 'aqua'],
  royal: ['navy', 'gold', 'dark'], blush: ['pink', 'blush', 'pastel'], emerald: ['emerald', 'green', 'gold'], boishakh: ['red', 'white'], mono: ['black and white', 'monochrome'],
  sunshine: ['yellow', 'bright'], lavender: ['purple', 'lilac', 'pastel'], terracotta: ['terracotta', 'earthy', 'brown'], lime: ['black', 'neon', 'dark'], sky: ['blue', 'light blue'],
  stone: ['grey', 'muted'], flag: ['green', 'red'], ekushey: ['black', 'red', 'dark'], puja: ['orange', 'warm'], mint: ['mint', 'green', 'fresh'],
  candy: ['pink', 'pastel'], slate: ['white', 'teal', 'clean'], ivory: ['ivory', 'gold', 'navy'], dusk: ['purple', 'night', 'dark'], crimson: ['red', 'burgundy', 'dark'],
};
const FONT: Record<string, string[]> = {
  'cormorant-vibes': ['elegant', 'script', 'calligraphy'], 'cinzel-garamond': ['classic', 'formal', 'serif'], 'playfair-lato': ['serif', 'classic'],
  'dmserif-dmsans': ['serif', 'modern'], 'montserrat-opensans': ['bold', 'modern', 'sans serif'], 'poppins-dmsans': ['modern', 'clean'], 'bebas-inter': ['bold', 'condensed'],
  'anton-roboto': ['bold', 'poster'], 'fredoka-nunito': ['playful', 'rounded', 'fun'], 'grotesk-plex': ['modern', 'tech'], 'alfa-worksans': ['retro', 'slab'],
  'jakarta-jakarta': ['modern', 'minimal'], 'oswald-sourcesans': ['bold', 'condensed'], 'tiro-cormorant': ['elegant', 'serif'], 'notoserif-playfair': ['serif', 'classic'],
  'baloo-fredoka': ['playful', 'fun'], 'hind-poppins': ['clean', 'modern'], 'anek-montserrat': ['bold', 'modern'],
};
const CAT: Record<string, string[]> = {
  invitation: ['invitation', 'invite', 'card', 'printable'], wedding: ['wedding', 'wedding invitation', 'invite', 'printable'],
  'greeting-card': ['greeting card', 'card', 'printable'], postcard: ['postcard', 'card', 'printable'], valentine: ["valentine's day", 'valentine', 'love'],
  christmas: ['christmas', 'xmas', 'holiday'], halloween: ['halloween', 'october', 'trick or treat'], thanksgiving: ['thanksgiving', 'autumn', 'fall'],
  'new-year': ['new year', 'new years eve', 'holiday'], birthday: ['birthday', 'birthday party'], anniversary: ['anniversary', 'couple'],
  'mothers-day': ['parents', 'family'], condolence: ['condolence', 'sympathy', 'memorial'], certificate: ['certificate', 'award', 'printable'],
  'event-ticket': ['ticket', 'admission', 'event'], poster: ['poster', 'printable'], 'facebook-post': ['facebook post', 'social media'],
  'instagram-post': ['instagram post', 'social media'], story: ['story', 'social media'],
};
const PRESET: Record<string, string> = { 'invitation-5x7': '5x7 card', story: 'vertical story', 'fb-post': 'square post', postcard: '6x4 postcard', a4: 'a4', a3: 'a3', ticket: 'ticket size', certificate: 'a4 landscape', 'fb-portrait': 'portrait post', 'ig-post': 'square post', 'ig-portrait': 'portrait post' };

/** dd(cat)(id, layout, palette, fonts, title, tags, copy, preset?) — English entry with enriched tags. */
export const dd =
  (cat: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, tags: string[], copy: Copy, preset?: string): Entry => {
    const all = [...tags, ...(CAT[cat] ?? []), ...(PAL[pal] ?? []), ...(FONT[fonts] ?? []), ...(preset && PRESET[preset] ? [PRESET[preset]] : []), 'english'];
    return { id, cat, layout, pal, fonts, title: { en: title }, tags: [...new Set(all.map((t) => t.toLowerCase()))], locale: 'en', copy, ...(preset ? { preset } : {}) };
  };
