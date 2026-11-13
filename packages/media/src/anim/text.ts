/** Grapheme-cluster-safe text truncation for the typewriter (Bangla conjuncts never split). */
import type { TextObj, TextRun } from '@art/schema';

let seg: Intl.Segmenter | null = null;

/** Extended grapheme clusters. Joins Bengali virama/ZWJ sequences that some engines split (ক্ষ = one unit). */
export function clusters(s: string): string[] {
  seg ??= new Intl.Segmenter(undefined, { granularity: 'grapheme' });
  const out: string[] = [];
  for (const { segment } of seg.segment(s)) {
    const prev = out[out.length - 1];
    // keep a conjunct together: previous cluster ends with virama (U+09CD) or ZWJ/ZWNJ
    if (prev !== undefined && /[্‍‌]$/.test(prev) && /^[ঀ-৿‍]/.test(segment)) out[out.length - 1] = prev + segment;
    else out.push(segment);
  }
  return out;
}

/** Count of visible clusters in a text object (whitespace counts too, so pacing feels natural). */
export function clusterCount(o: Pick<TextObj, 'runs'>): number {
  return o.runs.reduce((n, r) => n + clusters(r.text).length, 0);
}

/** Runs truncated to the first `n` clusters (run styling kept). */
export function truncateRuns(runs: TextRun[], n: number): TextRun[] {
  const out: TextRun[] = [];
  let left = n;
  for (const r of runs) {
    if (left <= 0) break;
    const cs = clusters(r.text);
    if (cs.length <= left) { out.push(r); left -= cs.length; }
    else { out.push({ ...r, text: cs.slice(0, left).join('') }); left = 0; }
  }
  return out;
}

/** Typewriter step counts to pre-render: every cluster up to 120 steps, else evenly spaced. */
export function typewriterSteps(total: number, maxSteps = 120): number[] {
  if (total <= 0) return [];
  if (total <= maxSteps) return Array.from({ length: total }, (_, i) => i + 1);
  return Array.from({ length: maxSteps }, (_, i) => Math.max(1, Math.round(((i + 1) / maxSteps) * total)));
}

/**
 * WP25: cumulative cluster counts at the end of each word (a word = its clusters plus the whitespace after it),
 * built on `clusters`, so a word-by-word reveal never splits a Bangla conjunct either.
 */
export function wordEnds(runs: Pick<TextRun, 'text'>[]): number[] {
  const cs = runs.flatMap((r) => clusters(r.text));
  const isWs = (c: string | undefined) => c !== undefined && /^\s+$/u.test(c);
  const ends: number[] = [];
  let seenWord = false;
  for (let i = 0; i < cs.length; i++) {
    if (!isWs(cs[i])) seenWord = true;
    else if (seenWord && i + 1 < cs.length && !isWs(cs[i + 1])) { ends.push(i + 1); seenWord = false; }
  }
  if (cs.length) ends.push(cs.length);
  return ends;
}

/** Largest pre-rendered step <= n (0 if none). */
export function stepFor(steps: number[], n: number): number {
  let best = 0;
  for (const s of steps) if (s <= n) best = s; else break;
  return best;
}
