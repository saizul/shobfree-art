/** W4-E tag helper: every template gets format words, ≥ 1 topic:<id>, style, colour, mood and use-case keywords. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';

const COLOURS: Record<string, string[]> = {
  paper: ['cream', 'orange'], midnight: ['navy', 'dark blue'], forest: ['green', 'gold'], coral: ['coral', 'peach'], ocean: ['teal', 'aqua'],
  royal: ['purple', 'gold'], blush: ['pink', 'rose'], emerald: ['emerald green', 'gold'], boishakh: ['red', 'white'], mono: ['black and white', 'monochrome'],
  sunshine: ['yellow', 'black'], lavender: ['lavender', 'purple'], terracotta: ['terracotta', 'brown'], lime: ['black', 'lime green'], sky: ['blue', 'light blue'],
  stone: ['grey', 'neutral'], flag: ['green', 'red'], ekushey: ['black', 'red'], puja: ['red', 'orange'], mint: ['mint green', 'green'], candy: ['pink', 'magenta'],
  slate: ['teal', 'grey'], ivory: ['ivory', 'navy', 'gold'], dusk: ['purple', 'orange'], crimson: ['red', 'maroon'],
};
const STYLE: Record<string, string[]> = {
  e4LogoStack: ['modern', 'icon logo', 'stacked logo'], e4LogoInline: ['horizontal logo', 'lockup', 'clean'], e4LogoSeal: ['round badge', 'emblem', 'circle logo'],
  e4LogoCrest: ['crest', 'shield', 'badge'], e4LogoStamp: ['vintage stamp', 'retro badge', 'round'], e4LogoWord: ['wordmark', 'typography', 'text logo'],
  e4LogoDuo: ['monogram', 'initials', 'letter logo'], e4LogoGeo: ['geometric', 'abstract mark', 'symbol'], e4LogoRules: ['vintage', 'classic', 'heritage'],
  e4LogoScript: ['script', 'signature', 'handwritten'], e4LogoApp: ['app icon', 'gradient', 'startup'], e4LogoTag: ['sporty', 'dynamic', 'speed'],
  e4LogoCorner: ['monogram', 'framed initial', 'minimal'], e4LogoLaurel: ['laurel', 'wreath', 'award'], e4LogoLabel: ['label', 'hang tag', 'packaging'],
  e4LogoLine: ['line monogram', 'minimal', 'luxury'],
};
const MOOD: Record<string, string> = {
  paper: 'warm', midnight: 'techy', forest: 'natural', coral: 'friendly', ocean: 'calm', royal: 'premium', blush: 'soft', emerald: 'rich', boishakh: 'bold',
  mono: 'minimal', sunshine: 'bold', lavender: 'gentle', terracotta: 'earthy', lime: 'energetic', sky: 'trustworthy', stone: 'understated', flag: 'bold',
  ekushey: 'edgy', puja: 'festive', mint: 'fresh', candy: 'playful', slate: 'professional', ivory: 'elegant', dusk: 'moody', crimson: 'bold',
};

export interface Opt { style?: string[]; colour?: boolean }
/** Build the tag list: format words + topic(s) + extra keywords + style + colour + mood + 'english'. */
export function tags(format: string[], topics: string[], extra: string[], layout: string, pal: string): string[] {
  const t = [...format, ...topics.map((x) => `topic:${x}`), ...extra, ...(STYLE[layout] ?? []), ...(COLOURS[pal] ?? []), MOOD[pal] ?? 'clean', 'english'];
  return [...new Set(t.map((x) => x.toLowerCase()))];
}

/** Entry factory for a category with automatic tags. bn title optional. */
export const mk =
  (cat: string, format: string[], preset?: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: string | [string, string], topics: string | string[], extra: string[], copy: Copy, presetOverride?: string): Entry => {
    const [en, bn] = Array.isArray(title) ? title : [title, undefined];
    const p = presetOverride ?? preset;
    return {
      id, cat, layout, pal, fonts,
      title: bn ? { en, bn } : { en },
      tags: tags(format, Array.isArray(topics) ? topics : [topics], extra, layout, pal),
      locale: 'en', copy, ...(p ? { preset: p } : {}),
    };
  };

export { COLOURS, STYLE };
