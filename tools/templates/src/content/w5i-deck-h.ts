/** W5-I deck copy helpers: compact slide constructors (cast to Copy.slides) and the deck entry factory. */
import type { Entry } from '../catalog.ts';
import type { Copy, Slide } from '../copy.ts';
import { mk, F_DECK, ANIM } from './w5i-tags.ts';

type K = 'obj' | 'concept' | 'vocab' | 'steps' | 'cycle' | 'compare' | 'quiz' | 'stats' | 'timeline' | 'activity' | 'recap' | 'end';
export interface DS { k: K; h: string; s?: string; i?: string[]; n?: string; p?: string; ic?: string; m?: string }

export const O = (h: string, i: string[], ic?: string, m?: string): DS => ({ k: 'obj', h, i, ...(ic ? { ic } : {}), ...(m ? { m } : {}) });
/** Concept: body, bullet points, photo theme (p) or icon (ic). */
export const C = (h: string, s: string, i: string[] = [], o: { p?: string; ic?: string; m?: string } = {}): DS => ({ k: 'concept', h, s, i, ...o });
export const V = (h: string, i: string[], m?: string): DS => ({ k: 'vocab', h, i, ...(m ? { m } : {}) });
export const S = (h: string, i: string[], m?: string): DS => ({ k: 'steps', h, i, ...(m ? { m } : {}) });
export const Y = (h: string, s: string, i: string[], ic?: string, m?: string): DS => ({ k: 'cycle', h, s, i, ...(ic ? { ic } : {}), ...(m ? { m } : {}) });
export const P = (h: string, a: string, b: string, m?: string): DS => ({ k: 'compare', h, i: [a, b], ...(m ? { m } : {}) });
export const Q = (h: string, q: string, i: string[], ans: string): DS => ({ k: 'quiz', h, s: q, i, n: ans });
export const N = (h: string, i: string[], s?: string, m?: string): DS => ({ k: 'stats', h, i, ...(s ? { s } : {}), ...(m ? { m } : {}) });
export const L = (h: string, i: string[], m?: string): DS => ({ k: 'timeline', h, i, ...(m ? { m } : {}) });
export const A = (h: string, s: string, time: string, i: string[]): DS => ({ k: 'activity', h, s, n: time, i });
export const R = (h: string, i: string[], m?: string): DS => ({ k: 'recap', h, i, ...(m ? { m } : {}) });
export const Z = (h: string, s: string): DS => ({ k: 'end', h, s });

const p = mk('presentation', F_DECK, 'presentation');
/** Deck entry; `anim` adds transitions + object animation (labels.anim = '1') and the animation tags. */
export function deck(id: string, layout: string, pal: string, fonts: string, title: string, topics: string[], extra: string[], copy: Copy, slides: DS[], anim = false): Entry {
  return p(id, layout, pal, fonts, title, topics, [...extra, 'lesson', 'teaching', 'school', 'classroom', ...(anim ? ANIM : [])], {
    ...copy, slides: slides as unknown as Slide[], labels: { ...(copy.labels ?? {}), ...(anim ? { anim: '1' } : {}) },
  });
}
