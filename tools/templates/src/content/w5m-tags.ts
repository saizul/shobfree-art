/** W5-M entry + tag helpers: decks, resumes, report covers, newsletters (format synonyms, size words, topic, theme colours, mood, type style). */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { themeDef, styleDef } from '../layouts/w5m-theme.ts';

export const ANIM = ['animated', 'animation', 'motion', 'slide transitions', 'animated presentation', 'video', 'mp4', 'gif'];
const F: Record<string, string[]> = {
  presentation: ['presentation', 'slides', 'slide deck', 'deck', 'powerpoint', 'keynote', 'google slides', '16:9', 'widescreen', 'business presentation'],
  resume: ['resume', 'cv', 'curriculum vitae', 'job application', 'career', 'a4', 'printable', 'one page resume', 'professional'],
  'report-cover': ['report cover', 'cover page', 'report', 'title page', 'document cover', 'a4', 'printable', 'annual report'],
  newsletter: ['newsletter', 'bulletin', 'news update', 'company newsletter', 'a4', 'printable', 'monthly newsletter'],
};

export interface Opt { th: string; st: string; anim?: boolean; preset?: string }
/**
 * Entry with tags. `topics` = topic ids; `extra` = use-case / style words. Theme + type style go to labels.th / labels.st;
 * the entry palette is the closest stock palette (meta only); the font pair follows the style.
 */
export function entry(cat: string, id: string, layout: string, title: string, topics: string[], extra: string[], copy: Copy, o: Opt): Entry {
  const t = themeDef(o.th), s = styleDef(o.st);
  const tags = [...F[cat]!, ...topics.map((x) => `topic:${x}`), ...extra, ...t.colours, t.mood, s.style, t.dark ? 'dark' : 'light', 'english', 'editable', 'template', ...(o.anim ? ANIM : [])];
  return {
    id, cat, layout, pal: t.pal, fonts: s.pair,
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), th: o.th, st: o.st, ...(o.anim ? { anim: '1' } : {}) } },
    ...(o.preset ? { preset: o.preset } : {}),
  };
}
