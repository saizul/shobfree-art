/** Download as MP4 / WebM / GIF: options, size estimate first, progress + cancel, actual size after. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { DEFAULT_FPS, GIF_LONG, RESOLUTIONS, defaultBitrate, estimateVideoBytes, outputSize, type SizeEstimate, type VideoFormat, type VideoResult, type VideoSupport } from '@art/export';
import { buildTimeline, motionFraction } from '@art/media/anim';
import { formatBytes } from '@art/media/bg';
import { closeMedia, currentDoc, helperEngine } from './state';
import { MIcon } from './icons';
import { pageId } from '../state/store';
import { downloadBlob } from '../lib/exporter';
import { MediaModal } from './MediaModal';

const FPS: Record<VideoFormat, number[]> = { mp4: [24, 30, 60], webm: [24, 30, 60], gif: [10, 12, 15, 20, 24] };
const FMT: { f: VideoFormat; label: string; hint: string }[] = [
  { f: 'mp4', label: 'MP4 video', hint: 'Plays everywhere (H.264)' },
  { f: 'webm', label: 'WebM video', hint: 'Small files (VP9)' },
  { f: 'gif', label: 'GIF', hint: 'Loops in chats, no sound' },
];

export function VideoDialog() {
  const doc = useMemo(() => currentDoc(), []);
  const [fmt, setFmt] = useState<VideoFormat>('mp4');
  const [long, setLong] = useState(1920);
  const [gifLong, setGifLong] = useState(480);
  const [fps, setFps] = useState(30);
  const [quality, setQuality] = useState<'low' | 'medium' | 'high'>('medium');
  const [loop, setLoop] = useState(true);
  const [which, setWhich] = useState<'all' | 'current'>('all');
  const [sup, setSup] = useState<VideoSupport | null>(null);
  const [gifPer, setGifPer] = useState<number | undefined>(undefined);
  const [busy, setBusy] = useState<{ p: number; stage: string } | null>(null);
  const [res, setRes] = useState<VideoResult | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const ac = useRef<AbortController | null>(null);

  useEffect(() => { import('@art/export').then((m) => m.videoSupport()).then(setSup).catch(() => setSup({ gif: true, mp4: false, webm: false })); }, []);
  useEffect(() => { setFps(DEFAULT_FPS[fmt]); setRes(null); }, [fmt]);

  if (!doc) return null;
  const pages = which === 'all' ? doc.pages.map((p) => p.id) : [pageId.value];
  const tl = buildTimeline(doc, pages);
  const size = outputSize(doc.size.w, doc.size.h, fmt === 'gif' ? gifLong : Math.min(long, Math.max(doc.size.w, doc.size.h) * 2), fmt);
  const bitrate = defaultBitrate(fmt, size.w, size.h, fps, quality);
  const motion = motionFraction(doc, tl);

  // GIF: measure real bytes per frame from 3 sample frames (prepared at the GIF size)
  const gifKey = `${fmt}-${size.w}-${which}`;
  useEffect(() => {
    if (fmt !== 'gif') return;
    setGifPer(undefined);
    let dead = false;
    (async () => {
      const [{ FrameRenderer }, ex, eng] = await Promise.all([import('@art/media/anim'), import('@art/export'), helperEngine()]);
      const r = await FrameRenderer.create(doc, { engine: eng, scale: size.w / doc.size.w, pages });
      const per = await ex.sampleGifBytesPerFrame({ width: size.w, height: size.h, durationMs: r.durationMs, frame: (t) => r.drawFrame(t) });
      r.dispose();
      if (!dead) setGifPer(per);
    })().catch(() => {});
    return () => { dead = true; };
  }, [gifKey]);

  const est: SizeEstimate = estimateVideoBytes({ format: fmt, w: size.w, h: size.h, fps, durationMs: tl.total, bitrate, gifBytesPerFrame: gifPer, motionFraction: motion });
  const unsupported = sup && fmt !== 'gif' && !sup[fmt];

  const go = async () => {
    setErr(null); setRes(null);
    const ctrl = new AbortController();
    ac.current = ctrl;
    setBusy({ p: 0, stage: 'Preparing' });
    try {
      const [{ FrameRenderer }, ex, eng] = await Promise.all([import('@art/media/anim'), import('@art/export'), helperEngine()]);
      const r = await FrameRenderer.create(doc, { engine: eng, scale: size.w / doc.size.w, pages, signal: ctrl.signal, onProgress: (p) => setBusy({ p: p * 0.15, stage: 'Preparing' }) });
      try {
        const out = await ex.exportVideo({
          format: fmt, width: size.w, height: size.h, fps, durationMs: r.durationMs, bitrate, loop, signal: ctrl.signal,
          // transparent pages (stickers) stay transparent in GIFs
          transparent: fmt === 'gif' && doc.pages.every((pg) => pg.bg?.t === 'none'),
          frame: (t) => r.drawFrame(t),
          onProgress: (p, stage) => setBusy({ p: 0.15 + p * 0.85, stage: stage === 'frames' ? 'Encoding frames' : 'Finishing' }),
        });
        setRes(out);
        const base = (doc.name || 'design').replace(/[\\/:*?"<>|]+/g, '').trim() || 'design';
        downloadBlob(out.blob, `${base}.${out.format}`);
      } finally {
        r.dispose();
      }
    } catch (e: any) {
      if (e?.name !== 'AbortError') setErr(e?.code === 'unsupported' ? 'This browser cannot make video files. Try Chrome, Edge or Safari 17+.' : `Export failed: ${e?.message ?? e}`);
    } finally {
      setBusy(null);
      ac.current = null;
    }
  };

  return (
    <MediaModal title="Download video or GIF" onClose={() => { ac.current?.abort(); closeMedia(); }} testid="video-dialog">
      <div class="sfm-formats" role="radiogroup" aria-label="File type">
        {FMT.map((x) => {
          const off = sup && x.f !== 'gif' && !sup[x.f];
          return (
            <label class={`sfm-format${fmt === x.f ? ' is-on' : ''}${off ? ' is-off' : ''}`}>
              <input type="radio" name="vfmt" checked={fmt === x.f} onChange={() => setFmt(x.f)} data-testid={`vfmt-${x.f}`} />
              <strong>{x.label}</strong><span>{off ? 'Not available in this browser' : x.hint}</span>
            </label>
          );
        })}
      </div>
      <div class="sfm-grid2">
        <label class="sfm-select"><span>Size</span>
          {fmt === 'gif' ? (
            <select value={gifLong} onChange={(e) => setGifLong(Number((e.currentTarget as HTMLSelectElement).value))}>{GIF_LONG.map((l) => <option value={l}>{l} px</option>)}</select>
          ) : (
            <select value={long} onChange={(e) => setLong(Number((e.currentTarget as HTMLSelectElement).value))}>{RESOLUTIONS.map((r) => <option value={r.long}>{r.id}</option>)}</select>
          )}
        </label>
        <label class="sfm-select"><span>Frames per second</span>
          <select value={fps} onChange={(e) => setFps(Number((e.currentTarget as HTMLSelectElement).value))} data-testid="vfps">{FPS[fmt].map((f) => <option value={f}>{f} fps</option>)}</select>
        </label>
        {fmt !== 'gif' && (
          <label class="sfm-select"><span>Quality</span>
            <select value={quality} onChange={(e) => setQuality((e.currentTarget as HTMLSelectElement).value as any)}>
              <option value="low">Smaller file</option><option value="medium">Balanced</option><option value="high">Best quality</option>
            </select>
          </label>
        )}
        {doc.pages.length > 1 && (
          <label class="sfm-select"><span>Pages</span>
            <select value={which} onChange={(e) => setWhich((e.currentTarget as HTMLSelectElement).value as any)}>
              <option value="all">All {doc.pages.length} pages</option><option value="current">Current page</option>
            </select>
          </label>
        )}
      </div>
      {fmt === 'gif' && <label class="sfm-check"><input type="checkbox" checked={loop} onChange={(e) => setLoop((e.currentTarget as HTMLInputElement).checked)} /> Loop forever</label>}
      <div class="sfm-estimate" data-testid="video-estimate">
        <div><span>Output</span><strong>{size.w} × {size.h} px · {(tl.total / 1000).toFixed(1)} s · {fps} fps</strong></div>
        <div><span>Estimated size</span><strong>{fmt === 'gif' && gifPer === undefined ? 'measuring…' : fmt === 'gif' ? `≈ ${formatBytes(est.bytes)}` : `up to ${formatBytes(est.bytes)}`}</strong></div>
        {res && <div class="is-actual"><span>Actual size</span><strong data-testid="video-actual">{formatBytes(res.bytes)} · {res.format.toUpperCase()}</strong></div>}
      </div>
      {res?.fellBack && <p class="sfm-note">{res.fellBack}</p>}
      {unsupported && fmt === 'mp4' && <p class="sfm-note">MP4 encoding is not available here; you will get WebM instead.</p>}
      {err && <p class="sfm-err" role="alert">{err}</p>}
      {busy ? (
        <div class="sfm-progress" role="status" data-testid="video-progress">
          <div class="sfm-progress__bar"><span style={{ width: `${Math.round(busy.p * 100)}%` }} /></div>
          <span>{busy.stage}… {Math.round(busy.p * 100)}%</span>
          <button type="button" class="sfm-btn sfm-btn--soft" onClick={() => ac.current?.abort()}>Cancel</button>
        </div>
      ) : (
        <button type="button" class="sfm-btn sfm-btn--primary sfm-wide" onClick={go} data-testid="video-go"><MIcon name="download" /> {res ? 'Download again' : 'Download'}</button>
      )}
      <p class="sfm-hint sfm-center">Made in your browser — nothing is uploaded.</p>
    </MediaModal>
  );
}
