/** Animate panel: per-element enter / emphasis / exit, page styles, page duration and transitions. */
import type { AnimSpec, Obj } from '@art/schema';
import { EASING_IDS, PAGE_STYLES, PRESET_BY_ID, TRANSITIONS, DEFAULT_PAGE_MS, presetsFor, stylePatches, type AnimKind } from '@art/media/anim';
import { doc, exec, page, pageId, selected } from '../state/store';
import { animTab, closeMedia, openMedia } from './state';
import { MIcon, pv } from './icons';

type Part = 'enter' | 'emphasis' | 'exit';
const PART_LABEL: Record<Part, string> = { enter: 'Enter', emphasis: 'Emphasis (while visible)', exit: 'Exit' };
const presetMs = (id: string) => PRESET_BY_ID[id]?.ms ?? 600;

function Range({ label, value, min, max, step, unit, onInput, testid }: { label: string; value: number; min: number; max: number; step: number; unit: string; onInput: (v: number) => void; testid?: string }) {
  return (
    <label class="sfm-range">
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} style={pv(value, min, max)} onInput={(e) => onInput(Number((e.currentTarget as HTMLInputElement).value))} data-testid={testid} />
      <output>{unit === 's' ? (value / 1000).toFixed(1) : value}{unit}</output>
    </label>
  );
}

function PartEditor({ objs, part }: { objs: Obj[]; part: Part }) {
  const first = objs[0]!;
  const spec = first.anim?.[part] as (AnimSpec['enter'] & AnimSpec['emphasis']) | undefined;
  const kind: AnimKind = part;
  const list = presetsFor(kind);
  const set = (patch: Partial<NonNullable<typeof spec>> | null) => {
    const patches = objs.map((o) => {
      const cur = { ...(o.anim ?? {}) } as AnimSpec;
      if (patch === null) delete cur[part];
      else (cur as any)[part] = { ...(cur[part] ?? { type: patch.type!, ms: presetMs(patch.type!) }), ...patch };
      const empty = !cur.enter && !cur.exit && !cur.emphasis;
      return { id: o.id, patch: { anim: empty ? undefined : cur } as Partial<Obj> };
    });
    exec(patches.length === 1 ? { type: 'obj.update', pageId: pageId.value, id: patches[0]!.id, patch: patches[0]!.patch } : { type: 'obj.updateMany', pageId: pageId.value, patches });
  };
  return (
    <section class="sfm-sec">
      <h3>{PART_LABEL[part]}</h3>
      <div class="sfm-chips" role="radiogroup" aria-label={PART_LABEL[part]}>
        <button type="button" role="radio" aria-checked={!spec} class={`sfm-chip${!spec ? ' is-on' : ''}`} onClick={() => set(null)}>None</button>
        {list.map((p) => (
          <button type="button" role="radio" aria-checked={spec?.type === p.id} class={`sfm-chip${spec?.type === p.id ? ' is-on' : ''}`} data-testid={`anim-${part}-${p.id}`}
            onClick={() => set({ type: p.id, ms: presetMs(p.id), ...(part === 'emphasis' ? { loop: true } : {}) })}>
            <span class={`sfm-demo sfm-demo--${p.id}`} aria-hidden="true" />{p.name}
          </button>
        ))}
      </div>
      {spec && (
        <div class="sfm-params">
          <Range label={part === 'emphasis' ? 'Speed (one cycle)' : 'Duration'} value={spec.ms} min={200} max={part === 'emphasis' ? 6000 : 4000} step={50} unit="s" onInput={(ms) => set({ ms })} />
          {part !== 'emphasis' && <Range label={part === 'exit' ? 'Ends before page end' : 'Delay'} value={spec.delayMs ?? 0} min={0} max={5000} step={50} unit="s" onInput={(delayMs) => set({ delayMs })} />}
          {part !== 'emphasis' && (
            <label class="sfm-select"><span>Easing</span>
              <select value={spec.easing ?? ''} onChange={(e) => set({ easing: (e.currentTarget as HTMLSelectElement).value || undefined })}>
                <option value="">Preset default</option>
                {EASING_IDS.map((x) => <option value={x}>{x}</option>)}
              </select>
            </label>
          )}
          {part === 'emphasis' && (
            <label class="sfm-check"><input type="checkbox" checked={spec.loop !== false} onChange={(e) => set({ loop: (e.currentTarget as HTMLInputElement).checked })} /> Repeat until the page ends</label>
          )}
        </div>
      )}
    </section>
  );
}

function PageEditor() {
  const p = page.value;
  const d = doc.value;
  if (!p || !d) return null;
  const idx = d.pages.findIndex((x) => x.id === p.id);
  const ms = p.durationMs ?? DEFAULT_PAGE_MS;
  const tr = p.transition ?? { type: 'none', ms: 600 };
  const upd = (patch: Record<string, unknown>) => exec({ type: 'page.update', pageId: p.id, patch });
  const applyStyle = (id: string) => {
    const patches = stylePatches(p, d.size, id, presetMs).map((x) => ({ id: x.id, patch: { anim: x.anim } as Partial<Obj> }));
    if (patches.length) exec({ type: 'obj.updateMany', pageId: p.id, patches });
  };
  const trToAll = () => exec({ type: 'batch', label: 'transition to all pages', cmds: d.pages.slice(1).map((x) => ({ type: 'page.update', pageId: x.id, patch: { transition: tr.type === 'none' ? undefined : tr } })) });
  return (
    <>
      <section class="sfm-sec">
        <h3>Animate the whole page</h3>
        <p class="sfm-hint">One click sets animations on every element of this page, top to bottom.</p>
        <div class="sfm-styles">
          {PAGE_STYLES.map((s) => (
            <button type="button" class="sfm-style" onClick={() => applyStyle(s.id)} data-testid={`style-${s.id}`}>
              <span class={`sfm-demo sfm-demo--${s.head || 'none'}`} aria-hidden="true" /><span>{s.name}</span>
            </button>
          ))}
        </div>
      </section>
      <section class="sfm-sec">
        <h3>Page {idx + 1} timing</h3>
        <Range label="Page duration" value={ms} min={500} max={30000} step={100} unit="s" onInput={(v) => upd({ durationMs: v })} testid="page-duration" />
        <button type="button" class="sfm-link" onClick={() => exec({ type: 'batch', label: 'duration to all pages', cmds: d.pages.map((x) => ({ type: 'page.update', pageId: x.id, patch: { durationMs: ms } })) })}>Use this duration for all pages</button>
      </section>
      <section class="sfm-sec">
        <h3>Transition into this page</h3>
        {idx === 0 && <p class="sfm-hint">The first page has no transition; pick one on page 2 and later.</p>}
        <div class="sfm-chips">
          {TRANSITIONS.map((x) => (
            <button type="button" disabled={idx === 0} class={`sfm-chip${tr.type === x.id ? ' is-on' : ''}`} onClick={() => upd({ transition: x.id === 'none' ? undefined : { type: x.id, ms: tr.ms || 600 } })} data-testid={`tr-${x.id}`}>{x.name}</button>
          ))}
        </div>
        {tr.type !== 'none' && idx > 0 && <Range label="Transition length" value={tr.ms} min={200} max={2000} step={50} unit="s" onInput={(v) => upd({ transition: { type: tr.type, ms: v } })} />}
        {d.pages.length > 1 && <button type="button" class="sfm-link" onClick={trToAll}>Use this transition between all pages</button>}
      </section>
    </>
  );
}

export function AnimatePanel() {
  const objs = selected.value.filter((o) => !o.locked);
  const tab = objs.length ? animTab.value : 'page';
  return (
    <aside class="sfm-sheet" aria-label="Animate" data-testid="animate-panel">
      <header class="sfm-sheet__head">
        <h2><MIcon name="animate" /> Animate</h2>
        <button type="button" class="sfm-x" aria-label="Close" onClick={closeMedia}><MIcon name="close" /></button>
      </header>
      <div class="sfm-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'object'} disabled={!objs.length} class={tab === 'object' ? 'is-on' : ''} onClick={() => (animTab.value = 'object')}>
          {objs.length > 1 ? `${objs.length} elements` : 'Element'}
        </button>
        <button type="button" role="tab" aria-selected={tab === 'page'} class={tab === 'page' ? 'is-on' : ''} onClick={() => (animTab.value = 'page')} data-testid="anim-tab-page">Page</button>
      </div>
      <div class="sfm-sheet__body">
        {tab === 'object' && objs.length > 0 ? (['enter', 'emphasis', 'exit'] as Part[]).map((p) => <PartEditor key={p + objs.map((o) => o.id).join()} objs={objs} part={p} />) : <PageEditor />}
      </div>
      <footer class="sfm-sheet__foot">
        <button type="button" class="sfm-btn sfm-btn--soft" onClick={() => openMedia('preview')} data-testid="anim-preview"><MIcon name="play" /> Preview</button>
        <button type="button" class="sfm-btn sfm-btn--primary" onClick={() => openMedia('video')} data-testid="anim-export"><MIcon name="video" /> MP4 / GIF</button>
      </footer>
    </aside>
  );
}
