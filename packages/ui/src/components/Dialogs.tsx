import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { dialog, doc, engine, pageId, toasts } from '../state/store';
import { num, t, type Key } from '../i18n';
import { Icon } from './Icon';
import { Slider, Toggle } from './ui';
import { downloadBlob, getExporter, type ExportFormat, type Exporter } from '../lib/exporter';
import { MOD } from './TopBar';
import { estimateAll } from '../lib/estimate';
import { assetSize } from '../lib/assets';
import { fmtBytes } from './ShareDialog';
import { media } from '../media/state'; // WP17 hook

export function Modal({ title, onClose, children, wide, testid }: { title: string; onClose: () => void; children: ComponentChildren; wide?: boolean; testid?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current!;
    (el.querySelector('input,button:not(.sf-modal__x),select') as HTMLElement | null)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
      if (e.key === 'Tab') {
        const f = [...el.querySelectorAll<HTMLElement>('button,input,select,a[href],[tabindex="0"]')].filter((x) => !x.hasAttribute('disabled'));
        if (!f.length) return;
        const first = f[0]!, last = f[f.length - 1]!;
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    el.addEventListener('keydown', onKey);
    return () => { el.removeEventListener('keydown', onKey); prev?.focus?.(); };
  }, []);
  return (
    <div class="sf-modal" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={ref} class={`sf-modal__box${wide ? ' is-wide' : ''}`} role="dialog" aria-modal="true" aria-label={title} data-testid={testid}>
        <div class="sf-modal__head">
          <h2>{title}</h2>
          <button type="button" class="sf-btn sf-btn--ghost sf-modal__x" aria-label={t('common.close')} onClick={onClose}><Icon name="x" /></button>
        </div>
        <div class="sf-modal__body">{children}</div>
      </div>
    </div>
  );
}

const FORMATS: { f: ExportFormat; l: Key; h: Key }[] = [
  { f: 'png', l: 'dl.png', h: 'dl.pngHint' },
  { f: 'jpg', l: 'dl.jpg', h: 'dl.jpgHint' },
  { f: 'webp', l: 'dl.webp', h: 'dl.webpHint' },
  { f: 'pdf', l: 'dl.pdf', h: 'dl.pdfHint' },
  { f: 'pdf-print', l: 'dl.pdfPrint', h: 'dl.pdfPrintHint' },
  { f: 'svg', l: 'dl.svg', h: 'dl.svgHint' },
];
const EXT: Record<ExportFormat, string> = { png: 'png', jpg: 'jpg', webp: 'webp', svg: 'svg', pdf: 'pdf', 'pdf-print': 'pdf' };

export function DownloadDialog() {
  const d = doc.value!;
  const [fmt, setFmt] = useState<ExportFormat>('png');
  const [scale, setScale] = useState(1);
  const [transparent, setTransparent] = useState(false);
  const [which, setWhich] = useState<'all' | 'current' | 'pick'>(d.pages.length > 1 ? 'all' : 'current');
  const [picked, setPicked] = useState<string[]>(d.pages.map((p) => p.id));
  const [bleed, setBleed] = useState(true);
  const [marks, setMarks] = useState(true);
  const [quality, setQuality] = useState(92);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ k: 'ok' | 'err' | 'info'; text: string } | null>(null);
  const [exp, setExp] = useState<Exporter | null>(null);
  useEffect(() => { if (engine.value) getExporter(engine.value).then(setExp); }, []);
  // estimated size of every format for the current options (quick downscaled encode)
  const [est, setEst] = useState<Partial<Record<ExportFormat, number>>>({});
  const pagesKey = (which === 'all' ? d.pages.map((p) => p.id) : which === 'current' ? [pageId.value] : picked).join(',');
  useEffect(() => {
    const e = engine.value;
    if (!e) return;
    let alive = true;
    const tm = setTimeout(() => {
      estimateAll(e, e.toDoc(), { scale, quality, transparent, pages: pagesKey.split(',').filter(Boolean) }, (id) => assetSize(d.assets[id]))
        .then((r) => alive && setEst(r), () => {});
    }, 250);
    return () => { alive = false; clearTimeout(tm); };
  }, [scale, quality, transparent, pagesKey]);
  const supports = exp?.supports;
  const can = (f: ExportFormat) => !supports || supports.includes(f);
  const raster = fmt === 'png' || fmt === 'jpg' || fmt === 'webp';
  const pages = which === 'all' ? d.pages.map((p) => p.id) : which === 'current' ? [pageId.value] : d.pages.map((p) => p.id).filter((id) => picked.includes(id));

  const go = async () => {
    if (!exp || !pages.length) return;
    if (!can(fmt)) { setMsg({ k: 'info', text: t('dl.notYet') }); return; }
    setBusy(true); setMsg(null);
    try {
      const base = (d.name || 'design').replace(/[\\/:*?"<>|]+/g, '').trim() || 'design';
      const opts = { format: fmt, scale, transparent: transparent && fmt !== 'jpg', quality: quality / 100, bleed: fmt === 'pdf-print' && bleed, cropMarks: fmt === 'pdf-print' && marks };
      let bytes = 0;
      if (raster && pages.length > 1 && supports) {
        // the mock exporter makes one image per call
        for (const [i, p] of pages.entries()) { const b = await exp.export(engine.value!.toDoc(), { ...opts, pages: [p] }); bytes += b.size; downloadBlob(b, `${base}-${i + 1}.${EXT[fmt]}`); }
      } else {
        const blob = await exp.export(engine.value!.toDoc(), { ...opts, pages });
        bytes = blob.size;
        downloadBlob(blob, `${base}.${blob.type === 'application/zip' ? 'zip' : EXT[fmt]}`);
      }
      setMsg({ k: 'ok', text: `${t('dl.done')} ${t('dl.actual', { size: fmtBytes(bytes) })}` });
    } catch (e: any) {
      setMsg(e?.code === 'unsupported' ? { k: 'info', text: t('dl.notYet') } : { k: 'err', text: t('dl.failed') });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title={t('dl.title')} onClose={() => (dialog.value = null)} testid="download-dialog">
      <fieldset class="sf-fset">
        <legend>{t('dl.type')}</legend>
        <div class="sf-formats">
          {FORMATS.map((x) => (
            <label class={`sf-format${fmt === x.f ? ' is-on' : ''}${can(x.f) ? '' : ' is-soon'}`}>
              <input type="radio" name="fmt" value={x.f} checked={fmt === x.f} onChange={() => { setFmt(x.f); setMsg(can(x.f) ? null : { k: 'info', text: t('dl.notYet') }); }} />
              <strong>{t(x.l)}</strong>
              <span>{t(x.h)}</span>
              <em class="sf-format__size" data-testid={`est-${x.f}`}>{est[x.f] ? `≈ ${fmtBytes(est[x.f]!)}` : '…'}</em>
            </label>
          ))}
        </div>
      </fieldset>
      {fmt !== 'svg' && (
        <div class="sf-fset">
          <Slider label={t('dl.size')} value={scale} min={1} max={4} step={0.5} unit="×" onInput={setScale} />
          <p class="sf-hint">{t('dl.px', { w: Math.round(d.size.w * scale), h: Math.round(d.size.h * scale) })}</p>
        </div>
      )}
      {(fmt === 'jpg' || fmt === 'webp') && <Slider label={t('dl.quality')} value={quality} min={40} max={100} unit="%" onInput={setQuality} />}
      {(fmt === 'png' || fmt === 'webp' || fmt === 'svg') && <Toggle label={t('dl.transparent')} checked={transparent} onChange={setTransparent} />}
      {fmt === 'pdf-print' && (
        <>
          <Toggle label={t('dl.bleed')} checked={bleed} onChange={setBleed} />
          <Toggle label={t('dl.cropMarks')} checked={marks} onChange={setMarks} />
        </>
      )}
      {d.pages.length > 1 && (
        <fieldset class="sf-fset">
          <legend>{t('dl.pages')}</legend>
          <select aria-label={t('dl.pages')} value={which} onChange={(e) => setWhich((e.currentTarget as HTMLSelectElement).value as any)}>
            <option value="all">{t('dl.allPages')}</option>
            <option value="current">{t('dl.currentPage')}</option>
            <option value="pick">{t('dl.choose')}</option>
          </select>
          {which === 'pick' && (
            <div class="sf-pagepick">
              {d.pages.map((p, i) => (
                <label><input type="checkbox" checked={picked.includes(p.id)} onChange={(e) => setPicked((e.currentTarget as HTMLInputElement).checked ? [...picked, p.id] : picked.filter((x) => x !== p.id))} />{t('pages.page', { n: i + 1 })}</label>
              ))}
            </div>
          )}
        </fieldset>
      )}
      {msg && <p class={`sf-msg sf-msg--${msg.k}`} role="status">{msg.text}</p>}
      <button type="button" class="sf-btn sf-btn--primary has-text sf-wide sf-dlgo" disabled={busy || !pages.length || !exp} onClick={go} data-testid="download-go">
        {busy ? <><span class="sf-spinner" />{t('dl.working')}</> : <><Icon name="download" />{t('dl.go')}</>}
      </button>
      <button type="button" class="sf-btn sf-btn--outline has-text sf-wide" onClick={() => { dialog.value = null; media.exportVideo(); }} data-testid="download-video">MP4 video / GIF (animated)</button>
      <p class="sf-hint sf-center">{t('dl.local')}</p>
    </Modal>
  );
}

export function ShortcutsDialog() {
  const rows: [string, Key][] = [
    [`${MOD}Z`, 'sc.undo'], [`${MOD}⇧Z / ${MOD}Y`, 'sc.redo'], [`${MOD}C`, 'sc.copy'], [`${MOD}V`, 'sc.paste'], [`${MOD}D`, 'sc.duplicate'],
    [`${MOD}G`, 'sc.group'], [`${MOD}⇧G`, 'sc.ungroup'], ['Delete / ⌫', 'sc.delete'], ['← ↑ → ↓', 'sc.nudge'], [`${MOD}A`, 'sc.selectAll'],
    ['+ / −', 'sc.zoom'], [`${MOD}0`, 'sc.fit'], ['T', 'sc.text'], ['R', 'sc.rect'], ['D', 'sc.draw'], [`${MOD}F`, 'sc.find'], ['Enter', 'sc.editText'], ['Esc', 'sc.escape'], ['?', 'sc.help'],
  ];
  return (
    <Modal title={t('sc.title')} onClose={() => (dialog.value = null)} testid="shortcuts-dialog">
      <dl class="sf-keys">
        {rows.map(([k, l]) => (
          <div class="sf-keys__row"><dt>{t(l)}</dt><dd>{k.split(' / ').map((x, i) => <>{i > 0 && ' / '}<kbd>{x}</kbd></>)}</dd></div>
        ))}
      </dl>
    </Modal>
  );
}

export function Toasts() {
  return (
    <div class="sf-toasts" role="status" aria-live="polite">
      {toasts.value.map((x) => (
        <div class="sf-toast" key={x.id}>
          <span>{x.text}</span>
          {x.action && <button type="button" onClick={() => { x.action!.run(); toasts.value = toasts.value.filter((y) => y.id !== x.id); }}>{x.action.label}</button>}
        </div>
      ))}
    </div>
  );
}

export { num };
