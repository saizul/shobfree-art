/**
 * W5-L: extra manifest families used through explicit faces by the w5l-* occasion layouts (same chaining approach as
 * w5e-fonts.ts / w4d-fonts.ts: loads are chained onto window.__ready in the harness page). In Node this does nothing.
 */
export const W5L_FONTS: [string, number, boolean][] = [
  ['luckiest-guy', 400, false], ['bangers', 400, false], ['shrikhand', 400, false], ['great-vibes', 400, false], ['sacramento', 400, false],
  ['caveat', 700, false], ['kalam', 700, false], ['permanent-marker', 400, false], ['yellowtail', 400, false], ['homemade-apple', 400, false],
  ['architects-daughter', 400, false], ['shadows-into-light', 400, false], ['alfa-slab-one', 400, false], ['archivo-black', 400, false],
  ['dm-serif-display', 400, false], ['dm-serif-display', 400, true], ['fjalla-one', 400, false], ['passion-one', 700, false], ['staatliches', 400, false],
  ['urbanist', 900, false], ['outfit', 900, false], ['outfit', 500, false], ['sora', 800, false], ['arvo', 700, false], ['bitter', 900, false],
  ['zilla-slab', 700, false], ['vollkorn', 700, false], ['vollkorn', 400, true], ['alegreya', 700, false], ['alegreya', 400, true], ['domine', 700, false],
  ['special-elite', 400, false], ['lora', 700, false], ['lora', 400, true], ['fredoka', 700, false], ['quicksand', 700, false], ['nunito', 900, false],
  ['merriweather', 900, false], ['crimson-text', 400, true], ['crimson-text', 700, false], ['russo-one', 400, false],
];

const g = globalThis as unknown as { window?: Record<string, unknown>; document?: unknown };
if (typeof g.window !== 'undefined' && typeof g.document !== 'undefined' && !(g.window as { __w5lFonts?: boolean }).__w5lFonts) {
  const win = g.window as Record<string, unknown> & { __w5lFonts?: boolean };
  win.__w5lFonts = true;
  const mine = import('@art/assets-client')
    .then((m) => Promise.all(W5L_FONTS.map(([f, wt, it]) => m.loadFont(f, wt, it, 'Aa').catch(() => undefined))))
    .then(() => (document as Document).fonts.ready)
    .catch(() => undefined);
  const prev = Object.getOwnPropertyDescriptor(win, '__ready');
  let cur: Promise<unknown> | undefined;
  Object.defineProperty(win, '__ready', {
    configurable: true,
    get: () => (prev?.get ? prev.get.call(win) : cur),
    set: (v: Promise<unknown>) => {
      const p = Promise.all([v, mine]).then(() => undefined);
      if (prev?.set) prev.set.call(win, p); else cur = p;
    },
  });
}
