import type { FontFamily } from '@art/schema';

const names = new Map<string, FontFamily>();

export function registerFamilies(f: FontFamily[]) {
  for (const x of f) names.set(x.id, x);
}
export const familyById = (id: string) => names.get(id);

const BN_FALLBACK = `'Noto Sans Bengali', 'Hind Siliguri', 'Kohinoor Bangla', 'Bangla Sangam MN', 'Nirmala UI', 'Vrinda'`;
const GENERIC: Record<string, string> = { serif: 'Georgia, serif', mono: 'ui-monospace, Menlo, monospace', handwriting: 'cursive', display: 'system-ui, sans-serif', sans: 'system-ui, sans-serif' };

/** CSS font-family list for a family id: the family itself, then Bangla fallback, then a generic. */
export function cssFont(id: string): string {
  const f = names.get(id);
  const name = f?.name ?? id.replace(/(^|-)([a-z])/g, (_, s, c) => (s ? ' ' : '') + c.toUpperCase());
  // the engine/assets client register faces under the family id; the display name is a fallback for system fonts
  return `'${id}', '${name}', ${BN_FALLBACK}, ${GENERIC[f?.category ?? 'sans']}`;
}
