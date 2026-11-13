/**
 * WP23 hooks: "Import PDF, SVG or PowerPoint". This file is tiny and part of the editor shell; the dialog and
 * every parser (@art/import, pdf.js, fflate) load only when a person actually imports something.
 */
import { signal } from '@preact/signals';
import { useEffect, useState } from 'preact/hooks';
import type { ComponentType } from 'preact';
import type { ImportResult } from '@art/import';
import { dropHint } from '../lib/dnd';

export interface ImportRequest {
  file?: File;
  /** SVG dropped on the canvas: offer "add as a picture" instead of a new design. */
  asPicture?: () => void;
  /** Show "what changed" for a finished import. */
  summary?: ImportResult;
  n: number;
}
export const importReq = signal<ImportRequest | null>(null);
export const IMPORT_LABEL = 'Import PDF, SVG or PowerPoint';
export const IMPORT_HINT = 'Open a file as an editable design';

export function openImport(file?: File, asPicture?: () => void) {
  importReq.value = { file, asPicture, n: Date.now() };
}

const DOC_RE = /\.(pdf|pptx|potx|ppsx)$/i;
const SVG_RE = /\.(svg|svgz)$/i;
const isDoc = (f: File) => DOC_RE.test(f.name) || f.type === 'application/pdf' || /presentationml/.test(f.type);
const isSvg = (f: File) => SVG_RE.test(f.name) || f.type === 'image/svg+xml';

/**
 * Canvas drop: PDF / PowerPoint files open the import dialog; a single SVG opens it too, with
 * "Add as a picture" (the old behaviour) one click away. Returns true when the drop was handled here.
 */
export function routeCanvasDrop(e: DragEvent, addAsPicture: (f: File[]) => void): boolean {
  const files = [...(e.dataTransfer?.files ?? [])];
  const doc = files.find(isDoc);
  const svg = files.length === 1 && isSvg(files[0]!) ? files[0] : undefined;
  if (!doc && !svg) return false;
  e.preventDefault();
  dropHint.value = null;
  if (doc) openImport(doc);
  else openImport(svg, () => addAsPicture([svg!]));
  return true;
}

/** Start screen drop zone props (any importable file opens the dialog). */
export const homeDropProps = {
  onDragOver: (e: DragEvent) => {
    if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; }
  },
  onDrop: (e: DragEvent) => {
    const f = [...(e.dataTransfer?.files ?? [])].find((x) => isDoc(x) || isSvg(x));
    if (!f) return;
    e.preventDefault();
    openImport(f);
  },
};

let Dialog: ComponentType<{ req: ImportRequest; onClose: () => void }> | null = null;

/** Renders the import dialog when requested (lazy chunk). Also opens it for `?import` links from the site. */
export function ImportHost() {
  const r = importReq.value;
  const [, bump] = useState(0);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    if (q.has('import')) {
      q.delete('import');
      const s = q.toString();
      try { history.replaceState(history.state, '', location.pathname + (s ? '?' + s : '') + location.hash); } catch { /* sandboxed */ }
      openImport();
    }
  }, []);
  useEffect(() => {
    if (r && !Dialog) void import('./ImportDialog').then((m) => { Dialog = m.ImportDialog; bump((x) => x + 1); });
  }, [r]);
  if (!r || !Dialog) return null;
  return <Dialog key={r.n} req={r} onClose={() => (importReq.value = null)} />;
}
