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
