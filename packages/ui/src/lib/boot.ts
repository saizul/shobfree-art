import type { CreateEngine, Engine } from '@art/schema';
import { loadAsset } from './assets';
import { loadFont, loadIcon, fontsManifest } from './content';
import { engineKind } from '../state/store';

declare global {
  interface ImportMeta { readonly env: { readonly DEV: boolean } }
}

/** Picks the real engine from @art/engine when it exports createEngine, unless ?mock=1. */
export async function createEditorEngine(): Promise<Engine> {
  const q = new URLSearchParams(location.search);
  let factory: CreateEngine | null = null;
  if (!import.meta.env.DEV || q.get('mock') !== '1') {
    try {
      const m: Record<string, unknown> = await import('@art/engine');
      if (typeof m.createEngine === 'function') factory = m.createEngine as CreateEngine;
    } catch (e) {
      console.warn('[ui] @art/engine failed to load, using mock engine', e);
    }
  }
  engineKind.value = factory ? 'real' : 'mock';
  if (!factory) {
    // WP19: the mock engine is a dev/test tool only; Vite drops this branch (and the mock chunk) from production builds.
    if (!import.meta.env.DEV) throw new Error('[ui] the editor engine failed to load');
    factory = (await import('../mock/mockEngine')).createMockEngine;
  }
  void fontsManifest();
  return factory({ loadFont, loadIcon, loadAsset });
}
