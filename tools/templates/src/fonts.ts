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
  ...WP25_PAIRS(),
];

/** WP25: 34 pairings built on the 100 fonts added in WP25 (ids announced in docs/art/notes/WP25.md). */
function WP25_PAIRS(): FontPair[] {
  const ANEK_H: Face = { font: 'anek-bangla', weight: 800, lineH: 1.18 };
  const ANEK_B: Face = { font: 'anek-bangla', weight: 400, lineH: 1.45 };
  const SERIF_H: Face = { font: 'noto-serif-bengali', weight: 700, lineH: 1.3 };
  const SERIF_B: Face = { font: 'noto-serif-bengali', weight: 400, lineH: 1.55 };
  const TIRO_H: Face = { font: 'tiro-bangla', weight: 400, lineH: 1.35 };
  const TIRO_B: Face = { font: 'tiro-bangla', weight: 400, lineH: 1.55 };
  const BALOO_H: Face = { font: 'baloo-da-2', weight: 800, lineH: 1.15 };
  const BALOO_B: Face = { font: 'baloo-da-2', weight: 400, lineH: 1.45 };
  const L = 'latin+latin' as const;
  return [
    // modern / headline sans
    { id: 'syne-hanken', name: 'Syne + Hanken Grotesk', kind: L, head: { font: 'syne', weight: 800, lineH: 1.02, ls: -0.02 }, body: { font: 'hanken-grotesk', weight: 400, lineH: 1.5 }, bnHead: ANEK_H, bnBody: ANEK_B },
    { id: 'unbounded-onest', name: 'Unbounded + Onest', kind: L, head: { font: 'unbounded', weight: 700, lineH: 1.08, ls: -0.01, scale: 0.88 }, body: { font: 'onest', weight: 400, lineH: 1.5 }, bnHead: ANEK_H, bnBody: BN_BODY_HIND },
    { id: 'bricolage-instrument', name: 'Bricolage Grotesque + Instrument Sans', kind: L, head: { font: 'bricolage-grotesque', weight: 800, lineH: 1.0, ls: -0.02 }, body: { font: 'instrument-sans', weight: 400, lineH: 1.5 }, bnHead: ANEK_H, bnBody: ANEK_B },
    { id: 'intertight-golos', name: 'Inter Tight + Golos Text', kind: L, head: { font: 'inter-tight', weight: 900, lineH: 1.0, ls: -0.03 }, body: { font: 'golos-text', weight: 400, lineH: 1.5 }, label: { font: 'golos-text', weight: 700, ls: 0.14, upper: true }, bnHead: BN_HEAD_HIND, bnBody: BN_BODY_HIND },
    { id: 'funnel-albert', name: 'Funnel Display + Albert Sans', kind: L, head: { font: 'funnel-display', weight: 800, lineH: 1.02, ls: -0.02 }, body: { font: 'albert-sans', weight: 400, lineH: 1.5 }, bnHead: ANEK_H, bnBody: ANEK_B },
    { id: 'dela-atkinson', name: 'Dela Gothic One + Atkinson Hyperlegible', kind: L, head: { font: 'dela-gothic-one', weight: 400, lineH: 1.05, scale: 0.92 }, body: { font: 'atkinson-hyperlegible', weight: 400, lineH: 1.5 }, bnHead: BALOO_H, bnBody: BN_BODY_HIND },
    { id: 'bowlby-hanken', name: 'Bowlby One + Hanken Grotesk', kind: L, head: { font: 'bowlby-one', weight: 400, lineH: 1.0, scale: 0.92 }, body: { font: 'hanken-grotesk', weight: 400, lineH: 1.5 }, bnHead: BALOO_H, bnBody: BN_BODY_HIND },
    { id: 'schibsted-readex', name: 'Schibsted Grotesk + Readex Pro', kind: L, head: { font: 'schibsted-grotesk', weight: 900, lineH: 1.02, ls: -0.02 }, body: { font: 'readex-pro', weight: 400, lineH: 1.5 }, bnHead: ANEK_H, bnBody: ANEK_B },
    // condensed
    { id: 'leaguegothic-readex', name: 'League Gothic + Readex Pro', kind: L, head: { font: 'league-gothic', weight: 400, lineH: 0.95, ls: 0.01, scale: 1.3, upper: true }, body: { font: 'readex-pro', weight: 400, lineH: 1.5 }, bnHead: ANEK_H, bnBody: BN_BODY_HIND },
    { id: 'antonio-schibsted', name: 'Antonio + Schibsted Grotesk', kind: L, head: { font: 'antonio', weight: 700, lineH: 1.0, scale: 1.2 }, body: { font: 'schibsted-grotesk', weight: 400, lineH: 1.5 }, bnHead: ANEK_H, bnBody: BN_BODY_HIND },
    { id: 'bigshoulders-albert', name: 'Big Shoulders Display + Albert Sans', kind: L, head: { font: 'big-shoulders-display', weight: 900, lineH: 0.95, scale: 1.2, upper: true }, body: { font: 'albert-sans', weight: 400, lineH: 1.5 }, bnHead: ANEK_H, bnBody: ANEK_B },
    { id: 'smooch-intertight', name: 'Smooch Sans + Inter Tight', kind: L, head: { font: 'smooch-sans', weight: 900, lineH: 0.95, scale: 1.3 }, body: { font: 'inter-tight', weight: 400, lineH: 1.5 }, bnHead: ANEK_H, bnBody: BN_BODY_HIND },
    // elegant serif (+ script accents)
    { id: 'fraunces-epilogue', name: 'Fraunces + Epilogue', kind: L, head: { font: 'fraunces', weight: 700, lineH: 1.05, ls: -0.01 }, body: { font: 'epilogue', weight: 400, lineH: 1.5 }, bnHead: SERIF_H, bnBody: BN_BODY_NOTO },
    { id: 'caslon-newsreader', name: 'Libre Caslon Display + Newsreader', kind: L, head: { font: 'libre-caslon-display', weight: 400, lineH: 1.05, scale: 1.1 }, body: { font: 'newsreader', weight: 400, lineH: 1.5, scale: 1.05 }, bnHead: SERIF_H, bnBody: SERIF_B },
    { id: 'gilda-golos', name: 'Gilda Display + Golos Text', kind: L, head: { font: 'gilda-display', weight: 400, lineH: 1.08, ls: 0.01 }, body: { font: 'golos-text', weight: 400, lineH: 1.5 }, label: { font: 'golos-text', weight: 500, ls: 0.22, upper: true }, bnHead: TIRO_H, bnBody: BN_BODY_NOTO },
    { id: 'italiana-allison', name: 'Italiana + Questrial + Allison', kind: L, head: { font: 'italiana', weight: 400, lineH: 1.1, ls: 0.08, upper: true }, body: { font: 'questrial', weight: 400, lineH: 1.5 }, label: { font: 'questrial', weight: 400, ls: 0.28, upper: true }, script: { font: 'allison', weight: 400, lineH: 1.0, scale: 1.45 }, bnHead: TIRO_H, bnBody: TIRO_B },
    { id: 'marcellus-corinthia', name: 'Marcellus + Crimson Pro + Corinthia', kind: L, head: { font: 'marcellus', weight: 400, lineH: 1.1, ls: 0.04 }, body: { font: 'crimson-pro', weight: 400, lineH: 1.45, scale: 1.1 }, script: { font: 'corinthia', weight: 700, lineH: 1.0, scale: 1.5 }, bnHead: SERIF_H, bnBody: SERIF_B },
    { id: 'bellefair-monsieur', name: 'Bellefair + Instrument Sans + Monsieur La Doulaise', kind: L, head: { font: 'bellefair', weight: 400, lineH: 1.08, ls: 0.03 }, body: { font: 'instrument-sans', weight: 400, lineH: 1.5 }, label: { font: 'instrument-sans', weight: 500, ls: 0.24, upper: true }, script: { font: 'monsieur-la-doulaise', weight: 400, lineH: 1.0, scale: 1.5 }, bnHead: TIRO_H, bnBody: TIRO_B },
    { id: 'forum-petitformal', name: 'Forum + Libre Caslon Text + Petit Formal Script', kind: L, head: { font: 'forum', weight: 400, lineH: 1.08, ls: 0.06, upper: true }, body: { font: 'libre-caslon-text', weight: 400, lineH: 1.5 }, script: { font: 'petit-formal-script', weight: 400, lineH: 1.15, scale: 1.1 }, bnHead: TIRO_H, bnBody: SERIF_B },
    { id: 'instrumentserif-intertight', name: 'Instrument Serif + Inter Tight', kind: L, head: { font: 'instrument-serif', weight: 400, lineH: 1.0, ls: -0.01, scale: 1.12 }, body: { font: 'inter-tight', weight: 400, lineH: 1.5 }, bnHead: SERIF_H, bnBody: BN_BODY_NOTO },
    { id: 'newsreader-instrument', name: 'Newsreader + Instrument Sans', kind: L, head: { font: 'newsreader', weight: 700, lineH: 1.05, ls: -0.01 }, body: { font: 'instrument-sans', weight: 400, lineH: 1.5 }, bnHead: SERIF_H, bnBody: BN_BODY_NOTO },
    // retro / slab
    { id: 'youngserif-hostgrotesk', name: 'Young Serif + Host Grotesk', kind: L, head: { font: 'young-serif', weight: 400, lineH: 1.05 }, body: { font: 'host-grotesk', weight: 400, lineH: 1.5 }, bnHead: SERIF_H, bnBody: BN_BODY_HIND },
    { id: 'limelight-crimson', name: 'Limelight + Crimson Pro', kind: L, head: { font: 'limelight', weight: 400, lineH: 1.08 }, body: { font: 'crimson-pro', weight: 400, lineH: 1.45, scale: 1.1 }, bnHead: { font: 'mina', weight: 700, lineH: 1.25 }, bnBody: SERIF_B },
    { id: 'rye-bree', name: 'Rye + Bree Serif', kind: L, head: { font: 'rye', weight: 400, lineH: 1.1, scale: 0.92 }, body: { font: 'bree-serif', weight: 400, lineH: 1.5 }, bnHead: SERIF_H, bnBody: BN_BODY_HIND },
    { id: 'lobstertwo-josefinslab', name: 'Lobster Two + Josefin Slab', kind: L, head: { font: 'lobster-two', weight: 700, lineH: 1.08 }, body: { font: 'josefin-slab', weight: 500, lineH: 1.45, scale: 1.08 }, bnHead: { font: 'galada', weight: 400, lineH: 1.35, scale: 1.05 }, bnBody: BN_BODY_HIND },
    { id: 'aleo-albert', name: 'Aleo + Albert Sans', kind: L, head: { font: 'aleo', weight: 700, lineH: 1.06 }, body: { font: 'albert-sans', weight: 400, lineH: 1.5 }, bnHead: SERIF_H, bnBody: BN_BODY_HIND },
    { id: 'patua-rokkitt', name: 'Patua One + Rokkitt', kind: L, head: { font: 'patua-one', weight: 400, lineH: 1.05 }, body: { font: 'rokkitt', weight: 400, lineH: 1.4, scale: 1.1 }, bnHead: BALOO_H, bnBody: BN_BODY_HIND },
    // playful / rounded / brush
    { id: 'grandstander-baloo', name: 'Grandstander + Baloo 2', kind: 'bangla+latin', head: { font: 'grandstander', weight: 900, lineH: 1.05 }, body: { font: 'baloo-2', weight: 400, lineH: 1.45 }, script: { font: 'gochi-hand', weight: 400, lineH: 1.2, scale: 1.1 }, bnHead: BALOO_H, bnBody: BALOO_B },
    { id: 'gluten-sourgummy', name: 'Gluten + Sour Gummy', kind: L, head: { font: 'gluten', weight: 700, lineH: 1.05 }, body: { font: 'sour-gummy', weight: 400, lineH: 1.45 }, script: { font: 'coming-soon', weight: 400, lineH: 1.3 }, bnHead: { font: 'atma', weight: 700, lineH: 1.25 }, bnBody: BALOO_B },
    { id: 'mplusrounded-zenmaru', name: 'M PLUS Rounded 1c + Zen Maru Gothic', kind: L, head: { font: 'm-plus-rounded-1c', weight: 900, lineH: 1.08 }, body: { font: 'zen-maru-gothic', weight: 400, lineH: 1.5 }, bnHead: BALOO_H, bnBody: BALOO_B },
    { id: 'sedgwick-instrument', name: 'Sedgwick Ave Display + Instrument Sans', kind: 'bangla+latin', head: { font: 'sedgwick-ave-display', weight: 400, lineH: 1.05, scale: 1.15 }, body: { font: 'instrument-sans', weight: 400, lineH: 1.5 }, script: { font: 'caveat-brush', weight: 400, lineH: 1.15, scale: 1.1 }, bnHead: { font: 'galada', weight: 400, lineH: 1.35, scale: 1.05 }, bnBody: BN_BODY_HIND },
    // tech / pixel
    { id: 'michroma-azeret', name: 'Michroma + Azeret Mono', kind: L, head: { font: 'michroma', weight: 400, lineH: 1.15, ls: 0.02, scale: 0.85 }, body: { font: 'azeret-mono', weight: 400, lineH: 1.55, scale: 0.92 }, label: { font: 'azeret-mono', weight: 500, ls: 0.12, upper: true }, bnHead: { font: 'mina', weight: 700, lineH: 1.25 }, bnBody: BN_BODY_NOTO },
    { id: 'pixelify-martian', name: 'Pixelify Sans + Martian Mono', kind: L, head: { font: 'pixelify-sans', weight: 700, lineH: 1.05 }, body: { font: 'martian-mono', weight: 400, lineH: 1.55, scale: 0.9 }, bnHead: { font: 'mina', weight: 700, lineH: 1.25 }, bnBody: BN_BODY_NOTO },
    // Bangla display
    { id: 'alkatra-golos', name: 'Alkatra + Golos Text', kind: 'bangla+latin', head: { font: 'funnel-display', weight: 700, lineH: 1.05 }, body: { font: 'golos-text', weight: 400, lineH: 1.5 }, bnHead: { font: 'alkatra', weight: 700, lineH: 1.25 }, bnBody: BN_BODY_HIND },
  ];
}

export const pair = (id: string): FontPair => {
  const p = PAIRS.find((x) => x.id === id);
  if (!p) throw new Error(`unknown font pair ${id}`);
  return p;
};

/** All faces of a pair (for preloading and tests). */
export const facesOf = (p: FontPair): Face[] => [p.head, p.body, p.bnHead, p.bnBody, ...(p.label ? [p.label] : []), ...(p.script ? [p.script] : [])];
