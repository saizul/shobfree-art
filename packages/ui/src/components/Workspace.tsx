import { useEffect, useLayoutEffect, useRef } from 'preact/hooks';
import { textOf, type TextObj } from '@art/schema';
import { doc, engine, engineKind, guides, ready, textEdit, viewport } from '../state/store';
import { setCanvasHost } from '../lib/dom';
import { cssFont } from '../lib/fonts';
import { t } from '../i18n';
import { addFiles } from '../lib/assets';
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
        onDragOver={(e) => { if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } }}
        onDrop={async (e) => {
          if (!e.dataTransfer?.files.length) return;
          e.preventDefault();
          const { ok } = await addFiles(e.dataTransfer.files);
          ok.forEach((a) => addImage(a));
        }}
      >
        {!ready.value && <div class="sf-canvas__loading" role="status"><span class="sf-spinner" />{t('app.loading')}</div>}
        <TextOverlay />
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
  return (
    <>
      <canvas class="sf-ruler sf-ruler--h" ref={top} aria-hidden="true" />
      <canvas class="sf-ruler sf-ruler--v" ref={left} aria-hidden="true" />
      <span class="sf-ruler__corner" aria-hidden="true" />
    </>
  );
}
