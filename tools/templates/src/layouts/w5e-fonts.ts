/**
 * W5-E: extra manifest families used through explicit faces by the w5e-* animated occasion layouts. Same approach as
 * w5b-fonts.ts / w4d-fonts.ts: in the harness page our loads are chained onto window.__ready (earlier wrappers kept).
 * In Node this does nothing.
 */
export const W5E_FONTS: [string, number, boolean][] = [
  ['allura', 400, false], ['parisienne', 400, false], ['pinyon-script', 400, false], ['alex-brush', 400, false], ['tangerine', 700, false],
  ['playball', 400, false], ['pacifico', 400, false], ['lobster', 400, false], ['dancing-script', 700, false], ['kaushan-script', 400, false],
  ['marck-script', 400, false], ['satisfy', 400, false], ['cookie', 400, false], ['courgette', 400, false], ['damion', 400, false],
  ['handlee', 400, false], ['patrick-hand', 400, false], ['amatic-sc', 700, false], ['indie-flower', 400, false],
  ['cinzel', 400, false], ['cinzel', 700, false], ['prata', 400, false], ['poiret-one', 400, false], ['yeseva-one', 400, false],
  ['cormorant-garamond', 400, false], ['cormorant-garamond', 500, true], ['cormorant-garamond', 700, false], ['eb-garamond', 400, false], ['eb-garamond', 400, true],
  ['bodoni-moda', 400, false], ['bodoni-moda', 700, false], ['bodoni-moda', 400, true], ['playfair-display', 400, true], ['playfair-display', 700, false], ['playfair-display', 900, false],
  ['libre-baskerville', 400, false], ['libre-baskerville', 400, true], ['lora', 400, true], ['spectral', 400, true],
  ['chewy', 400, false], ['concert-one', 400, false], ['paytone-one', 400, false], ['lilita-one', 400, false], ['titan-one', 400, false], ['ultra', 400, false],
  ['righteous', 400, false], ['comfortaa', 700, false], ['varela-round', 400, false], ['quicksand', 700, false], ['fredoka', 700, false],
  ['josefin-sans', 400, false], ['josefin-sans', 700, false], ['jost', 400, false], ['jost', 700, false], ['raleway', 400, false], ['raleway', 900, false],
  ['montserrat', 500, false], ['montserrat', 900, false], ['lexend', 700, false], ['red-hat-display', 900, false], ['figtree', 900, false],
  ['abril-fatface', 400, false], ['monoton', 400, false], ['bungee', 400, false], ['audiowide', 400, false], ['orbitron', 900, false],
  ['bebas-neue', 400, false], ['anton', 400, false], ['oswald', 700, false], ['dm-mono', 500, false], ['space-mono', 700, false],
];

const g = globalThis as unknown as { window?: Record<string, unknown>; document?: unknown };
if (typeof g.window !== 'undefined' && typeof g.document !== 'undefined' && !(g.window as { __w5eFonts?: boolean }).__w5eFonts) {
  const win = g.window as Record<string, unknown> & { __w5eFonts?: boolean };
  win.__w5eFonts = true;
  const mine = import('@art/assets-client')
    .then((m) => Promise.all(W5E_FONTS.map(([f, wt, it]) => m.loadFont(f, wt, it, 'Aa').catch(() => undefined))))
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
