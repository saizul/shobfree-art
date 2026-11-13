/** Import dialog: pick / drop a PDF, SVG or PowerPoint file → mode → progress + cancel → opens as a new design. */
import './import.css';
import { useEffect, useRef, useState } from 'preact/hooks';
import { IMPORT_ACCEPT, ImportError, MAX_BYTES, detectKind, importFile, type ImportKind, type ImportMode, type ImportProgress, type ImportResult } from '@art/import';
import { Modal } from '../components/Dialogs';
import { Icon } from '../components/Icon';
import { toast } from '../state/store';
import { fontsManifest } from '../lib/content';
import { saveImported, summaryText } from './save';
import { IMPORT_LABEL, importReq, type ImportRequest } from './index';

const KIND_NAME: Record<ImportKind, string> = { pdf: 'PDF document', svg: 'SVG vector image', pptx: 'PowerPoint presentation' };

export function fmtSize(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10240 ? 1 : 0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

type Phase = { k: 'pick' } | { k: 'ready' } | { k: 'busy'; p: ImportProgress } | { k: 'error'; text: string; password?: boolean } | { k: 'done'; r: ImportResult };

export function ImportDialog({ req, onClose }: { req: ImportRequest; onClose: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [kind, setKind] = useState<ImportKind | null>(null);
  const [mode, setMode] = useState<ImportMode>('editable');
  const [phase, setPhase] = useState<Phase>({ k: 'pick' });
  const [password, setPassword] = useState('');
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const ctl = useRef<AbortController | null>(null);

  const choose = async (f: File) => {
    setFile(f);
    setPassword('');
    if (f.size > MAX_BYTES) { setKind(null); setPhase({ k: 'error', text: new ImportError('too-big').plain }); return; }
    const head = new Uint8Array(await f.slice(0, 1024).arrayBuffer());
    const k = detectKind(f.name, f.type, head);
    setKind(k);
    setPhase(k ? { k: 'ready' } : { k: 'error', text: new ImportError('unsupported').plain });
  };
  useEffect(() => { if (req.file) void choose(req.file); }, []);
  useEffect(() => () => ctl.current?.abort(), []);

  const run = async () => {
    if (!file || !kind) return;
    const c = new AbortController();
    ctl.current = c;
    setPhase({ k: 'busy', p: { done: 0, total: 1, label: 'Reading the file…' } });
    try {
      const fonts = (await fontsManifest().catch(() => ({ families: [] as any[] }))).families;
      const r = await importFile(file, {
        mode, fonts, signal: c.signal, ...(password ? { password } : {}),
        onProgress: (p) => { if (!c.signal.aborted) setPhase({ k: 'busy', p }); },
      });
      if (c.signal.aborted) return;
      setPhase({ k: 'busy', p: { done: 1, total: 1, label: 'Opening the design…' } });
      await saveImported(r);
      const text = summaryText(r);
      onClose();
      toast(text, r.notes.length ? { label: 'Details', run: () => { importReq.value = { n: Date.now(), summary: r }; } } : undefined, 9000);
    } catch (e) {
      if (c.signal.aborted || (e instanceof ImportError && e.code === 'cancelled')) { setPhase({ k: 'ready' }); return; }
      if (e instanceof ImportError) setPhase({ k: 'error', text: e.plain, password: e.code === 'password' || e.code === 'bad-password' });
      else setPhase({ k: 'error', text: storageText(e) });
    } finally {
      ctl.current = null;
    }
  };
  const cancel = () => { ctl.current?.abort(); toast('Import cancelled.'); };

  if (req.summary) return <SummaryDialog r={req.summary} onClose={onClose} />;

  const busy = phase.k === 'busy';
  const pct = busy ? Math.round((phase.p.done / Math.max(1, phase.p.total)) * 100) : 0;
  return (
    <Modal title={IMPORT_LABEL} onClose={() => { if (busy) cancel(); onClose(); }} testid="import-dialog">
      <div
        class={`sf-imp__drop${over ? ' is-over' : ''}${file ? ' has-file' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); const f = e.dataTransfer?.files?.[0]; if (f && !busy) void choose(f); }}
        data-testid="import-drop"
      >
        {file ? (
          <div class="sf-imp__file">
            <span class={`sf-imp__badge is-${kind ?? 'x'}`} aria-hidden="true">{kind ? kind.toUpperCase() : '?'}</span>
            <div class="sf-imp__meta">
              <strong title={file.name} data-testid="import-name">{file.name}</strong>
              <span>{fmtSize(file.size)}{kind ? ` · ${KIND_NAME[kind]}` : ''}</span>
            </div>
            {!busy && <button type="button" class="sf-btn sf-btn--ghost has-text" onClick={() => input.current?.click()} data-testid="import-change">Change</button>}
          </div>
        ) : (
          <>
            <Icon name="uploads" size={28} />
            <p><strong>Drop a file here</strong> or</p>
            <button type="button" class="sf-btn sf-btn--primary has-text" onClick={() => input.current?.click()} data-testid="import-choose">Choose a file</button>
            <p class="sf-hint">PDF, SVG or PowerPoint (.pptx), up to 50 MB</p>
          </>
        )}
        <input ref={input} type="file" accept={IMPORT_ACCEPT} hidden data-testid="import-input"
          onChange={(e) => { const el = e.currentTarget as HTMLInputElement; const f = el.files?.[0]; el.value = ''; if (f) void choose(f); }} />
      </div>

      {kind === 'pdf' && !busy && (
        <fieldset class="sf-fset">
          <legend>How should it open?</legend>
          <div class="sf-formats sf-imp__modes">
            <label class={`sf-format${mode === 'editable' ? ' is-on' : ''}`}>
              <input type="radio" name="imp-mode" value="editable" checked={mode === 'editable'} onChange={() => setMode('editable')} data-testid="mode-editable" />
              <strong>Editable (best effort)</strong>
              <span>Text, shapes and images become separate objects you can change.</span>
            </label>
            <label class={`sf-format${mode === 'exact' ? ' is-on' : ''}`}>
              <input type="radio" name="imp-mode" value="exact" checked={mode === 'exact'} onChange={() => setMode('exact')} data-testid="mode-exact" />
              <strong>Exact look</strong>
              <span>Each page becomes a locked picture with editable text on top.</span>
            </label>
          </div>
        </fieldset>
      )}
      {kind && kind !== 'pdf' && !busy && phase.k !== 'error' && (
        <p class="sf-hint">{kind === 'svg' ? 'Shapes, text and gradients become objects you can edit.' : 'Each slide becomes a page. Shapes, text and pictures stay editable.'}</p>
      )}

      {phase.k === 'error' && <p class="sf-msg sf-msg--err" role="alert" data-testid="import-error">{phase.text}</p>}
      {phase.k === 'error' && phase.password && (
        <label class="sf-imp__pw">
          <span>Password</span>
          <input type="password" autocomplete="off" value={password} onInput={(e) => setPassword((e.currentTarget as HTMLInputElement).value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && password) void run(); }} data-testid="import-password" />
        </label>
      )}

      {busy ? (
        <div class="sf-imp__progress" role="status" aria-live="polite" data-testid="import-progress">
          <div class="sf-imp__bar"><span style={{ width: `${Math.max(4, pct)}%` }} /></div>
          <div class="sf-imp__prow">
            <span>{phase.p.label}</span>
            <button type="button" class="sf-btn sf-btn--outline has-text" onClick={cancel} data-testid="import-cancel">Cancel</button>
          </div>
        </div>
      ) : (
        <button type="button" class="sf-btn sf-btn--primary has-text sf-wide" disabled={!file || !kind || (phase.k === 'error' && !phase.password)} onClick={() => void run()} data-testid="import-go">
          <Icon name="uploads" />{phase.k === 'error' && phase.password ? 'Open with password' : 'Import as a new design'}
        </button>
      )}
      {req.asPicture && !busy && (
        <button type="button" class="sf-btn sf-btn--ghost has-text sf-wide" onClick={() => { onClose(); req.asPicture!(); }} data-testid="import-as-picture">Add to this design as a picture instead</button>
      )}
      <p class="sf-hint sf-center">The file is opened in your browser. Nothing is uploaded.</p>
    </Modal>
  );
}

function SummaryDialog({ r, onClose }: { r: ImportResult; onClose: () => void }) {
  return (
    <Modal title="What changed in the import" onClose={onClose} testid="import-summary">
      <p>{summaryText(r)}.</p>
      {r.fonts.length > 0 && (
        <>
          <h3 class="sf-imp__h">Fonts</h3>
          <ul class="sf-imp__list">{r.fonts.map((f) => <li>{f.from} → {f.to}</li>)}</ul>
        </>
      )}
      {r.notes.length > 0 && (
        <>
          <h3 class="sf-imp__h">Simplified</h3>
          <ul class="sf-imp__list">{r.notes.map((n) => <li>{n}</li>)}</ul>
        </>
      )}
      <button type="button" class="sf-btn sf-btn--primary has-text sf-wide" onClick={onClose}>OK</button>
    </Modal>
  );
}

function storageText(e: unknown): string {
  const m = e instanceof Error ? e.message : String(e);
  if (/quota/i.test(m)) return 'There is not enough storage space in this browser to keep the imported design.';
  return 'Something went wrong while importing this file. ' + m;
}
