/** W4-C tag helper: every template gets format + topic + colour + style + use-case tags (>= 6). */
import type { Entry } from '../catalog.ts';
import type { Copy, Slide } from '../copy.ts';

const COLOUR: Record<string, string[]> = {
  paper: ['cream', 'warm'], midnight: ['navy', 'dark'], forest: ['green', 'dark'], coral: ['coral', 'warm'], ocean: ['teal', 'calm'],
  royal: ['purple', 'dark'], blush: ['pink', 'soft'], emerald: ['green', 'gold'], boishakh: ['red', 'white'], mono: ['black-and-white', 'monochrome'],
  sunshine: ['yellow', 'bright'], lavender: ['purple', 'pastel'], terracotta: ['earthy', 'brown'], lime: ['dark', 'neon'], sky: ['blue', 'light'],
  stone: ['grey', 'neutral'], flag: ['green', 'red'], ekushey: ['black', 'red'], puja: ['orange', 'red'], mint: ['mint', 'fresh'], candy: ['pink', 'bright'],
  slate: ['grey', 'teal'], ivory: ['gold', 'navy'], dusk: ['purple', 'sunset'], crimson: ['red', 'dark'],
};
const STYLE: Record<string, string> = {
  'bebas-inter': 'bold', 'playfair-lato': 'elegant', 'montserrat-opensans': 'modern', 'poppins-dmsans': 'clean', 'cormorant-vibes': 'luxury',
  'cinzel-garamond': 'classic', 'anton-roboto': 'bold', 'fredoka-nunito': 'playful', 'grotesk-plex': 'tech', 'alfa-worksans': 'retro',
  'dmserif-dmsans': 'editorial', 'jakarta-jakarta': 'modern', 'oswald-sourcesans': 'corporate', 'hind-poppins': 'clean', 'notoserif-playfair': 'serif',
  'baloo-fredoka': 'friendly', 'anek-montserrat': 'modern', 'tiro-cormorant': 'elegant', 'galada-hind': 'playful', 'tiro-noto': 'serif',
  'atma-anek': 'friendly', 'notoserif-hind': 'serif', 'mina-noto': 'clean', 'baloo-hind': 'friendly',
};

/**
 * Entry maker for one category: (id, layout, palette, fonts, title, topics, extra tags, copy, preset?).
 * `topics` are topic ids (first = main). Bangla title falls back to the English one (English-only wave).
 */
export const mk =
  (cat: string, base: string[]) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string[], extra: string[], copy: Copy, preset?: string): Entry => {
    const tags = [...new Set([...base, ...topics.map((t) => `topic:${t}`), ...extra, ...(COLOUR[pal] ?? []), STYLE[fonts] ?? 'modern', 'english'])];
    return { id, cat, layout, pal, fonts, title: { en: title }, tags, locale: 'en', copy, ...(preset ? { preset } : {}) };
  };

/** Deck slide (superset of the shared Slide kinds, rendered by layouts/w4c-deck.ts). */
export interface DSlide {
  kind: 'title' | 'agenda' | 'section' | 'bullets' | 'grid' | 'stats' | 'chart' | 'timeline' | 'process' | 'compare' | 'team' | 'table' | 'quote' | 'photo' | 'end' | 'line';
  head: string; sub?: string; kicker?: string; items?: string[]; stats?: { v: string; l: string }[]; photo?: string;
}
export const slides = (s: DSlide[]) => s as unknown as Slide[];
