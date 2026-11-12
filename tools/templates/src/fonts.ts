/**
 * Font pairings (family ids from art/data/fonts.manifest.json only; checked by tests + QA).
 * Every pairing has a Latin and a Bangla side so any copy (en, bn or both) can be set with it:
 * text with Bangla characters uses the bn faces, everything else the Latin faces.
 */
export interface Face {
  font: string;
  weight: number;
  /** letter spacing (em) */
  ls?: number;
  lineH?: number;
  italic?: boolean;
  upper?: boolean;
  /** optical size factor: fonts with small x-height/narrow widths get >1 */
  scale?: number;
}

export interface FontPair {
  id: string;
  name: string;
  kind: 'latin+latin' | 'bangla+latin' | 'bangla+bangla';
  head: Face; // Latin headline
  body: Face; // Latin body
  label?: Face; // small caps label (defaults to body, bold, tracked)
  bnHead: Face;
  bnBody: Face;
  /** optional script/decorative face for accents ("with love", names) */
  script?: Face;
}

const BN_HEAD_HIND: Face = { font: 'hind-siliguri', weight: 700, lineH: 1.25 };
const BN_BODY_HIND: Face = { font: 'hind-siliguri', weight: 400, lineH: 1.5 };
const BN_BODY_NOTO: Face = { font: 'noto-sans-bengali', weight: 400, lineH: 1.5 };

export const PAIRS: FontPair[] = [
  // Latin + Latin
  { id: 'bebas-inter', name: 'Bebas Neue + Inter', kind: 'latin+latin', head: { font: 'bebas-neue', weight: 400, lineH: 0.92, ls: 0.01, scale: 1.25 }, body: { font: 'inter', weight: 400, lineH: 1.45 }, bnHead: BN_HEAD_HIND, bnBody: BN_BODY_HIND },
  { id: 'playfair-lato', name: 'Playfair Display + Lato', kind: 'latin+latin', head: { font: 'playfair-display', weight: 700, lineH: 1.08 }, body: { font: 'lato', weight: 400, lineH: 1.5 }, bnHead: { font: 'noto-serif-bengali', weight: 700, lineH: 1.3 }, bnBody: BN_BODY_NOTO },
  { id: 'montserrat-opensans', name: 'Montserrat + Open Sans', kind: 'latin+latin', head: { font: 'montserrat', weight: 900, lineH: 1.0, ls: -0.01 }, body: { font: 'open-sans', weight: 400, lineH: 1.5 }, bnHead: { font: 'anek-bangla', weight: 800, lineH: 1.2 }, bnBody: BN_BODY_HIND },
  { id: 'poppins-dmsans', name: 'Poppins + DM Sans', kind: 'latin+latin', head: { font: 'poppins', weight: 700, lineH: 1.08, ls: -0.01 }, body: { font: 'dm-sans', weight: 400, lineH: 1.5 }, bnHead: BN_HEAD_HIND, bnBody: BN_BODY_HIND },
  { id: 'cormorant-vibes', name: 'Cormorant Garamond + Great Vibes', kind: 'latin+latin', head: { font: 'cormorant-garamond', weight: 500, lineH: 1.05, ls: 0.02 }, body: { font: 'cormorant-garamond', weight: 400, lineH: 1.4, scale: 1.12 }, label: { font: 'cormorant-garamond', weight: 700, ls: 0.22, upper: true }, script: { font: 'great-vibes', weight: 400, lineH: 1.1, scale: 1.3 }, bnHead: { font: 'tiro-bangla', weight: 400, lineH: 1.35 }, bnBody: { font: 'tiro-bangla', weight: 400, lineH: 1.55 } },
  { id: 'cinzel-garamond', name: 'Cinzel + EB Garamond', kind: 'latin+latin', head: { font: 'cinzel', weight: 700, lineH: 1.1, ls: 0.06 }, body: { font: 'eb-garamond', weight: 400, lineH: 1.45, scale: 1.08 }, label: { font: 'cinzel', weight: 700, ls: 0.2 }, script: { font: 'pinyon-script', weight: 400, lineH: 1.1, scale: 1.3 }, bnHead: { font: 'noto-serif-bengali', weight: 700, lineH: 1.3 }, bnBody: { font: 'noto-serif-bengali', weight: 400, lineH: 1.55 } },
  { id: 'anton-roboto', name: 'Anton + Roboto', kind: 'latin+latin', head: { font: 'anton', weight: 400, lineH: 1.0, ls: 0.01, scale: 1.1 }, body: { font: 'roboto', weight: 400, lineH: 1.45 }, bnHead: { font: 'baloo-da-2', weight: 800, lineH: 1.15 }, bnBody: BN_BODY_HIND },
  { id: 'fredoka-nunito', name: 'Fredoka + Nunito', kind: 'latin+latin', head: { font: 'fredoka', weight: 700, lineH: 1.05 }, body: { font: 'nunito', weight: 400, lineH: 1.5 }, script: { font: 'pacifico', weight: 400, lineH: 1.25, scale: 1.05 }, bnHead: { font: 'baloo-da-2', weight: 700, lineH: 1.2 }, bnBody: { font: 'baloo-da-2', weight: 400, lineH: 1.45 } },
  { id: 'grotesk-plex', name: 'Space Grotesk + IBM Plex Sans', kind: 'latin+latin', head: { font: 'space-grotesk', weight: 700, lineH: 1.02, ls: -0.02 }, body: { font: 'ibm-plex-sans', weight: 400, lineH: 1.5 }, label: { font: 'ibm-plex-mono', weight: 500, ls: 0.08, upper: true }, bnHead: { font: 'anek-bangla', weight: 700, lineH: 1.2 }, bnBody: BN_BODY_NOTO },
  { id: 'alfa-worksans', name: 'Alfa Slab One + Work Sans', kind: 'latin+latin', head: { font: 'alfa-slab-one', weight: 400, lineH: 1.05 }, body: { font: 'work-sans', weight: 400, lineH: 1.5 }, bnHead: { font: 'baloo-da-2', weight: 800, lineH: 1.15 }, bnBody: BN_BODY_HIND },
  { id: 'dmserif-dmsans', name: 'DM Serif Display + DM Sans', kind: 'latin+latin', head: { font: 'dm-serif-display', weight: 400, lineH: 1.05 }, body: { font: 'dm-sans', weight: 400, lineH: 1.5 }, bnHead: { font: 'noto-serif-bengali', weight: 700, lineH: 1.3 }, bnBody: BN_BODY_NOTO },
  { id: 'jakarta-jakarta', name: 'Plus Jakarta Sans', kind: 'latin+latin', head: { font: 'plus-jakarta-sans', weight: 800, lineH: 1.05, ls: -0.02 }, body: { font: 'plus-jakarta-sans', weight: 400, lineH: 1.5 }, bnHead: { font: 'anek-bangla', weight: 700, lineH: 1.2 }, bnBody: { font: 'anek-bangla', weight: 400, lineH: 1.45 } },
  { id: 'oswald-sourcesans', name: 'Oswald + Source Sans 3', kind: 'latin+latin', head: { font: 'oswald', weight: 700, lineH: 1.02, scale: 1.1 }, body: { font: 'source-sans-3', weight: 400, lineH: 1.5 }, bnHead: { font: 'anek-bangla', weight: 800, lineH: 1.15 }, bnBody: BN_BODY_HIND },
  // Bangla + Latin
  { id: 'hind-poppins', name: 'Hind Siliguri + Poppins', kind: 'bangla+latin', head: { font: 'poppins', weight: 700, lineH: 1.08 }, body: { font: 'poppins', weight: 400, lineH: 1.5 }, bnHead: BN_HEAD_HIND, bnBody: BN_BODY_HIND },
  { id: 'notoserif-playfair', name: 'Noto Serif Bengali + Playfair Display', kind: 'bangla+latin', head: { font: 'playfair-display', weight: 700, lineH: 1.08 }, body: { font: 'lora', weight: 400, lineH: 1.5 }, bnHead: { font: 'noto-serif-bengali', weight: 700, lineH: 1.3 }, bnBody: { font: 'noto-serif-bengali', weight: 400, lineH: 1.55 } },
  { id: 'baloo-fredoka', name: 'Baloo Da 2 + Fredoka', kind: 'bangla+latin', head: { font: 'fredoka', weight: 700, lineH: 1.05 }, body: { font: 'nunito', weight: 400, lineH: 1.5 }, bnHead: { font: 'baloo-da-2', weight: 800, lineH: 1.15 }, bnBody: { font: 'baloo-da-2', weight: 500, lineH: 1.45 } },
  { id: 'anek-montserrat', name: 'Anek Bangla + Montserrat', kind: 'bangla+latin', head: { font: 'montserrat', weight: 900, lineH: 1.0 }, body: { font: 'montserrat', weight: 400, lineH: 1.5 }, bnHead: { font: 'anek-bangla', weight: 800, lineH: 1.18 }, bnBody: { font: 'anek-bangla', weight: 400, lineH: 1.45 } },
  { id: 'tiro-cormorant', name: 'Tiro Bangla + Cormorant Garamond', kind: 'bangla+latin', head: { font: 'cormorant-garamond', weight: 700, lineH: 1.05 }, body: { font: 'cormorant-garamond', weight: 500, lineH: 1.4, scale: 1.12 }, script: { font: 'great-vibes', weight: 400, lineH: 1.1, scale: 1.3 }, bnHead: { font: 'tiro-bangla', weight: 400, lineH: 1.35 }, bnBody: { font: 'tiro-bangla', weight: 400, lineH: 1.55 } },
  // Bangla + Bangla
  { id: 'galada-hind', name: 'Galada + Hind Siliguri', kind: 'bangla+bangla', head: { font: 'lobster', weight: 400, lineH: 1.1 }, body: { font: 'hind-siliguri', weight: 400, lineH: 1.5 }, bnHead: { font: 'galada', weight: 400, lineH: 1.35, scale: 1.05 }, bnBody: BN_BODY_HIND },
  { id: 'tiro-noto', name: 'Tiro Bangla + Noto Sans Bengali', kind: 'bangla+bangla', head: { font: 'noto-serif', weight: 700, lineH: 1.1 }, body: { font: 'noto-sans', weight: 400, lineH: 1.5 }, bnHead: { font: 'tiro-bangla', weight: 400, lineH: 1.35, scale: 1.05 }, bnBody: BN_BODY_NOTO },
  { id: 'atma-anek', name: 'Atma + Anek Bangla', kind: 'bangla+bangla', head: { font: 'fredoka', weight: 700, lineH: 1.05 }, body: { font: 'nunito', weight: 400, lineH: 1.5 }, bnHead: { font: 'atma', weight: 700, lineH: 1.25 }, bnBody: { font: 'anek-bangla', weight: 400, lineH: 1.45 } },
  { id: 'notoserif-hind', name: 'Noto Serif Bengali + Hind Siliguri', kind: 'bangla+bangla', head: { font: 'merriweather', weight: 700, lineH: 1.12 }, body: { font: 'source-sans-3', weight: 400, lineH: 1.5 }, bnHead: { font: 'noto-serif-bengali', weight: 900, lineH: 1.28 }, bnBody: BN_BODY_HIND },
  { id: 'mina-noto', name: 'Mina + Noto Sans Bengali', kind: 'bangla+bangla', head: { font: 'outfit', weight: 700, lineH: 1.05 }, body: { font: 'noto-sans', weight: 400, lineH: 1.5 }, bnHead: { font: 'mina', weight: 700, lineH: 1.25 }, bnBody: BN_BODY_NOTO },
  { id: 'baloo-hind', name: 'Baloo Da 2 + Hind Siliguri', kind: 'bangla+bangla', head: { font: 'lilita-one', weight: 400, lineH: 1.05 }, body: { font: 'hind-siliguri', weight: 400, lineH: 1.5 }, bnHead: { font: 'baloo-da-2', weight: 800, lineH: 1.15 }, bnBody: BN_BODY_HIND },
];

export const pair = (id: string): FontPair => {
  const p = PAIRS.find((x) => x.id === id);
  if (!p) throw new Error(`unknown font pair ${id}`);
  return p;
};

/** All faces of a pair (for preloading and tests). */
export const facesOf = (p: FontPair): Face[] => [p.head, p.body, p.bnHead, p.bnBody, ...(p.label ? [p.label] : []), ...(p.script ? [p.script] : [])];
