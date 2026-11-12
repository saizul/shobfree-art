import { useEffect, useState } from 'preact/hooks';
import { storageNotice } from '@art/storage';
import { canRedo, canUndo, dialog, doc, engine, engineKind, exec, isMobile, panel, saveError, saveState } from '../state/store';
import { currentTrashed, noticeCtx, restoreCurrent, savePrefs, flushSafe } from '../lib/session';
import { FileMenuButton, FileMenuItems, OpenFileInput } from './FileMenu';
import { Logo } from './Logo';
import { locale, t, type Locale } from '../i18n';
import { Btn, Pop } from './ui';
import { Icon } from './Icon';
import { toast } from '../state/store';

const MOD = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl+';

export function switchLocale(to: Locale) {
  locale.value = to;
  document.documentElement.lang = to;
  savePrefs({ locale: to });
  const path = location.pathname.replace(/^\/bn(?=\/)/, '');
  const next = (to === 'bn' ? '/bn' : '') + (path.startsWith('/') ? path : '/' + path);
  try { history.replaceState(history.state, '', next + location.search + location.hash); } catch { /* file:// etc */ }
  toast(t('toast.langSwitched'));
}

function FileName() {
  const d = doc.value;
  const [v, setV] = useState(d?.name ?? '');
  useEffect(() => setV(d?.name ?? ''), [d?.name]);
  const commit = () => {
    const name = v.trim() || t('app.untitled');
    if (d && name !== d.name) exec({ type: 'doc.rename', name });
    else setV(d?.name ?? '');
  };
  return (
    <input
      class="sf-filename"
      value={v}
      aria-label={t('app.fileName')}
      placeholder={t('app.untitled')}
      maxLength={120}
      onInput={(e) => setV((e.currentTarget as HTMLInputElement).value)}
      onBlur={commit}
      onKeyDown={(e) => { if (e.key === 'Enter') (e.currentTarget as HTMLInputElement).blur(); if (e.key === 'Escape') { setV(d?.name ?? ''); (e.currentTarget as HTMLInputElement).blur(); } }}
    />
  );
}

const STATUS_ICON = { idle: 'cloud-check', pending: 'rotate', saving: 'rotate', saved: 'cloud-check', error: 'info' } as const;
function statusText(): string {
  const s = saveState.value;
  if (s === 'error') return t('status.error');
  if (s === 'saving' || s === 'pending') return t('app.saving');
  if (s === 'idle') return t('status.idle');
  return t('app.saved');
}

/** Honest storage notice (from @art/storage) + the current save error, if any. */
export function StorageInfo() {
  const n = storageNotice(locale.value, noticeCtx.value);
  const err = saveError.value;
  return (
    <div class="sf-notice" data-testid="storage-notice">
      {err && (
        <div class="sf-msg sf-msg--err sf-notice__err" role="alert">
          <p>{err.text(locale.value)}</p>
          <button type="button" class="sf-link" onClick={() => void flushSafe()}>{t('status.retry')}</button>
        </div>
      )}
      {currentTrashed.value && (
        <div class="sf-msg sf-msg--info sf-notice__err">
          <p>{t('home.inTrash')}</p>
          <button type="button" class="sf-link" onClick={() => void restoreCurrent()}>{t('home.restore')}</button>
        </div>
      )}
      <h3 class={n.level === 'warn' ? 'is-warn' : ''}>{n.title}</h3>
      {n.lines.map((x) => <p>{x}</p>)}
    </div>
  );
}

function SaveStatus() {
  const s = saveState.value;
  return (
    <Pop
      id="storage"
      width={360}
      trigger={(open, toggle) => (
        <button type="button" class={`sf-status is-${s}${open ? ' is-active' : ''}`} onClick={toggle} aria-expanded={open} data-tip={t('app.storageTitle')} data-tip-pos="below" data-testid="save-status" data-state={s}>
          <Icon name={STATUS_ICON[s]} size={18} />
          <span class="sf-status__text" aria-live="polite">{statusText()}</span>
        </button>
      )}
    >
      {() => <StorageInfo />}
    </Pop>
  );
}

export function TopBar() {
  const e = engine.value;
  const mobile = isMobile.value;
  const other: Locale = locale.value === 'bn' ? 'en' : 'bn';
  return (
    <header class="sf-top" role="banner">
      <a class="sf-logo" href={locale.value === 'bn' ? '/bn/' : '/'} aria-label={t('app.home')}>
        <Logo full={!mobile} size={mobile ? 32 : 30} />
      </a>
      {!mobile && <span class="sf-top__sep" aria-hidden="true" />}
      {!mobile && <FileMenuButton />}
      <FileName />
      <OpenFileInput />
      {engineKind.value === 'mock' && !mobile && <span class="sf-badge" title="?mock=1">{t('app.mockNotice')}</span>}
      <div class="sf-top__grow" />
      {!mobile && <SaveStatus />}
      <div class="sf-top__group">
        <Btn icon="undo" label={t('top.undo')} kbd={`${MOD}Z`} disabled={!canUndo.value} onClick={() => e?.undo()} />
        <Btn icon="redo" label={t('top.redo')} kbd={`${MOD}⇧Z`} disabled={!canRedo.value} onClick={() => e?.redo()} />
      </div>
      {!mobile && (
        <>
          <Btn icon="resize" label={t('top.resize')} text={t('top.resize')} onClick={() => (panel.value = 'resize')} />
          <Btn icon="keyboard" label={t('top.help')} kbd="?" onClick={() => (dialog.value = 'shortcuts')} />
          <button type="button" class="sf-btn sf-btn--ghost has-text sf-lang" lang={other} aria-label={t('top.langLabel')} data-tip={t('top.langLabel')} data-tip-pos="below" onClick={() => switchLocale(other)}>
            <Icon name="globe" /> <span class="sf-btn__text">{t('top.lang')}</span>
          </button>
        </>
      )}
      <Btn icon="download" label={t('top.download')} text={mobile ? undefined : t('top.download')} variant="primary" onClick={() => (dialog.value = 'download')} data-testid="download-btn" />
      {mobile && (
        <Pop
          id="topmenu"
          trigger={(open, toggle) => <Btn icon="menu" label={t('top.menu')} active={open} onClick={toggle} />}
        >
          {() => (
            <div class="sf-menu" role="menu" data-testid="mobile-menu">
              <div class={`sf-menu__status is-${saveState.value}`} data-testid="save-status" data-state={saveState.value}><Icon name={STATUS_ICON[saveState.value]} size={18} />{statusText()}</div>
              <FileMenuItems />
              <div class="sf-menu__sep" />
              <button type="button" class="sf-menu__item" lang={other} onClick={() => switchLocale(other)}><Icon name="globe" />{t('top.lang')}</button>
              <button type="button" class="sf-menu__item" onClick={() => { panel.value = 'resize'; }}><Icon name="resize" />{t('top.resize')}</button>
              <button type="button" class="sf-menu__item" onClick={() => (dialog.value = 'shortcuts')}><Icon name="keyboard" />{t('top.help')}</button>
              <div class="sf-notice--inline sf-menu__notice"><StorageInfo /></div>
            </div>
          )}
        </Pop>
      )}
    </header>
  );
}

export { MOD };
