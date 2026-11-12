import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { FontFamily } from '@art/schema';
import { fontsManifest, loadFont } from '../lib/content';
import { cssFont } from '../lib/fonts';
import { t, type Key } from '../i18n';
import { Icon } from './Icon';
import { recentFonts } from '../lib/recents';
import { FONT_TABS, ROW_H, filterFonts, flattenRows, visibleRange, weightName, type FontRowItem, type FontTab } from '../lib/fontlist';

/** Sprite cells are 300×40 CSS px with the name at 24 px; shown at this scale the name is ~16.8 px in a 28 px cell. */
const SPRITE_K = 0.7;
const TAB_LABEL: Record<FontTab, Key> = {
  all: 'font.tabAll', recent: 'font.tabRecent', bn: 'font.tabBn', sans: 'font.tabSans', serif: 'font.tabSerif',
  display: 'font.tabDisplay', handwriting: 'font.tabHand', mono: 'font.tabMono',
};

/**
 * Compact font picker: search, tabs, virtualised 36 px rows with sprite previews (never clipped),
 * weights expander, full keyboard navigation (↑ ↓ Enter, → expand, ← collapse, Esc closes the popover).
 */
export function FontPicker({ value, weight, onPick, sample }: { value: string; weight?: number; onPick: (f: FontFamily, weight?: number, italic?: boolean) => void; sample: string }) {
  const [fams, setFams] = useState<FontFamily[]>([]);
  const [q, setQ] = useState('');
  const [tab, setTab] = useState<FontTab>(/[ঀ-৿]/.test(sample) ? 'bn' : 'all');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const [scroll, setScroll] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const viewH = 320;
  useEffect(() => { fontsManifest().then((m) => setFams(m.families)); }, []);
  useEffect(() => { searchRef.current?.focus({ preventScroll: true }); }, []);

  const list = useMemo(() => filterFonts(fams, tab, q, recentFonts.value), [fams, tab, q, recentFonts.value]);
  const rows = useMemo(() => flattenRows(list, expanded), [list, expanded]);
  const { first, last, tops, total } = visibleRange(rows, scroll, viewH);

  // start on the current font
  const did = useRef(false);
  useLayoutEffect(() => {
    if (did.current || !rows.length) return;
    did.current = true;
    const i = rows.findIndex((r) => r.k === 'fam' && r.f.id === value);
    if (i > 0) { setActive(i); const top = Math.max(0, tops[i]! - viewH / 2 + ROW_H / 2); listRef.current!.scrollTop = top; setScroll(top); }
  }, [rows]);
  useEffect(() => { setActive(0); if (listRef.current) { listRef.current.scrollTop = 0; setScroll(0); } }, [tab, q]);

  const ensureVisible = (i: number) => {
    const el = listRef.current;
    if (!el || i < 0 || i >= rows.length) return;
    const top = tops[i]!, h = rows[i]!.k === 'fam' ? ROW_H : 30;
    if (top < el.scrollTop) el.scrollTop = top;
    else if (top + h > el.scrollTop + el.clientHeight) el.scrollTop = top + h - el.clientHeight;
  };
  const pick = (r: FontRowItem) => {
    if (r.k === 'fam') onPick(r.f);
    else onPick(r.f, r.w, r.italic);
  };
  const toggle = (f: FontFamily) => {
    const open = expanded === f.id;
    setExpanded(open ? null : f.id);
    if (!open) f.weights.forEach((w) => void loadFont(f.id, w, false, f.name).catch(() => {}));
  };
  const onKey = (e: KeyboardEvent) => {
    const r = rows[active];
    if (e.key === 'ArrowDown') { e.preventDefault(); const i = Math.min(rows.length - 1, active + 1); setActive(i); ensureVisible(i); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); const i = Math.max(0, active - 1); setActive(i); ensureVisible(i); }
    else if (e.key === 'Enter' && r) { e.preventDefault(); pick(r); }
    else if (e.key === 'ArrowRight' && r?.k === 'fam' && !r.open && (r.f.weights.length > 1 || r.f.italic) && !(e.target as HTMLInputElement).value) { e.preventDefault(); toggle(r.f); }
    else if (e.key === 'ArrowLeft' && expanded && !(e.target as HTMLInputElement).value) {
      e.preventDefault();
      const i = rows.findIndex((x) => x.k === 'fam' && x.f.id === expanded);
      setExpanded(null);
      if (i >= 0) { setActive(i); ensureVisible(i); }
    }
  };
  const optId = (i: number) => `sf-fontopt-${i}`;

  return (
    <div class="sf-fontpick" data-testid="font-picker">
      <div class="sf-search sf-search--sm">
        <Icon name="search" size={16} />
        <input ref={searchRef} type="search" value={q} placeholder={t('tb.fontSearch')} aria-label={t('tb.fontSearch')}
          aria-controls="sf-fontlist" aria-activedescendant={rows.length ? optId(active) : undefined}
          onInput={(e) => setQ((e.currentTarget as HTMLInputElement).value)} onKeyDown={onKey} data-testid="font-search" />
        {q && <button type="button" class="sf-search__clear" aria-label={t('common.clear')} onClick={() => setQ('')}><Icon name="x" size={14} /></button>}
      </div>
      <div class="sf-fonttabs" role="tablist" aria-label={t('tb.font')}>
        {FONT_TABS.filter((x) => x !== 'recent' || recentFonts.value.length > 0).map((x) => (
          <button type="button" role="tab" aria-selected={tab === x} class={`sf-fonttab${tab === x ? ' is-on' : ''}`} onClick={() => setTab(x)} data-tab={x}>{t(TAB_LABEL[x])}</button>
        ))}
      </div>
      <div class="sf-fontpick__list" id="sf-fontlist" ref={listRef} role="listbox" aria-label={t('tb.font')} style={{ height: `${Math.min(viewH, Math.max(total, ROW_H))}px` }}
        onScroll={(e) => setScroll((e.currentTarget as HTMLDivElement).scrollTop)}>
        <div style={{ height: `${total}px`, position: 'relative' }}>
          {rows.slice(first, last).map((r, j) => {
            const i = first + j;
            const top = `${tops[i]}px`;
            if (r.k === 'weight') {
              const on = r.f.id === value && r.w === weight && !r.italic;
              return (
                <div key={`${r.f.id}-${r.w}${r.italic ? 'i' : ''}`} id={optId(i)} role="option" aria-selected={on} class={`sf-fontrow sf-fontrow--w${i === active ? ' is-active' : ''}${on ? ' is-on' : ''}`} style={{ top }}
                  onPointerMove={() => i !== active && setActive(i)} onClick={() => pick(r)} data-weight={r.w}>
                  <span class="sf-fontrow__wname" style={{ fontFamily: cssFont(r.f.id), fontWeight: r.w, fontStyle: r.italic ? 'italic' : undefined }}>{weightName(r.w)}{r.italic ? ' ' + t('font.italic') : ''}</span>
                  {on && <Icon name="check" size={16} />}
                </div>
              );
            }
            const f = r.f;
            const on = f.id === value;
            const multi = f.weights.length > 1 || f.italic;
            return (
              <div key={f.id} id={optId(i)} role="option" aria-selected={on} aria-label={f.name} class={`sf-fontrow${i === active ? ' is-active' : ''}${on ? ' is-on' : ''}`} style={{ top }}
                onPointerMove={() => i !== active && setActive(i)}
                onPointerEnter={() => { if (!f.preview) loadFont(f.id, f.weights.includes(400) ? 400 : f.weights[0]!, false, f.sample ?? f.name).catch(() => {}); }}
                onClick={() => pick(r)} data-font={f.id}>
                {multi ? (
                  <button type="button" class={`sf-fontrow__exp${r.open ? ' is-open' : ''}`} tabIndex={-1} aria-label={t('font.weights', { name: f.name })} aria-expanded={r.open}
                    onClick={(e) => { e.stopPropagation(); toggle(f); }} data-testid="font-expand"><Icon name="chevron-right" size={14} /></button>
                ) : <span class="sf-fontrow__exp is-none" />}
                {f.preview ? (
                  <span class="sf-fontrow__sprite" aria-hidden="true" style={{
                    backgroundImage: `url(${f.preview.sprite})`, backgroundSize: `${300 * SPRITE_K}px auto`,
                    backgroundPosition: `0 -${f.preview.y * SPRITE_K}px`, height: `${f.preview.h * SPRITE_K}px`, width: `${300 * SPRITE_K}px`,
                  }} />
                ) : (
                  <span class="sf-fontrow__name" style={{ fontFamily: cssFont(f.id) }}>{f.script === 'bn' ? `${f.name} · ${f.sample ?? 'বাংলা'}` : f.name}</span>
                )}
                {on ? <Icon name="check" size={16} /> : <span class="sf-fontrow__ic" />}
              </div>
            );
          })}
        </div>
        {!rows.length && fams.length > 0 && <p class="sf-empty">{tab === 'recent' ? t('font.noRecent') : t('panel.empty')}</p>}
      </div>
      <p class="sf-fontpick__foot">{t('font.count', { n: list.length })}</p>
    </div>
  );
}
