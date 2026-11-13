/**
 * W5-R: extra manifest families used through explicit faces by the w5r-* layouts (beyond W5-B's list, which w5b-kit
 * already loads). Same approach as w5b-fonts.ts: in the harness page our loads are chained onto window.__ready.
 * In Node this does nothing.
 */
export const W5R_FONTS: [string, number, boolean][] = [
  ['alfa-slab-one', 400, false], ['ultra', 400, false], ['rubik', 700, false], ['rubik', 900, false], ['space-grotesk', 500, false], ['space-grotesk', 700, false],
  ['cinzel', 700, false], ['cinzel', 900, false], ['prata', 400, false], ['lilita-one', 400, false], ['pacifico', 400, false], ['oswald', 500, false],
  ['quicksand', 500, false], ['lora', 400, true], ['lora', 700, false], ['spectral', 400, true], ['manrope', 500, false], ['manrope', 800, false],
  ['archivo', 500, false], ['dancing-script', 700, false], ['eb-garamond', 500, false], ['red-hat-display', 700, false],
];

const g = globalThis as unknown as { window?: Record<string, unknown>; document?: unknown };
if (typeof g.window !== 'undefined' && typeof g.document !== 'undefined' && !(g.window as { __w5rFonts?: boolean }).__w5rFonts) {
  const win = g.window as Record<string, unknown> & { __w5rFonts?: boolean };
  win.__w5rFonts = true;
  const mine = import('@art/assets-client')
    .then((m) => Promise.all(W5R_FONTS.map(([f, wt, it]) => m.loadFont(f, wt, it, 'Aa').catch(() => undefined))))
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
