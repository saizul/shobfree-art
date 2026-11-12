/** Preset helpers (browser/vitest only: imports @art/schema at runtime). */
import { presetById, type SizePreset } from '@art/schema';

export const preset = (id: string): SizePreset => {
  const p = presetById(id);
  if (!p) throw new Error(`unknown preset ${id}`);
  return p;
};

/** Smallest allowed font size (px) for a preset: social/screen 2.2 % of the short side, print 7.5 pt. */
export function minFontFor(p: SizePreset): number {
  if (p.unit !== 'px') return Math.round((p.dpi * 7.5) / 72);
  return Math.max(14, Math.round(Math.min(p.w, p.h) * 0.0222));
}
