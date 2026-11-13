import { useEffect, useLayoutEffect, useRef } from 'preact/hooks';
import { textOf, type TextObj } from '@art/schema';
import { doc, engine, engineKind, guides, readOnly, ready, textEdit, userGuides, viewport } from '../state/store';
import { canvasHost, setCanvasHost } from '../lib/dom';
import { cssFont } from '../lib/fonts';
import { t } from '../i18n';
import { addFiles } from '../lib/assets';
import { dropHint, onDragOver, onDrop } from '../lib/dnd';
import { DrawLayer } from './DrawLayer';
import { routeCanvasDrop } from '../import'; // WP23
import { addImage } from '../lib/actions';

export function Workspace({ onHost }: { onHost: (el: HTMLDivElement) => void }) {
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    setCanvasHost(host.current);
    onHost(host.current!);
    return () => setCanvasHost(null);
  }, []);
  const rulers = guides.value.rulers;
  return (
    <div class={`sf-work${rulers ? ' has-rulers' : ''}`}>
      {rulers && <Rulers />}
      <div
        class="sf-canvas"
        ref={host}
        data-testid="canvas-host"
        onDragOver={(e) => { onDragOver(e as DragEvent); }}
        onDragLeave={(e) => { if (e.target === e.currentTarget) dropHint.value = null; }}
        onDrop={(e) => { if (routeCanvasDrop(e as DragEvent, async (f) => (await addFiles(f)).ok.forEach((a) => addImage(a)))) return; void onDrop(e as DragEvent, async (files) => (await addFiles(files)).ok); }}
      >
        {!ready.value && <div class="sf-canvas__loading" role="status"><span class="sf-spinner" />{t('app.loading')}</div>}
        {readOnly.value && <div class="sf-canvas__block" aria-hidden="true" onPointerDown={(e) => e.stopPropagation()} onDblClick={(e) => e.stopPropagation()} />}
        <TextOverlay />
        <DrawLayer />
        {dropHint.value && (
          <div class={`sf-drophint${dropHint.value.replace ? ' is-replace' : ''}`} aria-hidden="true" style={{
            left: `${dropHint.value.x}px`, top: `${dropHint.value.y}px`, width: `${dropHint.value.w}px`, height: `${dropHint.value.h}px`,
            transform: dropHint.value.rot ? `rotate(${dropHint.value.rot}deg)` : undefined,
          }}><span>{dropHint.value.replace ? t('dnd.replace') : t('dnd.fill')}</span></div>
        )}
      </div>
    </div>
  );
}

/** Real <textarea> over the text box while the engine is in text-edit mode (Bangla IME friendly). */
function TextOverlay() {
  const st = textEdit.value;
  const ref = useRef<HTMLTextAreaElement>(null);
  const e = engine.value;
  const obj = st && e ? (e.getObject(st.id) as TextObj | undefined) : undefined;
  const id = st?.id;
  useLayoutEffect(() => {
    if (!id || !ref.current) return;
    const ta = ref.current;
    ta.value = obj ? textOf(obj) : '';
    ta.focus({ preventScroll: true });
    ta.select();
    push();
    const onSel = () => { if (document.activeElement === ta) push(); };
    document.addEventListener('selectionchange', onSel);
    return () => document.removeEventListener('selectionchange', onSel);
  }, [id]);
  if (!st || !obj) return null;
  const z = viewport.value.zoom;
  function push() {
    const ta = ref.current;
    if (ta) engine.value?.updateTextEdit(ta.value, ta.selectionStart, ta.selectionEnd);
  }
  const end = (commit: boolean) => engine.value?.endTextEdit(commit);
  const { rect } = st;
  return (
    <textarea
      ref={ref}
      class="sf-textedit"
      aria-label={t('text.editLabel')}
      data-testid="text-edit"
      spellcheck={false}
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      style={{
        left: `${rect.x}px`, top: `${rect.y}px`, width: `${rect.w}px`, height: `${rect.h}px`,
        transform: rect.rot ? `rotate(${rect.rot}deg)` : undefined,
        font: `${obj.italic ? 'italic ' : ''}${obj.weight} ${obj.size * z}px/${obj.lineH} ${cssFont(obj.font)}`,
        letterSpacing: `${obj.letterSp * obj.size * z}px`,
        textAlign: obj.align === 'justify' ? 'justify' : obj.align,
        // The canvas draws the live text and caret; the textarea only collects input (IME).
        color: 'transparent', WebkitTextFillColor: 'transparent',
        caretColor: engineKind.value === 'real' ? 'transparent' : undefined,
      }}
      onInput={push}
      onCompositionEnd={push}
      onKeyUp={push}
      onBlur={() => end(true)}
      onKeyDown={(ev) => {
        ev.stopPropagation();
        if (ev.key === 'Escape') { ev.preventDefault(); end(true); }
      }}
    />
  );
}

function Rulers() {
  const top = useRef<HTMLCanvasElement>(null);
  const left = useRef<HTMLCanvasElement>(null);
  const v = viewport.value;
  const d = doc.value;
  void userGuides.value; // redraw markers when guides change
  useEffect(() => {
    for (const [c, horiz] of [[top.current, true], [left.current, false]] as const) {
      if (!c) continue;
      const dpr = devicePixelRatio || 1;
      const W = c.clientWidth, H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr;
      const x = c.getContext('2d')!;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.clearRect(0, 0, W, H);
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
      const len = horiz ? W : H;
      const off = horiz ? v.panX : v.panY; // rulers start where the canvas host starts
      const steps = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000];
      const step = steps.find((s) => s * v.zoom >= 50) ?? 5000;
      if (d) {
        x.fillStyle = '#eef0ff';
        const a = off, b = off + (horiz ? d.size.w : d.size.h) * v.zoom;
        horiz ? x.fillRect(a, 0, b - a, H) : x.fillRect(0, a, W, b - a);
      }
      // guide markers: vertical guides (x) on the top ruler, horizontal guides (y) on the left ruler
      x.fillStyle = '#ec4899';
      for (const g of userGuides.value[horiz ? 'x' : 'y']) { const s = Math.round(g * v.zoom + off); if (horiz) x.fillRect(s - 1, 0, 3, H); else x.fillRect(0, s - 1, W, 3); }
      x.strokeStyle = '#c4c8d0'; x.fillStyle = '#6b7280'; x.font = '10px system-ui'; x.lineWidth = 1;
      const start = Math.floor(-off / v.zoom / step) * step;
      for (let p = start; p * v.zoom + off < len; p += step / 5) {
        const s = Math.round(p * v.zoom + off) + 0.5;
        const major = Math.abs(p % step) < 1e-6;
        x.beginPath();
        if (horiz) { x.moveTo(s, H); x.lineTo(s, major ? 4 : H - 5); } else { x.moveTo(W, s); x.lineTo(major ? 4 : W - 5, s); }
        x.stroke();
        if (major) {
          if (horiz) x.fillText(String(Math.round(p)), s + 3, 10);
          else { x.save(); x.translate(10, s - 3); x.rotate(-Math.PI / 2); x.fillText(String(Math.round(p)), 0, 0); x.restore(); }
        }
      }
    }
  });
  /* custom guides: drag out of a ruler onto the page; drag a guide back onto the ruler to remove it */
  const drag = useRef<{ axis: 'x' | 'y'; base: { x: number[]; y: number[] } } | null>(null);
  const toPage = (e: PointerEvent, axis: 'x' | 'y') => {
    const host = canvasHost();
    if (!host) return { v: 0, inside: false };
    const r = host.getBoundingClientRect();
    const sx = e.clientX - r.left, sy = e.clientY - r.top;
    const vv = viewport.value;
    return { v: Math.round(axis === 'x' ? (sx - vv.panX) / vv.zoom : (sy - vv.panY) / vv.zoom), inside: sx >= 0 && sy >= 0 && sx <= r.width && sy <= r.height };
  };
  const setG = (g: { x: number[]; y: number[] }) => { userGuides.value = g; (engine.value as { setUserGuides?: (g: { x: number[]; y: number[] }) => void } | null)?.setUserGuides?.(g); };
  const down = (axis: 'x' | 'y') => (e: PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const g = userGuides.value;
    // pressing a guide marker (the other axis, shown on this ruler) picks that guide up; else a new guide starts
    const other: 'x' | 'y' = axis === 'x' ? 'y' : 'x';
    const host = canvasHost()?.getBoundingClientRect();
    const at = !host ? NaN : other === 'x' ? (e.clientX - host.left - v.panX) / v.zoom : (e.clientY - host.top - v.panY) / v.zoom;
    const near = g[other].findIndex((p) => Math.abs(p - at) * v.zoom < 5);
    const base = { x: g.x.slice(), y: g.y.slice() };
    if (near >= 0) { base[other].splice(near, 1); drag.current = { axis: other, base }; return; }
    drag.current = { axis, base };
  };
  const move = (e: PointerEvent) => {
    const dg = drag.current;
    if (!dg) return;
    const p = toPage(e, dg.axis);
    setG(p.inside ? { ...dg.base, [dg.axis]: [...dg.base[dg.axis], p.v] } : dg.base);
  };
  const up = () => { drag.current = null; };
  return (
    <>
      <canvas class="sf-ruler sf-ruler--h" ref={top} aria-label={t('guide.hint')} data-tip={t('guide.hint')} onPointerDown={down('y')} onPointerMove={move} onPointerUp={up} onPointerCancel={up} data-testid="ruler-h" />
      <canvas class="sf-ruler sf-ruler--v" ref={left} aria-label={t('guide.hint')} onPointerDown={down('x')} onPointerMove={move} onPointerUp={up} onPointerCancel={up} data-testid="ruler-v" />
      <span class="sf-ruler__corner" aria-hidden="true" />
    </>
  );
}
