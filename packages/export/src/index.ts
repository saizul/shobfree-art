/**
 * @art/export — PNG/JPG/WebP (engine.renderPage), SVG and PDF (vector, built from the DesignDoc,
 * text outlined with HarfBuzz so Bangla conjuncts are always correct), print PDF with bleed + crop marks.
 * Heavy parts (harfbuzz wasm, woff2 decoder, pdf-lib, fflate) are dynamic imports.
 */
export type { ExportFormat, ExportOptions, ExportDeps, ExportWarning, Exporter, FontResolver } from './types';
export { createExporter, exportDoc, exportPages, zipFiles, pageScene, FORMATS, type PageFile } from './exporter';
export { extensionFor, fileNameFor, sanitizeName, isZip, safeScale, printBoxes, cropMarkLines, ptPerPx, docDpi, mmToPx, MIME, MAX_SIDE, MAX_PIXELS, DEFAULT_BLEED_MM } from './units';
export { manifestResolver } from './fonts';
export { extendEdgeObjects } from './bleed';
