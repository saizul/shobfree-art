/** Start screen ("home"): create a design, open a project file, your designs, trash. Shown over the editor. */
import { useEffect, useRef, useState } from 'preact/hooks';
import { PRESETS, presetById, type SizePreset } from '@art/schema';
import {
  countDesigns, deleteDesign, duplicateDesign, emptyTrash, getAsset, getDesign, listDesigns, renameDesign, restoreDesign, storageNotice,
  type DesignSummary,
} from '@art/storage';
import { locale, num, t, type Locale } from '../i18n';
import { popover } from '../state/store';
import { afterPermanentDelete, markTrashed, backToEditor, hasOpenDesign, listVersion, newDesign, noticeCtx, openDesign, openFromDevice, prefs, saveToDevice, savePrefs, toStorageErrorLike } from '../lib/session';
import { relTime } from '../lib/urlstate';
import { toast } from '../state/store';
import { Icon } from './Icon';
import { Pop } from './ui';
import { Modal } from './Dialogs';
import { Logo } from './Logo';
import { IMPORT_LABEL, homeDropProps, openImport } from '../import'; // WP23

const POPULAR = ['fb-post', 'ig-portrait', 'story', 'yt-thumb', 'fb-cover', 'presentation', 'a4', 'a3', 'business-card', 'invitation-5x7', 'resume', 'logo'];
const PAGE = 48;

const thumbUrls = new Map<string, string>();
export async function thumbUrl(key: string): Promise<string | null> {
  const hit = thumbUrls.get(key);
  if (hit) return hit;
  const b = await getAsset(key).catch(() => undefined);
  if (!b) return null;
  const u = URL.createObjectURL(b);
  thumbUrls.set(key, u);
  return u;
}

const dims = (p: SizePreset, l: Locale) => (p.display ? num(p.display, l) : `${num(p.w, l)} × ${num(p.h, l)} px`);

function SizeGlyph({ w, h }: { w: number; h: number }) {
  const k = 44 / Math.max(w, h);
  return <span class="sf-size__glyph" aria-hidden="true"><span style={{ width: `${Math.max(8, Math.round(w * k))}px`, height: `${Math.max(8, Math.round(h * k))}px` }} /></span>;
}

function CustomSize({ onClose }: { onClose: () => void }) {
  const [w, setW] = useState(1080);
  const [h, setH] = useState(1080);
  const ok = w >= 16 && h >= 16 && w <= 10000 && h <= 10000;
  return (
    <form class="sf-home__custom" data-testid="custom-size" onSubmit={(e) => { e.preventDefault(); if (ok) void newDesign({ w: Math.round(w), h: Math.round(h) }); }}>
      <label class="sf-numf"><span>{t('rs.width')}</span><input type="number" min={16} max={10000} value={w} onInput={(e) => setW(Number((e.currentTarget as HTMLInputElement).value))} /><em>px</em></label>
      <span class="sf-home__x" aria-hidden="true">×</span>
      <label class="sf-numf"><span>{t('rs.height')}</span><input type="number" min={16} max={10000} value={h} onInput={(e) => setH(Number((e.currentTarget as HTMLInputElement).value))} /><em>px</em></label>
      <button type="submit" class="sf-btn sf-btn--primary has-text" disabled={!ok}>{t('home.create')}</button>
      <button type="button" class="sf-btn sf-btn--ghost" aria-label={t('common.close')} onClick={onClose}><Icon name="x" /></button>
    </form>
  );
}

function Notice() {
  const [more, setMore] = useState(false);
  const [hidden, setHidden] = useState(false);
  const l = locale.value;
  if (hidden || (prefs.value.noticeDismissed && noticeCtx.value.privateLikely !== true)) return null;
  const n = storageNotice(l, noticeCtx.value);
  const lines = more ? n.lines : n.lines.slice(0, 1);
  return (
    <div class={`sf-home__notice${n.level === 'warn' ? ' is-warn' : ''}`} role="note" data-testid="home-notice">
      <Icon name="info" size={20} />
      <div class="sf-home__noticebody">
        <strong>{n.title}</strong>
        {lines.map((x) => <p>{x}</p>)}
        <div class="sf-home__noticeact">
          <button type="button" class="sf-link" onClick={() => setMore(!more)}>{more ? t('home.showLess') : t('home.showMore')}</button>
          <button type="button" class="sf-link" onClick={() => { setHidden(true); savePrefs({ noticeDismissed: true }); }} data-testid="notice-dismiss">{t('home.dismiss')}</button>
        </div>
      </div>
    </div>
  );
}

type Confirm = { text: string; action: string; run: () => Promise<void> } | null;

function DesignCard({ d, trash, onChanged, onRename, onConfirm }: { d: DesignSummary; trash: boolean; onChanged: () => void; onRename: (d: DesignSummary) => void; onConfirm: (c: Confirm) => void }) {
  const [src, setSrc] = useState<string | null>(d.thumbKey ? thumbUrls.get(d.thumbKey) ?? null : null);
  useEffect(() => { let alive = true; if (d.thumbKey) thumbUrl(d.thumbKey).then((u) => alive && setSrc(u)); return () => { alive = false; }; }, [d.thumbKey]);
  const l = locale.value;
  const fail = (e: unknown) => toast(toStorageErrorLike(e).text(l));
  const close = () => (popover.value = null);
  const act = (fn: () => Promise<unknown>) => async () => { close(); try { await fn(); onChanged(); } catch (e) { fail(e); } };
  const time = trash && d.trashedAt ? t('home.deletedAt', { time: relTime(d.trashedAt, l) }) : t('home.edited', { time: relTime(d.updatedAt, l) });
  const open = () => { if (!trash) void openDesign(d.id); };
  return (
    <div class="sf-dcard" data-testid="design-card" data-id={d.id}>
      <button type="button" class="sf-dcard__thumb" onClick={open} disabled={trash} aria-label={`${t('home.open')}: ${d.name}`}>
        {src ? <img src={src} alt="" decoding="async" style={{ aspectRatio: `${d.size.w}/${d.size.h}` }} /> : <span class="sf-dcard__ph" style={{ aspectRatio: `${d.size.w}/${d.size.h}` }} />}
        {d.pages > 1 && <span class="sf-dcard__pages">{t('home.pages', { n: d.pages })}</span>}
      </button>
      <div class="sf-dcard__row">
        <div class="sf-dcard__meta">
          <div class="sf-dcard__name" title={d.name}>{d.name}</div>
          <div class="sf-dcard__time">{time}</div>
        </div>
        <Pop id={`dm-${d.id}`} width={240} align="end"
          trigger={(o, toggle) => (
            <button type="button" class={`sf-btn sf-btn--ghost sf-dcard__more${o ? ' is-active' : ''}`} aria-label={t('home.menu', { name: d.name })} aria-expanded={o} onClick={toggle} data-testid="design-menu">
              <Icon name="more" />
            </button>
          )}>
          {() => (
            <div class="sf-menu" role="menu">
              {!trash ? (
                <>
                  <button type="button" role="menuitem" class="sf-menu__item" onClick={() => { close(); void openDesign(d.id); }}><Icon name="edit" />{t('home.open')}</button>
                  <button type="button" role="menuitem" class="sf-menu__item" onClick={() => { close(); onRename(d); }} data-testid="menu-rename"><Icon name="text" />{t('home.rename')}</button>
                  <button type="button" role="menuitem" class="sf-menu__item" onClick={act(() => duplicateDesign(d.id, t('file.copyName', { name: d.name })).then(() => toast(t('home.copied'))))} data-testid="menu-duplicate"><Icon name="copy" />{t('home.duplicate')}</button>
                  <button type="button" role="menuitem" class="sf-menu__item" onClick={act(async () => { const r = await getDesign(d.id); if (r) await saveToDevice(r.doc); })} data-testid="menu-download"><Icon name="download" />{t('home.download')}</button>
                  <div class="sf-menu__sep" />
                  <button type="button" role="menuitem" class="sf-menu__item is-danger" onClick={act(async () => { await deleteDesign(d.id); markTrashed(d.id, true); toast(t('home.moved'), { label: t('toast.undo'), run: () => void restoreDesign(d.id).then(() => { markTrashed(d.id, false); onChanged(); }) }, 6000); })} data-testid="menu-trash"><Icon name="trash" />{t('home.toTrash')}</button>
                </>
              ) : (
                <>
                  <button type="button" role="menuitem" class="sf-menu__item" onClick={act(async () => { await restoreDesign(d.id); markTrashed(d.id, false); toast(t('home.restored')); })} data-testid="menu-restore"><Icon name="undo" />{t('home.restore')}</button>
                  <button type="button" role="menuitem" class="sf-menu__item is-danger" onClick={() => { close(); onConfirm({ text: t('home.confirmDelete', { name: d.name }), action: t('home.deleteForever'), run: async () => { await deleteDesign(d.id, { permanent: true }); await afterPermanentDelete(); toast(t('home.deleted')); } }); }} data-testid="menu-delete"><Icon name="trash" />{t('home.deleteForever')}</button>
                </>
              )}
            </div>
          )}
        </Pop>
      </div>
    </div>
  );
}

function RenameDialog({ d, onClose, onDone }: { d: DesignSummary; onClose: () => void; onDone: () => void }) {
  const [v, setV] = useState(d.name);
  return (
    <Modal title={t('rename.title')} onClose={onClose} testid="rename-dialog">
      <form class="sf-fset" onSubmit={async (e) => {
        e.preventDefault();
        const name = v.trim();
        if (!name) return;
        try { await renameDesign(d.id, name); onDone(); onClose(); } catch (err) { toast(toStorageErrorLike(err).text(locale.value)); }
      }}>
        <input class="sf-input" value={v} maxLength={120} aria-label={t('app.fileName')} onInput={(e) => setV((e.currentTarget as HTMLInputElement).value)} />
        <div class="sf-modal__actions">
          <button type="button" class="sf-btn sf-btn--outline has-text" onClick={onClose}>{t('common.cancel')}</button>
          <button type="submit" class="sf-btn sf-btn--primary has-text" disabled={!v.trim()}>{t('common.save')}</button>
        </div>
      </form>
    </Modal>
  );
}

function ConfirmDialog({ c, onClose, onDone }: { c: NonNullable<Confirm>; onClose: () => void; onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <Modal title={c.action} onClose={onClose} testid="confirm-dialog">
      <p class="sf-modal__text">{c.text}</p>
      <div class="sf-modal__actions">
        <button type="button" class="sf-btn sf-btn--outline has-text" onClick={onClose}>{t('common.cancel')}</button>
        <button type="button" class="sf-btn sf-btn--danger has-text" disabled={busy} data-testid="confirm-go"
          onClick={async () => { setBusy(true); try { await c.run(); onDone(); } catch (e) { toast(toStorageErrorLike(e).text(locale.value)); } onClose(); }}>{c.action}</button>
      </div>
    </Modal>
  );
}

export function Home() {
  const [tab, setTab] = useState<'designs' | 'trash'>('designs');
  const [items, setItems] = useState<DesignSummary[] | null>(null);
  const [total, setTotal] = useState(0);
  const [trashN, setTrashN] = useState(0);
  const [limit, setLimit] = useState(PAGE);
  const [custom, setCustom] = useState(false);
  const [renaming, setRenaming] = useState<DesignSummary | null>(null);
  const [confirm, setConfirm] = useState<Confirm>(null);
  const [err, setErr] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const file = useRef<HTMLInputElement>(null);
  const l = locale.value;
  const refresh = () => setTick((x) => x + 1);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [list, n, tn] = await Promise.all([listDesigns({ limit, trash: tab === 'trash' }), countDesigns({ trash: tab === 'trash' }), countDesigns({ trash: true })]);
        if (!alive) return;
        setItems(list); setTotal(n); setTrashN(tn); setErr(null);
      } catch (e) {
        if (alive) { setItems([]); setErr(toStorageErrorLike(e).text(locale.value)); }
      }
    })();
    return () => { alive = false; };
  }, [tab, limit, tick, listVersion.value]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !popover.value && !renaming && !confirm && hasOpenDesign.value) backToEditor(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [renaming, confirm]);

  const last = prefs.value.lastPreset && presetById(prefs.value.lastPreset) ? prefs.value.lastPreset : null;
  const ids = last ? [last, ...POPULAR.filter((x) => x !== last)] : POPULAR;
  const presets = ids.map((id) => PRESETS.find((p) => p.id === id)!).filter(Boolean);

  return (
    <div class="sf-home" data-testid="home" role="region" aria-label={t('home.title')} {...homeDropProps}>
      <header class="sf-home__top">
        <a class="sf-logo" href={l === 'bn' ? '/bn/' : '/'} aria-label={t('app.home')}><Logo full size={30} /></a>
        <div class="sf-top__grow" />
        {hasOpenDesign.value && (
          <button type="button" class="sf-btn sf-btn--outline has-text" onClick={backToEditor} data-testid="home-back"><Icon name="chevron-left" /><span class="sf-btn__text">{t('home.back')}</span></button>
        )}
      </header>
      <div class="sf-home__scroll">
        <div class="sf-home__inner">
          <section class="sf-home__hero">
            <h1>{t('home.title')}</h1>
            <p class="sf-home__sub">{t('home.sub')}</p>
            <div class="sf-sizes">
              {presets.map((p) => (
                <button type="button" class="sf-size" data-preset={p.id} onClick={() => void newDesign({ presetId: p.id })}>
                  <SizeGlyph w={p.w} h={p.h} />
                  <span class="sf-size__name">{p.name[l]}</span>
                  <span class="sf-size__dims">{p.id === last ? t('home.lastUsed') : dims(p, l)}</span>
                </button>
              ))}
              <button type="button" class={`sf-size sf-size--alt${custom ? ' is-on' : ''}`} onClick={() => setCustom(!custom)} data-testid="custom-size-btn">
                <span class="sf-size__glyph" aria-hidden="true"><Icon name="resize" size={24} /></span>
                <span class="sf-size__name">{t('home.custom')}</span>
                <span class="sf-size__dims">{t('home.customHint')}</span>
              </button>
              <button type="button" class="sf-size sf-size--alt" onClick={() => file.current?.click()} data-testid="open-file-btn">
                <span class="sf-size__glyph" aria-hidden="true"><Icon name="uploads" size={24} /></span>
                <span class="sf-size__name">{t('home.openFile')}</span>
                <span class="sf-size__dims">{t('home.openFileHint')}</span>
              </button>
              <button type="button" class="sf-size sf-size--alt" onClick={() => openImport()} data-testid="import-file-btn">
                <span class="sf-size__glyph" aria-hidden="true"><Icon name="templates" size={24} /></span>
                <span class="sf-size__name">{IMPORT_LABEL}</span>
                <span class="sf-size__dims">PDF, SVG or .pptx</span>
              </button>
            </div>
            {custom && <CustomSize onClose={() => setCustom(false)} />}
            <input ref={file} type="file" accept=".json,.gz,application/json,application/gzip" hidden data-testid="open-file-input"
              onChange={(e) => { const el = e.currentTarget as HTMLInputElement; const f = el.files?.[0]; el.value = ''; if (f) void openFromDevice(f); }} />
          </section>

          <Notice />

          <section class="sf-home__list">
            <div class="sf-home__listhead">
              <div class="sf-seg sf-home__tabs" role="tablist" aria-label={t('home.yours')}>
                <button type="button" role="tab" aria-selected={tab === 'designs'} class={tab === 'designs' ? 'is-on' : ''} onClick={() => { setTab('designs'); setLimit(PAGE); }} data-testid="tab-designs">{t('home.yours')}</button>
                <button type="button" role="tab" aria-selected={tab === 'trash'} class={tab === 'trash' ? 'is-on' : ''} onClick={() => { setTab('trash'); setLimit(PAGE); }} data-testid="tab-trash">
                  {t('home.trash')}{trashN > 0 && <span class="sf-home__count">{num(trashN, l)}</span>}
                </button>
              </div>
              {tab === 'trash' && trashN > 0 && (
                <button type="button" class="sf-btn sf-btn--outline has-text sf-danger-text" data-testid="empty-trash"
                  onClick={() => setConfirm({ text: t('home.confirmEmpty', { n: trashN }), action: t('home.emptyTrash'), run: async () => { await emptyTrash(); await afterPermanentDelete(); toast(t('home.deleted')); } })}>
                  <Icon name="trash" /><span class="sf-btn__text">{t('home.emptyTrash')}</span>
                </button>
              )}
            </div>
            {tab === 'trash' && <p class="sf-hint">{t('home.trashNote')}</p>}
            {err && <p class="sf-msg sf-msg--err" role="alert">{err}</p>}
            {items === null && <div class="sf-home__grid" aria-busy="true">{[0, 1, 2, 3].map(() => <div class="sf-dcard is-skel"><span class="sf-dcard__ph" /></div>)}</div>}
            {items && !items.length && !err && <p class="sf-empty sf-home__empty">{tab === 'trash' ? t('home.trashEmpty') : t('home.empty')}</p>}
            {items && items.length > 0 && (
              <div class="sf-home__grid" role="list" data-testid="design-grid">
                {items.map((d) => <DesignCard key={d.id} d={d} trash={tab === 'trash'} onChanged={refresh} onRename={setRenaming} onConfirm={setConfirm} />)}
              </div>
            )}
            {items && total > items.length && (
              <button type="button" class="sf-btn sf-btn--outline has-text sf-home__moreBtn" onClick={() => setLimit(limit + PAGE)}>{t('home.loadMore')}</button>
            )}
          </section>
        </div>
      </div>
      {renaming && <RenameDialog d={renaming} onClose={() => setRenaming(null)} onDone={refresh} />}
      {confirm && <ConfirmDialog c={confirm} onClose={() => setConfirm(null)} onDone={refresh} />}
    </div>
  );
}
