import type { DesignDoc, Engine } from '@art/schema';

/**
 * Export contract the UI calls. WP6 (@art/export) is expected to export an object `exporter`
 * (or a function `exportDoc`) with this shape; until then the mock below renders PNG/JPG/WebP
 * through `engine.renderPage`. Proposed in docs/art/requests/WP2-export-options.md.
 */
export type ExportFormat = 'png' | 'jpg' | 'webp' | 'svg' | 'pdf' | 'pdf-print';
export interface ExportOptions {
  format: ExportFormat;
  scale: number; // 1..4
  transparent?: boolean; // png/webp/svg
  pages: string[]; // page ids, in order
  quality?: number; // jpg/webp 0..1
  bleed?: boolean; // pdf-print: 3 mm bleed
  cropMarks?: boolean; // pdf-print
}
export interface Exporter {
  export(doc: DesignDoc, opts: ExportOptions): Promise<Blob>;
  /** Formats this exporter can produce. */
  supports?: ExportFormat[];
}

const MIME: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };

export function mockExporter(engine: Engine): Exporter {
  return {
    supports: ['png', 'jpg', 'webp'],
    async export(_doc, o) {
      const mime = MIME[o.format];
      if (!mime) throw Object.assign(new Error('format not available yet'), { code: 'unsupported' });
      const pid = o.pages[0];
      if (!pid) throw new Error('no page');
      const c = await engine.renderPage(pid, { scale: o.scale, transparent: o.transparent && o.format !== 'jpg' });
      if (o.format === 'jpg') {
        // flatten on white for JPG
        const f = document.createElement('canvas');
        f.width = c.width; f.height = c.height;
        const x = f.getContext('2d')!;
        x.fillStyle = '#fff'; x.fillRect(0, 0, f.width, f.height); x.drawImage(c, 0, 0);
        return toBlob(f, mime, o.quality ?? 0.92);
      }
      return toBlob(c, mime, o.quality ?? 0.92);
    },
  };
}

const toBlob = (c: HTMLCanvasElement, mime: string, q: number) =>
  new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error('toBlob failed'))), mime, q));

/** Resolves the real exporter from @art/export if present, else the mock. */
export async function getExporter(engine: Engine): Promise<Exporter> {
  try {
    const m: Record<string, any> = await import('@art/export');
    if (m.exporter?.export) return m.exporter as Exporter;
    // Pass the UI's icon loader so fixture icons (fx:*) resolve in exports too.
    if (typeof m.createExporter === 'function') return m.createExporter({ engine, deps: { loadIcon: (await import('./content')).loadIcon } });
    if (typeof m.exportDoc === 'function') return { export: m.exportDoc };
  } catch { /* not built yet */ }
  return mockExporter(engine);
}

export function downloadBlob(b: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
