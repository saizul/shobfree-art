import { describe, expect, it } from 'vitest';
import { PALETTES } from '../src/palettes.ts';
import { contrast } from '../src/color.ts';

describe('palettes', () => {
  it('has at least 20 palettes with unique ids', () => {
    expect(PALETTES.length).toBeGreaterThanOrEqual(20);
    expect(new Set(PALETTES.map((p) => p.id)).size).toBe(PALETTES.length);
  });
  for (const p of PALETTES)
    it(`${p.id}: text roles meet WCAG contrast`, () => {
      const fails: string[] = [];
      const need = (a: string, b: string, min: number, what: string) => {
        const c = contrast(a, b);
        if (c < min) fails.push(`${what} ${c.toFixed(2)} < ${min}`);
      };
      for (const [bgName, bg] of [['bg', p.bg], ['bg2', p.bg2], ['surface', p.surface]] as const) {
        need(p.ink, bg, 4.5, `ink/${bgName}`);
        need(p.muted, bg, 4.5, `muted/${bgName}`);
      }
      need(p.accent, p.bg, 3, 'accent/bg (large text)');
      need(p.onAccent, p.accent, 4.5, 'onAccent/accent');
      if (p.onAccent2) need(p.onAccent2, p.accent2, 4.5, 'onAccent2/accent2');
      expect(fails).toEqual([]);
    });
});
