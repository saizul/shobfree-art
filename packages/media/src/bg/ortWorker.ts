/// <reference lib="webworker" />
/** Runs onnxruntime-web in a module worker so a 1–20 s inference never freezes the editor. */
import * as ort from 'onnxruntime-web/wasm';
import wasmUrl from './ortWasmUrl';
import { fetchCached } from './cache';

let session: ort.InferenceSession | null = null;

type Msg =
  | { id: number; type: 'init'; model: ArrayBuffer; threads: number }
  | { id: number; type: 'run'; feeds: Record<string, { data: Float32Array; dims: number[] }>; output?: string }
  | { id: number; type: 'release' };

const post = (m: unknown, t: Transferable[] = []) => (self as unknown as DedicatedWorkerGlobalScope).postMessage(m, t);

self.onmessage = async (e: MessageEvent<Msg>) => {
  const m = e.data;
  try {
    if (m.type === 'init') {
      // self-hosted runtime (same file ORT's bundle references), kept in Cache Storage for offline use
      const wasm = await fetchCached(wasmUrl, { onProgress: (loaded, total) => post({ progress: { stage: 'runtime', loaded, total } }) });
      post({ progress: { stage: 'session', loaded: 0, total: 1 } });
      ort.env.wasm.wasmBinary = new Uint8Array(wasm);
      ort.env.wasm.numThreads = m.threads;
      ort.env.wasm.proxy = false;
      session = await ort.InferenceSession.create(new Uint8Array(m.model), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
      post({ id: m.id, ok: true, inputNames: session.inputNames, outputNames: session.outputNames });
    } else if (m.type === 'run') {
      if (!session) throw new Error('no session');
      const feeds: Record<string, ort.Tensor> = {};
      for (const [k, v] of Object.entries(m.feeds)) feeds[k] = new ort.Tensor('float32', v.data, v.dims);
      const name = m.output && session.outputNames.includes(m.output) ? m.output : session.outputNames[0]!;
      const r = await session.run(feeds, [name]);
      const t = r[name]!;
      const data = t.data as Float32Array | Uint8Array;
      post({ id: m.id, ok: true, out: { data, dims: [...t.dims] } }, [data.buffer as ArrayBuffer]);
    } else if (m.type === 'release') {
      await session?.release();
      session = null;
      post({ id: m.id, ok: true });
    }
  } catch (err) {
    post({ id: m.id, ok: false, error: String((err as Error)?.message ?? err) });
  }
};
