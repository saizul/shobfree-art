/**
 * WebCodecs encoders: H.264 -> MP4 (mp4-muxer, MIT) and VP9/VP8 -> WebM (webm-muxer, MIT),
 * plus a MediaRecorder fallback (real-time, WebM or MP4 depending on the browser).
 */
export interface EncodeTarget {
  w: number;
  h: number;
  fps: number;
  bitrate: number;
  /** Key frame every n frames. */
  gop: number;
}

export interface VideoSink {
  /** Encode one frame (canvas at w x h) at frame index i. */
  add(c: HTMLCanvasElement | OffscreenCanvas, i: number): Promise<void>;
  finish(): Promise<Uint8Array>;
  abort(): void;
  codec: string;
}

const H264 = ['avc1.640033', 'avc1.640028', 'avc1.4d0033', 'avc1.42e033', 'avc1.42e01f'];
const VP = [
  { codec: 'vp09.00.41.08', mux: 'V_VP9' },
  { codec: 'vp09.00.10.08', mux: 'V_VP9' },
  { codec: 'vp8', mux: 'V_VP8' },
];

export const hasWebCodecs = () => typeof (globalThis as any).VideoEncoder === 'function' && typeof (globalThis as any).VideoFrame === 'function';

async function pick(codecs: string[], t: EncodeTarget, extra: Partial<VideoEncoderConfig> = {}): Promise<VideoEncoderConfig | null> {
  if (!hasWebCodecs()) return null;
  for (const codec of codecs) {
    const cfg: VideoEncoderConfig = { codec, width: t.w, height: t.h, bitrate: t.bitrate, framerate: t.fps, bitrateMode: 'variable', latencyMode: 'quality', ...extra };
    try {
      const s = await VideoEncoder.isConfigSupported(cfg);
      if (s.supported) return s.config ?? cfg;
    } catch { /* try the next one */ }
  }
  return null;
}

export async function canEncode(kind: 'mp4' | 'webm', w = 1280, h = 720): Promise<boolean> {
  const t = { w: w - (w % 2), h: h - (h % 2), fps: 30, bitrate: 4e6, gop: 60 };
  return kind === 'mp4' ? !!(await pick(H264, t, { avc: { format: 'avc' } } as any)) : !!(await pick(VP.map((v) => v.codec), t));
}

function encoderSink(cfg: VideoEncoderConfig, t: EncodeTarget, onChunk: (c: EncodedVideoChunk, m?: EncodedVideoChunkMetadata) => void, done: () => Uint8Array): VideoSink {
  let err: unknown = null;
  const enc = new VideoEncoder({ output: (c, m) => onChunk(c, m), error: (e) => (err = e) });
  enc.configure(cfg);
  const usPer = 1e6 / t.fps;
  return {
    codec: cfg.codec,
    async add(c, i) {
      if (err) throw err;
      // backpressure: keep the queue short so memory stays flat on long videos
      while (enc.encodeQueueSize > 6) await new Promise((r) => setTimeout(r, 2));
      const f = new VideoFrame(c as any, { timestamp: Math.round(i * usPer), duration: Math.round(usPer) });
      enc.encode(f, { keyFrame: i % t.gop === 0 });
      f.close();
    },
    async finish() {
      await enc.flush();
      if (err) throw err;
      enc.close();
      return done();
    },
    abort() {
      try { enc.close(); } catch { /* closed */ }
    },
  };
}

export async function mp4Sink(t: EncodeTarget): Promise<VideoSink | null> {
  const cfg = await pick(H264, t, { avc: { format: 'avc' } } as any);
  if (!cfg) return null;
  const { Muxer, ArrayBufferTarget } = await import('mp4-muxer');
  const target = new ArrayBufferTarget();
  const mux = new Muxer({ target, video: { codec: 'avc', width: t.w, height: t.h, frameRate: t.fps }, fastStart: 'in-memory', firstTimestampBehavior: 'offset' });
  return encoderSink(cfg, t, (c, m) => mux.addVideoChunk(c, m), () => {
    mux.finalize();
    return new Uint8Array(target.buffer);
  });
}

export async function webmSink(t: EncodeTarget): Promise<VideoSink | null> {
  for (const v of VP) {
    const cfg = await pick([v.codec], t);
    if (!cfg) continue;
    const { Muxer, ArrayBufferTarget } = await import('webm-muxer');
    const target = new ArrayBufferTarget();
    const mux = new Muxer({ target, video: { codec: v.mux, width: t.w, height: t.h, frameRate: t.fps }, firstTimestampBehavior: 'offset' });
    return encoderSink(cfg, t, (c, m) => mux.addVideoChunk(c, m), () => {
      mux.finalize();
      return new Uint8Array(target.buffer);
    });
  }
  return null;
}

/** MediaRecorder fallback: plays frames into a canvas stream in real time (slower, but works without WebCodecs). */
export function recorderMime(prefer: 'mp4' | 'webm'): string | null {
  if (typeof MediaRecorder === 'undefined') return null;
  const list = prefer === 'mp4'
    ? ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm']
    : ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
  return list.find((m) => MediaRecorder.isTypeSupported(m)) ?? null;
}

export function recorderSink(t: EncodeTarget, mime: string): VideoSink {
  const c = document.createElement('canvas');
  c.width = t.w;
  c.height = t.h;
  const ctx = c.getContext('2d')!;
  const stream = c.captureStream(0);
  const track = stream.getVideoTracks()[0] as CanvasCaptureMediaStreamTrack;
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: t.bitrate });
  const parts: Blob[] = [];
  rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
  rec.start();
  const frameMs = 1000 / t.fps;
  let t0 = 0;
  return {
    codec: mime,
    async add(src, i) {
      if (i === 0) t0 = performance.now();
      ctx.drawImage(src as CanvasImageSource, 0, 0, t.w, t.h);
      track.requestFrame();
      // keep real-time pacing so the recorder's timestamps match the timeline
      const wait = t0 + (i + 1) * frameMs - performance.now();
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    },
    finish: () => new Promise<Uint8Array>((ok) => {
      rec.onstop = async () => ok(new Uint8Array(await new Blob(parts, { type: mime }).arrayBuffer()));
      rec.stop();
    }),
    abort() {
      try { rec.stop(); } catch { /* stopped */ }
    },
  };
}
