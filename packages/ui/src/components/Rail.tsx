import type { ComponentType } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { isMobile, panel, popover, sheetSnap, type PanelId } from '../state/store';
import { t, type Key } from '../i18n';
import { Icon } from './Icon';
import { capture, reducedMotion } from '../lib/dom';

export const RAIL: { id: PanelId; icon: string; label: Key }[] = [
  { id: 'templates', icon: 'templates', label: 'rail.templates' },
  { id: 'elements', icon: 'elements', label: 'rail.elements' },
  { id: 'text', icon: 'text', label: 'rail.text' },
  { id: 'uploads', icon: 'uploads', label: 'rail.uploads' },
  { id: 'draw', icon: 'draw', label: 'rail.draw' },
  { id: 'tools', icon: 'tools', label: 'rail.tools' },
  { id: 'projects', icon: 'projects', label: 'rail.projects' },
  { id: 'apps', icon: 'apps', label: 'rail.apps' },
  { id: 'background', icon: 'background', label: 'rail.background' },
  { id: 'layers', icon: 'layers', label: 'rail.layers' },
  { id: 'resize', icon: 'resize', label: 'rail.resize' },
  { id: 'more', icon: 'advanced', label: 'rail.more' },
];
/** Shown in the desktop rail (Resize lives in the header). */
const RAIL_DESKTOP: PanelId[] = ['templates', 'elements', 'text', 'uploads', 'draw', 'tools', 'projects', 'apps', 'background', 'layers'];

/** Lazy panel modules (each its own chunk). */
const LOADERS: Record<PanelId, () => Promise<{ default: ComponentType }>> = {
  templates: () => import('../panels/TemplatesPanel'),
  elements: () => import('../panels/ElementsPanel'),
  text: () => import('../panels/TextPanel'),
  uploads: () => import('../panels/UploadsPanel'),
  draw: () => import('../panels/DrawPanel'),
  tools: () => import('../panels/ToolsPanel'),
  projects: () => import('../panels/ProjectsPanel'),
  apps: () => import('../panels/AppsPanel'),
  background: () => import('../panels/BackgroundPanel'),
  layers: () => import('../panels/LayersPanel'),
  resize: () => import('../panels/ResizePanel'),
  more: () => import('../panels/MorePanel'),
};
const cache = new Map<PanelId, ComponentType>();
export const preloadPanel = (id: PanelId) => LOADERS[id]().then((m) => void cache.set(id, m.default));

function open(id: PanelId) {
  popover.value = null;
  if (panel.value === id) { panel.value = null; return; }
  panel.value = id;
  sheetSnap.value = 'half';
}

export function Rail() {
  return (
    <nav class="sf-rail" aria-label="Tools">
      {[...RAIL.filter((r) => RAIL_DESKTOP.includes(r.id)), null, RAIL.find((r) => r.id === 'more')!].map((r) => !r ? <span class="sf-rail__spacer" /> : (
        <button
          type="button"
          class={`sf-rail__btn${panel.value === r.id ? ' is-active' : ''}`}
          aria-pressed={panel.value === r.id}
          aria-controls="sf-panel"
          data-panel={r.id}
          onClick={() => open(r.id)}
          onPointerEnter={() => void preloadPanel(r.id)}
        >
          <span class="sf-rail__ic"><Icon name={r.icon} size={22} /></span>
          <span class="sf-rail__lb">{t(r.label)}</span>
        </button>
      ))}
    </nav>
  );
}

const TABS: PanelId[] = ['templates', 'elements', 'text', 'uploads'];
const MORE: PanelId[] = ['draw', 'tools', 'projects', 'apps', 'background', 'layers', 'resize', 'more'];

export function TabBar() {
  const p = panel.value;
  const inMore = p !== null && MORE.includes(p);
  const [moreOpen, setMoreOpen] = useState(false);
  useEffect(() => { if (!p) setMoreOpen(false); }, [p]);
  return (
    <>
      {moreOpen && (
        <div class="sf-moremenu" role="menu">
          {MORE.map((id) => {
            const r = RAIL.find((x) => x.id === id)!;
            return (
              <button type="button" role="menuitem" class={`sf-moremenu__item${p === id ? ' is-active' : ''}`} data-panel={id} onClick={() => { setMoreOpen(false); open(id); }}>
                <Icon name={r.icon} size={22} />
                <span>{t(r.label)}</span>
              </button>
            );
          })}
        </div>
      )}
      <nav class="sf-tabs" aria-label="Tools">
        {TABS.map((id) => {
          const r = RAIL.find((x) => x.id === id)!;
          return (
            <button type="button" class={`sf-tabs__btn${p === id ? ' is-active' : ''}`} aria-pressed={p === id} data-panel={id} onClick={() => { setMoreOpen(false); open(id); }}>
              <Icon name={r.icon} size={22} />
              <span>{t(r.label)}</span>
            </button>
          );
        })}
        <button type="button" class={`sf-tabs__btn${inMore || moreOpen ? ' is-active' : ''}`} aria-expanded={moreOpen} data-panel="more-tabs" onClick={() => { popover.value = null; setMoreOpen(!moreOpen); }}>
          <Icon name="more" size={22} />
          <span>{t('rail.moreTabs')}</span>
        </button>
      </nav>
    </>
  );
}

function PanelBody({ id }: { id: PanelId }) {
  const [C, setC] = useState<ComponentType | null>(() => cache.get(id) ?? null);
  useEffect(() => {
    if (cache.has(id)) { setC(() => cache.get(id)!); return; }
    setC(null);
    let alive = true;
    preloadPanel(id).then(() => alive && setC(() => cache.get(id)!));
    return () => { alive = false; };
  }, [id]);
  return C ? <C /> : <div class="sf-panel__loading" role="status">{t('panel.loading')}</div>;
}

/** Desktop: side panel. Mobile: bottom sheet with drag handle (snap 40 % / 90 %). */
export function PanelHost() {
  const id = panel.value;
  const r = RAIL.find((x) => x.id === id);
  if (isMobile.value) return <Sheet />;
  if (!id || !r) return null;
  return (
    <aside id="sf-panel" class="sf-panel" aria-label={t(r.label)} data-open-panel={id}>
      <div class="sf-panel__head">
        <h2>{t(r.label)}</h2>
        <button type="button" class="sf-btn sf-btn--ghost" aria-label={t('panel.close')} data-tip={t('panel.close')} data-tip-pos="below" onClick={() => (panel.value = null)}>
          <Icon name="chevron-left" />
        </button>
      </div>
      <div class="sf-panel__body"><PanelBody id={id} /></div>
    </aside>
  );
}

function Sheet() {
  const id = panel.value;
  const r = RAIL.find((x) => x.id === id);
  const ref = useRef<HTMLDivElement>(null);
  const [dragY, setDragY] = useState<number | null>(null);
  const start = useRef<{ y: number; h: number } | null>(null);
  if (!id || !r) return null;
  const snap = sheetSnap.value;
  const onDown = (e: PointerEvent) => {
    capture(e.currentTarget as HTMLElement, e.pointerId);
    start.current = { y: e.clientY, h: ref.current!.getBoundingClientRect().height };
    setDragY(start.current.h);
  };
  const onMove = (e: PointerEvent) => {
    if (!start.current) return;
    setDragY(Math.max(80, start.current.h + (start.current.y - e.clientY)));
  };
  const onUp = (e: PointerEvent) => {
    if (!start.current) return;
    const h = Math.max(80, start.current.h + (start.current.y - e.clientY));
    const vh = (ref.current?.parentElement?.clientHeight ?? innerHeight);
    const frac = h / vh;
    start.current = null;
    setDragY(null);
    if (frac < 0.25) panel.value = null;
    else sheetSnap.value = frac > 0.62 ? 'full' : 'half';
  };
  return (
    <div
      ref={ref}
      id="sf-panel"
      class={`sf-sheet sf-sheet--${snap}${dragY !== null ? ' is-dragging' : ''}`}
      style={dragY !== null ? { height: `${dragY}px`, transition: reducedMotion() ? 'none' : undefined } : undefined}
      role="dialog"
      aria-label={t(r.label)}
      data-open-panel={id}
      data-snap={snap}
    >
      <div class="sf-sheet__grab" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
        role="button" tabIndex={0} aria-label={t(r.label)}
        onKeyDown={(e) => { if (e.key === 'ArrowUp') sheetSnap.value = 'full'; if (e.key === 'ArrowDown') { if (snap === 'full') sheetSnap.value = 'half'; else panel.value = null; } }}>
        <span />
      </div>
      <div class="sf-sheet__head">
        <h2>{t(r.label)}</h2>
        <button type="button" class="sf-btn sf-btn--ghost" aria-label={t('panel.close')} onClick={() => (panel.value = null)}><Icon name="x" /></button>
      </div>
      <div class="sf-panel__body"><PanelBody id={id} /></div>
    </div>
  );
}
