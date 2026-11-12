/** Video sizes, bitrates and file-size estimates (pure). */
export type VideoFormat = 'gif' | 'mp4' | 'webm';

export const VIDEO_FORMATS: VideoFormat[] = ['mp4', 'webm', 'gif'];
export const VIDEO_MIME: Record<VideoFormat, string> = { gif: 'image/gif', mp4: 'video/mp4', webm: 'video/webm' };

export const FPS_RANGE: Record<VideoFormat, [number, number]> = { gif: [10, 24], mp4: [24, 60], webm: [24, 60] };
export const DEFAULT_FPS: Record<VideoFormat, number> = { gif: 15, mp4: 30, webm: 30 };

/** Output resolutions offered for a design (long side). GIF stays small: big GIFs are huge files. */
export const RESOLUTIONS = [
  { id: '480p', long: 854 },
  { id: '720p', long: 1280 },
  { id: '1080p', long: 1920 },
  { id: '4k', long: 3840 },
] as const;
export const GIF_LONG = [320, 480, 640, 800] as const;

/** Output size for a design at a target long side; video sides are even (H.264 needs it), min 16 px. */
export function outputSize(w: number, h: number, long: number, format: VideoFormat) {
  const k = long / Math.max(w, h);
  let ow = Math.max(16, Math.round(w * k)), oh = Math.max(16, Math.round(h * k));
  if (format !== 'gif') { ow -= ow % 2; oh -= oh % 2; }
  return { w: ow, h: oh };
}

/**
 * Default bitrate (bits/s) for a size and fps. Bits-per-pixel tuned for designs (flat colour, text):
 * 1080p30 H.264 ≈ 6 Mbps, VP9 ≈ 4.4 Mbps.
 */
export function defaultBitrate(format: VideoFormat, w: number, h: number, fps: number, quality: 'low' | 'medium' | 'high' = 'medium') {
  const bpp = (format === 'webm' ? 0.07 : 0.1) * (quality === 'low' ? 0.5 : quality === 'high' ? 1.8 : 1);
  return Math.round(Math.max(250_000, Math.min(60_000_000, w * h * fps * bpp)));
}

export interface SizeEstimate {
  bytes: number;
  /** Rough lower/upper bound (designs vary a lot). */
  low: number;
  high: number;
  basis: string;
}

/**
 * Estimate before export. mp4/webm: bitrate × duration (+1 % container). gif: from a measured
 * bytes-per-frame sample when given (encode a few frames first), else ~0.18 B per pixel per frame; with
 * `motionFraction` (share of time where anything moves) still stretches count as one frame.
 */
export function estimateVideoBytes(o: { format: VideoFormat; w: number; h: number; fps: number; durationMs: number; bitrate?: number; gifBytesPerFrame?: number; motionFraction?: number }): SizeEstimate {
  const all = Math.max(1, Math.ceil((o.durationMs / 1000) * o.fps));
  // GIF merges identical frames: only frames while something moves cost bytes (+ one per still stretch)
  const frames = o.format === 'gif' && o.motionFraction !== undefined ? Math.max(1, Math.ceil(all * Math.min(1, o.motionFraction)) + 2) : all;
  if (o.format === 'gif') {
    const per = o.gifBytesPerFrame ?? o.w * o.h * 0.18;
    const bytes = Math.round(per * frames + 800);
    return { bytes, low: Math.round(bytes * (o.gifBytesPerFrame ? 0.7 : 0.35)), high: Math.round(bytes * (o.gifBytesPerFrame ? 1.4 : 2.5)), basis: o.gifBytesPerFrame ? 'sample frames' : 'pixels × frames' };
  }
  const br = o.bitrate ?? defaultBitrate(o.format, o.w, o.h, o.fps);
  const bytes = Math.round(((br * o.durationMs) / 1000 / 8) * 1.01 + 2000);
  // still frames compress far below the target bitrate; motion-heavy designs reach it
  return { bytes, low: Math.round(bytes * 0.15), high: Math.round(bytes * 1.15), basis: `${(br / 1e6).toFixed(1)} Mbps × ${(o.durationMs / 1000).toFixed(1)} s` };
}

export const frameCount = (durationMs: number, fps: number) => Math.max(1, Math.ceil((durationMs / 1000) * fps - 1e-9));
