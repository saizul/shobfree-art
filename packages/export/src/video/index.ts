/**
 * @art/export video: GIF / MP4 / WebM from any frame source (usually @art/media's FrameRenderer).
 * MP4 = H.264 via WebCodecs + mp4-muxer; falls back to WebM (VP9/VP8 via WebCodecs + webm-muxer), then
 * MediaRecorder. All encoders are dynamic imports (lazy chunks).
 */
import { VIDEO_MIME, defaultBitrate, frameCount, type VideoFormat } from './estimate';
import type { VideoSink } from './codecs';

export * from './estimate';
export { inspectGif } from './inspect';
export type { GifFrame, GifWriter } from './gif';

export interface VideoExportOptions {
  format: VideoFormat;
  /** Output size in px (video: even numbers; odd values are rounded down). */
  width: number;
  height: number;
  fps: number;
  durationMs: number;
  /**
   * Draws the frame at time t (ms) and returns a canvas (any size; it is scaled to width × height).
   * May be sync or async. Called once per frame, in order.
   */
  frame: (tMs: number) => CanvasImageSource | Promise<CanvasImageSource>;
  /** mp4/webm bits per second (default from size and fps). */
  bitrate?: number;
  /** gif: loop forever (default) or play once. */
  loop?: boolean;
  /** gif colours per frame (2..256, default 256). */
  colors?: number;
  /** gif only: keep transparent pixels (1-bit alpha) instead of painting frames on white. */
  transparent?: boolean;
  onProgress?: (p: number, stage: 'frames' | 'finishing') => void;
  signal?: AbortSignal;
}

export interface VideoResult {
  blob: Blob;
  /** Format actually written (mp4 may fall back to webm when H.264 encoding is not available). */
  format: VideoFormat;
  mime: string;
  bytes: number;
  frames: number;
  encoder: 'gifenc' | 'webcodecs' | 'mediarecorder';
  codec: string;
  ms: number;
  fellBack?: string;
}

const abortErr = () => Object.assign(new Error('Export cancelled'), { name: 'AbortError' });

export interface VideoSupport {
  gif: boolean;
  mp4: 'webcodecs' | 'mediarecorder' | false;
  webm: 'webcodecs' | 'mediarecorder' | false;
}

/** What this browser can write (checked once with a 1280×720 config). */
export async function videoSupport(): Promise<VideoSupport> {
  const c = await import('./codecs');
  const rec = (k: 'mp4' | 'webm') => {
    const m = c.recorderMime(k);
    return m && m.includes(k) ? 'mediarecorder' as const : false;
  };
  return {
    gif: true,
    mp4: (await c.canEncode('mp4')) ? 'webcodecs' : rec('mp4'),
    webm: (await c.canEncode('webm')) ? 'webcodecs' : rec('webm'),
  };
}

export async function exportVideo(o: VideoExportOptions): Promise<VideoResult> {
  const t0 = performance.now();
  const fps = Math.max(1, Math.min(60, o.fps));
  const n = frameCount(o.durationMs, fps);
  const w = Math.max(2, Math.floor(o.width) - (o.format === 'gif' ? 0 : Math.floor(o.width) % 2));
  const h = Math.max(2, Math.floor(o.height) - (o.format === 'gif' ? 0 : Math.floor(o.height) % 2));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: o.format === 'gif' })!;
  ctx.imageSmoothingQuality = 'high';
  const draw = async (i: number) => {
    const src = await o.frame(Math.min(o.durationMs, (i * 1000) / fps));
    if (o.format === 'gif' && o.transparent) ctx.clearRect(0, 0, w, h);
    else { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h); }
    ctx.drawImage(src, 0, 0, w, h);
  };
  const check = () => { if (o.signal?.aborted) throw abortErr(); };

  if (o.format === 'gif') {
    const { gifWriter } = await import('./gif');
    const g = gifWriter(w, h, { loop: o.loop, colors: o.colors, transparent: o.transparent });
    for (let i = 0; i < n; i++) {
      check();
      await draw(i);
      const end = Math.min(o.durationMs, ((i + 1) * 1000) / fps), start = (i * 1000) / fps;
      g.add({ rgba: ctx.getImageData(0, 0, w, h).data, delay: end - start });
      o.onProgress?.((i + 1) / n, 'frames');
      if (i % 4 === 3) await new Promise((r) => setTimeout(r, 0));
    }
    o.onProgress?.(1, 'finishing');
    const bytes = g.finish();
    const blob = new Blob([bytes as BlobPart], { type: VIDEO_MIME.gif });
    return { blob, format: 'gif', mime: VIDEO_MIME.gif, bytes: blob.size, frames: n, encoder: 'gifenc', codec: 'gif', ms: Math.round(performance.now() - t0) };
  }

  const c = await import('./codecs');
  const target = { w, h, fps, bitrate: o.bitrate ?? defaultBitrate(o.format, w, h, fps), gop: Math.max(1, Math.round(fps * 2)) };
  let format: VideoFormat = o.format;
  let encoder: VideoResult['encoder'] = 'webcodecs';
  let fellBack: string | undefined;
  let sink: VideoSink | null = o.format === 'mp4' ? await c.mp4Sink(target) : await c.webmSink(target);
  if (!sink && o.format === 'mp4') {
    sink = await c.webmSink(target);
    if (sink) { format = 'webm'; fellBack = 'H.264 encoding is not available in this browser, saved as WebM.'; }
  }
  let mime: string = VIDEO_MIME[format];
  if (!sink) {
    const m = c.recorderMime(o.format === 'mp4' ? 'mp4' : 'webm');
    if (!m) throw Object.assign(new Error('This browser cannot record video.'), { code: 'unsupported' });
    sink = c.recorderSink(target, m);
    encoder = 'mediarecorder';
    format = m.includes('mp4') ? 'mp4' : 'webm';
    mime = m.split(';')[0]!;
    if (format !== o.format) fellBack = `Saved as ${format.toUpperCase()} (the only format this browser can record).`;
  }
  try {
    for (let i = 0; i < n; i++) {
      check();
      await draw(i);
      await sink.add(canvas, i);
      o.onProgress?.((i + 1) / n, 'frames');
      if (i % 8 === 7) await new Promise((r) => setTimeout(r, 0));
    }
    o.onProgress?.(1, 'finishing');
    const bytes = await sink.finish();
    const blob = new Blob([bytes as BlobPart], { type: mime });
    return { blob, format, mime, bytes: blob.size, frames: n, encoder, codec: sink.codec, ms: Math.round(performance.now() - t0), ...(fellBack ? { fellBack } : {}) };
  } catch (e) {
    sink.abort();
    throw e;
  }
}

/** Measure GIF bytes per frame by encoding a few sample frames (for the size estimate). */
export async function sampleGifBytesPerFrame(o: Pick<VideoExportOptions, 'width' | 'height' | 'frame' | 'durationMs' | 'colors'>, samples = 3): Promise<number> {
  const { gifWriter } = await import('./gif');
  const c = document.createElement('canvas');
  c.width = o.width;
  c.height = o.height;
  const x = c.getContext('2d', { willReadFrequently: true })!;
  let total = 0;
  for (let k = 0; k < samples; k++) {
    const g = gifWriter(o.width, o.height, { colors: o.colors });
    x.fillStyle = '#fff';
    x.fillRect(0, 0, o.width, o.height);
    x.drawImage(await o.frame(((k + 0.5) / samples) * o.durationMs), 0, 0, o.width, o.height);
    g.add({ rgba: x.getImageData(0, 0, o.width, o.height).data, delay: 100 });
    total += g.finish().length - 800;
  }
  // inter-frame redundancy is not modelled by gifenc (full frames), so per-frame size ≈ a lone frame
  return Math.max(200, total / samples);
}
