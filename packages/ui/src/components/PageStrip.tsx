import { useEffect, useRef, useState } from 'preact/hooks';
import type { Page } from '@art/schema';
import { dialog, doc, engine, isMobile, pageId, ready, viewport } from '../state/store';
import { NotesBody, notesOf } from './PagesDialog';
import { num, t } from '../i18n';
import { addPage, duplicatePage, movePage, removePage, zoomBy, zoomTo } from '../lib/actions';
import { Btn, Pop } from './ui';
import { Icon } from './Icon';
import { fillCss } from '../lib/color';
import { MOD } from './TopBar';

const thumbs = new Map<string, { at: number; url: string }>();

export function Thumb({ p, w, h, version }: { p: Page; w: number; h: number; version: number }) {
  const [url, setUrl] = useState(thumbs.get(p.id)?.url ?? '');
  useEffect(() => {
    const e = engine.value;
    if (!e || !ready.value) return;
    const cached = thumbs.get(p.id);
    if (cached && cached.at === version) { setUrl(cached.url); return; }
    let alive = true;
    const tm = setTimeout(async () => {
      try {
        const c = await e.renderPage(p.id, { scale: Math.min(1, 160 / Math.max(w, h)) });
        const u = c.toDataURL('image/png');
        thumbs.set(p.id, { at: version, url: u });
        if (alive) setUrl(u);
      } catch { /* engine busy */ }
    }, 350);
    return () => { alive = false; clearTimeout(tm); };
  }, [p, version, ready.value]);
  return url ? <img src={url} alt="" draggable={false} /> : <span class="sf-thumb__ph" style={{ background: fillCss(p.bg) }} />;
}

export function PageStrip() {
  const d = doc.value;
  const [drag, setDrag] = useState<string | null>(null);
  const ver = useRef(new Map<string, number>());
  const prev = useRef(new Map<string, Page>());
  if (!d) return <div class="sf-strip" />;
  // bump a per-page version when its content object identity changes
  for (const p of d.pages) {
    if (prev.current.get(p.id) !== p) {
      const before = prev.current.get(p.id);
      if (!before || JSON.stringify(before) !== JSON.stringify(p)) ver.current.set(p.id, (ver.current.get(p.id) ?? 0) + 1);
      prev.current.set(p.id, p);
    }
  }
  const ar = d.size.w / d.size.h;
  const th = 34, tw = Math.max(24, Math.min(84, th * ar));
  const active = pageId.value;
  const idx = d.pages.findIndex((p) => p.id === active);
  return (
    <div class="sf-strip" role="region" aria-label={t('pages.title')}>
      <div class="sf-strip__pages" role="list">
        {d.pages.map((p, i) => (
          <div
            role="listitem"
            class={`sf-thumb${p.id === active ? ' is-active' : ''}${drag === p.id ? ' is-drag' : ''}`}
            draggable
            onDragStart={(e) => { setDrag(p.id); e.dataTransfer?.setData('text/plain', p.id); }}
            onDragEnd={() => setDrag(null)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); if (drag && drag !== p.id) movePage(drag, i); setDrag(null); }}
          >
            <button type="button" class="sf-thumb__btn" style={{ width: `${tw}px`, height: `${th}px` }} aria-label={t('pages.of', { n: i + 1, m: d.pages.length })} aria-current={p.id === active ? 'page' : undefined} onClick={() => engine.value?.setActivePage(p.id)}>
              <Thumb p={p} w={d.size.w} h={d.size.h} version={ver.current.get(p.id) ?? 0} />
            </button>
            <span class="sf-thumb__n">{num(i + 1)}</span>
          </div>
        ))}
        <Btn icon="plus" label={t('pages.add')} variant="outline" class="sf-strip__add" onClick={addPage} data-testid="add-page" tipBelow={false} />
      </div>
      <div class="sf-strip__actions">
        <Btn icon="chevron-left" label={t('pages.left')} disabled={idx <= 0} onClick={() => movePage(active, idx - 1)} tipBelow={false} />
        <Btn icon="chevron-right" label={t('pages.right')} disabled={idx >= d.pages.length - 1} onClick={() => movePage(active, idx + 1)} tipBelow={false} />
        <Btn icon="copy" label={t('pages.dup')} onClick={() => duplicatePage()} tipBelow={false} />
        <Btn icon="trash" label={t('pages.del')} disabled={d.pages.length < 2} onClick={() => removePage()} tipBelow={false} />
        <Btn icon="grid-view" label={t('pages.grid')} onClick={() => (dialog.value = 'pages')} tipBelow={false} data-testid="pages-grid-btn" />
        <Pop id="notes" width={320} trigger={(open, toggle) => <Btn icon="notes" label={t('notes.title')} active={open || !!notesOf(d.pages[idx])} onClick={toggle} tipBelow={false} data-testid="notes-btn" />}>{() => <NotesBody />}</Pop>
      </div>
      <span class="sf-strip__grow" />
      <Zoom />
    </div>
  );
}

const STEPS = [0.1, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4];

export function Zoom() {
  const z = viewport.value.zoom;
  return (
    <div class="sf-zoom" role="group" aria-label={t('zoom.label')}>
      <Btn icon="zoom-out" label={t('zoom.out')} kbd="−" onClick={() => zoomBy(1 / 1.25)} tipBelow={false} />
      <Pop
        id="zoom"
        width={160}
        align="end"
        trigger={(open, toggle) => (
          <button type="button" class={`sf-zoom__val${open ? ' is-active' : ''}`} onClick={toggle} aria-label={t('zoom.label')} data-testid="zoom-value">{num(Math.round(z * 100))}%</button>
        )}
      >
        {() => (
          <div class="sf-menu">
            <button type="button" class="sf-menu__item" onClick={() => engine.value?.zoomToFit()}><Icon name="fit" />{t('zoom.fit')}<kbd>{MOD}0</kbd></button>
            {STEPS.map((s) => <button type="button" class="sf-menu__item" onClick={() => zoomTo(s)}>{num(s * 100)}%</button>)}
          </div>
        )}
      </Pop>
      <Btn icon="zoom-in" label={t('zoom.in')} kbd="+" onClick={() => zoomBy(1.25)} tipBelow={false} />
      <Btn icon="fit" label={t('zoom.fit')} kbd={`${MOD}0`} onClick={() => engine.value?.zoomToFit()} tipBelow={false} />
    </div>
  );
}

/** Mobile: compact page switcher floating at the bottom of the canvas. */
export function MobilePages() {
  const d = doc.value;
  if (!d || !isMobile.value) return null;
  const i = d.pages.findIndex((p) => p.id === pageId.value);
  const go = (k: number) => { const p = d.pages[k]; if (p) engine.value?.setActivePage(p.id); };
  return (
    <div class="sf-mpages" role="group" aria-label={t('pages.title')}>
      <button type="button" aria-label={t('pages.left')} disabled={i <= 0} onClick={() => go(i - 1)}><Icon name="chevron-left" size={18} /></button>
      <span>{t('pages.of', { n: i + 1, m: d.pages.length })}</span>
      <button type="button" aria-label={t('pages.right')} disabled={i >= d.pages.length - 1} onClick={() => go(i + 1)}><Icon name="chevron-right" size={18} /></button>
      <button type="button" aria-label={t('pages.add')} onClick={addPage}><Icon name="plus" size={18} /></button>
    </div>
  );
}
