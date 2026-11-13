/**
 * W6-D entry factory: resumes, cover letters, business cards. Tags = format + synonyms + size words, topic:<id>,
 * quality tier (style:premium / style:professional / style:modern + human style words), layout style words,
 * tone colours, type style, profession words, use case, 'english'; animated ones add motion words.
 * (Pure data: content files must not import layout code.)
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';

export type Tier = 'premium' | 'professional' | 'modern';
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'elegant', 'refined', 'high end'],
  professional: ['style:professional', 'professional', 'corporate', 'clean', 'business'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'creative'],
};
const TONE_WORDS: Record<string, string[]> = {
  navy: ['navy', 'ivory', 'gold'], sage: ['sage green', 'cream'], clay: ['terracotta', 'rust', 'cream'], redline: ['red', 'black and white'],
  cobalt: ['cobalt blue', 'blue', 'white'], plum: ['plum', 'mauve'], forest: ['forest green', 'gold'], teal: ['teal', 'aqua'],
  lime: ['lime green', 'charcoal', 'neon'], blush: ['blush pink', 'rose'], espresso: ['brown', 'beige', 'coffee'], slate: ['slate blue', 'grey blue'],
  tangerine: ['orange', 'tangerine'], lilac: ['purple', 'violet', 'lilac'], bordeaux: ['burgundy', 'wine red'], graphite: ['black and white', 'monochrome', 'grey'],
  harbor: ['navy', 'mustard yellow'], noir: ['black', 'gold', 'dark'], midnight: ['midnight blue', 'gold', 'dark'], emerald: ['emerald green', 'gold', 'dark'], oxblood: ['oxblood', 'maroon', 'copper', 'dark'],
};
const TONE_MOOD: Record<string, string> = {
  navy: 'trustworthy', sage: 'calm', clay: 'warm', redline: 'confident', cobalt: 'crisp', plum: 'sophisticated', forest: 'grounded', teal: 'fresh',
  lime: 'energetic', blush: 'soft', espresso: 'earthy', slate: 'composed', tangerine: 'vibrant', lilac: 'creative', bordeaux: 'rich', graphite: 'minimal',
  harbor: 'nautical', noir: 'luxurious', midnight: 'dramatic', emerald: 'opulent', oxblood: 'bold',
};
const TYPE_WORDS: Record<string, string[]> = {
  bodoni: ['bodoni', 'fashion serif', 'editorial'], prata: ['elegant serif', 'classic'], yeseva: ['display serif', 'feminine'], spectral: ['book serif', 'literary'],
  cormorant: ['garamond', 'refined serif'], sora: ['geometric sans', 'tech'], urbanist: ['modern sans'], archivo: ['heavy sans', 'bold type'],
  barlowc: ['condensed', 'industrial'], libre: ['baskerville', 'traditional'], vollkorn: ['serif', 'warm serif'], mono: ['monospace', 'developer', 'grotesk'],
  josefin: ['art deco', 'geometric caps'], dmserif: ['display serif', 'editorial'], outfit: ['rounded geometric', 'friendly sans'], abril: ['fat face', 'magazine'],
  eb: ['garamond', 'academic', 'classic serif'], redhat: ['bold sans'], playfair: ['playfair', 'high contrast serif'], grotesk: ['grotesk', 'swiss sans'],
};
/** Base palette (palettes.ts id) per tone, used for the entry's `pal` (layouts draw with the tone). */
const BASE: Record<string, string> = {
  navy: 'ivory', sage: 'mint', clay: 'terracotta', redline: 'mono', cobalt: 'sky', plum: 'blush', forest: 'paper', teal: 'ocean', lime: 'slate', blush: 'blush',
  espresso: 'paper', slate: 'sky', tangerine: 'coral', lilac: 'lavender', bordeaux: 'blush', graphite: 'mono', harbor: 'ivory', noir: 'lime', midnight: 'midnight', emerald: 'emerald', oxblood: 'crimson',
};

export const F_CV = ['resume', 'cv', 'curriculum vitae', 'resume template', 'cv template', 'job application', 'job search', 'career', 'a4', 'printable', 'one page resume'];
export const F_CL = ['cover letter', 'application letter', 'job letter', 'cover letter template', 'job application', 'job search', 'career', 'printable'];
export const F_BC = ['business card', 'visiting card', 'name card', 'contact card', 'business card template', 'double sided', 'front and back', 'print', 'branding'];
const MOTION = ['animated', 'animation', 'motion', 'gif', 'video', 'mp4', 'digital'];

export interface Opt { tier: Tier; style: string[]; words?: string[]; anim?: boolean; tone: string; type: string }
export function entry(cat: string, preset: string, format: string[], id: string, layout: string, title: string, topics: string[], o: Opt, copy: Copy): Entry {
  const extra = [
    ...TIER[o.tier], ...o.style, ...(o.words ?? []), ...(TONE_WORDS[o.tone] ?? []), TONE_MOOD[o.tone] ?? 'clean', ...(TYPE_WORDS[o.type] ?? []),
    ...(o.anim ? [...MOTION, `animated ${format[0]}`, `digital ${format[0]}`] : []), 'editable', 'free template', 'english',
  ];
  const tags = [...new Set([...format, ...topics.map((x) => `topic:${x}`), ...extra].map((x) => x.toLowerCase()))];
  const labels = { ...(copy.labels ?? {}), tone: o.tone, type: o.type, ...(o.anim ? { anim: '1' } : {}) };
  return { id, cat, preset, layout, pal: BASE[o.tone] ?? 'paper', fonts: 'poppins-dmsans', title: { en: title }, tags, locale: 'en', copy: { ...copy, labels } };
}
