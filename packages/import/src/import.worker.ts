/// <reference lib="webworker" />
/** Parses SVG and PPTX files off the main thread (no DOM needed: own XML parser + fflate). */
import { ImportError, type FontInfo, type ImportKind } from './types';

const post = (m: unknown) => (self as unknown as DedicatedWorkerGlobalScope).postMessage(m);
post({ t: 'ready' });

self.onmessage = async (e: MessageEvent<{ kind: ImportKind; bytes: Uint8Array; name: string; fonts: FontInfo[] }>) => {
  const { kind, bytes, name, fonts } = e.data;
  try {
    const onProgress = (p: { done: number; total: number; label: string }) => post({ t: 'progress', p });
    let r;
    if (kind === 'svg') {
      const { importSvg } = await import('./svg');
      r = importSvg(new TextDecoder().decode(bytes), { name, fonts });
    } else if (kind === 'pptx') {
      const { importPptx } = await import('./pptx');
      r = await importPptx(bytes, { name, fonts, onProgress });
    } else throw new ImportError('unsupported');
    post({ t: 'done', r });
  } catch (err) {
    post({ t: 'error', code: err instanceof ImportError ? err.code : undefined, message: err instanceof Error ? err.message : String(err) });
  }
};
