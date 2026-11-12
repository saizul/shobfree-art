import { useEffect, useState } from 'preact/hooks';
import type { DesignDoc } from '@art/schema';
import type { FrameRenderer } from '@art/media/anim';
import { helperEngine } from './state';

export interface RendererState {
  r: FrameRenderer | null;
  progress: number;
  error: string | null;
}

/** Prepare a FrameRenderer for `doc` at `scale` (re-prepared when the key changes). */
export function useRenderer(doc: DesignDoc | null, scale: number, pages: string[] | undefined, key: string): RendererState {
  const [st, setSt] = useState<RendererState>({ r: null, progress: 0, error: null });
  useEffect(() => {
    if (!doc) return;
    const ac = new AbortController();
    let made: FrameRenderer | null = null;
    setSt({ r: null, progress: 0, error: null });
    (async () => {
      const [{ FrameRenderer }, eng] = await Promise.all([import('@art/media/anim'), helperEngine()]);
      made = await FrameRenderer.create(doc, { engine: eng, scale, pages, signal: ac.signal, onProgress: (p) => setSt((s) => ({ ...s, progress: p })) });
      if (ac.signal.aborted) return made.dispose();
      setSt({ r: made, progress: 1, error: null });
    })().catch((e) => { if (e?.name !== 'AbortError') setSt({ r: null, progress: 0, error: String(e?.message ?? e) }); });
    return () => { ac.abort(); made?.dispose(); };
  }, [key]);
  return st;
}
