/**
 * WP19: glyphs no shipped family has (✦ ♥ ★, emoji) must never make loadFont recurse
 * (inter -> noto-sans-bengali -> inter … crashed the tab). Faces are loaded once, in fallback order.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { FontFamily, FontsManifest } from '@art/schema';
import { DEFAULT_RANGES, _resetFonts, loadFont } from '../src/fonts';

const fam = (id: string, script: 'bn' | 'latin', fallback: string | undefined, italic = false): FontFamily => ({
  id,
  name: id,
  script,
  category: 'sans',
  license: 'OFL-1.1',
  source: 'test',
  weights: [400, 700],
  italic,
  files: {
    '400': script === 'bn' ? { bengali: `/f/${id}/400-bengali.woff2`, latin: `/f/${id}/400-latin.woff2` } : { latin: `/f/${id}/400-latin.woff2`, 'latin-ext': `/f/${id}/400-latin-ext.woff2` },
    '700': script === 'bn' ? { bengali: `/f/${id}/700-bengali.woff2`, latin: `/f/${id}/700-latin.woff2` } : { latin: `/f/${id}/700-latin.woff2` },
    ...(italic ? { '400i': { latin: `/f/${id}/400i-latin.woff2` } } : {}),
  },
  bytes: { '400': 1, '700': 1 },
  ...(fallback ? { fallback } : {}),
}) as FontFamily;

const manifest = {
  v: 1,
  families: [fam('inter', 'latin', 'noto-sans-bengali'), fam('noto-sans-bengali', 'bn', 'inter'), fam('playfair-display', 'latin', 'noto-serif-bengali', true)],
} as unknown as FontsManifest;

let loaded: string[] = [];
beforeEach(() => {
  _resetFonts();
  loaded = [];
  vi.stubGlobal('fetch', async (url: string) =>
    url.endsWith('/data/fonts.json') ? new Response(JSON.stringify(manifest)) : new Response(JSON.stringify(DEFAULT_RANGES)),
  );
  vi.stubGlobal(
    'FontFace',
    class {
      constructor(
        public family: string,
        public src: string,
        public d: { weight: string; style: string },
      ) {}
      load() {
        loaded.push(`${this.family} ${this.d.weight}${this.d.style === 'italic' ? 'i' : ''} ${this.src.replace(/^url\(.*\/(.*)\.woff2\).*$/, '$1')}`);
        return Promise.resolve(this);
      }
    },
  );
  vi.stubGlobal('document', { fonts: { add() {} } });
});
afterEach(() => vi.unstubAllGlobals());

describe('loadFont fallback chain (WP19)', () => {
  it('symbols and emoji that no family covers resolve without recursion', async () => {
    for (const s of ['✦ star ✦', '♥ love', '★★★', 'hi 😀👍🏽', '✓ ☎ ⚡ ☀ 🇧🇩']) {
      await expect(Promise.race([loadFont('inter', 400, false, s), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 500))])).resolves.toBeUndefined();
    }
    expect(loaded).toContain('inter 400 400-latin');
    // the Bangla fallback covers none of these characters, so it is not loaded for them
    expect(loaded.some((x) => x.startsWith('noto-sans-bengali'))).toBe(false);
  });
  it('still loads the Bangla fallback for Bangla typed in a Latin family', async () => {
    await loadFont('inter', 700, false, 'Sale আজই ✦');
    expect(loaded).toEqual(expect.arrayContaining(['inter 700 700-latin', 'noto-sans-bengali 700 700-bengali']));
  });
  it('italic always loads the family 400 italic face (deterministic match), plus the asked weight', async () => {
    await loadFont('playfair-display', 700, true, 'Be kind');
    expect(loaded).toEqual(expect.arrayContaining(['playfair-display 400i 400i-latin', 'playfair-display 700 700-latin']));
    loaded = [];
    await loadFont('playfair-display', 400, true, 'Be kind');
    expect(loaded).toEqual([]); // 400i already there; no regular 400 needed for italic 400
  });
});
