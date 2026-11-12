/** Full-screen animation preview with play/pause, a scrubber (page segments) and keyboard control. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { closeMedia, currentDoc, openMedia } from './state';
import { useRenderer } from './useRenderer';
import { MIcon, pv } from './icons';
import { pageId } from '../state/store';

export function Preview() {
  const doc = useMemo(() => currentDoc(), []);
  const [fromPage, setFromPage] = useState(false);
  const pages = useMemo(() => {
    if (!doc || !fromPage) return undefined;
    const i = Math.max(0, doc.pages.findIndex((p) => p.id === pageId.value));
    return doc.pages.slice(i).map((p) => p.id);
  }, [fromPage]);
  // preview resolution: fit the screen (at most design size)
  const scale = useMemo(() => {
    if (!doc) return 1;
    const k = Math.min((innerWidth - 48) / doc.size.w, (innerHeight - 170) / doc.size.h, 1);
    return Math.max(0.1, k * Math.min(2, devicePixelRatio || 1));
  }, []);
  const { r, progress, error } = useRenderer(doc, scale, pages, `prev-${fromPage}`);
  const view = useRef<HTMLCanvasElement>(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const raf = useRef(0);
  const tRef = useRef(0);

  const draw = (tm: number) => {
    if (!r || !view.current) return;
    const c = view.current;
    if (c.width !== r.width) { c.width = r.width; c.height = r.height; }
    c.getContext('2d')!.drawImage(r.drawFrame(tm), 0, 0);
  };

  useEffect(() => {
    if (!r) return;
    draw(tRef.current);
    if (!playing) return;
    let last = performance.now();
    const loop = (now: number) => {
      tRef.current = (tRef.current + (now - last)) % r.durationMs;
      last = now;
      draw(tRef.current);
      setT(tRef.current);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [r, playing]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); closeMedia(); }
      if (e.key === ' ') { e.preventDefault(); setPlaying((p) => !p); }
    };
    addEventListener('keydown', k, true);
    return () => removeEventListener('keydown', k, true);
  }, []);

  const seek = (v: number) => {
    setPlaying(false);
    tRef.current = v;
    setT(v);
    draw(v);
  };
  const total = r?.durationMs ?? 1;
  return (
    <div class="sfm-preview" role="dialog" aria-modal="true" aria-label="Animation preview" data-testid="anim-preview-overlay">
      <div class="sfm-preview__stage">
        {!r && !error && <div class="sfm-prep"><span class="sfm-spin" /> Preparing animation… {Math.round(progress * 100)}%</div>}
        {error && <p class="sfm-err">{error}</p>}
        <canvas ref={view} class="sfm-preview__canvas" style={{ display: r ? 'block' : 'none', aspectRatio: doc ? `${doc.size.w} / ${doc.size.h}` : undefined }} data-testid="anim-canvas" />
      </div>
      <div class="sfm-preview__bar">
        <button type="button" class="sfm-btn sfm-btn--round" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)} disabled={!r} data-testid="anim-play"><MIcon name={playing ? 'pause' : 'play'} /></button>
        <div class="sfm-scrub">
          <div class="sfm-scrub__pages" aria-hidden="true">
            {r?.timeline.pages.map((p) => <span style={{ left: `${(p.start / total) * 100}%`, width: `${(p.ms / total) * 100}%` }}>{p.index + 1}</span>)}
          </div>
          <input type="range" min={0} max={total} step={10} value={t} style={pv(t, 0, total)} aria-label="Time" onInput={(e) => seek(Number((e.currentTarget as HTMLInputElement).value))} data-testid="anim-scrub" />
        </div>
        <span class="sfm-time">{(t / 1000).toFixed(1)} / {(total / 1000).toFixed(1)} s</span>
        {doc && doc.pages.length > 1 && (
          <label class="sfm-check sfm-check--dark"><input type="checkbox" checked={fromPage} onChange={(e) => { setFromPage((e.currentTarget as HTMLInputElement).checked); tRef.current = 0; }} /> From this page</label>
        )}
        <button type="button" class="sfm-btn sfm-btn--primary" onClick={() => openMedia('video')}><MIcon name="video" /> MP4 / GIF</button>
        <button type="button" class="sfm-btn sfm-btn--ghost-dark" aria-label="Close preview" onClick={closeMedia}><MIcon name="close" /></button>
      </div>
    </div>
  );
}
