/**
 * W4-L: extra manifest families (incl. italics and heavy weights) used by the w4l-* editorial / Swiss / foil /
 * doodle / duotone layouts through explicit faces. Same approach as w4d-fonts.ts / w4g-fonts.ts: in the harness
 * page we chain our loads onto window.__ready and keep any earlier wrapper intact. In Node this does nothing.
 */
export const W4L_FONTS: [string, number, boolean][] = [
  // editorial serif (roman + italic)
  ['playfair-display', 400, true], ['playfair-display', 700, true], ['playfair-display', 900, false], ['playfair-display', 400, false], ['playfair-display', 700, false],
  ['bodoni-moda', 400, false], ['bodoni-moda', 700, false], ['bodoni-moda', 900, false], ['bodoni-moda', 400, true], ['bodoni-moda', 700, true],
  ['cormorant-garamond', 500, true], ['cormorant-garamond', 700, true], ['cormorant-garamond', 500, false], ['cormorant-garamond', 700, false],
  ['dm-serif-display', 400, false], ['dm-serif-display', 400, true], ['libre-baskerville', 400, true], ['libre-baskerville', 700, false], ['libre-baskerville', 400, false],
  ['eb-garamond', 400, true], ['eb-garamond', 400, false], ['eb-garamond', 700, false], ['spectral', 400, true], ['spectral', 400, false], ['spectral', 700, false],
  ['source-serif-4', 400, false], ['source-serif-4', 700, false], ['source-serif-4', 900, false], ['source-serif-4', 400, true], ['lora', 400, true], ['lora', 700, false],
  ['vollkorn', 400, true], ['vollkorn', 900, false], ['alegreya', 400, true], ['alegreya', 900, false], ['prata', 400, false], ['yeseva-one', 400, false], ['abril-fatface', 400, false],
  // swiss / grotesk
  ['inter', 400, false], ['inter', 700, false], ['inter', 900, false], ['archivo', 400, false], ['archivo', 700, false], ['archivo', 900, false], ['archivo-black', 400, false],
  ['space-grotesk', 400, false], ['space-grotesk', 700, false], ['ibm-plex-mono', 400, false], ['ibm-plex-mono', 700, false], ['manrope', 400, false], ['manrope', 800, false],
  ['public-sans', 400, false], ['public-sans', 900, false], ['libre-franklin', 400, false], ['libre-franklin', 900, false], ['dm-mono', 400, false], ['space-mono', 400, false], ['space-mono', 700, false],
  // luxury / foil
  ['cinzel', 400, false], ['cinzel', 700, false], ['cinzel', 900, false], ['poiret-one', 400, false], ['tangerine', 700, false], ['pinyon-script', 400, false], ['allura', 400, false],
  ['great-vibes', 400, false], ['parisienne', 400, false],
  // doodle / hand
  ['caveat', 400, false], ['caveat', 700, false], ['kalam', 400, false], ['kalam', 700, false], ['patrick-hand', 400, false], ['architects-daughter', 400, false],
  ['shadows-into-light', 400, false], ['permanent-marker', 400, false], ['indie-flower', 400, false], ['amatic-sc', 700, false], ['handlee', 400, false],
  // gaming / civic / display
  ['orbitron', 700, false], ['orbitron', 900, false], ['press-start-2p', 400, false], ['russo-one', 400, false], ['audiowide', 400, false], ['black-ops-one', 400, false],
  ['bungee', 400, false], ['teko', 500, false], ['teko', 700, false], ['oswald', 500, false], ['oswald', 700, false], ['barlow-condensed', 700, false], ['barlow-condensed', 900, false],
  ['roboto-condensed', 700, false], ['roboto-condensed', 900, false], ['staatliches', 400, false], ['anton', 400, false], ['bebas-neue', 400, false], ['righteous', 400, false],
  ['monoton', 400, false], ['shrikhand', 400, false], ['fredoka', 700, false], ['lilita-one', 400, false], ['chewy', 400, false], ['titan-one', 400, false],
  ['outfit', 400, false], ['outfit', 900, false], ['sora', 800, false], ['josefin-sans', 700, false], ['raleway', 900, false], ['montserrat', 900, false],
];

const g = globalThis as unknown as { window?: Record<string, unknown>; document?: unknown };
if (typeof g.window !== 'undefined' && typeof g.document !== 'undefined' && !(g.window as { __w4lFonts?: boolean }).__w4lFonts) {
  const win = g.window as Record<string, unknown> & { __w4lFonts?: boolean };
  win.__w4lFonts = true;
  const mine = import('@art/assets-client')
    .then((m) => Promise.all(W4L_FONTS.map(([f, wt, it]) => m.loadFont(f, wt, it, 'Aa').catch(() => undefined))))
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
