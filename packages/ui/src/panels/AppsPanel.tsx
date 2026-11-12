import { useMemo, useState } from 'preact/hooks';
import type { ImageObj, Obj, TextObj } from '@art/schema';
import { doc, elCat, engine, exec, page, pageId, panel, selected, single, toast, update, updateSelected } from '../state/store';
import { t, type Key } from '../i18n';
import { Icon } from '../components/Icon';
import { Section } from '../components/ui';
import { ElCells } from '../components/ElCells';
import { CHART_ITEMS } from './ElementsPanel';
import { ChartEditor, rebuildChart } from '../components/SmartTools';
import { ImageEdit } from '../components/ImageTools';
import { addQr } from '../lib/actions';
import { appKind } from '../lib/app';
import { parseCsv } from '../lib/table';
import { bulkPages, pageFields } from '../lib/bulk';
import { MOCKUPS, PALETTES, TEXT_FX, mockupPage, pageColors, paletteMap, recolorPage, textFxPatch, type MockupId, type TextFx } from '../lib/looks';
import { addFiles } from '../lib/assets';
import { cssFont } from '../lib/fonts';

type AppId = 'qr' | 'charts' | 'bulk' | 'mockups' | 'photo' | 'backgrounds' | 'frames' | 'icons' | 'emoji' | 'textfx' | 'palettes' | 'stickers';
const APPS: { id: AppId; icon: string; l: Key; d: Key }[] = [
  { id: 'charts', icon: 'chart', l: 'apps.charts', d: 'apps.chartsD' },
  { id: 'bulk', icon: 'bulk', l: 'apps.bulk', d: 'apps.bulkD' },
  { id: 'mockups', icon: 'mockup', l: 'apps.mockups', d: 'apps.mockupsD' },
  { id: 'qr', icon: 'qr', l: 'apps.qr', d: 'apps.qrD' },
  { id: 'photo', icon: 'wand', l: 'apps.photo', d: 'apps.photoD' },
  { id: 'textfx', icon: 'textfx', l: 'apps.textfx', d: 'apps.textfxD' },
  { id: 'palettes', icon: 'palette', l: 'apps.palettes', d: 'apps.palettesD' },
  { id: 'frames', icon: 'frames', l: 'apps.frames', d: 'apps.framesD' },
  { id: 'backgrounds', icon: 'background', l: 'apps.backgrounds', d: 'apps.backgroundsD' },
  { id: 'icons', icon: 'elements', l: 'apps.icons', d: 'apps.iconsD' },
  { id: 'emoji', icon: 'emoji', l: 'apps.emoji', d: 'apps.emojiD' },
  { id: 'stickers', icon: 'sticker', l: 'apps.stickers', d: 'apps.stickersD' },
];

function Qr() {
  const [v, setV] = useState('https://');
  return (
    <form class="sf-qrform" onSubmit={(e) => { e.preventDefault(); if (v.trim()) addQr(v.trim()); }}>
      <input value={v} aria-label={t('el.qrPlaceholder')} placeholder={t('el.qrPlaceholder')} onInput={(e) => setV((e.currentTarget as HTMLInputElement).value)} />
      <button type="submit" class="sf-btn sf-btn--soft has-text">{t('el.qrAdd')}</button>
    </form>
  );
}

function Charts() {
  const s = single.value;
  const app = appKind(s, 'chart');
  return (
    <>
      <ElCells items={CHART_ITEMS} testid="apps-charts" />
      {app && s?.type === 'group' ? <ChartEditor app={app} onChange={(a) => rebuildChart(s, a)} /> : <p class="sf-hint">{t('apps.chartsHint')}</p>}
    </>
  );
}

function Bulk() {
  const [csv, setCsv] = useState('');
  const pg = page.value;
  const fields = pg ? pageFields(pg) : [];
  const rows = useMemo(() => parseCsv(csv), [csv]);
  const header = rows[0] ?? [];
  const data = rows.slice(1, 201);
  const known = header.filter((h) => fields.some((f) => f.toLowerCase() === h.trim().toLowerCase()) || pg?.objects.some((o) => o.name && o.name.toLowerCase() === h.trim().toLowerCase()));
  const create = () => {
    const d = doc.value;
    if (!pg || !d || !data.length) return;
    const pages = bulkPages(pg, header, data);
    const at = d.pages.findIndex((p) => p.id === pg.id) + 1;
    exec({ type: 'batch', label: 'bulk create', cmds: pages.map((p, i) => ({ type: 'page.add' as const, page: p, index: at + i })) });
    toast(t('bulk.done', { n: pages.length }));
  };
  return (
    <div class="sf-bulk">
      <ol class="sf-steps">
        <li>{t('bulk.step1')}</li>
        <li>{t('bulk.step2')}</li>
        <li>{t('bulk.step3')}</li>
      </ol>
      <p class="sf-hint">{fields.length ? t('bulk.found', { f: fields.map((x) => `{{${x}}}`).join(', ') }) : t('bulk.none')}</p>
      <textarea class="sf-textarea" rows={6} value={csv} placeholder={'name,city\nRahim,Dhaka\nKarim,Sylhet'} onInput={(e) => setCsv((e.currentTarget as HTMLTextAreaElement).value)} aria-label={t('bulk.data')} data-testid="bulk-csv" />
      <label class="sf-btn sf-btn--outline has-text sf-wide sf-filebtn2"><Icon name="csv" />{t('bulk.file')}
        <input type="file" accept=".csv,.tsv,.txt,text/csv" hidden onChange={async (e) => { const f = (e.currentTarget as HTMLInputElement).files?.[0]; if (f) setCsv(await f.text()); }} />
      </label>
      {header.length > 0 && <p class="sf-hint" data-testid="bulk-summary">{t('bulk.summary', { n: data.length, c: header.join(', '), k: known.length })}</p>}
      <button type="button" class="sf-btn sf-btn--primary has-text sf-wide" disabled={!data.length || !known.length} onClick={create} data-testid="bulk-go"><Icon name="bulk" />{t('bulk.go', { n: data.length })}</button>
    </div>
  );
}

function Mockups() {
  const [busy, setBusy] = useState<MockupId | null>(null);
  const make = async (id: MockupId) => {
    const e = engine.value, d = doc.value;
    if (!e || !d) return;
    setBusy(id);
    try {
      const k = Math.min(1, 1600 / Math.max(d.size.w, d.size.h));
      const c = await e.renderPage(pageId.value, { scale: k });
      const blob = await new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error('render'))), 'image/png'));
      const { ok } = await addFiles([new File([blob], `${d.name || 'design'} mockup.png`, { type: 'image/png' })]);
      const a = ok[0];
      if (!a) return;
      const p = mockupPage(id, d, a.id, a.w, a.h);
      const at = d.pages.findIndex((x) => x.id === pageId.value) + 1;
      exec({ type: 'batch', label: 'mockup', cmds: [{ type: 'asset.add', asset: a }, { type: 'page.add', page: p, index: at }] });
      await e.setActivePage(p.id);
      toast(t('mock.done'));
    } finally { setBusy(null); }
  };
  return (
    <>
      <div class="sf-mockgrid">
        {MOCKUPS.map((m) => (
          <button type="button" class="sf-mockcell" onClick={() => void make(m)} disabled={!!busy} data-mockup={m}>
            <Icon name={m === 'laptop' ? 'mockup' : m === 'poster' ? 'frame' : 'photo'} size={28} />
            <span>{busy === m ? t('panel.loading') : t(`mock.${m}` as Key)}</span>
          </button>
        ))}
      </div>
      <p class="sf-hint">{t('mock.hint')}</p>
    </>
  );
}

function Photo() {
  const s = single.value;
  if (s?.type !== 'image') return <p class="sf-empty">{t('apps.photoHint')}</p>;
  return <ImageEdit o={s as ImageObj} />;
}

function TextEffects() {
  const txt = selected.value.filter((o): o is TextObj => o.type === 'text');
  return (
    <>
      {!txt.length && <p class="sf-empty">{t('apps.textfxHint')}</p>}
      <div class="sf-fxgrid">
        {TEXT_FX.map((fx: TextFx) => {
          const demo = textFxPatch({ ...(txt[0] ?? { size: 40, fill: { t: 'solid', c: '#0738ca' } }) } as TextObj, fx);
          return (
            <button type="button" class="sf-fxcell" disabled={!txt.length} onClick={() => updateSelected((o) => (o.type === 'text' ? (textFxPatch(o, fx) as Partial<Obj>) : null))} data-fx={fx}>
              <span class={`sf-fxdemo sf-fxdemo--${fx}`} style={{ fontFamily: cssFont(txt[0]?.font ?? 'inter') }} data-hint={JSON.stringify(Object.keys(demo))}>Ag</span>
              <span>{t(`fx.${fx}` as Key)}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Palettes() {
  const pg = page.value;
  const apply = (colors: string[]) => {
    const p = page.value;
    if (!p) return;
    const m = paletteMap(pageColors(p), colors);
    const np = recolorPage(p, m);
    exec({ type: 'batch', label: 'palette', cmds: [{ type: 'page.bg', pageId: p.id, bg: np.bg }, { type: 'obj.updateMany', pageId: p.id, patches: np.objects.map((o) => ({ id: o.id, patch: o as Partial<Obj> })) }] });
    toast(t('pal.applied'), { label: t('toast.undo'), run: () => engine.value?.undo() });
  };
  const sel = selected.value;
  return (
    <>
      <p class="sf-hint">{t('pal.hint')}</p>
      {pg && <div class="sf-palrow sf-palrow--doc" aria-label={t('pal.current')}>{pageColors(pg).slice(0, 10).map((c) => <span style={{ background: c }} title={c} />)}</div>}
      {PALETTES.map((p) => (
        <div class="sf-palette">
          <div class="sf-palrow">
            {p.colors.map((c) => (
              <button type="button" style={{ background: c }} aria-label={c} data-tip={c} disabled={!sel.length}
                onClick={() => updateSelected((o) => (o.type === 'qr' ? { fg: c } as Partial<Obj> : 'fill' in o ? ({ fill: { t: 'solid', c } } as Partial<Obj>) : null))} />
            ))}
          </div>
          <div class="sf-palette__foot"><span>{p.name}</span><button type="button" class="sf-link" onClick={() => apply(p.colors)} data-palette={p.name}>{t('pal.apply')}</button></div>
        </div>
      ))}
    </>
  );
}

export default function AppsPanel() {
  const [app, setApp] = useState<AppId | null>(null);
  const go = (id: AppId) => {
    if (id === 'backgrounds') { panel.value = 'background'; return; }
    if (id === 'frames' || id === 'icons' || id === 'emoji' || id === 'stickers') { elCat.value = id; panel.value = 'elements'; return; }
    setApp(id);
  };
  const cur = APPS.find((a) => a.id === app);
  if (cur) {
    return (
      <div class="sf-pn sf-pn--scroll" data-testid={`app-${cur.id}`}>
        <button type="button" class="sf-backlink" onClick={() => setApp(null)}><Icon name="chevron-left" size={16} />{t('apps.all')}</button>
        <Section title={t(cur.l)}>
          {cur.id === 'qr' && <Qr />}
          {cur.id === 'charts' && <Charts />}
          {cur.id === 'bulk' && <Bulk />}
          {cur.id === 'mockups' && <Mockups />}
          {cur.id === 'photo' && <Photo />}
          {cur.id === 'textfx' && <TextEffects />}
          {cur.id === 'palettes' && <Palettes />}
        </Section>
      </div>
    );
  }
  return (
    <div class="sf-pn sf-pn--scroll" data-testid="apps-panel">
      <p class="sf-hint">{t('apps.lead')}</p>
      <div class="sf-appgrid">
        {APPS.map((a) => (
          <button type="button" class="sf-appcell" onClick={() => go(a.id)} data-app={a.id}>
            <span class="sf-appcell__ic"><Icon name={a.icon} size={22} /></span>
            <span class="sf-appcell__t">{t(a.l)}</span>
            <span class="sf-appcell__d">{t(a.d)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export { update };
