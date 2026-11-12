/** HarfBuzz (wasm) shaping check for Bangla fonts: tofu, dotted circles, visible hasant. */
import { readFileSync } from 'node:fs';
import * as hb from 'harfbuzzjs';
// wawoff2 is CommonJS without types
import wawoff from 'wawoff2';

export interface ShapeResult {
  word: string;
  glyphs: number[];
  codepoints: number;
  tofu: boolean; // glyph 0 (.notdef)
  dottedCircle: boolean; // shaper inserted U+25CC = broken cluster
  visibleHasant: boolean; // a standalone ্ glyph survived = conjunct not formed
}

export async function ttfFromWoff2(path: string): Promise<Uint8Array> {
  return (await (wawoff as { decompress(b: Uint8Array): Promise<Uint8Array> }).decompress(readFileSync(path))) as Uint8Array;
}

export async function shapeWords(woff2Path: string, words: string[]): Promise<ShapeResult[]> {
  const ttf = await ttfFromWoff2(woff2Path);
  const blob = new hb.Blob(ttf.buffer.slice(ttf.byteOffset, ttf.byteOffset + ttf.byteLength) as ArrayBuffer);
  const face = new hb.Face(blob, 0);
  const font = new hb.Font(face);
  const dotted = font.nominalGlyph(0x25cc);
  const hasant = font.nominalGlyph(0x09cd);
  const out: ShapeResult[] = [];
  for (const word of words) {
    const buf = new hb.Buffer();
    buf.addText(word);
    buf.guessSegmentProperties();
    hb.shape(font, buf);
    const glyphs = buf.getGlyphInfos().map((g) => g.codepoint);
    out.push({
      word,
      glyphs,
      codepoints: [...word].length,
      tofu: glyphs.includes(0),
      dottedCircle: dotted !== undefined && glyphs.includes(dotted),
      visibleHasant: hasant !== undefined && glyphs.includes(hasant),
    });
  }
  return out;
}
