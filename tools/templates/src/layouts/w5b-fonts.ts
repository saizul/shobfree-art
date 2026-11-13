/**
 * W5-B: extra manifest families used through explicit faces by the w5b-* animated-post layouts. Same approach as
 * w4d-fonts.ts / w4l-fonts.ts: in the harness page our loads are chained onto window.__ready (earlier wrappers kept).
 * In Node this does nothing.
 */
export const W5B_FONTS: [string, number, boolean][] = [
  ['great-vibes', 400, false], ['sacramento', 400, false], ['caveat', 400, false], ['caveat', 700, false], ['kalam', 400, false], ['kalam', 700, false],
  ['permanent-marker', 400, false], ['dancing-script', 700, false], ['yellowtail', 400, false],
  ['archivo-black', 400, false], ['archivo', 400, false], ['archivo', 700, false], ['archivo', 900, false], ['bebas-neue', 400, false], ['anton', 400, false],
  ['space-mono', 400, false], ['space-mono', 700, false], ['jetbrains-mono', 500, false], ['jetbrains-mono', 800, false],
  ['dm-serif-display', 400, false], ['dm-serif-display', 400, true], ['playfair-display', 400, true], ['playfair-display', 700, true], ['playfair-display', 900, false],
  ['bodoni-moda', 400, false], ['bodoni-moda', 700, false], ['bodoni-moda', 400, true],
  ['outfit', 400, false], ['outfit', 700, false], ['outfit', 900, false], ['sora', 400, false], ['sora', 800, false], ['urbanist', 900, false], ['lexend', 700, false],
  ['red-hat-display', 900, false], ['inter', 400, false], ['inter', 700, false], ['inter', 900, false], ['manrope', 800, false], ['figtree', 900, false],
  ['bungee', 400, false], ['righteous', 400, false], ['monoton', 400, false], ['orbitron', 700, false], ['orbitron', 900, false], ['audiowide', 400, false],
  ['passion-one', 700, false], ['luckiest-guy', 400, false], ['titan-one', 400, false], ['shrikhand', 400, false], ['abril-fatface', 400, false], ['yeseva-one', 400, false],
  ['cormorant-garamond', 500, true], ['cormorant-garamond', 700, false], ['eb-garamond', 400, true], ['spectral', 400, true], ['lora', 400, true],
  ['barlow-condensed', 700, false], ['barlow-condensed', 900, false], ['teko', 700, false], ['staatliches', 400, false], ['oswald', 700, false],
  ['josefin-sans', 700, false], ['quicksand', 700, false], ['comfortaa', 700, false], ['fredoka', 700, false], ['nunito', 900, false],
];

const g = globalThis as unknown as { window?: Record<string, unknown>; document?: unknown };
if (typeof g.window !== 'undefined' && typeof g.document !== 'undefined' && !(g.window as { __w5bFonts?: boolean }).__w5bFonts) {
  const win = g.window as Record<string, unknown> & { __w5bFonts?: boolean };
  win.__w5bFonts = true;
  const mine = import('@art/assets-client')
    .then((m) => Promise.all(W5B_FONTS.map(([f, wt, it]) => m.loadFont(f, wt, it, 'Aa').catch(() => undefined))))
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
