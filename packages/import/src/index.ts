/**
 * @art/import — open PDF, SVG and PowerPoint (.pptx) files as editable designs, entirely in the browser.
 *
 *   const r = await importFile(file, { mode: 'editable', fonts, onProgress, signal });
 *   // r.doc: DesignDoc; r.blobs[assetId]: image bytes to store; r.fonts: replacements; r.notes: simplifications
 *
 * Every parser is lazy-loaded: SVG and PPTX are parsed in a Web Worker (own XML parser + fflate), PDF uses pdf.js
 * (its own worker, bundled — no CDN). Nothing is uploaded and nothing is fetched from other sites.
 */
import { ImportError, MAX_BYTES, type ImportKind, type ImportOptions, type ImportResult } from './types';

export * from './types';

/** <input accept> value for the import picker. */
export const IMPORT_ACCEPT = '.pdf,.svg,.pptx,application/pdf,image/svg+xml,application/vnd.openxmlformats-officedocument.presentationml.presentation';

/** File kind from the name / mime type and the first bytes (magic numbers win over the name). */
export function detectKind(name: string, type: string, head?: Uint8Array): ImportKind | null {
  if (head && head.length >= 4) {
    if (head[0] === 0x25 && head[1] === 0x50 && head[2] === 0x44 && head[3] === 0x46) return 'pdf'; // %PDF
    if (head[0] === 0x50 && head[1] === 0x4b) return /\.(pptx|potx|ppsx)$/i.test(name) || /presentationml/.test(type) || !/\.(docx|xlsx|zip)$/i.test(name) ? 'pptx' : null;
    const txt = new TextDecoder().decode(head.subarray(0, 1024)).replace(/^﻿/, '').trimStart();
    if (/^(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE[^>]*>\s*)?<svg[\s>]/i.test(txt) || (txt.startsWith('<') && /<svg[\s>]/i.test(txt))) return 'svg';
    if (head[0] === 0x1f && head[1] === 0x8b && /\.svgz$/i.test(name)) return 'svg';
    // encrypted Office file (OLE container): the PPTX reader explains the password
    if (head[0] === 0xd0 && head[1] === 0xcf && head[2] === 0x11 && head[3] === 0xe0 && /\.(pptx|potx|ppsx)$/i.test(name)) return 'pptx';
    // encrypted Office file (OLE container): let the PPTX reader explain the password
    if (head[0] === 0xd0 && head[1] === 0xcf && head[2] === 0x11 && head[3] === 0xe0 && /\.(pptx|potx|ppsx)$/i.test(name)) return 'pptx';
  }
  const n = name.toLowerCase();
  if (n.endsWith('.pdf') || type === 'application/pdf') return head ? null : 'pdf';
  if (n.endsWith('.svg') || type === 'image/svg+xml') return head ? null : 'svg';
  if (n.endsWith('.pptx') || /presentationml/.test(type)) return head ? null : 'pptx';
  return null;
}

/** Is this a file the importer can open (by name/type only — cheap, for drag & drop routing)? */
export function looksImportable(f: { name: string; type: string }): boolean {
  return /\.(pdf|svg|svgz|pptx|potx|ppsx)$/i.test(f.name) || f.type === 'application/pdf' || f.type === 'image/svg+xml' || /presentationml/.test(f.type);
}

/** Imports a file. Throws ImportError with a plain-English message on failure or cancel. */
export async function importFile(file: Blob & { name?: string }, o: ImportOptions = {}): Promise<ImportResult> {
  const name = file.name ?? 'Imported file';
  if (file.size > MAX_BYTES) throw new ImportError('too-big');
  if (!file.size) throw new ImportError('empty');
  const head = new Uint8Array(await file.slice(0, 1024).arrayBuffer());
  const kind = detectKind(name, file.type, head);
  if (!kind) throw new ImportError('unsupported');
  if (o.signal?.aborted) throw new ImportError('cancelled');
  o.onProgress?.({ done: 0, total: 1, label: 'Reading the file…' });
  if (kind === 'pdf') {
    const { importPdf } = await import('./pdf');
    return importPdf(await file.arrayBuffer(), { ...o, name });
  }
  let bytes = new Uint8Array(await file.arrayBuffer());
  if (kind === 'svg' && bytes[0] === 0x1f && bytes[1] === 0x8b) {
    const { gunzipCapped } = await import('./unzip');
    bytes = gunzipCapped(bytes);
  }
  const useWorker = (o.worker ?? true) && typeof Worker !== 'undefined' && typeof window !== 'undefined';
  if (useWorker) {
    try {
      return await inWorker(kind, bytes, name, o);
    } catch (e) {
      if (e instanceof ImportError) throw e;
      // worker could not start (CSP, old browser): parse on this thread instead
    }
  }
  return parseHere(kind, bytes, name, o);
}

/** Same as the worker, on the current thread (used in tests and as a fallback). */
export async function parseHere(kind: 'svg' | 'pptx' | ImportKind, bytes: Uint8Array, name: string, o: ImportOptions): Promise<ImportResult> {
  if (kind === 'svg') {
    const { importSvg } = await import('./svg');
    return importSvg(new TextDecoder().decode(bytes), { name, fonts: o.fonts, signal: o.signal });
  }
  if (kind === 'pptx') {
    const { importPptx } = await import('./pptx');
    return importPptx(bytes, { name, fonts: o.fonts, signal: o.signal, onProgress: o.onProgress });
  }
  const { importPdf } = await import('./pdf');
  return importPdf(bytes.buffer as ArrayBuffer, { ...o, name });
}

function inWorker(kind: ImportKind, bytes: Uint8Array, name: string, o: ImportOptions): Promise<ImportResult> {
  return new Promise((resolve, reject) => {
    let w: Worker;
    try {
      w = new Worker(new URL('./import.worker.ts', import.meta.url), { type: 'module', name: 'sfa-import' });
    } catch (e) {
      reject(e);
      return;
    }
    let started = false;
    const done = () => {
      w.terminate();
      o.signal?.removeEventListener('abort', abort);
    };
    const abort = () => {
      done();
      reject(new ImportError('cancelled'));
    };
    o.signal?.addEventListener('abort', abort);
    w.onmessage = (e: MessageEvent) => {
      const m = e.data as { t: 'ready' } | { t: 'progress'; p: { done: number; total: number; label: string } } | { t: 'done'; r: ImportResult } | { t: 'error'; code?: string; message: string };
      if (m.t === 'ready') { started = true; return; }
      if (m.t === 'progress') { o.onProgress?.(m.p); return; }
      done();
      if (m.t === 'done') resolve(m.r);
      else reject(m.code ? new ImportError(m.code as ImportError['code']) : new ImportError('corrupt', m.message));
    };
    w.onerror = (e) => {
      done();
      // a worker that never started → let the caller fall back to the main thread
      reject(started ? new ImportError('corrupt', e.message) : new Error('worker failed: ' + e.message));
    };
    const fonts = (o.fonts ?? []).map((f) => ({ id: f.id, name: f.name, category: f.category, weights: f.weights, italic: f.italic, script: f.script }));
    // copied, not transferred: the main thread may still need the bytes if the worker cannot start
    w.postMessage({ kind, bytes, name, fonts });
  });
}
