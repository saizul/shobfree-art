/** Helpers that turn geometry into schema objects + an asset collector. Pure (no DOM). */
import { SCHEMA_VERSION, uid, type Asset, type DesignDoc, type Fill, type GroupObj, type ImageObj, type Obj, type Page, type ShapeObj, type Stroke, type TextObj, type TextRun } from '@art/schema';
import { r2, segsBounds, segsToD, type Box, type Seg } from './geom';
import { ImportError } from './types';

export function throwIfAborted(signal?: AbortSignal) {
  if (signal?.aborted) throw new ImportError('cancelled');
}

/** Collects image assets (bytes kept separately as Blobs). Same bytes → same asset. */
export class Assets {
  readonly assets: Record<string, Asset> = {};
  readonly blobs: Record<string, Blob> = {};
  private seen = new Map<string, string>();
  add(bytes: Uint8Array, mime: string, w?: number, h?: number, name?: string): Asset | null {
    const key = quickHash(bytes) + ':' + bytes.length;
    const hit = this.seen.get(key);
    if (hit) return this.assets[hit]!;
    const dims = w && h ? { w, h } : imageSize(bytes, mime);
    if (!dims) return null;
    const id = uid();
    const a: Asset = { id, mime, w: dims.w, h: dims.h, ...(name ? { name } : {}) };
    this.assets[id] = a;
    this.blobs[id] = new Blob([bytes as BlobPart], { type: mime });
    this.seen.set(key, id);
    return a;
  }
  addBlob(b: Blob, mime: string, w: number, h: number, name?: string): Asset {
    const id = uid();
    const a: Asset = { id, mime, w, h, ...(name ? { name } : {}) };
    this.assets[id] = a;
    this.blobs[id] = b;
    return a;
  }
}

function quickHash(b: Uint8Array): string {
  let h = 2166136261 >>> 0;
  const step = Math.max(1, Math.floor(b.length / 4096));
  for (let i = 0; i < b.length; i += step) h = Math.imul(h ^ b[i]!, 16777619) >>> 0;
  return h.toString(36);
}

/** Natural size of PNG / JPEG / GIF / WebP / BMP / SVG bytes. */
export function imageSize(b: Uint8Array, mime = ''): { w: number; h: number } | null {
  const u32 = (o: number) => ((b[o]! << 24) | (b[o + 1]! << 16) | (b[o + 2]! << 8) | b[o + 3]!) >>> 0;
  const u16be = (o: number) => (b[o]! << 8) | b[o + 1]!;
  const u16le = (o: number) => b[o]! | (b[o + 1]! << 8);
  if (b.length > 24 && b[0] === 0x89 && b[1] === 0x50) return { w: u32(16), h: u32(20) };
  if (b.length > 10 && b[0] === 0x47 && b[1] === 0x49) return { w: u16le(6), h: u16le(8) };
  if (b.length > 26 && b[0] === 0x42 && b[1] === 0x4d) return { w: Math.abs(u32le(b, 18)), h: Math.abs(u32le(b, 22) | 0) };
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    let o = 2;
    while (o + 9 < b.length) {
      if (b[o] !== 0xff) { o++; continue; }
      const m = b[o + 1]!;
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: u16be(o + 5), w: u16be(o + 7) };
      if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { o += 2; continue; }
      o += 2 + u16be(o + 2);
    }
    return null;
  }
  if (b.length > 30 && b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57 && b[9] === 0x45) {
    const fmt = String.fromCharCode(b[12]!, b[13]!, b[14]!, b[15]!);
    if (fmt === 'VP8 ') return { w: u16le(26) & 0x3fff, h: u16le(28) & 0x3fff };
    if (fmt === 'VP8L') {
      const v = b[21]! | (b[22]! << 8) | (b[23]! << 16) | (b[24]! << 24);
      return { w: (v & 0x3fff) + 1, h: ((v >> 14) & 0x3fff) + 1 };
    }
    if (fmt === 'VP8X') return { w: 1 + (b[24]! | (b[25]! << 8) | (b[26]! << 16)), h: 1 + (b[27]! | (b[28]! << 8) | (b[29]! << 16)) };
  }
  if (mime === 'image/svg+xml' || (b[0] === 0x3c && /<svg/i.test(new TextDecoder().decode(b.subarray(0, 2048))))) {
    const head = new TextDecoder().decode(b.subarray(0, 4096));
    const tag = /<svg[^>]*>/i.exec(head)?.[0] ?? '';
    const vb = /viewBox\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1]?.trim().split(/[\s,]+/).map(Number);
    const wa = parseFloat(/\bwidth\s*=\s*["']([\d.]+)/i.exec(tag)?.[1] ?? '');
    const ha = parseFloat(/\bheight\s*=\s*["']([\d.]+)/i.exec(tag)?.[1] ?? '');
    if (wa > 0 && ha > 0) return { w: wa, h: ha };
    if (vb && vb.length === 4 && vb[2]! > 0 && vb[3]! > 0) return { w: vb[2]!, h: vb[3]! };
    return { w: 300, h: 150 };
  }
  return null;
}
const u32le = (b: Uint8Array, o: number) => (b[o]! | (b[o + 1]! << 8) | (b[o + 2]! << 16) | (b[o + 3]! << 24)) >>> 0;

/** Sniffs an image mime type from bytes. */
export function sniffMime(b: Uint8Array): string | null {
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e) return 'image/png';
  if (b[0] === 0xff && b[1] === 0xd8) return 'image/jpeg';
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) return 'image/gif';
  if (b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57 && b[9] === 0x45) return 'image/webp';
  if (b[0] === 0x42 && b[1] === 0x4d) return 'image/bmp';
  const head = new TextDecoder().decode(b.subarray(0, 512)).trimStart();
  if (head.startsWith('<svg') || (head.startsWith('<?xml') && head.includes('<svg'))) return 'image/svg+xml';
  return null;
}

export function base64ToBytes(s: string): Uint8Array {
  const clean = s.replace(/[^A-Za-z0-9+/=_-]/g, '').replace(/-/g, '+').replace(/_/g, '/');
  if (typeof atob === 'function') {
    const bin = atob(clean);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  // Node (tests)
  return new Uint8Array((globalThis as any).Buffer.from(clean, 'base64'));
}

/** data: URL → bytes + mime (null for anything that is not a data URL). */
export function dataUrlBytes(href: string): { bytes: Uint8Array; mime: string } | null {
  const m = /^data:([^;,]*)((?:;[^;,]*)*?),(.*)$/s.exec(href.trim());
  if (!m) return null;
  const mime = (m[1] || 'text/plain').toLowerCase();
  const isB64 = /;base64/i.test(m[2] ?? '');
  const body = m[3] ?? '';
  const bytes = isB64 ? base64ToBytes(body) : new TextEncoder().encode(decodeURIComponent(body));
  return { bytes, mime };
}

/* ---------------- object makers ---------------- */

const base = (b: Box) => ({ id: uid(), x: r2(b.x), y: r2(b.y), w: Math.max(0.01, r2(b.w)), h: Math.max(0.01, r2(b.h)), rot: 0, opacity: 1 });

/** Path shape from page-space segments. Returns null when empty / degenerate. */
export function pathShape(segs: Seg[], fill: Fill, stroke?: Stroke, name?: string): ShapeObj | null {
  if (!segs.some((s) => s.c !== 'M' && s.c !== 'Z')) return null;
  const bb = segsBounds(segs);
  if (!bb) return null;
  // lines (zero width or height) still need a non-zero box
  const pad = stroke ? 0 : 0;
  const box = { x: bb.x - pad, y: bb.y - pad, w: Math.max(bb.w, 0.01), h: Math.max(bb.h, 0.01) };
  return {
    ...base(box), type: 'shape', shape: 'path', d: segsToD(segs, box.x, box.y), fill,
    ...(stroke ? { stroke } : {}), ...(name ? { name } : {}),
  };
}

export function rectShape(b: Box, fill: Fill, stroke?: Stroke, radius = 0, rot = 0, kind: 'rect' | 'ellipse' = 'rect'): ShapeObj {
  return { ...base(b), rot: r2(rot), type: 'shape', shape: kind, fill, ...(radius > 0 && kind === 'rect' ? { radius: r2(radius) } : {}), ...(stroke ? { stroke } : {}) };
}

export function imageObj(a: Asset, b: Box, rot = 0, crop?: ImageObj['crop']): ImageObj {
  return { ...base(b), rot: r2(rot), type: 'image', asset: a.id, ...(crop ? { crop } : {}) };
}

export function textObj(p: Omit<TextObj, 'id' | 'type' | 'x' | 'y' | 'w' | 'h' | 'rot' | 'opacity'> & { box: Box; rot?: number; opacity?: number }): TextObj {
  const { box, rot, opacity, ...rest } = p;
  return { ...base(box), rot: r2(rot ?? 0), opacity: opacity ?? 1, type: 'text', ...rest };
}

export function objBounds(o: Obj): Box {
  return { x: o.x, y: o.y, w: o.w, h: o.h };
}

/** Group with a box around its children (children keep page coordinates). Flattens nested groups. */
export function group(children: Obj[], name?: string, opacity = 1): Obj | null {
  const flat: Obj[] = [];
  // only one level of groups is editable in the engine: lift nested children, fold the opacity in
  const lift = (list: Obj[], k: number) => {
    for (const c of list) {
      if (c.type === 'group') lift(c.children, k * c.opacity);
      else flat.push(k < 1 ? { ...c, opacity: Math.round(c.opacity * k * 1000) / 1000 } : c);
    }
  };
  lift(children, 1);
  if (!flat.length) return null;
  if (flat.length === 1) {
    const only = flat[0]!;
    return opacity < 1 ? { ...only, opacity: r2(only.opacity * opacity) } : only;
  }
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const c of flat) {
    // rotated children: use the rotated box corners
    const pts = corners(c);
    for (const [x, y] of pts) {
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
    }
  }
  const g: GroupObj = { ...base({ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }), type: 'group', children: flat, opacity, ...(name ? { name } : {}) };
  return g;
}

function corners(o: Obj): [number, number][] {
  const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
  const r = ((o.rot || 0) * Math.PI) / 180;
  const c = Math.cos(r), s = Math.sin(r);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
    const dx = (a! * o.w) / 2, dy = (b! * o.h) / 2;
    return [cx + dx * c - dy * s, cy + dx * s + dy * c] as [number, number];
  });
}

export function makeDoc(name: string, w: number, h: number, pages: Page[], assets: Record<string, Asset>, unit: 'px' | 'mm' | 'in' = 'px'): DesignDoc {
  const now = Date.now();
  return {
    v: SCHEMA_VERSION,
    id: uid(),
    name: name.slice(0, 120) || 'Imported design',
    createdAt: now,
    updatedAt: now,
    size: { w: Math.max(16, Math.round(w)), h: Math.max(16, Math.round(h)), unit, dpi: unit === 'px' ? 96 : 300 },
    pages,
    assets,
    meta: { tags: ['imported'] },
  };
}

export const newPageObj = (objects: Obj[], bg: Fill = { t: 'solid', c: '#ffffff' }, name?: string): Page => ({ id: uid(), bg, objects, ...(name ? { name } : {}) });

/** Rough text width (no font metrics available in a worker): good enough to size boxes so lines do not wrap. */
export function estimateWidth(text: string, size: number, weight = 400, letterSp = 0): number {
  let w = 0;
  for (const ch of text) {
    const c = ch.codePointAt(0)!;
    if (c >= 0x0980 && c <= 0x09ff) w += 0.62;
    else if (c >= 0x4e00 && c <= 0x9fff) w += 1;
    else if (/[ilI.,:;'|!]/.test(ch)) w += 0.28;
    else if (/[mwMW@]/.test(ch)) w += 0.86;
    else if (/[A-Z0-9]/.test(ch)) w += 0.66;
    else if (ch === ' ') w += 0.28;
    else w += 0.54;
    w += letterSp;
  }
  return w * size * (weight >= 600 ? 1.06 : 1);
}

export const fileBase = (name: string) => name.replace(/\.[a-z0-9]+$/i, '').replace(/[_]+/g, ' ').trim() || 'Imported design';

/** Joins neighbouring runs that carry the same overrides. */
export function mergeRuns(runs: TextRun[]): TextRun[] {
  const out: TextRun[] = [];
  const key = (r: TextRun) => JSON.stringify({ ...r, text: '' });
  for (const r of runs) {
    if (!r.text) continue;
    const last = out[out.length - 1];
    if (last && key(last) === key(r)) last.text += r.text;
    else out.push({ ...r });
  }
  return out.length ? out : [{ text: '' }];
}

