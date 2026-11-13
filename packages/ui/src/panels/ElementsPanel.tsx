import { useEffect, useMemo, useState } from 'preact/hooks';
import type { IconData } from '@art/schema';
import { iconCategories, loadIcon, searchIcons, type IconCategory } from '../lib/content';
import { add, addChart, addFrame, addGrid, addIcon, addQr, addTable, centeredBox } from '../lib/actions';
import { t, type Key } from '../i18n';
import { Section, SearchBox, VGrid } from '../components/ui';
import { FrameGlyph } from '../components/ContextToolbar';
import { ElCells } from '../components/ElCells';
import { elCat, single, update } from '../state/store';
import { recentIcons } from '../lib/recents';
import { LINES, SHAPES, type ElItem } from '../lib/elements';
import { FRAME_IDS, GRIDS, imageInto } from '../lib/frames';
import { stickerObj, stickers, type Sticker } from '../lib/stickers';
import { loadPhotos, photoAsset, photoThumb, searchPhotos, type Photo } from '../lib/photos';
import { dragEnd, dragStart, dropAsset } from '../lib/dnd';
import { appKind, type ChartType } from '../lib/app';
import { addImage } from '../lib/actions';
import { doc, exec, pageId } from '../state/store';

export type ElCat = 'all' | 'graphics' | 'shapes' | 'lines' | 'frames' | 'grids' | 'stickers' | 'icons' | 'emoji' | 'photos' | 'charts' | 'tables';
const CATS: { id: ElCat; l: Key }[] = [
  { id: 'all', l: 'el.allCategories' }, { id: 'shapes', l: 'el.shapes' }, { id: 'lines', l: 'el.lines' }, { id: 'frames', l: 'el.frames' },
  { id: 'grids', l: 'el.grids' }, { id: 'stickers', l: 'el.stickers' }, { id: 'photos', l: 'el.photos' }, { id: 'icons', l: 'el.icons' },
  { id: 'emoji', l: 'el.emoji' }, { id: 'charts', l: 'el.charts' }, { id: 'tables', l: 'el.tables' },
];

const iconCache = new Map<string, IconData | null>();

function IconCell({ r }: { r: string }) {
  const [d, setD] = useState<IconData | null | undefined>(iconCache.get(r));
  useEffect(() => {
    if (iconCache.has(r)) { setD(iconCache.get(r)); return; }
    let alive = true;
    loadIcon(r).then((x) => { iconCache.set(r, x); if (alive) setD(x); }, () => { iconCache.set(r, null); if (alive) setD(null); });
    return () => { alive = false; };
  }, [r]);
  const name = r.split(':')[1]?.replace(/-/g, ' ') ?? r;
  return (
    <button type="button" class="sf-iconcell" aria-label={name} data-tip={name} onClick={() => addIcon(r)} data-testid="icon-item"
      draggable onDragStart={(e) => dragStart(e as DragEvent, { kind: 'el', run: () => addIcon(r) })} onDragEnd={dragEnd}>
      {d ? (
        <svg viewBox={`0 0 ${d.w} ${d.h}`} width="28" height="28" aria-hidden="true" {...(d.mode === 'stroke' ? { fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' } : { fill: 'currentColor' })} dangerouslySetInnerHTML={{ __html: d.body }} />
      ) : <span class="sf-iconcell__ph" />}
    </button>
  );
}

function StickerCell({ s }: { s: Sticker }) {
  const run = () => add(stickerObj(s, centeredBox(s.w / s.h, 0.4)));
  return (
    <button type="button" class="sf-stickercell" aria-label={s.name} data-tip={s.name} onClick={run} data-sticker={s.id}
      draggable onDragStart={(e) => dragStart(e as DragEvent, { kind: 'el', run })} onDragEnd={dragEnd}>
      <svg viewBox={`0 0 ${s.w} ${s.h}`} aria-hidden="true">{s.parts.map((p) => <path d={p.d} fill={p.c} opacity={p.o} />)}</svg>
    </button>
  );
}

/** Click a photo: fills the selected frame / replaces a selected photo-in-frame, else adds it. Drag: drop into frames. */
export function usePhoto(ph: Photo) {
  const a = photoAsset(ph);
  const s = single.value;
  const d = doc.value;
  if (s && d && appKind(s, 'frame')) {
    const img = imageInto(s, a);
    exec({ type: 'batch', label: 'fill frame', cmds: [...(d.assets[a.id] ? [] : [{ type: 'asset.add' as const, asset: a }]), { type: 'obj.remove', pageId: pageId.value, ids: [s.id] }, { type: 'obj.add', pageId: pageId.value, obj: img, index: d.pages.find((p) => p.id === pageId.value)!.objects.findIndex((o) => o.id === s.id) }] });
    return;
  }
  addImage(a);
}

function PhotoGrid({ q, limit }: { q: string; limit?: number }) {
  const [list, setList] = useState<Photo[] | null>(null);
  useEffect(() => { loadPhotos().then(setList, () => setList([])); }, []);
  const items = useMemo(() => (list ? searchPhotos(list, q) : []), [list, q]);
  if (!list) return <p class="sf-hint">{t('panel.loading')}</p>;
  if (!items.length) return <p class="sf-empty">{t('panel.empty')}</p>;
  const cell = (ph: Photo) => (
    <button type="button" class="sf-upcell sf-photocell" aria-label={ph.title} onClick={() => usePhoto(ph)} data-photo={ph.id}
      draggable onDragStart={(e) => dragStart(e as DragEvent, { kind: 'asset', asset: photoAsset(ph) })} onDragEnd={dragEnd}>
      <img src={photoThumb(ph)} alt="" loading="lazy" decoding="async" />
    </button>
  );
  if (limit) return <div class="sf-photorow">{items.slice(0, limit).map(cell)}</div>;
  return <VGrid class="sf-upgrid sf-photogrid" label={t('el.photos')} items={items} minCell={92} gap={6} keyOf={(p) => p.id} render={cell} />;
}

const GRID_IDS = Object.keys(GRIDS);
function GridGlyph({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      {GRIDS[id]!.map(([x, y, w, h]) => <rect x={4 + x * 40 + 1} y={4 + y * 40 + 1} width={w * 40 - 2} height={h * 40 - 2} rx="1.5" fill="currentColor" opacity=".55" />)}
    </svg>
  );
}

const CHARTS: { v: ChartType; l: Key; svg: string }[] = [
  { v: 'bar', l: 'chart.bar', svg: '<path d="M8 40V24h7v16zM20 40V12h7v28zM32 40V20h7v20z" fill="currentColor"/><path d="M5 42h38" stroke="currentColor" stroke-width="2"/>' },
  { v: 'hbar', l: 'chart.hbar', svg: '<path d="M8 8h22v7H8zM8 20h32v7H8zM8 32h14v7H8z" fill="currentColor"/>' },
  { v: 'line', l: 'chart.line', svg: '<path d="M6 36l10-12 9 6 15-18" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
  { v: 'area', l: 'chart.area', svg: '<path d="M6 36l10-12 9 6 15-18v30H6z" fill="currentColor" opacity=".5"/>' },
  { v: 'pie', l: 'chart.pie', svg: '<path d="M24 6v18h18A18 18 0 1 1 24 6z" fill="currentColor"/><path d="M28 4a18 18 0 0 1 16 16H28z" fill="currentColor" opacity=".5"/>' },
  { v: 'donut', l: 'chart.donut', svg: '<circle cx="24" cy="24" r="14" stroke="currentColor" stroke-width="8" fill="none" stroke-dasharray="60 30"/>' },
];
export const CHART_ITEMS: ElItem[] = CHARTS.map((c) => ({ id: 'chart-' + c.v, l: c.l, svg: c.svg, run: () => addChart(c.v), tags: 'chart graph data ' + c.v }));
const TABLE_ITEMS: ElItem[] = [[2, 2], [3, 3], [4, 3], [5, 4]].map(([r, c]) => ({
  id: `table-${r}x${c}`, l: 'tools.table' as Key, run: () => addTable(r!, c!), tags: 'table grid rows columns',
  svg: `<rect x="5" y="9" width="38" height="30" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="5" y="9" width="38" height="${30 / r!}" fill="currentColor" opacity=".5"/>` +
    Array.from({ length: r! - 1 }, (_, i) => `<path d="M5 ${9 + (30 / r!) * (i + 1)}h38" stroke="currentColor" stroke-width="1.5"/>`).join('') +
    Array.from({ length: c! - 1 }, (_, i) => `<path d="M${5 + (38 / c!) * (i + 1)} 9v30" stroke="currentColor" stroke-width="1.5"/>`).join(''),
}));

export default function ElementsPanel() {
  const [q, setQ] = useState('');
  const [cats, setCats] = useState<IconCategory[]>([]);
  const [iconCat, setIconCat] = useState<string>('');
  const [icons, setIcons] = useState<string[] | null>(null);
  const [qr, setQr] = useState('https://');
  const cat = elCat.value;
  const setCat = (c: ElCat) => { elCat.value = c as typeof elCat.value; if (c === 'emoji') setIconCat('emoji'); else if (c === 'icons' && iconCat === 'emoji') setIconCat(''); };
  useEffect(() => { iconCategories().then(setCats); }, []);
  // WP25: graphics library + extra frame masks live in their own lazy chunk
  const [lib, setLib] = useState<typeof import('./library/LibrarySection') | null>(null);
  useEffect(() => { if (!lib && (cat === 'all' || (cat as ElCat) === 'graphics' || cat === 'frames')) import('./library/LibrarySection').then((m) => setLib(() => m)); }, [cat]);
  const effIconCat = cat === 'emoji' ? 'emoji' : iconCat;
  const wantIcons = cat === 'all' || cat === 'icons' || cat === 'emoji';
  useEffect(() => {
    if (!wantIcons) return;
    let alive = true;
    const tm = setTimeout(() => searchIcons(q, { category: effIconCat || undefined, limit: 600 }).then((r) => alive && setIcons(r)), q ? 180 : 0);
    return () => { alive = false; clearTimeout(tm); };
  }, [q, effIconCat, wantIcons]);
  const ql = q.trim().toLowerCase();
  const match = (it: ElItem) => !ql || t(it.l).toLowerCase().includes(ql) || it.id.includes(ql) || (it.tags ?? '').includes(ql);
  const shapes = SHAPES.filter(match), lines = LINES.filter(match), charts = CHART_ITEMS.filter(match), tables = TABLE_ITEMS.filter(match);
  const sts = stickers().filter((s) => !ql || s.name.toLowerCase().includes(ql) || s.tags.includes(ql));
  const frames = FRAME_IDS.filter((f) => !ql || f.includes(ql) || 'frame photo placeholder'.includes(ql));
  const grids = !ql || 'grid collage photo layout'.includes(ql) ? GRID_IDS : [];
  const all = cat === 'all';
  const more = (c: ElCat) => <button type="button" class="sf-link" onClick={() => setCat(c)}>{t('el.seeAll')}</button>;
  const img = single.value?.type === 'image' ? single.value : null;
  const show = (c: ElCat) => all || cat === c;
  return (
    <div class="sf-pn sf-pn--scroll" data-testid="elements-panel">
      <SearchBox value={q} onInput={setQ} placeholder={t('el.search')} />
      <div class="sf-chips" role="tablist">
        {CATS.map((c, i) => [
          <button type="button" role="tab" aria-selected={cat === c.id} class={`sf-chip${cat === c.id ? ' is-on' : ''}`} onClick={() => setCat(c.id)} data-elcat={c.id}>{t(c.l)}</button>,
          i === 0 && <button type="button" role="tab" aria-selected={(cat as ElCat) === 'graphics'} class={`sf-chip${(cat as ElCat) === 'graphics' ? ' is-on' : ''}`} onClick={() => setCat('graphics')} data-elcat="graphics">Graphics</button>,
        ])}
      </div>
      {(cat as ElCat) === 'graphics' && (lib ? <lib.default q={q} /> : <p class="sf-hint">{t('panel.loading')}</p>)}
      {all && lib && <lib.default q={q} compact onMore={() => setCat('graphics')} />}
      {show('shapes') && shapes.length > 0 && <Section title={t('el.shapes')} action={all ? more('shapes') : undefined}><ElCells items={all ? shapes.slice(0, 8) : shapes} /></Section>}
      {show('lines') && lines.length > 0 && <Section title={t('el.lines')} action={all ? more('lines') : undefined}><ElCells items={all ? lines.slice(0, 4) : lines} /></Section>}
      {show('frames') && frames.length > 0 && (
        <Section title={t('el.frames')} action={all ? more('frames') : undefined}>
          <div class="sf-shapegrid" data-testid="el-frames">
            {(all ? frames.slice(0, 8) : frames).map((f) => (
              <button type="button" class="sf-shapecell" aria-label={t('el.frameOf', { f })} data-tip={t('el.frameOf', { f })} data-frame={f}
                onClick={() => (img && !appKind(img, 'frame') ? update(img.id, { mask: f === 'rect' ? undefined : { frame: f } }) : addFrame(f))}
                draggable onDragStart={(e) => dragStart(e as DragEvent, { kind: 'el', run: () => addFrame(f) })} onDragEnd={dragEnd}>
                <FrameGlyph f={f === 'rect' ? 'none' : f} />
              </button>
            ))}
            {!all && lib && <lib.ExtraFrameCells q={q} />}
          </div>
          <p class="sf-hint">{img && !appKind(img, 'frame') ? t('el.frameHint') : t('el.frameDrop')}</p>
        </Section>
      )}
      {show('grids') && grids.length > 0 && (
        <Section title={t('el.grids')} action={all ? more('grids') : undefined}>
          <div class="sf-shapegrid" data-testid="el-grids">
            {(all ? grids.slice(0, 4) : grids).map((g) => (
              <button type="button" class="sf-shapecell" aria-label={t('el.gridOf', { g })} data-tip={t('el.gridOf', { g })} onClick={() => addGrid(g)} data-grid={g}><GridGlyph id={g} /></button>
            ))}
          </div>
        </Section>
      )}
      {show('stickers') && sts.length > 0 && (
        <Section title={t('el.stickers')} action={all ? more('stickers') : undefined}>
          <div class="sf-stickergrid">{(all ? sts.slice(0, 6) : sts).map((s) => <StickerCell s={s} />)}</div>
        </Section>
      )}
      {show('photos') && <Section title={t('el.photos')} action={all ? more('photos') : undefined}>{all ? <PhotoGrid q={q} limit={6} /> : <PhotoGrid q={q} />}<p class="sf-hint">{t('el.photosNote')}</p></Section>}
      {show('charts') && charts.length > 0 && <Section title={t('el.charts')}><ElCells items={charts} /></Section>}
      {show('tables') && tables.length > 0 && <Section title={t('el.tables')}><ElCells items={tables} /></Section>}
      {wantIcons && !ql && !effIconCat && recentIcons.value.length > 0 && cat !== 'emoji' && (
        <Section title={t('el.recentIcons')}>
          <div class="sf-recenticons" data-testid="recent-icons">{recentIcons.value.slice(0, 12).map((r) => <IconCell r={r} />)}</div>
        </Section>
      )}
      {wantIcons && (
        <Section title={cat === 'emoji' ? t('el.emoji') : t('el.icons')}>
          {cat === 'icons' && (
            <div class="sf-chips">
              <button type="button" class={`sf-chip${!iconCat ? ' is-on' : ''}`} onClick={() => setIconCat('')}>{t('el.allCategories')}</button>
              {cats.map((c) => <button type="button" class={`sf-chip${iconCat === c.id ? ' is-on' : ''}`} onClick={() => setIconCat(c.id)}>{c.name.en}</button>)}
            </div>
          )}
          {icons && !icons.length && <p class="sf-empty">{t('panel.empty')}</p>}
          <VGrid class="sf-icongrid" label={t('el.icons')} items={all ? (icons ?? []).slice(0, 48) : icons ?? []} minCell={52} gap={6} keyOf={(r) => r} render={(r) => <IconCell r={r} />} />
        </Section>
      )}
      {all && !ql && (
        <Section title={t('el.qr')}>
          <form class="sf-qrform" onSubmit={(e) => { e.preventDefault(); if (qr.trim()) addQr(qr.trim()); }}>
            <input value={qr} aria-label={t('el.qrPlaceholder')} placeholder={t('el.qrPlaceholder')} onInput={(e) => setQr((e.currentTarget as HTMLInputElement).value)} />
            <button type="submit" class="sf-btn sf-btn--soft has-text">{t('el.qrAdd')}</button>
          </form>
        </Section>
      )}
    </div>
  );
}

export { dropAsset };
