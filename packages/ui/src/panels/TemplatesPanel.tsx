import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { TemplateCategory, TemplateMeta } from '@art/schema';
import { findTemplates, templateCategories, templatesIn } from '../lib/content';
import { applyTemplate } from '../lib/actions';
import { locale, t } from '../i18n';
import { SearchBox, VGrid } from '../components/ui';
import { fixtureTemplate } from '../fixtures/templates';
import { isMobile, panel, tplCat } from '../state/store';
import { recentTemplates } from '../lib/recents';

export default function TemplatesPanel() {
  const [cats, setCats] = useState<TemplateCategory[]>([]);
  const [cat, setCat] = useState<TemplateCategory | null>(null);
  const [items, setItems] = useState<TemplateMeta[] | null>(null);
  const [q, setQ] = useState('');
  const [recent, setRecent] = useState(false);
  useEffect(() => {
    templateCategories().then((cs) => {
      setCats(cs);
      const want = tplCat.value;
      if (want) { const c = cs.find((x) => x.id === want); if (c) setCat(c); tplCat.value = null; }
    });
  }, []);
  useEffect(() => { setItems(null); templatesIn(recent ? null : cat).then(setItems); }, [cat, recent]);
  // never-empty search (exact → fuzzy → synonyms → related → popular), run in a worker
  const [found, setFound] = useState<{ q: string; items: TemplateMeta[]; note: string } | null>(null);
  useEffect(() => {
    const qq = q.trim();
    if (!qq || recent) { setFound(null); return; }
    let alive = true;
    const tm = setTimeout(() => findTemplates(qq, { category: cat?.id, limit: 400 }).then((r) => alive && setFound({ q: qq, items: r.items, note: r.note })), 150);
    return () => { alive = false; clearTimeout(tm); };
  }, [q, cat, recent]);
  const l = locale.value;
  const list = useMemo(() => {
    const ql = q.trim().toLowerCase();
    if (!items) return [];
    if (recent) { const r = recentTemplates.value; return items.filter((m) => r.includes(m.id)).sort((a, b) => r.indexOf(a.id) - r.indexOf(b.id)); }
    if (ql && found && found.q === q.trim()) return found.items;
    return items.filter((m) => !ql || m.title.en.toLowerCase().includes(ql) || (m.title.bn ?? '').includes(ql) || m.tags.some((x) => x.includes(ql)));
  }, [items, q, recent, recentTemplates.value, found]);
  const fixture = items?.some((m) => m.src.startsWith('fixture:'));
  return (
    <div class="sf-pn">
      <SearchBox value={q} onInput={setQ} placeholder={t('tpl.search')} />
      <div class="sf-chips" role="tablist" aria-label={t('rail.templates')}>
        <button type="button" role="tab" aria-selected={!cat && !recent} class={`sf-chip${!cat && !recent ? ' is-on' : ''}`} onClick={() => { setRecent(false); setCat(null); }}>{t('tpl.all')}</button>
        {recentTemplates.value.length > 0 && <button type="button" role="tab" aria-selected={recent} class={`sf-chip${recent ? ' is-on' : ''}`} onClick={() => { setRecent(true); setCat(null); }} data-testid="tpl-recent">{t('tpl.recent')}</button>}
        {cats.map((c) => (
          <button type="button" role="tab" aria-selected={!recent && cat?.id === c.id} class={`sf-chip${!recent && cat?.id === c.id ? ' is-on' : ''}`} onClick={() => { setRecent(false); setCat(c); }}>{c.name[l] ?? c.name.en}</button>
        ))}
      </div>
      {fixture && <p class="sf-hint">{t('tpl.fixture')}</p>}
      {!items && <p class="sf-hint" role="status">{t('panel.loading')}</p>}
      {found?.note && q.trim() === found.q && <p class="sf-hint sf-tplnote" role="status" data-testid="tpl-note">{found.note}</p>}
      {items && !list.length && <p class="sf-empty">{t('panel.empty')}</p>}
      <VGrid
        class="sf-tplgrid"
        label={t('rail.templates')}
        items={list}
        minCell={132}
        gap={10}
        aspect={1}
        extraH={0}
        keyOf={(m) => m.id}
        render={(m) => (
          <button type="button" class="sf-tpl" aria-label={`${t('tpl.apply')}: ${m.title[l] ?? m.title.en}`} title={m.title[l] ?? m.title.en} data-testid="template-item"
            onClick={async () => { await applyTemplate(m); if (isMobile.value) panel.value = null; }}>
            {m.thumb ? <img src={m.thumb} alt="" loading="lazy" decoding="async" style={{ aspectRatio: `${m.size.w}/${m.size.h}` }} /> : <FixtureThumb m={m} />}
          </button>
        )}
      />
    </div>
  );
}

/** Fixture templates have no thumbnails yet: draw them with the mock renderer (fixture mode only). */
function FixtureThumb({ m }: { m: TemplateMeta }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let alive = true;
    import('../mock/render').then(async ({ drawPage }) => {
      const f = fixtureTemplate(m.id);
      const c = ref.current;
      if (!f || !c || !alive) return;
      const { loadIcon } = await import('../lib/content');
      const { iconSvg } = await import('../mock/render');
      const icons = new Map<string, HTMLImageElement>();
      const refs = new Set<string>();
      for (const o of f.doc.pages[0]!.objects) if (o.type === 'icon') refs.add(o.icon + '|' + (o.fill.t === 'solid' ? o.fill.c : '#000'));
      await Promise.all([...refs].map(async (k) => {
        const [r, col] = k.split('|') as [string, string];
        const d = await loadIcon(r).catch(() => null);
        if (!d) return;
        const img = new Image();
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSvg(d, col));
        await img.decode().catch(() => {});
        icons.set(k, img);
      }));
      await document.fonts?.ready;
      if (!alive) return;
      const s = Math.min(240 / f.doc.size.w, 240 / f.doc.size.h);
      const dpr = Math.min(2, devicePixelRatio || 1);
      c.width = Math.round(f.doc.size.w * s * dpr); c.height = Math.round(f.doc.size.h * s * dpr);
      const x = c.getContext('2d')!;
      x.scale(s * dpr, s * dpr);
      drawPage(x, f.doc, f.doc.pages[0]!, { image: () => null, icon: (r, col) => icons.get(r + '|' + col) ?? null });
    });
    return () => { alive = false; };
  }, [m.id]);
  return <canvas ref={ref} style={{ aspectRatio: `${m.size.w}/${m.size.h}` }} aria-hidden="true" />;
}
