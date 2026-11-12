/** Poster-frame thumbnails for animated templates (used by scripts/video-thumbs.ts). */
import type { Asset, DesignDoc } from '@art/schema';
import { createEngine } from '@art/engine';
import { loadFont, loadIcon } from '@art/assets-client';
import { FrameRenderer, posterTime } from '../src/anim';

async function loadAsset(a: Asset): Promise<ImageBitmap | HTMLImageElement> {
  const img = new Image();
  img.src = (a.dataUrl ?? a.url)!;
  await img.decode();
  return img;
}
const helper = createEngine({ loadFont, loadIcon, loadAsset });

const toDataUrl = (b: Blob) => new Promise<string>((ok) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.readAsDataURL(b); });

(window as any).__thumb = async (doc: DesignDoc, o: { long?: number; maxBytes?: number; at?: number } = {}) => {
  const long = o.long ?? 400, maxBytes = o.maxBytes ?? 20000;
  const scale = long / Math.max(doc.size.w, doc.size.h);
  // render at 2x and downsample (same as the template harness)
  const r = await FrameRenderer.create(doc, { engine: helper, scale: scale * 2 });
  const t = posterTime(doc, r.timeline, o.at ?? 0.5);
  const big = r.drawFrame(t);
  const cv = document.createElement('canvas');
  cv.width = Math.round(doc.size.w * scale);
  cv.height = Math.round(doc.size.h * scale);
  const ctx = cv.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(big, 0, 0, cv.width, cv.height);
  r.dispose();
  let q = 0.86, blob: Blob | null = null;
  for (; q > 0.2; q -= 0.06) {
    blob = await new Promise<Blob | null>((ok) => cv.toBlob(ok, 'image/webp', q));
    if (blob && blob.size <= maxBytes) break;
  }
  return { webp: await toDataUrl(blob!), bytes: blob!.size, t, total: r.durationMs };
};
(window as any).__ready = true;
