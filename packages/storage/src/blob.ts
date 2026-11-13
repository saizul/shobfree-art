/** Blob <-> data URL without FileReader or fetch(data:) (works under strict CSP and in workers/node). */

export async function blobToDataUrl(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let bin = '';
  const CH = 0x8000;
  for (let i = 0; i < bytes.length; i += CH) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH) as unknown as number[]);
  return `data:${blob.type || 'application/octet-stream'};base64,${btoa(bin)}`;
}

export function dataUrlToBlob(url: string): Blob {
  const m = /^data:([^,]*?),(.*)$/s.exec(url);
  if (!m) throw new Error('not a data URL');
  const meta = m[1] ?? '';
  const body = m[2] ?? '';
  const parts = meta.split(';');
  const type = parts[0] || 'application/octet-stream';
  if (parts.includes('base64')) {
    const bin = atob(body.replace(/\s+/g, ''));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return new Blob([out], { type });
  }
  return new Blob([decodeURIComponent(body)], { type });
}

export async function sha256Hex(data: ArrayBuffer): Promise<string> {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  let s = '';
  for (const b of h) s += b.toString(16).padStart(2, '0');
  return s;
}

/** gzip / gunzip through Compression Streams (undefined when unsupported). */
export const canGzip = () => typeof CompressionStream !== 'undefined' && typeof DecompressionStream !== 'undefined';

export async function gzip(blob: Blob): Promise<Blob> {
  const s = blob.stream().pipeThrough(new CompressionStream('gzip'));
  return new Blob([await new Response(s).arrayBuffer()], { type: 'application/gzip' });
}

/** Largest unpacked project file; stops gzip bombs from crashing the tab. */
export const MAX_GUNZIP = 512 * 1024 * 1024;

export async function gunzip(blob: Blob, max = MAX_GUNZIP): Promise<Blob> {
  const rd = blob.stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  const parts: Uint8Array[] = [];
  let n = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    n += value.length;
    if (n > max) {
      await rd.cancel().catch(() => {});
      throw new Error('file too large when unpacked');
    }
    parts.push(value);
  }
  return new Blob(parts as BlobPart[]);
}
