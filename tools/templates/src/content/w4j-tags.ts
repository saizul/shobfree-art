/** W4-J entry helper: corporate & B2B templates get format + topic + use-case + colour + style + mood tags (>= 8). */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';

const COLOUR: Record<string, string[]> = {
  paper: ['cream', 'warm'], midnight: ['navy', 'dark'], forest: ['green', 'dark'], coral: ['coral', 'warm'], ocean: ['teal', 'calm'],
  royal: ['purple', 'dark'], blush: ['pink', 'soft'], emerald: ['green', 'gold'], boishakh: ['red', 'white'], mono: ['black-and-white', 'monochrome'],
  sunshine: ['yellow', 'bright'], lavender: ['purple', 'pastel'], terracotta: ['earthy', 'brown'], lime: ['dark', 'neon'], sky: ['blue', 'light'],
  stone: ['grey', 'neutral'], flag: ['green', 'red'], ekushey: ['black', 'red'], puja: ['orange', 'red'], mint: ['mint', 'fresh'], candy: ['pink', 'bright'],
  slate: ['grey', 'teal'], ivory: ['gold', 'navy'], dusk: ['purple', 'sunset'], crimson: ['red', 'dark'],
};
const STYLE: Record<string, string[]> = {
  'bebas-inter': ['bold', 'condensed'], 'playfair-lato': ['elegant', 'serif'], 'montserrat-opensans': ['modern', 'geometric'], 'poppins-dmsans': ['clean', 'modern'],
  'cormorant-vibes': ['luxury', 'serif'], 'cinzel-garamond': ['classic', 'formal'], 'anton-roboto': ['bold', 'impact'], 'fredoka-nunito': ['friendly', 'rounded'],
  'grotesk-plex': ['tech', 'startup'], 'alfa-worksans': ['retro', 'slab'], 'dmserif-dmsans': ['editorial', 'serif'], 'jakarta-jakarta': ['modern', 'saas'],
  'oswald-sourcesans': ['corporate', 'condensed'], 'hind-poppins': ['clean', 'sans'], 'notoserif-playfair': ['serif', 'editorial'], 'baloo-fredoka': ['friendly', 'rounded'],
  'anek-montserrat': ['modern', 'geometric'], 'tiro-cormorant': ['elegant', 'serif'], 'galada-hind': ['playful', 'script'], 'tiro-noto': ['serif', 'classic'],
  'atma-anek': ['friendly', 'rounded'], 'notoserif-hind': ['serif', 'classic'], 'mina-noto': ['clean', 'sans'], 'baloo-hind': ['friendly', 'rounded'],
};

/**
 * Entry maker for one category: (id, layout, palette, fonts, title, topics, extra tags, copy, preset?).
 * `topics` are topic ids (first = main). English-only (no Bangla title).
 */
export const mk =
  (cat: string, base: string[]) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string[], extra: string[], copy: Copy, preset?: string): Entry => {
    const tags = [...new Set([...base, ...topics.map((t) => `topic:${t}`), ...extra, ...(COLOUR[pal] ?? []), ...(STYLE[fonts] ?? ['modern']), 'professional', 'english'])];
    return { id, cat, layout, pal, fonts, title: { en: title }, tags, locale: 'en', copy, ...(preset ? { preset } : {}) };
  };
