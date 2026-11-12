/** Pure pagination helpers for the templates gallery (unit-tested in tools/seo/paging.test.ts). */
export const PER_PAGE = 30;

export const pageCount = (total: number, per = PER_PAGE) => Math.max(1, Math.ceil(total / per));

export function pageSlice<T>(list: T[], page: number, per = PER_PAGE): T[] {
  return list.slice((page - 1) * per, page * per);
}

/** URL of page `n` of a listing whose page 1 lives at `base` (e.g. '/templates/' or '/templates/eid/'). */
export const pageHref = (base: string, n: number) => (n <= 1 ? base : `${base}page/${n}/`);

/** Page numbers to show, with `0` meaning an ellipsis: 1 … 4 5 [6] 7 8 … 11 */
export function pageWindow(current: number, total: number, radius = 1): number[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: number[] = [1];
  const lo = Math.max(2, current - radius);
  const hi = Math.min(total - 1, current + radius);
  if (lo > 2) out.push(lo === 3 ? 2 : 0);
  for (let i = lo; i <= hi; i++) out.push(i);
  if (hi < total - 1) out.push(hi === total - 2 ? total - 1 : 0);
  out.push(total);
  return out;
}

/** Round-robin merge so every page of the "all templates" listing mixes categories. */
export function interleave<T>(groups: T[][]): T[] {
  const out: T[] = [];
  const max = Math.max(0, ...groups.map((g) => g.length));
  for (let i = 0; i < max; i++) for (const g of groups) if (i < g.length) out.push(g[i]!);
  return out;
}

/**
 * Stable reorder so that every prefix of the list has at most `share` (default 20 %) items for which `isBn`
 * is true, as long as enough other items exist; the rest keep their order and follow at the end (WP19:
 * the English site's "popular" rows, hero thumbnails and gallery page 1 lead with English templates).
 */
export function englishFirst<T>(list: T[], isBn: (x: T) => boolean, share = 0.2): T[] {
  const en = list.filter((x) => !isBn(x));
  const bn = list.filter(isBn);
  const out: T[] = [];
  let b = 0;
  for (const x of en) {
    while (b < bn.length && b + 1 <= share * (out.length + 1)) out.push(bn[b++]!);
    out.push(x);
  }
  while (b < bn.length) out.push(bn[b++]!);
  return out;
}
