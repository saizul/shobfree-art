/**
 * Text for vector export: HarfBuzz (wasm, lazy) shapes each segment with the real font files and
 * returns glyph outlines. Line breaking is the engine's own layoutText (vendored), measured with
 * canvas measureText exactly like the engine when a DOM is present, else with HarfBuzz advances.
 */
import type { TextObj } from '@art/schema';
import type { FontResolver } from './types';
import { parsePath, transformSegs, type M, type Seg } from './geom';
import { graphemeBoundaries, graphemes } from '@art/engine/core';
import { spansOf, type Measurer, type TStyle } from '@art/engine/core';

type HB = typeof import('harfbuzzjs');
let hbP: Promise<HB> | null = null;
export const loadHarfBuzz = () => (hbP ??= import('harfbuzzjs'));
const loadWoff2 = async () => (await import('./woff2')).woff2ToTtf;

interface HbFace {
  url: string;
  font: InstanceType<HB['Font']>;
  upem: number;
  asc: number;
  desc: number;
  has(cp: number): boolean;
  paths: Map<number, Seg[]>;
}

export interface FaceSet {
  faces: HbFace[];
  synthItalic: boolean;
  synthBold: boolean;
}

/** Engine default stack (view/measure.ts defaultFamilyCss). */
export const defaultFamilyCss = (id: string) => `"${id}", "noto-sans-bengali", "inter", sans-serif`;

const IGNORABLE = (cp: number) => cp === 0x200c || cp === 0x200d || (cp >= 0xfe00 && cp <= 0xfe0f) || cp === 0x25cc;

export class TextEngine {
  private faceP = new Map<string, Promise<HbFace | undefined>>();
  private faceSets = new Map<string, FaceSet>();
  private cssReady = new Set<string>();
  private hb: HB | undefined;
  measurer!: Measurer;
  /** True when line breaks were measured with canvas (same as the engine). */
  canvasMeasure = false;
  missing = new Set<string>();

  constructor(
    private fonts: FontResolver,
    private fetchFont: (url: string) => Promise<ArrayBuffer>,
    private loadCssFont: ((familyId: string, weight: number, italic: boolean, sample: string) => Promise<void>) | undefined,
    readonly familyCss: (id: string) => string = defaultFamilyCss,
    useCanvas = typeof document !== 'undefined',
  ) {
    this.canvasMeasure = useCanvas;
    this.measurer = useCanvas ? new CanvasMeasurer(familyCss) : new HbMeasurer(this);
  }

  static key = (st: Pick<TStyle, 'font' | 'weight' | 'italic'>) => `${st.font}|${st.weight}|${st.italic ? 1 : 0}`;

  private loadFace(url: string): Promise<HbFace | undefined> {
    let p = this.faceP.get(url);
    if (!p) {
      p = (async () => {
        const hb = (this.hb ??= await loadHarfBuzz());
        let bytes: Uint8Array = new Uint8Array(await this.fetchFont(url));
        if (bytes[0] === 0x77 && bytes[1] === 0x4f && bytes[2] === 0x46 && bytes[3] === 0x32) bytes = await (await loadWoff2())(bytes); // 'wOF2'
        const blob = new hb.Blob(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer);
        const face = new hb.Face(blob, 0);
        const font = new hb.Font(face);
        const ext = font.hExtents();
        const upem = face.upem || 1000;
        const cmap = new Set(face.collectUnicodes());
        return { url, font, upem, asc: ext.ascender / upem, desc: -ext.descender / upem, has: (cp: number) => cmap.has(cp), paths: new Map() };
      })().catch(() => undefined);
      this.faceP.set(url, p);
    }
    return p;
  }

  /** Load every face needed by a style (family + fallbacks), in fallback order. */
  async prepareStyle(st: Pick<TStyle, 'font' | 'weight' | 'italic'>, sample: string): Promise<FaceSet> {
    const k = TextEngine.key(st);
    let fs = this.faceSets.get(k);
    if (!fs) {
      const chain = [st.font, ...(await this.fonts.fallbacks(st.font))];
      const faces: HbFace[] = [];
      let synthItalic = false,
        synthBold = false,
        first = true;
      for (const fam of chain) {
        const f = await this.fonts.files(fam, st.weight, st.italic);
        if (!f) {
          if (first) this.missing.add(st.font);
          first = false;
          continue;
        }
        if (first) {
          synthItalic = f.synthItalic;
          synthBold = f.synthBold;
        }
        first = false;
        for (const u of f.urls) {
          const face = await this.loadFace(u);
          if (face) faces.push(face);
        }
      }
      fs = { faces, synthItalic, synthBold };
      this.faceSets.set(k, fs);
    }
    if (this.canvasMeasure && this.loadCssFont) {
      const ck = `${k}|${sample}`;
      if (!this.cssReady.has(ck)) {
        this.cssReady.add(ck);
        await this.loadCssFont(st.font, st.weight, st.italic, sample).catch(() => this.missing.add(st.font));
      }
    }
    return fs;
  }

  /** Prepare all styles of a text object (incl. list markers). */
  async prepare(o: TextObj): Promise<void> {
    const text = o.runs.map((r) => r.text).join('');
    const spans = spansOf(o);
    for (const s of spans) await this.prepareStyle(s.st, text.slice(s.start, s.end) + (o.list ? '•0123456789.' : ''));
    if (this.canvasMeasure && typeof document !== 'undefined') await (document as any).fonts?.ready;
    (this.measurer as CanvasMeasurer).clear?.();
  }

  faceSet(st: TStyle): FaceSet {
    return this.faceSets.get(TextEngine.key(st)) ?? { faces: [], synthItalic: false, synthBold: false };
  }

  /** Split text into items, each drawn with one face (per grapheme cluster, first face covering it). */
  itemize(text: string, faces: HbFace[]): { text: string; face: HbFace | undefined }[] {
    const out: { text: string; face: HbFace | undefined }[] = [];
    for (const g of graphemes(text)) {
      let face: HbFace | undefined;
      const cps = [...g].map((c) => c.codePointAt(0)!).filter((cp) => !IGNORABLE(cp));
      for (const f of faces)
        if (cps.every((cp) => f.has(cp))) {
          face = f;
          break;
        }
      face ??= faces.find((f) => cps.some((cp) => f.has(cp)));
      // WP19: no shipped face has this cluster (✦ ♥ ★, emoji …): with a DOM it is drawn natively by the
      // system fonts (scene 'text' node, colour emoji included); without one the first face's .notdef is used.
      if (!face && !this.canvasMeasure && cps.length) face = faces[0];
      const last = out[out.length - 1];
      if (last && last.face === face) last.text += g;
      else out.push({ text: g, face });
    }
    return out;
  }

  private glyphSegs(face: HbFace, gid: number): Seg[] {
    let s = face.paths.get(gid);
    if (!s) {
      s = parsePath(face.font.glyphToPath(gid));
      face.paths.set(gid, s);
    }
    return s;
  }

  /**
   * Shape `text` in style `st` with the pen at (x, baseline y), box px.
   * Letter spacing is added after every grapheme cluster (like canvas letterSpacing).
   */
  shape(text: string, st: TStyle, x = 0, y = 0, wantPaths = true): { segs: Seg[]; advance: number; synthBold: boolean; tofu: boolean; sys: { text: string; x: number }[] } {
    const hb = this.hb;
    const fs = this.faceSet(st);
    const segs: Seg[] = [];
    const sys: { text: string; x: number }[] = [];
    let pen = x;
    let tofu = false;
    if (!hb || !fs.faces.length) return { segs, advance: 0, synthBold: false, tofu: true, sys };
    const ls = st.letterSp * st.size;
    const skew = fs.synthItalic ? 0.25 : 0;
    for (const it of this.itemize(text, fs.faces)) {
      const face = it.face;
      if (!face) {
        // system-font cluster(s): advance as canvas measures it (the layout was measured the same way)
        if (it.text.trim()) sys.push({ text: it.text, x: pen });
        pen += this.measurer.width(it.text, { ...st, letterSp: 0 }) + (ls ? graphemes(it.text).length * ls : 0);
        continue;
      }
      const k = st.size / face.upem;
      const buf = new hb.Buffer();
      buf.addText(it.text);
      buf.guessSegmentProperties();
      if (/[ঀ-৿]/.test(it.text)) buf.setLanguage('bn');
      hb.shape(face.font, buf);
      const infos = buf.getGlyphInfos();
      const pos = buf.getGlyphPositions();
      // grapheme starts (UTF-16 offsets) for letter spacing
      const starts = new Set(graphemeBoundaries(it.text).slice(1, -1));
      let lastCluster = -1;
      for (let i = 0; i < infos.length; i++) {
        const info = infos[i]!,
          p = pos[i]!;
        if (ls && info.cluster !== lastCluster && lastCluster >= 0) {
          // count grapheme boundaries crossed between clusters
          for (let c = lastCluster + 1; c <= info.cluster; c++) if (starts.has(c)) pen += ls;
        }
        lastCluster = info.cluster;
        if (info.codepoint === 0) tofu = true;
        if (wantPaths) {
          const gs = this.glyphSegs(face, info.codepoint);
          if (gs.length) {
            const ox = pen + p.xOffset * k,
              oy = y - p.yOffset * k;
            const m: M = [k, 0, -skew * k, -k, ox, oy];
            for (const g of transformSegs(gs, m)) segs.push(g);
          }
        }
        pen += p.xAdvance * k;
      }
      if (ls) pen += ls; // after the item's last cluster
    }
    return { segs, advance: pen - x, synthBold: fs.synthBold, tofu, sys };
  }

  /** Ascent/descent (px) of the primary face of a style. */
  metrics(st: TStyle): { asc: number; desc: number } {
    const f = this.faceSet(st).faces[0];
    return f ? { asc: f.asc * st.size, desc: f.desc * st.size } : { asc: 0.92 * st.size, desc: 0.28 * st.size };
  }

  css(st: TStyle): string {
    return `${st.italic ? 'italic ' : ''}${st.weight} ${st.size}px ${this.familyCss(st.font)}`;
  }
}

/** HarfBuzz-advance measurer (no DOM). Same contract as the engine's CanvasMeasurer. */
export class HbMeasurer implements Measurer {
  constructor(private te: TextEngine) {}
  width(text: string, st: TStyle): number {
    if (!text) return 0;
    return this.te.shape(text, st, 0, 0, false).advance;
  }
  metrics(st: TStyle) {
    return this.te.metrics(st);
  }
}

const supportsLetterSpacing = () => typeof CanvasRenderingContext2D !== 'undefined' && 'letterSpacing' in CanvasRenderingContext2D.prototype;

/** Copy of the engine's view/measure.ts CanvasMeasurer (same font string, same letter spacing rule). */
export class CanvasMeasurer implements Measurer {
  private ctx: CanvasRenderingContext2D;
  private cache = new Map<string, number>();
  private mcache = new Map<string, { asc: number; desc: number }>();
  constructor(private fam: (id: string) => string) {
    const c = document.createElement('canvas');
    c.width = c.height = 4;
    this.ctx = c.getContext('2d')!;
  }
  private set(st: TStyle): number {
    this.ctx.font = `${st.italic ? 'italic ' : ''}${st.weight} ${st.size}px ${this.fam(st.font)}`;
    const ls = st.letterSp * st.size;
    if (supportsLetterSpacing()) {
      (this.ctx as any).letterSpacing = `${ls}px`;
      return 0;
    }
    return ls;
  }
  width(text: string, st: TStyle): number {
    if (!text) return 0;
    const key = `${st.font}|${st.weight}|${st.italic ? 1 : 0}|${st.size}|${st.letterSp}|${text}`;
    const hit = this.cache.get(key);
    if (hit !== undefined) return hit;
    const emu = this.set(st);
    let w = this.ctx.measureText(text).width;
    if (emu) w += graphemes(text).length * emu;
    if (this.cache.size > 20000) this.cache.clear();
    this.cache.set(key, w);
    return w;
  }
  metrics(st: TStyle) {
    const key = `${st.font}|${st.weight}|${st.italic ? 1 : 0}`;
    let m = this.mcache.get(key);
    if (!m) {
      this.set({ ...st, size: 100, letterSp: 0 });
      const t = this.ctx.measureText('Hgক্ষ');
      const asc = t.fontBoundingBoxAscent,
        desc = t.fontBoundingBoxDescent;
      m = Number.isFinite(asc) && asc > 0 ? { asc: asc / 100, desc: desc / 100 } : { asc: 0.92, desc: 0.28 };
      this.mcache.set(key, m);
    }
    return { asc: m.asc * st.size, desc: m.desc * st.size };
  }
  clear() {
    this.cache.clear();
    this.mcache.clear();
  }
}
