/** File menu (top bar) and the Version history dialog. */
import { useEffect, useRef, useState } from 'preact/hooks';
import { listVersions, type VersionSummary } from '@art/storage';
import { dialog, doc, popover } from '../state/store';
import { locale, t } from '../i18n';
import { makeCopy, openFromDevice, restoreVersionTs, saveToDevice, showHome, snapshotNow, toStorageErrorLike } from '../lib/session';
import { relTime } from '../lib/urlstate';
import { Icon } from './Icon';
import { Modal } from './Dialogs';
import { Pop } from './ui';
import { IMPORT_LABEL, IMPORT_HINT, openImport } from '../import'; // WP23

/** One hidden file input shared by every "Open from device" entry. */
let pickFile: (() => void) | null = null;
export function OpenFileInput() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { pickFile = () => ref.current?.click(); return () => { pickFile = null; }; }, []);
  return (
    <input ref={ref} type="file" accept=".json,.gz,application/json,application/gzip" hidden data-testid="file-open-input"
      onChange={(e) => { const el = e.currentTarget as HTMLInputElement; const f = el.files?.[0]; el.value = ''; if (f) void openFromDevice(f); }} />
  );
}

/** Menu entries (used by the desktop File popover and the mobile top menu). */
export function FileMenuItems() {
  const close = () => (popover.value = null);
  const item = (icon: string, label: string, run: () => void, testid: string, hint?: string) => (
    <button type="button" role="menuitem" class="sf-menu__item" data-testid={testid} onClick={() => { close(); run(); }}>
      <Icon name={icon} />
      <span class="sf-menu__label">{label}{hint && <small>{hint}</small>}</span>
    </button>
  );
  return (
    <>
      {item('plus', t('file.new'), () => void showHome(), 'file-new')}
      {item('copy', t('file.copy'), () => void makeCopy(), 'file-copy')}
      <div class="sf-menu__sep" />
      {item('download', t('file.saveDevice'), () => void saveToDevice(), 'file-save', t('file.saveDeviceHint'))}
      {item('uploads', t('file.openDevice'), () => pickFile?.(), 'file-open')}
      {item('templates', IMPORT_LABEL, () => openImport(), 'file-import', IMPORT_HINT)}
      <div class="sf-menu__sep" />
      {item('rotate', t('file.versions'), () => (dialog.value = 'versions'), 'file-versions')}
      {item('find', t('find.title'), () => (dialog.value = 'find'), 'file-find')}
      {item('grid-view', t('pages.grid'), () => (dialog.value = 'pages'), 'file-pages')}
      {item('share', t('share.button'), () => (dialog.value = 'share'), 'file-share')}
      {item('templates', t('file.yourDesigns'), () => void showHome(), 'file-home')}
    </>
  );
}

export function FileMenuButton() {
  return (
    <Pop id="filemenu" width={280}
      trigger={(open, toggle) => (
        <button type="button" class={`sf-btn sf-btn--ghost has-text sf-filebtn${open ? ' is-active' : ''}`} aria-expanded={open} aria-haspopup="menu" onClick={toggle} data-testid="file-menu-btn">
          <span class="sf-btn__text">{t('file.menu')}</span><Icon name="chevron-down" size={16} />
        </button>
      )}>
      {() => <div class="sf-menu" role="menu" aria-label={t('file.menuLabel')} data-testid="file-menu"><FileMenuItems /></div>}
    </Pop>
  );
}

export function VersionsDialog() {
  const d = doc.value!;
  const [list, setList] = useState<VersionSummary[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const l = locale.value;
  const load = () => listVersions(d.id).then(setList, (e) => { setList([]); setErr(toStorageErrorLike(e).text(locale.value)); });
  useEffect(() => { void load(); }, [d.id]);
  const full = (ts: number) => new Intl.DateTimeFormat(l === 'bn' ? 'bn-BD' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(ts);
  return (
    <Modal title={t('ver.title')} onClose={() => (dialog.value = null)} wide testid="versions-dialog">
      <p class="sf-hint">{t('ver.hint')}</p>
      <button type="button" class="sf-btn sf-btn--soft has-text" disabled={busy} data-testid="version-save"
        onClick={async () => { setBusy(true); await snapshotNow(); await load(); setBusy(false); }}>
        <Icon name="plus" /><span class="sf-btn__text">{t('ver.saveNow')}</span>
      </button>
      {err && <p class="sf-msg sf-msg--err" role="alert">{err}</p>}
      {list === null && <p class="sf-hint" role="status">{t('panel.loading')}</p>}
      {list && !list.length && !err && <p class="sf-empty">{t('ver.none')}</p>}
      {list && list.length > 0 && (
        <ul class="sf-versions" data-testid="version-list">
          {list.map((v) => (
            <li class="sf-version" data-testid="version-item">
              <div class="sf-version__meta">
                <strong>{relTime(v.ts, l)}</strong>
                <span>{full(v.ts)} · {v.pages === 1 ? t('ver.meta1', { w: v.size.w, h: v.size.h }) : t('ver.meta', { pages: v.pages, w: v.size.w, h: v.size.h })}</span>
              </div>
              <button type="button" class="sf-btn sf-btn--outline has-text" disabled={busy} data-testid="version-restore"
                onClick={async () => { setBusy(true); await restoreVersionTs(v.ts); setBusy(false); }}>{t('ver.restore')}</button>
            </li>
          ))}
        </ul>
      )}
      <p class="sf-hint">{t('ver.current')}</p>
    </Modal>
  );
}

