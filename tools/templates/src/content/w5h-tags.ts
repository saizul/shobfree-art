/** W5-H tag helper: format words + synonyms, ≥ 1 topic:<id>, use-case keywords, size words, colour, mood, style, 'english'. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const SIZE: Record<string, string[]> = {
  presentation: ['16:9', 'widescreen', 'slide'],
  'a4-landscape': ['a4 landscape', 'landscape', 'printable'],
  a4: ['a4', 'printable', 'pdf'],
  letter: ['us letter', '8.5 x 11', 'printable'],
};
const HF: Record<string, string> = {
  'playfair-display': 'elegant serif', 'bodoni-moda': 'fashion serif', 'dm-serif-display': 'editorial serif', 'cormorant-garamond': 'classic serif',
  'space-grotesk': 'tech grotesk', archivo: 'bold sans', inter: 'clean sans', manrope: 'modern sans', outfit: 'geometric sans', sora: 'geometric sans',
  'libre-baskerville': 'traditional serif', 'source-serif-4': 'serif', caveat: 'handwritten', kalam: 'handwritten', 'permanent-marker': 'marker',
  'archivo-black': 'heavy sans', 'barlow-condensed': 'condensed', fraunces: 'soft serif', lexend: 'friendly sans', urbanist: 'minimal sans', 'red-hat-display': 'modern sans',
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
      locale: 'en', copy, ...(presetOverride ?? preset ? { preset: presetOverride ?? preset } : {}),
    };
  };

export const F_DIAGRAM = ['diagram', 'chart', 'visual'];
export const F_MIND = ['mind map', 'mindmap', 'brainstorm', 'idea map', 'concept map'];
export const F_FLOW = ['flowchart', 'flow chart', 'process map', 'workflow', 'process diagram'];
export const F_ORG = ['org chart', 'organizational chart', 'organisation chart', 'team structure', 'hierarchy'];
export const F_TIME = ['timeline', 'roadmap', 'milestones', 'schedule'];
export const F_SWOT = ['swot analysis', 'swot', 'strategy', 'strengths weaknesses opportunities threats'];
export const F_JOURNEY = ['customer journey map', 'journey map', 'user journey', 'ux', 'customer experience'];
export const F_PROPOSAL = ['proposal', 'business proposal', 'project proposal', 'one-pager', 'pitch document'];
export const F_MEDIA = ['media kit', 'press kit', 'rate card', 'influencer media kit', 'sponsorship kit'];
export const F_CL = ['cover letter', 'job application letter', 'application letter', 'motivation letter', 'job letter'];
export const F_MOOD = ['mood board', 'moodboard', 'inspiration board', 'vision board', 'style board'];
export const F_STORY = ['storyboard', 'story board', 'shot list', 'video planning', 'film planning'];
