/** W5-I tag helper: format words + synonyms, ≥ 1 topic:<id>, subject / grade / use-case words, size words, colour, mood, style, 'english'. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

const SIZE: Record<string, string[]> = {
  presentation: ['16:9', 'widescreen', 'slides', 'slide deck'],
  'a4-landscape': ['a4 landscape', 'landscape', 'printable', 'pdf'],
  a4: ['a4', 'printable', 'pdf', 'print'],
  flashcard: ['5x3 card', 'index card', 'printable', 'double-sided'],
  'ig-post': ['square', 'instagram', 'social media'],
};

/** Entry factory for a category with automatic tags (format words + base words + topics + extra + size + style). */
export const mk =
  (cat: string, format: string[], preset?: string, base: string[] = []) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, presetOverride?: string): Entry => {
    const p = presetOverride ?? preset ?? '';
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags([...format, ...base], Array.isArray(topics) ? topics : [topics], [...extra, ...(SIZE[p] ?? []), 'education', 'template', 'editable'], pal, fonts),
      locale: 'en', copy, ...(p ? { preset: p } : {}),
    };
  };

export const F_WS = ['worksheet', 'printable worksheet', 'activity sheet', 'homework', 'classroom', 'practice sheet'];
export const F_LP = ['lesson plan', 'teacher planner', 'class schedule', 'teaching', 'classroom'];
export const F_TT = ['timetable', 'class timetable', 'school schedule', 'class schedule', 'weekly schedule'];
export const F_RC = ['report card', 'progress report', 'student report', 'grade report', 'school report', 'report'];
export const F_FC = ['flashcard', 'flash card', 'study card', 'revision card', 'cue card', 'learning cards'];
export const F_COMIC = ['comic', 'comic strip', 'cartoon', 'comic panel', 'webcomic', 'story'];
export const F_DECK = ['presentation', 'slides', 'slide deck', 'lesson slides', 'education deck', 'powerpoint alternative', 'google slides alternative'];
export const ANIM = ['animated', 'animation', 'motion', 'transitions', 'animated presentation', 'video', 'mp4'];
