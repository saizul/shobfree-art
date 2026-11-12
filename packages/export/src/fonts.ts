import type { FontFamily, FontsManifest } from '@art/schema';
import type { FontResolver } from './types';

export const FALLBACK_BN = 'noto-sans-bengali';
export const FALLBACK_LATIN = 'inter';

/** Nearest available weight (CSS font matching), same rule as @art/assets-client. */
export function nearestWeight(available: number[], want: number): number {
  let best = available[0] ?? 400;
  for (const w of available) {
    const d = Math.abs(w - want);
    const bd = Math.abs(best - want);
    if (d < bd || (d === bd && (want >= 400 ? w > best : w < best))) best = w;
  }
  return best;
}

const SUBSET_ORDER = (fam: FontFamily) => (fam.script === 'bn' ? ['bengali', 'latin', 'latin-ext'] : ['latin', 'latin-ext', 'bengali']);

/** FontResolver over a fonts manifest (/data/fonts.json). */
export function manifestResolver(getManifest: () => Promise<FontsManifest>): FontResolver {
  let byId: Map<string, FontFamily> | undefined;
  const fam = async (id: string) => {
    if (!byId) byId = new Map((await getManifest()).families.map((f) => [f.id, f]));
    return byId.get(id);
  };
  return {
    async files(id, weight, italic) {
      const f = await fam(id);
      if (!f) return undefined;
      const w = nearestWeight(f.weights, weight);
      const useItalic = italic && f.italic && !!f.files[`${w}i`];
      const key = useItalic ? `${w}i` : String(w);
      const files = f.files[key] ?? {};
      const order = SUBSET_ORDER(f);
      const subsets = Object.keys(files).sort((a, b) => (order.indexOf(a) + 99 * +(order.indexOf(a) < 0)) - (order.indexOf(b) + 99 * +(order.indexOf(b) < 0)));
      return { urls: subsets.map((s) => files[s]!), synthItalic: italic && !useItalic, synthBold: weight >= 600 && w < 600 };
    },
    async fallbacks(id) {
      const f = await fam(id);
      return [f?.fallback, FALLBACK_BN, FALLBACK_LATIN].filter((x, i, a): x is string => !!x && x !== id && a.indexOf(x) === i);
    },
  };
}

/** Default: the manifest loader from @art/assets-client (lazy import so tests can inject their own). */
export function defaultResolver(): FontResolver {
  return manifestResolver(async () => (await import('@art/assets-client')).loadFontsManifest());
}
