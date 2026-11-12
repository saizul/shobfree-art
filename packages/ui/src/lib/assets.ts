import { signal } from '@preact/signals';
import { uid, type Asset, type DesignDoc } from '@art/schema';
import { getAsset, putAsset } from '@art/storage';
import { kmeans } from './kmeans';

/**
 * Asset blobs: persisted in IndexedDB by @art/storage (content-hashed `blobKey`), cached here in memory.
 * If IndexedDB is unavailable (some private windows) uploads still work for the session with a `mem-` key.
 */
const blobs = new Map<string, Blob>();
const urls = new Map<string, string>();
export const uploads = signal<Asset[]>([]);
export const palettes = signal<Record<string, string[]>>({});

export const assetUrl = (a: Asset): string => {
  if (a.blobKey && blobs.has(a.blobKey)) {
    let u = urls.get(a.blobKey);
    if (!u) { u = URL.createObjectURL(blobs.get(a.blobKey)!); urls.set(a.blobKey, u); }
    return u;
  }
  return a.dataUrl ?? a.url ?? '';
};

/** Engine loader: resolves an Asset to a drawable. */
export async function loadAsset(a: Asset): Promise<ImageBitmap | HTMLImageElement> {
  const b = a.blobKey ? await blobOf(a.blobKey) : undefined;
  if (b && a.mime !== 'image/svg+xml') return createImageBitmap(b);
  const src = assetUrl(a);
  return new Promise((ok, bad) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = bad;
    img.src = src;
  });
}

/** Blob for a storage key (memory first, then IndexedDB). */
export async function blobOf(key: string): Promise<Blob | undefined> {
  const m = blobs.get(key);
  if (m) return m;
  try {
    const b = await getAsset(key);
    if (b) blobs.set(key, b);
    return b;
  } catch {
    return undefined;
  }
}

/** After opening a design: list its uploaded images in the Uploads panel (blobs loaded first). */
export async function adoptDocAssets(d: DesignDoc): Promise<void> {
  const list = Object.values(d.assets).filter((a) => a.blobKey || a.dataUrl);
  await Promise.all(list.map((a) => (a.blobKey ? blobOf(a.blobKey) : null)));
  const seen = new Set<string>();
  uploads.value = list.filter((a) => { const k = a.blobKey ?? a.id; if (seen.has(k)) return false; seen.add(k); return true; });
}

const ACCEPT = /^image\/(png|jpe?g|webp|gif|svg\+xml|avif|bmp)$/;

/** Read files into in-memory Assets. Returns the created assets (bad files are skipped). */
export async function addFiles(files: Iterable<File>): Promise<{ ok: Asset[]; bad: number }> {
  const ok: Asset[] = [];
  let bad = 0;
  for (const f of files) {
    if (!ACCEPT.test(f.type)) { bad++; continue; }
    try {
      const id = uid();
      let key: string;
      try { key = (await putAsset(f)).key; } catch { key = 'mem-' + id; }
      blobs.set(key, f);
      const img = await loadAsset({ id, mime: f.type, w: 0, h: 0, blobKey: key });
      const w = 'naturalWidth' in img ? img.naturalWidth || 512 : img.width;
      const h = 'naturalHeight' in img ? img.naturalHeight || 512 : img.height;
      const a: Asset = { id, mime: f.type, w, h, blobKey: key, name: f.name };
      ok.push(a);
      extractPalette(a, img).catch(() => {});
    } catch {
      bad++;
    }
  }
  if (ok.length) uploads.value = [...ok, ...uploads.value];
  return { ok, bad };
}

let worker: Worker | null | undefined;
let wid = 0;
const waits = new Map<number, (c: string[]) => void>();

async function extractPalette(a: Asset, img: CanvasImageSource & { width: number; height: number }) {
  const s = Math.min(1, 64 / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * s)), h = Math.max(1, Math.round(img.height * s));
  const c = new OffscreenCanvas(w, h);
  const ctx = c.getContext('2d')!;
  ctx.drawImage(img, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h).data;
  const colors = await runKmeans(data, 6);
  palettes.value = { ...palettes.value, [a.id]: colors };
}

function runKmeans(data: Uint8ClampedArray, k: number): Promise<string[]> {
  if (worker === undefined) {
    try { worker = new Worker(new URL('./palette.worker.ts', import.meta.url), { type: 'module' }); }
    catch { worker = null; }
    worker?.addEventListener('message', (e: MessageEvent<{ id: number; colors: string[] }>) => { waits.get(e.data.id)?.(e.data.colors); waits.delete(e.data.id); });
  }
  if (!worker) return Promise.resolve(kmeans(data, k));
  const id = ++wid;
  return new Promise((ok) => { waits.set(id, ok); worker!.postMessage({ id, data, k }, [data.buffer]); });
}

/** Best-known byte size of an asset (blob in memory, data URL, else a rough guess from its pixels). */
export function assetSize(a: Asset | undefined): number {
  if (!a) return 0;
  const b = a.blobKey ? blobs.get(a.blobKey) : undefined;
  if (b) return b.size;
  if (a.dataUrl) return Math.round(a.dataUrl.length * 0.75);
  return Math.round(a.w * a.h * 0.12);
}
