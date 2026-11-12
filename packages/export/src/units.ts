import type { DesignDoc } from '@art/schema';
import type { ExportFormat, ExportOptions } from './types';

/** Document dpi: explicit, else 96 for px docs and 300 for mm/in docs. */
export const docDpi = (size: DesignDoc['size']) => size.dpi || (size.unit === 'px' ? 96 : 300);

/** PDF points per design px (72 pt per inch). */
export const ptPerPx = (size: DesignDoc['size']) => 72 / docDpi(size);

export const mmToPx = (mm: number, dpi: number) => (mm / 25.4) * dpi;
export const pxToMm = (px: number, dpi: number) => (px / dpi) * 25.4;

export const MAX_SIDE = 16384;
export const MAX_PIXELS = 268_000_000;

/** Largest scale <= wanted so the canvas stays within browser limits. */
export function safeScale(w: number, h: number, wanted: number): number {
  let s = Math.max(0.01, Math.min(4, wanted || 1));
  s = Math.min(s, MAX_SIDE / Math.max(1, w), MAX_SIDE / Math.max(1, h));
  const area = w * h * s * s;
  if (area > MAX_PIXELS) s = Math.sqrt(MAX_PIXELS / (w * h));
  return Math.floor(s * 1000) / 1000;
}

export interface PrintBoxes {
  /** All in design px, origin = top-left of the TRIM box. */
  bleed: number;
  /** Slug margin outside the bleed (room for crop marks). */
  slug: number;
  /** Media box relative to trim origin. */
  media: { x: number; y: number; w: number; h: number };
  bleedBox: { x: number; y: number; w: number; h: number };
  trim: { x: number; y: number; w: number; h: number };
}

export const DEFAULT_BLEED_MM = 3;
const MARK_LEN_MM = 5;
const MARK_GAP_MM = 1; // marks start this far outside the bleed edge

/** Page boxes for a PDF page (print or not). */
export function printBoxes(doc: Pick<DesignDoc, 'size'>, o: Pick<ExportOptions, 'format' | 'bleed' | 'cropMarks' | 'bleedMm'>): PrintBoxes {
  const dpi = docDpi(doc.size);
  const print = o.format === 'pdf-print';
  const bleedMm = print && o.bleed ? (o.bleedMm ?? (doc.size.bleed ? pxToMm(doc.size.bleed, dpi) : DEFAULT_BLEED_MM)) : 0;
  const bleed = mmToPx(bleedMm, dpi);
  const slug = print && o.cropMarks ? mmToPx(MARK_GAP_MM + MARK_LEN_MM + 1, dpi) : 0;
  const { w, h } = doc.size;
  const m = bleed + slug;
  return {
    bleed,
    slug,
    media: { x: m ? -m : 0, y: m ? -m : 0, w: w + 2 * m, h: h + 2 * m },
    bleedBox: { x: bleed ? -bleed : 0, y: bleed ? -bleed : 0, w: w + 2 * bleed, h: h + 2 * bleed },
    trim: { x: 0, y: 0, w, h },
  };
}

/** Crop mark line segments (design px, trim origin): 8 lines, 2 per corner, outside the bleed. */
export function cropMarkLines(b: PrintBoxes, dpi: number): [number, number, number, number][] {
  const gap = b.bleed + mmToPx(MARK_GAP_MM, dpi);
  const len = mmToPx(MARK_LEN_MM, dpi);
  const { w, h } = b.trim;
  const out: [number, number, number, number][] = [];
  for (const [x, sx] of [[0, -1], [w, 1]] as const)
    for (const [y, sy] of [[0, -1], [h, 1]] as const) {
      out.push([x + sx * gap, y, x + sx * (gap + len), y]); // horizontal, on the trim line y
      out.push([x, y + sy * gap, x, y + sy * (gap + len)]); // vertical, on the trim line x
    }
  return out;
}

const EXT: Record<ExportFormat, string> = { png: 'png', jpg: 'jpg', webp: 'webp', svg: 'svg', pdf: 'pdf', 'pdf-print': 'pdf' };
export const MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
  zip: 'application/zip',
};

/** True when the export of `pages` page(s) in this format is a zip. */
export const isZip = (format: ExportFormat, pages: number) => pages > 1 && format !== 'pdf' && format !== 'pdf-print';

/** File extension the download dialog should use. */
export const extensionFor = (format: ExportFormat, pages = 1) => (isZip(format, pages) ? 'zip' : EXT[format]);

/** Safe file base name; Bangla and other letters kept, reserved characters removed. */
export function sanitizeName(name: string, fallback = 'design'): string {
  const s = (name || '')
    .normalize('NFC')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f<>:"/\\|?*]+/g, ' ')
    .replace(/[—–]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^\.+|\.+$/g, '')
    .slice(0, 80)
    .trim();
  return s || fallback;
}

/** `<doc name>.<ext>` or, for one page of several, `<doc name>-<page no>.<ext>`. */
export function fileNameFor(doc: Pick<DesignDoc, 'name' | 'pages'>, format: ExportFormat, pageIds?: string[], pageIndex?: number): string {
  const base = sanitizeName(doc.name);
  const n = pageIds?.length || doc.pages.length;
  if (pageIndex === undefined) return `${base}.${extensionFor(format, n)}`;
  const page = doc.pages[pageIndex];
  const label = page?.name ? sanitizeName(page.name, String(pageIndex + 1)) : String(pageIndex + 1);
  return `${base}-${label}.${EXT[format]}`;
}
