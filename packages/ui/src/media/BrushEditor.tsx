/** Erase / restore brush over a MaskEditor (mouse, pen and touch), with size, softness and undo. */
import { useEffect, useRef, useState } from 'preact/hooks';
import type { MaskEditor, BrushSettings } from '@art/media/bg';
import { MIcon, pv } from './icons';

export function BrushEditor({ ed, initialMode = 'erase', onChange }: { ed: MaskEditor; initialMode?: 'erase' | 'restore'; onChange?: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'erase' | 'restore'>(initialMode);
  const [size, setSize] = useState(40); // screen px (diameter)
  const [soft, setSoft] = useState(40);
  const [, force] = useState(0);
  const bump = () => { force((n) => n + 1); onChange?.(); };

  useEffect(() => {
    const el = host.current!;
    el.prepend(ed.view);
    ed.view.classList.add('sfm-brush__canvas');
    return () => ed.view.remove();
  }, [ed]);

  const toImg = (e: PointerEvent) => {
    const r = ed.view.getBoundingClientRect();
    const k = ed.w / r.width;
    return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k, k, r };
  };
  const settings = (k: number): BrushSettings => ({ size: (size / 2) * k, softness: soft / 100, mode });
  const moveRing = (e: PointerEvent) => {
    const el = ring.current, hr = host.current?.getBoundingClientRect();
    if (!el || !hr) return;
    el.style.transform = `translate(${e.clientX - hr.left - size / 2}px, ${e.clientY - hr.top - size / 2}px)`;
    el.style.width = el.style.height = `${size}px`;
    el.style.opacity = '1';
  };
  const down = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const p = toImg(e);
    ed.begin(p.x, p.y, settings(p.k));
    e.preventDefault();
  };
  const move = (e: PointerEvent) => {
    moveRing(e);
    if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) return;
    for (const ce of (e.getCoalescedEvents?.() ?? [e])) {
      const p = toImg(ce);
      ed.move(p.x, p.y, settings(p.k));
    }
  };
  const up = (e: PointerEvent) => {
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) { ed.end(); bump(); }
  };
  return (
    <div class="sfm-brush">
      <div ref={host} class="sfm-brush__stage" onPointerDown={down as any} onPointerMove={move as any} onPointerUp={up as any} onPointerCancel={up as any}
        onPointerLeave={() => ring.current && (ring.current.style.opacity = '0')} data-testid="brush-stage">
        <div ref={ring} class={`sfm-brush__ring is-${mode}`} aria-hidden="true" />
      </div>
      <div class="sfm-brush__tools">
        <div class="sfm-seg" role="radiogroup" aria-label="Brush">
          <button type="button" role="radio" aria-checked={mode === 'erase'} class={mode === 'erase' ? 'is-on' : ''} onClick={() => setMode('erase')} data-testid="brush-erase"><MIcon name="eraser" /> Erase</button>
          <button type="button" role="radio" aria-checked={mode === 'restore'} class={mode === 'restore' ? 'is-on' : ''} onClick={() => setMode('restore')} data-testid="brush-restore"><MIcon name="restore" /> Restore</button>
        </div>
        <label class="sfm-range"><span>Brush size</span><input type="range" min={6} max={160} value={size} style={pv(size, 6, 160)} onInput={(e) => setSize(Number((e.currentTarget as HTMLInputElement).value))} /><output>{size}</output></label>
        <label class="sfm-range"><span>Softness</span><input type="range" min={0} max={100} value={soft} style={pv(soft, 0, 100)} onInput={(e) => setSoft(Number((e.currentTarget as HTMLInputElement).value))} /><output>{soft}%</output></label>
        <div class="sfm-row">
          <button type="button" class="sfm-btn sfm-btn--soft" disabled={!ed.canUndo()} onClick={() => { ed.undo(); bump(); }} aria-label="Undo brush"><MIcon name="undo" /> Undo</button>
          <button type="button" class="sfm-btn sfm-btn--soft" disabled={!ed.canRedo()} onClick={() => { ed.redo(); bump(); }} aria-label="Redo brush"><MIcon name="redo" /> Redo</button>
        </div>
      </div>
    </div>
  );
}
