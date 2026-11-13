/**
 * W5-K: extra manifest families used through explicit faces by the w5k-* occasion layouts. Same approach as
 * w5b-fonts.ts / w4d-fonts.ts: in the harness page our loads are chained onto window.__ready (earlier wrappers kept).
 * In Node this does nothing.
 */
export const W5K_FONTS: [string, number, boolean][] = [
  ['alfa-slab-one', 400, false], ['russo-one', 400, false], ['bangers', 400, false], ['fjalla-one', 400, false], ['black-ops-one', 400, false],
  ['rock-salt', 400, false], ['architects-daughter', 400, false], ['shadows-into-light', 400, false], ['special-elite', 400, false],
  ['kanit', 700, false], ['kanit', 900, false], ['exo-2', 900, false], ['homemade-apple', 400, false], ['arvo', 700, false], ['zilla-slab', 700, false],
  ['roboto-slab', 900, false], ['crimson-text', 600, false], ['crimson-text', 400, true], ['alegreya', 700, false], ['alegreya', 400, true], ['cinzel', 900, false],
  ['poppins', 900, false], ['poppins', 500, false], ['rubik', 900, false], ['rubik', 700, false], ['fira-sans', 900, false], ['titillium-web', 900, false],
  ['vollkorn', 700, false], ['vollkorn', 400, true], ['merriweather', 900, false], ['lato', 900, false], ['work-sans', 900, false], ['libre-franklin', 900, false],
  ['be-vietnam-pro', 900, false], ['domine', 700, false], ['bitter', 900, false], ['source-serif-4', 700, false], ['press-start-2p', 400, false],
];

const g = globalThis as unknown as { window?: Record<string, unknown>; document?: unknown };
if (typeof g.window !== 'undefined' && typeof g.document !== 'undefined' && !(g.window as { __w5kFonts?: boolean }).__w5kFonts) {
  const win = g.window as Record<string, unknown> & { __w5kFonts?: boolean };
  win.__w5kFonts = true;
  const mine = import('@art/assets-client')
    .then((m) => Promise.all(W5K_FONTS.map(([f, wt, it]) => m.loadFont(f, wt, it, 'Aa').catch(() => undefined))))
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
