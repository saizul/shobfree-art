/**
 * W5-P: manifest families used through explicit faces by the w5p-* channel-art layouts (thumbnails, banners,
 * covers). Same approach as w4l-fonts.ts: in the harness page our loads are chained onto window.__ready (keeping
 * any earlier wrapper intact). In Node this does nothing.
 */
export const W5P_FONTS: [string, number, boolean][] = [
  ['anton', 400, false], ['archivo-black', 400, false], ['bebas-neue', 400, false], ['bungee', 400, false], ['luckiest-guy', 400, false],
  ['passion-one', 900, false], ['passion-one', 700, false], ['titan-one', 400, false], ['lilita-one', 400, false], ['russo-one', 400, false],
  ['kanit', 900, false], ['kanit', 700, false], ['rubik', 900, false], ['rubik', 700, false], ['exo-2', 900, false], ['exo-2', 700, false],
  ['poppins', 900, false], ['poppins', 700, false], ['montserrat', 900, false], ['montserrat', 700, false], ['outfit', 900, false], ['outfit', 700, false],
  ['sora', 800, false], ['archivo', 900, false], ['work-sans', 900, false], ['barlow-condensed', 900, false], ['barlow-condensed', 700, false],
  ['oswald', 700, false], ['teko', 700, false], ['staatliches', 400, false], ['orbitron', 900, false], ['orbitron', 700, false],
  ['permanent-marker', 400, false], ['caveat', 700, false], ['righteous', 400, false], ['abril-fatface', 400, false],
  ['dm-serif-display', 400, false], ['dm-serif-display', 400, true], ['playfair-display', 900, false], ['playfair-display', 700, true],
  ['space-grotesk', 700, false], ['ibm-plex-mono', 700, false], ['ibm-plex-mono', 500, false], ['inter', 900, false], ['inter', 700, false], ['inter', 500, false],
  ['manrope', 800, false], ['manrope', 500, false], ['fredoka', 700, false],
];

const g = globalThis as unknown as { window?: Record<string, unknown>; document?: unknown };
if (typeof g.window !== 'undefined' && typeof g.document !== 'undefined' && !(g.window as { __w5pFonts?: boolean }).__w5pFonts) {
  const win = g.window as Record<string, unknown> & { __w5pFonts?: boolean };
  win.__w5pFonts = true;
  const mine = import('@art/assets-client')
    .then((m) => Promise.all(W5P_FONTS.map(([f, wt, it]) => m.loadFont(f, wt, it, 'Aa').catch(() => undefined))))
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
