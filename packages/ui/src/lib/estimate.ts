/**
 * Download size estimates (WP14): raster formats from a quick downscaled encode of each page, scaled by pixel
 * count; vector formats from the serialised design + embedded images + fonts. Always shown as "≈".
 */
import type { DesignDoc, Engine } from '@art/schema';
import { fontsUsed } from '@art/schema';
import type { ExportFormat } from './exporter';

const SAMPLE = 360; // longest side of the sample render, px

export interface EstimateInput { scale: number; quality: number; transparent: boolean; pages: string[] }

/** Bytes for one encoded sample → full-size bytes (compressed size grows a bit slower than pixel count). */
export function scaleBytes(sampleBytes: number, samplePx: number, fullPx: number): number {
  const r = fullPx / Math.max(1, samplePx);
  return Math.round(sampleBytes * Math.pow(r, 0.9));
}

/** Rough vector size: JSON of the content + images (as stored) + ~45 KB per font family (subset). */
export function vectorEstimate(doc: DesignDoc, pages: string[], fmt: 'svg' | 'pdf' | 'pdf-print', assetBytes: (id: string) => number): number {
  const ps = doc.pages.filter((p) => pages.includes(p.id));
  const json = JSON.stringify(ps).length;
  const used = new Set<string>();
  for (const p of ps) JSON.stringify(p).replace(/"asset":"([^"]+)"/g, (_, id: string) => (used.add(id), ''));
  for (const p of ps) if (p.bg.t === 'image') used.add(p.bg.asset);
  let img = 0;
  for (const id of used) img += assetBytes(id);
  const fonts = fontsUsed({ ...doc, pages: ps }).length * 45_000;
  return fmt === 'svg' ? Math.round(json * 1.6 + img * 1.37 * ps.length) : Math.round(json * 0.9 + img + fonts + 2_000);
}

export async function estimateAll(engine: Engine, doc: DesignDoc, o: EstimateInput, assetBytes: (id: string) => number): Promise<Partial<Record<ExportFormat, number>>> {
  const out: Partial<Record<ExportFormat, number>> = {};
  const full = doc.size.w * doc.size.h * o.scale * o.scale;
  const k = Math.min(1, SAMPLE / Math.max(doc.size.w, doc.size.h));
  const tot: Record<string, number> = { png: 0, jpg: 0, webp: 0 };
  for (const pid of o.pages.slice(0, 6)) {
    const c = await engine.renderPage(pid, { scale: k, transparent: o.transparent });
    const px = c.width * c.height;
    const enc = async (mime: string, q?: number, flatten = false) => {
      let src = c;
      if (flatten) {
        src = document.createElement('canvas');
        src.width = c.width; src.height = c.height;
        const x = src.getContext('2d')!;
        x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(c, 0, 0);
      }
      const b = await new Promise<Blob | null>((ok) => src.toBlob(ok, mime, q));
      return b ? scaleBytes(b.size, px, full) : 0;
    };
    tot.png! += await enc('image/png');
    tot.jpg! += await enc('image/jpeg', o.quality / 100, true);
    tot.webp! += await enc('image/webp', o.quality / 100);
  }
  const f = o.pages.length / Math.min(6, o.pages.length || 1);
  out.png = Math.round(tot.png! * f);
  out.jpg = Math.round(tot.jpg! * f);
  out.webp = Math.round(tot.webp! * f);
  out.svg = vectorEstimate(doc, o.pages, 'svg', assetBytes);
  out.pdf = vectorEstimate(doc, o.pages, 'pdf', assetBytes);
  out['pdf-print'] = out.pdf;
  return out;
}
