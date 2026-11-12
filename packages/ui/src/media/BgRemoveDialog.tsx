/**
 * AI background remover (in the browser). First use: shows the model's name, licence and download size,
 * the user clicks "Download & remove"; the model then lives in Cache Storage (works offline next time).
 * Result: refine edge (feather / edge contrast) + erase/restore brush, then Apply (one undo step).
 */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { MODELS, formatBytes, isCached, type MaskEditor, type Mask, type ModelInfo, type Segmenter, type LoadStage } from '@art/media/bg';
import { closeMedia, imageObj, mediaTarget } from './state';
import { MediaModal } from './MediaModal';
import { BrushEditor } from './BrushEditor';
import { MIcon, pv } from './icons';
import { replaceImage, sourceOf } from './imageEdit';

const sessions = new Map<string, Promise<Segmenter>>();
const STAGE: Record<LoadStage, string> = { licence: 'Checking the model licence', runtime: 'Loading the AI runtime', model: 'Downloading the model', session: 'Starting the model' };

export function BgRemoveDialog() {
  const o = useMemo(() => imageObj(mediaTarget.value), []);
  const [cached, setCached] = useState<Record<string, boolean>>({});
  const [pick, setPick] = useState<string>('u2netp');
  const [step, setStep] = useState<'choose' | 'working' | 'edit'>('choose');
  const [prog, setProg] = useState<{ stage: string; loaded: number; total: number }>({ stage: '', loaded: 0, total: 0 });
  const [err, setErr] = useState<string | null>(null);
  const [ed, setEd] = useState<MaskEditor | null>(null);
  const [feather, setFeather] = useState(1);
  const [edge, setEdge] = useState(20);
  const [ms, setMs] = useState(0);
  const [saving, setSaving] = useState(false);
  const raw = useRef<Mask | null>(null);
  const ac = useRef<AbortController | null>(null);
  const src = useRef<Awaited<ReturnType<typeof sourceOf>> | null>(null);

  useEffect(() => {
    (async () => {
      const c: Record<string, boolean> = {};
      for (const m of MODELS) c[m.id] = await isCached(m.url);
      setCached(c);
      const have = MODELS.find((m) => c[m.id]);
      if (have) setPick(have.id);
    })();
    return () => ac.current?.abort();
  }, []);

  if (!o) return <MediaModal title="Remove background" onClose={closeMedia}><p>Select a photo first.</p></MediaModal>;
  const model = MODELS.find((m) => m.id === pick) ?? MODELS[0]!;

  const run = async (m: ModelInfo) => {
    setErr(null);
    setStep('working');
    const ctrl = new AbortController();
    ac.current = ctrl;
    try {
      const { loadSegmenter, refine, MaskEditor } = await import('@art/media/bg');
      src.current ??= await sourceOf(o);
      let p = sessions.get(m.id);
      if (!p) {
        p = loadSegmenter(m, { signal: ctrl.signal, onProgress: (stage, loaded, total) => setProg({ stage: STAGE[stage], loaded, total }) });
        sessions.set(m.id, p);
        p.catch(() => sessions.delete(m.id));
      }
      const seg = await p;
      setCached((c) => ({ ...c, [m.id]: true }));
      setProg({ stage: 'Finding the subject', loaded: 0, total: 0 });
      const t0 = performance.now();
      const mask = await seg.run(src.current.img);
      setMs(Math.round(performance.now() - t0));
      raw.current = mask;
      const e = new MaskEditor(src.current.img, refine(mask, { feather, harden: edge / 100 }));
      setEd(e);
      setStep('edit');
    } catch (e: any) {
      if (e?.name === 'AbortError') { setStep('choose'); return; }
      setErr(e?.code === 'licence' ? `${e.message}. This model is not offered.` : `Could not remove the background: ${e?.message ?? e}`);
      setStep('choose');
    } finally {
      ac.current = null;
    }
  };

  const reRefine = async (f: number, h: number) => {
    setFeather(f); setEdge(h);
    if (!ed || !raw.current) return;
    const { refine } = await import('@art/media/bg');
    ed.setMask(refine(raw.current, { feather: f, harden: h / 100 }));
  };

  const apply = async () => {
    if (!ed || !src.current || saving) return;
    setSaving(true);
    try {
      await replaceImage(o, src.current.asset, ed.result(), 'no-bg', 'Background removed');
      closeMedia();
    } catch (e: any) {
      setErr(String(e?.message ?? e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <MediaModal title="Remove background" onClose={() => { ac.current?.abort(); closeMedia(); }} wide={step === 'edit'} testid="bg-dialog">
      {step === 'choose' && (
        <>
          <p class="sfm-hint">Runs on your device with an open AI model. Your photo never leaves your browser.</p>
          <div class="sfm-models" role="radiogroup" aria-label="AI model">
            {MODELS.map((m) => (
              <label class={`sfm-model${pick === m.id ? ' is-on' : ''}`}>
                <input type="radio" name="bgmodel" checked={pick === m.id} onChange={() => setPick(m.id)} data-testid={`bg-model-${m.id}`} />
                <span class="sfm-model__main"><strong>{m.name}</strong><span>{m.purpose}</span></span>
                <span class="sfm-model__meta">
                  <span class="sfm-badge">{m.licence}</span>
                  <span data-testid={`bg-size-${m.id}`}>{cached[m.id] ? 'Downloaded' : formatBytes(m.bytes)}</span>
                </span>
              </label>
            ))}
          </div>
          <p class="sfm-hint">
            First use downloads the model once from Hugging Face (public CDN, <a href={model.card.replace('/raw/', '/blob/')} target="_blank" rel="noopener noreferrer">model card</a>,
            original by <a href={model.upstream} target="_blank" rel="noopener noreferrer">{model.upstream.replace('https://github.com/', '')}</a>) and keeps it on this device, so it also works offline later.
          </p>
          {err && <p class="sfm-err" role="alert">{err}</p>}
          <button type="button" class="sfm-btn sfm-btn--primary sfm-wide" onClick={() => run(model)} data-testid="bg-go">
            <MIcon name="magic" /> {cached[model.id] ? 'Remove background' : `Download & remove (${formatBytes(model.bytes)})`}
          </button>
        </>
      )}
      {step === 'working' && (
        <div class="sfm-progress sfm-progress--col" role="status" data-testid="bg-progress">
          <strong>{prog.stage || 'Starting'}…</strong>
          {prog.total > 0 && (
            <>
              <div class="sfm-progress__bar"><span style={{ width: `${Math.round((prog.loaded / prog.total) * 100)}%` }} /></div>
              <span>{formatBytes(prog.loaded)} of {formatBytes(prog.total)}</span>
            </>
          )}
          {prog.total === 0 && <span class="sfm-spin" />}
          <button type="button" class="sfm-btn sfm-btn--soft" onClick={() => ac.current?.abort()}>Cancel</button>
        </div>
      )}
      {step === 'edit' && ed && (
        <>
          <p class="sfm-hint">Done in {(ms / 1000).toFixed(1)} s. Touch up with the brush: <b>Erase</b> removes more, <b>Restore</b> brings parts back.</p>
          <BrushEditor ed={ed} />
          <div class="sfm-grid2">
            <label class="sfm-range"><span>Soft edge</span><input type="range" min={0} max={8} value={feather} style={pv(feather, 0, 8)} onChange={(e) => reRefine(Number((e.currentTarget as HTMLInputElement).value), edge)} /><output>{feather}px</output></label>
            <label class="sfm-range"><span>Edge contrast</span><input type="range" min={0} max={100} value={edge} style={pv(edge, 0, 100)} onChange={(e) => reRefine(feather, Number((e.currentTarget as HTMLInputElement).value))} /><output>{edge}%</output></label>
          </div>
          {err && <p class="sfm-err" role="alert">{err}</p>}
          <div class="sfm-row sfm-row--end">
            <button type="button" class="sfm-btn sfm-btn--soft" onClick={closeMedia}>Cancel</button>
            <button type="button" class="sfm-btn sfm-btn--primary" onClick={apply} disabled={saving} data-testid="bg-apply">{saving ? <><span class="sfm-spin" /> Saving…</> : <><MIcon name="check" /> Apply</>}</button>
          </div>
        </>
      )}
    </MediaModal>
  );
}
