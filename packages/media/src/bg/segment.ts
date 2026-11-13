/**
 * In-browser salient-object segmentation (U²-Net family: ISNet, U²-Netp) with onnxruntime-web (MIT, wasm).
 * The runtime wasm is served from our own origin (lazy chunk); the model comes from the public CDN at a pinned
 * revision, checked (licence card + sha256) and cached in Cache Storage.
 */
import { checkModelCard } from './licence';
import { fetchCached } from './cache';
import { normalizeFloat, resizeMask, type Mask } from './mask';
import type { ModelInfo } from './models';

export interface TensorLike {
  data: Float32Array | Uint8Array | ArrayLike<number>;
  dims: readonly number[];
}
/** The slice of an ORT InferenceSession we use (tests pass a fake). */
export interface SessionLike {
  readonly inputNames: readonly string[];
  readonly outputNames: readonly string[];
  run(feeds: Record<string, unknown>): Promise<Record<string, TensorLike>>;
  release?(): Promise<void>;
}

export type LoadStage = 'licence' | 'runtime' | 'model' | 'session';

export interface LoadOptions {
  onProgress?: (stage: LoadStage, loaded: number, total: number) => void;
  signal?: AbortSignal;
  /** Test hook: build a session from model bytes (default: onnxruntime-web). */
  createSession?: (bytes: ArrayBuffer, model: ModelInfo) => Promise<SessionLike>;
  /** Test hook: skip the network licence re-check (the committed models.json was verified). */
  skipCardCheck?: boolean;
}

export interface Segmenter {
  readonly model: ModelInfo;
  /** Alpha mask (0..255) at the source's own size. */
  run(src: CanvasImageSource & { width: number; height: number }): Promise<Mask>;
  dispose(): Promise<void>;
}

/** Float32 CHW tensor data from RGBA pixels (size x size), normalised (v/255 - mean) / std. */
export function toCHW(rgba: Uint8ClampedArray | Uint8Array, size: number, mean: number[], std: number[]): Float32Array {
  const n = size * size;
  const out = new Float32Array(3 * n);
  for (let i = 0; i < n; i++)
    for (let c = 0; c < 3; c++) out[c * n + i] = (rgba[i * 4 + c]! / 255 - mean[c]!) / std[c]!;
  return out;
}

/** Model output tensor -> square mask (min-max normalised). Accepts [1,1,S,S], [1,S,S] or [S,S]. */
export function outputToMask(t: TensorLike): Mask {
  const d = t.dims;
  const h = d[d.length - 2]!, w = d[d.length - 1]!;
  const data = t.data as ArrayLike<number>;
  if (data instanceof Uint8Array) return { w, h, a: data.slice(0, w * h) };
  return normalizeFloat(data as Float32Array, w, h);
}

/** Session in a module worker (onnxruntime-web wasm, self-hosted runtime bytes from Cache Storage). */
async function defaultSession(bytes: ArrayBuffer, _m: ModelInfo, o: LoadOptions): Promise<SessionLike> {
  o.onProgress?.('runtime', 0, 0);
  const w = new Worker(new URL('./ortWorker.ts', import.meta.url), { type: 'module', name: 'sfa-bg-remover' });
  let seq = 0;
  const waiting = new Map<number, { ok: (v: any) => void; bad: (e: Error) => void }>();
  w.onmessage = (e) => {
    const r = e.data;
    // the worker downloads the runtime wasm itself (Cache Storage) and reports progress
    if (r.progress) return void o.onProgress?.(r.progress.stage, r.progress.loaded, r.progress.total);
    const p = waiting.get(r.id);
    waiting.delete(r.id);
    if (!p) return;
    if (r.ok) p.ok(r);
    else p.bad(new Error(r.error));
  };
  w.onerror = (e) => { for (const p of waiting.values()) p.bad(new Error(e.message || 'worker failed')); waiting.clear(); };
  const call = (m: Record<string, unknown>, t: Transferable[] = []) => new Promise<any>((ok, bad) => {
    const id = ++seq;
    waiting.set(id, { ok, bad });
    w.postMessage({ ...m, id }, t);
  });
  const threads = (globalThis as any).crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1;
  const info = await call({ type: 'init', model: bytes, threads }, [bytes]);
  o.onProgress?.('session', 1, 1);
  return {
    inputNames: info.inputNames,
    outputNames: info.outputNames,
    async run(feeds) {
      const plain: Record<string, { data: Float32Array; dims: number[] }> = {};
      const t: Transferable[] = [];
      for (const [k, v] of Object.entries(feeds) as [string, TensorLike][]) {
        const data = v.data as Float32Array;
        plain[k] = { data, dims: [...v.dims] };
        t.push(data.buffer as ArrayBuffer);
      }
      const r = await call({ type: 'run', feeds: plain, output: _m.output }, t);
      return { [r.output ?? info.outputNames[0]]: r.out };
    },
    async release() {
      try { await call({ type: 'release' }); } finally { w.terminate(); }
    },
  };
}

/** Check the licence, download (or read from cache) the model and start a session. */
export async function loadSegmenter(model: ModelInfo, o: LoadOptions = {}): Promise<Segmenter> {
  if (!o.skipCardCheck) {
    o.onProgress?.('licence', 0, 1);
    const card = new TextDecoder().decode(await fetchCached(model.card, { signal: o.signal }));
    const v = checkModelCard(card, model.licence);
    if (!v.ok) throw Object.assign(new Error(`Model refused: ${v.reason}`), { code: 'licence' });
    o.onProgress?.('licence', 1, 1);
  }
  if (!model.sha256) throw new Error('Model has no checksum; refusing to download it.');
  const bytes = await fetchCached(model.url, { bytes: model.bytes, sha256: model.sha256, signal: o.signal, onProgress: (l, t) => o.onProgress?.('model', l, t || model.bytes) });
  const session = await (o.createSession ? o.createSession(bytes, model) : defaultSession(bytes, model, o));
  const S = model.input.size;
  return {
    model,
    async run(src) {
      const c = document.createElement('canvas');
      c.width = c.height = S;
      const x = c.getContext('2d', { willReadFrequently: true })!;
      x.imageSmoothingQuality = 'high';
      x.drawImage(src, 0, 0, S, S);
      const px = x.getImageData(0, 0, S, S).data;
      const data = toCHW(px, S, model.input.mean, model.input.std);
      const res = await session.run({ [session.inputNames[0]!]: { data, dims: [1, 3, S, S] } });
      const outName = model.output && res[model.output] ? model.output : Object.keys(res)[0]!;
      const m = outputToMask(res[outName]!);
      return resizeMask(m, src.width, src.height);
    },
    async dispose() {
      await session.release?.();
    },
  };
}
