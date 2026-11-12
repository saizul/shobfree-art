import type { TextObj, TextRun } from '@art/schema';

let seg: Intl.Segmenter | undefined;
const segmenter = () => (seg ??= new Intl.Segmenter('bn', { granularity: 'grapheme' }));

/** Grapheme clusters (Bangla conjuncts like ক্ষ / শ্রী stay whole). */
export function graphemes(text: string): string[] {
  const out: string[] = [];
  for (const s of segmenter().segment(text)) out.push(s.segment);
  return out;
}

/** UTF-16 offsets of every grapheme boundary, including 0 and text.length. */
export function graphemeBoundaries(text: string): number[] {
  const out: number[] = [];
  for (const s of segmenter().segment(text)) out.push(s.index);
  out.push(text.length);
  return out;
}

/** Snap a UTF-16 offset to the nearest grapheme boundary (never inside a cluster). */
export function snapToGrapheme(text: string, o: number): number {
  if (o <= 0) return 0;
  if (o >= text.length) return text.length;
  const b = graphemeBoundaries(text);
  let best = 0;
  for (const x of b) if (Math.abs(x - o) < Math.abs(best - o) || (Math.abs(x - o) === Math.abs(best - o) && x < o)) best = x;
  return best;
}

export const plainText = (runs: TextRun[]) => runs.map((r) => r.text).join('');

const STYLE_KEYS = ['font', 'size', 'weight', 'italic', 'underline', 'strike', 'fill', 'letterSp'] as const;
const sameStyle = (a: TextRun, b: TextRun) => STYLE_KEYS.every((k) => a[k] === b[k]);

export function normalizeRuns(runs: TextRun[]): TextRun[] {
  const out: TextRun[] = [];
  for (const r of runs) {
    if (!r.text) continue;
    const last = out[out.length - 1];
    if (last && sameStyle(last, r)) out[out.length - 1] = { ...last, text: last.text + r.text };
    else out.push(r);
  }
  if (!out.length) {
    const { text: _t, ...style } = runs[0] ?? { text: '' };
    out.push({ ...style, text: '' });
  }
  return out;
}

/**
 * Replace the plain text of rich runs with `next`, keeping styles: a minimal diff
 * (common prefix/suffix) is computed and inserted text takes the style of the character before it.
 */
export function spliceRuns(runs: TextRun[], next: string): TextRun[] {
  const old = plainText(runs);
  if (old === next) return runs;
  let p = 0;
  const maxP = Math.min(old.length, next.length);
  while (p < maxP && old.charCodeAt(p) === next.charCodeAt(p)) p++;
  let s = 0;
  const maxS = Math.min(old.length - p, next.length - p);
  while (s < maxS && old.charCodeAt(old.length - 1 - s) === next.charCodeAt(next.length - 1 - s)) s++;
  const remEnd = old.length - s;
  const ins = next.slice(p, next.length - s);
  const out: TextRun[] = [];
  let pos = 0;
  let inserted = false;
  runs.forEach((r, idx) => {
    const a = pos,
      b = pos + r.text.length;
    pos = b;
    let t = '';
    if (a < p) t += r.text.slice(0, Math.min(r.text.length, p - a));
    const host = !inserted && ((a < p && p <= b) || (p === 0 && idx === 0));
    if (host) {
      t += ins;
      inserted = true;
    }
    if (b > remEnd) t += r.text.slice(Math.max(0, remEnd - a));
    out.push({ ...r, text: t });
  });
  if (!inserted) out.push({ ...(runs[runs.length - 1] ?? {}), text: ins } as TextRun);
  return normalizeRuns(out);
}

/** Latin case transform applied per cluster, only when the length is unchanged (offsets stay valid). */
export function transformText(text: string, t: TextObj['transform']): string {
  if (!t || t === 'none') return text;
  let out = '';
  let prevSpace = true;
  for (const g of graphemes(text)) {
    let n = g;
    if (t === 'upper') n = g.toUpperCase();
    else if (t === 'lower') n = g.toLowerCase();
    else if (t === 'title') n = prevSpace ? g.toUpperCase() : g.toLowerCase();
    out += n.length === g.length ? n : g;
    prevSpace = /\s/.test(g);
  }
  return out;
}
