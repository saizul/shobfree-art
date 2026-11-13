/**
 * Browser half of scripts/video-clips.ts (WP22): renders the frames of a hover-preview clip with the real engine
 * (FrameRenderer, same as the poster thumbnails) and hands them to Node, which encodes the animated WebP.
 * `__clip(doc, o)` → { w, h, plan, rgba: base64 of every frame's RGBA pixels concatenated }.
 * `__clipMp4(doc, o)` → an H.264 MP4 of the same frames (WebCodecs), only used to compare sizes (`--measure`).
 */
import type { Asset, DesignDoc } from '@art/schema';
import { createEngine } from '@art/engine';
import { loadFont, loadIcon } from '@art/assets-client';
import { exportVideo } from '@art/export';
import { FrameRenderer, posterTime } from '../../src/anim';
import { clipPlan, clipSize, type ClipOptions, type ClipPlan } from '../clip-plan';

async function loadAsset(a: Asset): Promise<ImageBitmap | HTMLImageElement> {
  const img = new Image();
  img.src = (a.dataUrl ?? a.url)!;
  await img.decode();
  return img;
}
const helper = createEngine({ loadFont, loadIcon, loadAsset });

interface Opts extends ClipOptions { long?: number; oversample?: number }

async function frames(doc: DesignDoc, o: Opts) {
  const size = clipSize(doc.size.w, doc.size.h, o.long ?? 320);
  // render at 2× and downsample (like the poster thumbnails): small text stays crisp
  const r = await FrameRenderer.create(doc, { engine: helper, scale: size.scale * (o.oversample ?? 2) });
  const plan = clipPlan(r.durationMs, posterTime(doc, r.timeline, 0.5), o);
  const cv = document.createElement('canvas');
  cv.width = size.w;
  cv.height = size.h;
  const ctx = cv.getContext('2d', { willReadFrequently: true })!;
  ctx.imageSmoothingQuality = 'high';
  const draw = (t: number) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size.w, size.h);
    ctx.drawImage(r.drawFrame(t), 0, 0, size.w, size.h);
    return cv;
  };
  return { size, plan, r, draw, ctx };
}

const b64 = (u8: Uint8Array) => {
  let s = '';
  for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000) as unknown as number[]);
  return btoa(s);
};

(window as any).__clip = async (doc: DesignDoc, o: Opts = {}) => {
  const { size, plan, r, draw, ctx } = await frames(doc, o);
  const one = size.w * size.h * 4;
  const all = new Uint8Array(one * plan.times.length);
  plan.times.forEach((t, i) => {
    draw(t);
    all.set(ctx.getImageData(0, 0, size.w, size.h).data, i * one);
  });
  r.dispose();
  return { w: size.w, h: size.h, plan, rgba: b64(all) };
};

(window as any).__clipMp4 = async (doc: DesignDoc, o: Opts & { bitrate?: number } = {}) => {
  const { size, plan, r, draw } = await frames(doc, o);
  const fps = o.fps ?? 12;
  const moving = plan.totalMs - (o.holdMs ?? 600);
  const res = await exportVideo({
    format: 'mp4', width: size.w, height: size.h, fps, durationMs: plan.totalMs, bitrate: o.bitrate ?? 200_000,
    frame: (t) => draw(plan.srcStart + (Math.min(t, moving) / Math.max(1, moving)) * (plan.srcEnd - plan.srcStart)),
  });
  r.dispose();
  return { bytes: res.bytes, codec: res.codec, mp4: b64(new Uint8Array(await res.blob.arrayBuffer())) };
};

(window as any).__ready = true;
