/**
 * WP25 — "Graphics" library in the Elements panel (lazy chunk): 500+ code-built vector elements in 11 groups with
 * search, plus extra photo-frame masks. Click adds the element centred; drag drops it onto the page.
 */
import { useMemo, useState } from 'preact/hooks';
import { add, centeredBox } from '../../lib/actions';
import { placeholder } from '../../lib/frames';
import { dragEnd, dragStart } from '../../lib/dnd';
import { single, update } from '../../state/store';
import { appKind } from '../../lib/app';
import { VGrid } from '../../components/ui';
import { LIB_CATS, extraFrames, library, searchLibrary, type LibCat, type LibEl, type ExtraFrame } from './catalog';
import { libObj } from './toObj';
export { libObj };

export const addLib = (el: LibEl) => add(libObj(el, centeredBox(el.w / el.h, el.cat === 'patterns' ? 0.7 : el.cat === 'lines' ? 0.8 : 0.45)));

/** Static SVG preview of an element (slots shown as soft grey). */
export function LibPreview({ el }: { el: LibEl }) {
  const pad = Math.max(el.w, el.h) * 0.04;
  return (
    <svg viewBox={`${-pad} ${-pad} ${el.w + pad * 2} ${el.h + pad * 2}`} aria-hidden="true">
      {el.parts.map((p) => <path d={p.d} fill={p.c ?? 'none'} stroke={p.s} stroke-width={p.sw} stroke-linecap={p.cap ?? 'round'} stroke-linejoin="round" stroke-dasharray={p.dash?.join(' ')} opacity={p.o} />)}
      {(el.slots ?? []).map((s) => s.mask
        ? <path d={s.mask} transform={`translate(${s.x} ${s.y}) scale(${s.w} ${s.h})`} fill="#cbd5e1" />
        : <rect x={s.x} y={s.y} width={s.w} height={s.h} rx={s.radius ?? 0} fill="#cbd5e1" />)}
      {(el.over ?? []).map((p) => <path d={p.d} fill={p.c ?? 'none'} opacity={p.o} />)}
    </svg>
  );
}

function LibCell({ el }: { el: LibEl }) {
  return (
    <button type="button" class="sf-stickercell sf-libcell" style={{ width: '100%', height: '100%', padding: '8px' }} aria-label={el.name} data-tip={el.name} data-lib={el.id} onClick={() => addLib(el)}
      draggable onDragStart={(e) => dragStart(e as DragEvent, { kind: 'el', run: () => addLib(el) })} onDragEnd={dragEnd}>
      <LibPreview el={el} />
    </button>
  );
}

/** Graphics browser. `compact` = the "All" overview (a single row of results, no group chips). */
export default function LibrarySection({ q, compact, onMore }: { q: string; compact?: boolean; onMore?: () => void }) {
  const [cat, setCat] = useState<LibCat | ''>('');
  const items = useMemo(() => (q.trim() ? searchLibrary(q, cat || undefined) : cat ? library().filter((e) => e.cat === cat) : library()), [q, cat]);
  if (compact) {
    if (!items.length) return null;
    return (
      <section class="sf-sec" data-testid="el-graphics">
        <div class="sf-sec__head"><h3 class="sf-sec__title">Graphics</h3>{onMore && <button type="button" class="sf-link" onClick={onMore}>See all</button>}</div>
        <div class="sf-stickergrid">{items.slice(0, 6).map((el) => <LibCell el={el} />)}</div>
      </section>
    );
  }
  return (
    <section class="sf-sec" data-testid="el-graphics">
      <div class="sf-chips" role="tablist" aria-label="Graphics groups">
        <button type="button" role="tab" aria-selected={!cat} class={`sf-chip${!cat ? ' is-on' : ''}`} onClick={() => setCat('')}>All graphics</button>
        {LIB_CATS.map((c) => <button type="button" role="tab" aria-selected={cat === c.id} class={`sf-chip${cat === c.id ? ' is-on' : ''}`} onClick={() => setCat(c.id)} data-libcat={c.id}>{c.name}</button>)}
      </div>
      {!items.length && <p class="sf-empty">No graphics match. Try “arrow”, “badge”, “frame” or “blob”.</p>}
      <div style={{ height: '62vh', display: 'flex', flexDirection: 'column' }}>
        <VGrid class="sf-libgrid" label="Graphics" items={items} minCell={86} gap={8} keyOf={(e) => e.id} render={(el) => <LibCell el={el} />} />
      </div>
    </section>
  );
}

/** Extra photo-frame masks (unit-space paths) for the Frames section. */
export function ExtraFrameCells({ q }: { q: string }) {
  const ql = q.trim().toLowerCase();
  const list = extraFrames().filter((x) => !ql || x.name.toLowerCase().includes(ql) || 'frame photo mask shape'.includes(ql));
  const img = single.value?.type === 'image' ? single.value : null;
  const use = (x: ExtraFrame) => {
    if (img && !appKind(img, 'frame')) { update(img.id, { mask: { d: x.d } }); return; }
    const ph = placeholder(centeredBox(1, 0.5), 'rect');
    ph.mask = { d: x.d };
    ph.name = `Frame: ${x.name}`;
    add(ph);
  };
  return (
    <>
      {list.map((x) => (
        <button type="button" class="sf-shapecell" aria-label={`${x.name} frame`} data-tip={`${x.name} frame`} data-xframe={x.id} onClick={() => use(x)}
          draggable onDragStart={(e) => dragStart(e as DragEvent, { kind: 'el', run: () => use(x) })} onDragEnd={dragEnd}>
          <svg viewBox="-0.1 -0.1 1.2 1.2" width="28" height="28" aria-hidden="true"><path d={x.d} fill="#c7cbe0" stroke="#4f46e5" stroke-width="0.06" /></svg>
        </button>
      ))}
    </>
  );
}
