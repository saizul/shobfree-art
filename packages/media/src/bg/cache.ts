/**
 * Download-once file cache in the browser's Cache Storage (works offline afterwards).
 * Used for the model files (public CDN) and the onnxruntime wasm (our own origin).
 */
export const CACHE_NAME = 'sfa-media-v1';

export interface FetchCachedOptions {
  /** Expected size (for progress when the server sends no length). */
  bytes?: number;
  /** Expected sha256 hex; a mismatch throws and nothing is cached. */
  sha256?: string | null;
  onProgress?: (loaded: number, total: number) => void;
  signal?: AbortSignal;
}

const hasCaches = () => typeof caches !== 'undefined';

export async function isCached(url: string): Promise<boolean> {
  if (!hasCaches()) return false;
  try {
    const c = await caches.open(CACHE_NAME);
    return !!(await c.match(url));
  } catch {
    return false;
  }
}

export async function removeCached(url: string): Promise<boolean> {
  if (!hasCaches()) return false;
  const c = await caches.open(CACHE_NAME);
  return c.delete(url);
}

export async function sha256Hex(buf: ArrayBuffer): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Bytes of `url`, from Cache Storage when present, else downloaded (with progress) and stored. */
export async function fetchCached(url: string, o: FetchCachedOptions = {}): Promise<ArrayBuffer> {
  const cache = hasCaches() ? await caches.open(CACHE_NAME).catch(() => null) : null;
  const hit = await cache?.match(url);
  if (hit) {
    const b = await hit.arrayBuffer();
    o.onProgress?.(b.byteLength, b.byteLength);
    return b;
  }
  const r = await fetch(url, { signal: o.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (!r.ok) throw new Error(`Download failed (${r.status})`);
  const total = Number(r.headers.get('content-length')) || o.bytes || 0;
  let buf: ArrayBuffer;
  if (r.body && o.onProgress) {
    const reader = r.body.getReader();
    const parts: Uint8Array[] = [];
    let loaded = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value);
      loaded += value.byteLength;
      o.onProgress(loaded, total);
    }
    const all = new Uint8Array(loaded);
    let off = 0;
    for (const p of parts) { all.set(p, off); off += p.byteLength; }
    buf = all.buffer;
  } else {
    buf = await r.arrayBuffer();
  }
  if (o.sha256) {
    const got = await sha256Hex(buf);
    if (got !== o.sha256) throw new Error('Downloaded file is damaged (checksum mismatch). Please try again.');
  }
  try {
    await cache?.put(url, new Response(buf.slice(0), { headers: { 'content-type': 'application/octet-stream', 'content-length': String(buf.byteLength) } }));
  } catch { /* quota: still usable this session */ }
  return buf;
}
