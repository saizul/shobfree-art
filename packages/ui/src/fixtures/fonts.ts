import type { FontCategory, FontFamily, FontsManifest, Script } from '@art/schema';

/** Tiny local fixture until WP4's manifest exists. No font files: the browser falls back to system fonts. */
const f = (id: string, name: string, script: Script, category: FontCategory, weights: number[], popular = 0): FontFamily => ({
  id, name, script, category, license: 'OFL-1.1', source: 'fixture', weights, italic: false, files: {}, bytes: {}, popular,
  sample: script === 'bn' ? 'আমার সোনার বাংলা' : undefined,
});

export const FONTS_FIXTURE: FontsManifest = {
  v: 1,
  generated: '2026-11-12',
  families: [
    f('inter', 'Inter', 'latin', 'sans', [400, 500, 700, 900], 100),
    f('poppins', 'Poppins', 'latin', 'sans', [400, 500, 700, 900], 95),
    f('montserrat', 'Montserrat', 'latin', 'sans', [400, 500, 700, 900], 90),
    f('roboto', 'Roboto', 'latin', 'sans', [400, 500, 700, 900], 88),
    f('open-sans', 'Open Sans', 'latin', 'sans', [400, 700], 80),
    f('oswald', 'Oswald', 'latin', 'display', [400, 700], 70),
    f('bebas-neue', 'Bebas Neue', 'latin', 'display', [400], 72),
    f('anton', 'Anton', 'latin', 'display', [400], 60),
    f('playfair-display', 'Playfair Display', 'latin', 'serif', [400, 700, 900], 75),
    f('merriweather', 'Merriweather', 'latin', 'serif', [400, 700], 55),
    f('lobster', 'Lobster', 'latin', 'display', [400], 50),
    f('pacifico', 'Pacifico', 'latin', 'handwriting', [400], 52),
    f('dancing-script', 'Dancing Script', 'latin', 'handwriting', [400, 700], 58),
    f('great-vibes', 'Great Vibes', 'latin', 'handwriting', [400], 40),
    f('roboto-mono', 'Roboto Mono', 'latin', 'mono', [400, 700], 30),
    f('noto-sans-bengali', 'Noto Sans Bengali', 'bn', 'sans', [400, 500, 700, 900], 99),
    f('hind-siliguri', 'Hind Siliguri', 'bn', 'sans', [400, 500, 700], 98),
    f('noto-serif-bengali', 'Noto Serif Bengali', 'bn', 'serif', [400, 700], 70),
    f('tiro-bangla', 'Tiro Bangla', 'bn', 'serif', [400], 65),
    f('anek-bangla', 'Anek Bangla', 'bn', 'sans', [400, 700], 66),
    f('baloo-da-2', 'Baloo Da 2', 'bn', 'display', [400, 700], 64),
    f('galada', 'Galada', 'bn', 'display', [400], 60),
    f('mina', 'Mina', 'bn', 'sans', [400, 700], 50),
    f('atma', 'Atma', 'bn', 'handwriting', [400, 700], 48),
  ],
};
