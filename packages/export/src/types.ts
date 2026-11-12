import type { Asset, DesignDoc, Engine, Filters, IconData, RenderOptions } from '@art/schema';

export type ExportFormat = 'png' | 'jpg' | 'webp' | 'svg' | 'pdf' | 'pdf-print';

/** Options the download dialog passes (contract from docs/art/requests/WP2-export-options.md). */
export interface ExportOptions {
  format: ExportFormat;
  /** Raster scale 1..4 (ignored by svg/pdf). */
  scale: number;
  /** Skip the page background (png/webp/svg). JPG and PDF are always opaque. */
  transparent?: boolean;
  /** Page ids in output order. Empty/absent = all pages. */
  pages: string[];
  /** jpg/webp quality 0..1 (default 0.92). */
  quality?: number;
  /** pdf-print: add bleed (default size 3 mm, see bleedMm). */
  bleed?: boolean;
  /** pdf-print: draw crop marks in the slug area. */
  cropMarks?: boolean;
  /* ---- optional extras (WP6) ---- */
  /** Bleed size in mm when bleed is on (default 3). */
  bleedMm?: number;
  /** 'outline' (default): vector glyph outlines via HarfBuzz. 'raster': text drawn as images. */
  textAs?: 'outline' | 'raster';
  /** Progress 0..1 with a short stage label. */
  onProgress?: (p: number, stage: string) => void;
  /** Collects non-fatal notes (raster fallbacks, size reductions). */
  onWarning?: (w: ExportWarning) => void;
  signal?: AbortSignal;
}

export interface ExportWarning {
  code: 'scale-reduced' | 'raster-fallback' | 'page-raster' | 'approx' | 'missing-asset' | 'missing-icon' | 'missing-font';
  message: string;
  pageId?: string;
  objId?: string;
}

/** What the exporter needs from the rest of the app. All optional except renderPage for raster formats. */
export interface ExportDeps {
  /** Engine.renderPage (raster formats, PDF page fallback). */
  renderPage?: Engine['renderPage'];
  /** Raw font file bytes (woff2 or ttf) of one subset file URL from the fonts manifest. */
  fetchFont?: (url: string) => Promise<ArrayBuffer>;
  /** Make the family usable in canvas (FontFace) — used for line-break measuring like the engine. */
  loadFont?: (familyId: string, weight: number, italic: boolean, sampleText: string) => Promise<void>;
  /** CSS font stack for ctx.font (must match what the engine uses). */
  familyCss?: (familyId: string) => string;
  loadIcon?: (ref: string) => Promise<IconData>;
  /** Bytes of an asset (png/jpeg/webp/svg). */
  loadAsset?: (asset: Asset) => Promise<Blob>;
  /** Optional pixel-identical filter pipeline from the engine; default = canvas approximation. */
  filterImage?: (src: CanvasImageSource & { width: number; height: number }, f: Filters) => HTMLCanvasElement | OffscreenCanvas;
  /** Font manifest access (default: @art/assets-client). */
  fonts?: FontResolver;
}

/** Resolve family + weight + italic to subset file URLs (in fallback order). */
export interface FontResolver {
  /** Files for one family at the nearest weight. `synthItalic` = italic requested but not shipped. */
  files(familyId: string, weight: number, italic: boolean): Promise<{ urls: string[]; synthItalic: boolean; synthBold: boolean } | undefined>;
  /** Fallback family chain after the family itself (e.g. ['inter'] then 'noto-sans-bengali', 'inter'). */
  fallbacks(familyId: string): Promise<string[]>;
}

export interface Exporter {
  export(doc: DesignDoc, opts: ExportOptions): Promise<Blob>;
  supports?: ExportFormat[];
}

export type { RenderOptions };
