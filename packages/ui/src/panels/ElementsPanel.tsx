import { useEffect, useState } from 'preact/hooks';
import type { IconData } from '@art/schema';
import { iconCategories, loadIcon, searchIcons, type IconCategory } from '../lib/content';
import { addIcon, addQr, addShape } from '../lib/actions';
import { locale, t, type Key } from '../i18n';
import { Section, SearchBox, VGrid } from '../components/ui';
import { FrameGlyph } from '../components/ContextToolbar';
import { single, toast, update } from '../state/store';
import { recentIcons } from '../lib/recents';

const SHAPES: { k: Parameters<typeof addShape>[0]; l: Key; svg: string }[] = [
  { k: 'rect', l: 'shape.rect', svg: '<rect x="4" y="8" width="40" height="32" fill="currentColor"/>' },
  { k: 'rounded', l: 'shape.rounded', svg: '<rect x="4" y="8" width="40" height="32" rx="8" fill="currentColor"/>' },
  { k: 'ellipse', l: 'shape.ellipse', svg: '<circle cx="24" cy="24" r="18" fill="currentColor"/>' },
  { k: 'tri', l: 'shape.tri', svg: '<path d="M24 6l20 36H4z" fill="currentColor"/>' },
  { k: 'star', l: 'shape.star', svg: '<path d="M24 4l5.9 12.2 13.4 1.9-9.7 9.4 2.3 13.3L24 34.5l-11.9 6.3 2.3-13.3-9.7-9.4 13.4-1.9z" fill="currentColor"/>' },
  { k: 'poly', l: 'shape.poly', svg: '<path d="M24 4l17.3 10v20L24 44 6.7 34V14z" fill="currentColor"/>' },
  { k: 'heart', l: 'shape.heart', svg: '<path d="M24 42S6 31 4 21C2.6 13.8 7 8 13.5 8c4.5 0 7.6 2.6 10.5 6 2.9-3.4 6-6 10.5-6C41 8 45.4 13.8 44 21c-2 10-20 21-20 21z" fill="currentColor"/>' },
  { k: 'speech', l: 'shape.speech', svg: '<path d="M8 6h32a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H20l-9 8v-8H8a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="currentColor"/>' },
];
const LINES: { k: Parameters<typeof addShape>[0]; l: Key; svg: string }[] = [
  { k: 'line', l: 'shape.line', svg: '<path d="M4 24h40" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' },
  { k: 'dashed', l: 'shape.dashed', svg: '<path d="M4 24h40" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 5"/>' },
  { k: 'arrow', l: 'shape.arrow', svg: '<path d="M4 24h38M32 14l10 10-10 10" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' },
];
const FRAMES = ['circle', 'rounded', 'heart', 'star', 'hexagon', 'triangle', 'arch'];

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
    <button type="button" class="sf-iconcell" aria-label={name} data-tip={name} onClick={() => addIcon(r)} data-testid="icon-item">
      {d ? (
        <svg viewBox={`0 0 ${d.w} ${d.h}`} width="28" height="28" aria-hidden="true" {...(d.mode === 'stroke' ? { fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' } : { fill: 'currentColor' })} dangerouslySetInnerHTML={{ __html: d.body }} />
      ) : <span class="sf-iconcell__ph" />}
    </button>
  );
}

export default function ElementsPanel() {
  const [q, setQ] = useState('');
  const [cats, setCats] = useState<IconCategory[]>([]);
  const [cat, setCat] = useState<string>('');
  const [icons, setIcons] = useState<string[] | null>(null);
  const [qr, setQr] = useState('https://');
  useEffect(() => { iconCategories().then(setCats); }, []);
  useEffect(() => {
    let alive = true;
    const tm = setTimeout(() => searchIcons(q, { category: cat || undefined, limit: 600 }).then((r) => alive && setIcons(r)), q ? 180 : 0);
    return () => { alive = false; clearTimeout(tm); };
  }, [q, cat]);
  const l = locale.value;
  const ql = q.trim().toLowerCase();
  const shapes = SHAPES.filter((s) => !ql || t(s.l).toLowerCase().includes(ql) || s.k.includes(ql));
  const lines = LINES.filter((s) => !ql || t(s.l).toLowerCase().includes(ql) || s.k.includes(ql));
  const img = single.value?.type === 'image' ? single.value : null;
  return (
    <div class="sf-pn sf-pn--scroll">
      <SearchBox value={q} onInput={setQ} placeholder={t('el.search')} />
      {shapes.length > 0 && (
        <Section title={t('el.shapes')}>
          <div class="sf-shapegrid">
            {shapes.map((s) => (
              <button type="button" class="sf-shapecell" aria-label={t(s.l)} data-tip={t(s.l)} onClick={() => addShape(s.k)} data-shape={s.k}>
                <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.svg }} />
              </button>
            ))}
          </div>
        </Section>
      )}
      {lines.length > 0 && (
        <Section title={t('el.lines')}>
          <div class="sf-shapegrid">
            {lines.map((s) => (
              <button type="button" class="sf-shapecell" aria-label={t(s.l)} data-tip={t(s.l)} onClick={() => addShape(s.k)}>
                <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.svg }} />
              </button>
            ))}
          </div>
        </Section>
      )}
      {!ql && (
        <Section title={t('el.frames')}>
          <div class="sf-shapegrid">
            {FRAMES.map((f) => (
              <button type="button" class="sf-shapecell" aria-label={t(`frame.${f}` as Key)} data-tip={t(`frame.${f}` as Key)} onClick={() => (img ? update(img.id, { mask: { frame: f } }) : toast(t('el.frameHint')))}>
                <FrameGlyph f={f} />
              </button>
            ))}
          </div>
          {!img && <p class="sf-hint">{t('el.frameHint')}</p>}
        </Section>
      )}
      {!ql && !cat && recentIcons.value.length > 0 && (
        <Section title={t('el.recentIcons')}>
          <div class="sf-recenticons" data-testid="recent-icons">{recentIcons.value.slice(0, 12).map((r) => <IconCell r={r} />)}</div>
        </Section>
      )}
      <Section title={t('el.icons')}>
        <div class="sf-chips">
          <button type="button" class={`sf-chip${!cat ? ' is-on' : ''}`} onClick={() => setCat('')}>{t('el.allCategories')}</button>
          {cats.map((c) => <button type="button" class={`sf-chip${cat === c.id ? ' is-on' : ''}`} onClick={() => setCat(c.id)}>{c.name[l] ?? c.name.en}</button>)}
        </div>
        {icons && !icons.length && <p class="sf-empty">{t('panel.empty')}</p>}
        <VGrid class="sf-icongrid" label={t('el.icons')} items={icons ?? []} minCell={52} gap={6} keyOf={(r) => r} render={(r) => <IconCell r={r} />} />
      </Section>
      {!ql && (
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
