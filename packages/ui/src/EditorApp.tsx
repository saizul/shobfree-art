import './tokens.css';
import './editor.css';
import './home.css';
import './wp14.css';
import { useEffect, useRef, useState } from 'preact/hooks';
import { effect } from '@preact/signals';
import type { Engine } from '@art/schema';
import { locale, t, type Locale } from './i18n';
import { bindEngine, dialog, doc, engine, isMobile, paintStyle, panel, popover, readOnly, selected, selection, toast, updateSelected, view } from './state/store';
import { styleFor } from './lib/style';
import { loadMediaHooks } from './lib/media-hooks';
import { createEditorEngine } from './lib/boot';
import { editSharedCopy, startSession } from './lib/session';
import { ShareDialog } from './components/ShareDialog';
import { FindDialog, PagesDialog } from './components/PagesDialog';
import { Icon } from './components/Icon';
import { parseStart } from './lib/urlstate';
import { Home } from './components/Home';
import { VersionsDialog } from './components/FileMenu';
import { installShortcuts } from './lib/shortcuts';
import { TopBar } from './components/TopBar';
import { PanelHost, Rail, TabBar, preloadPanel } from './components/Rail';
import { ContextToolbar } from './components/ContextToolbar';
import { Workspace } from './components/Workspace';
import { MobilePages, PageStrip } from './components/PageStrip';
import { DownloadDialog, ShortcutsDialog, Toasts } from './components/Dialogs';
import { MediaHost } from './media'; // WP17 hook
import { ImportHost } from './import'; // WP23 hook

export interface EditorAppProps {
  /** Ignored: the editor UI is English-only (kept so old mount files still type-check). */
  locale?: Locale;
}

let started = false;

export function EditorApp(_props: EditorAppProps) {
  if (!started) {
    started = true;
    locale.value = 'en';
  }
  const host = useRef<HTMLDivElement | null>(null);
  const [tablet, setTablet] = useState(false);

  // responsive mode
  useEffect(() => {
    const mm = matchMedia('(max-width: 767px)');
    const tm = matchMedia('(min-width: 768px) and (max-width: 1023px)');
    const set = () => {
      const was = isMobile.value;
      isMobile.value = mm.matches;
      setTablet(tm.matches);
      if (mm.matches && !was) panel.value = null;
    };
    set();
    mm.addEventListener('change', set);
    tm.addEventListener('change', set);
    return () => { mm.removeEventListener('change', set); tm.removeEventListener('change', set); };
  }, []);

  // engine lifecycle
  useEffect(() => {
    let e: Engine | null = null;
    let off: (() => void) | null = null;
    let dead = false;
    (async () => {
      e = await createEditorEngine();
      if (dead) return;
      off = bindEngine(e);
      e.mount(host.current!);
      await startSession(e, parseStart(location.search));
      if (!isMobile.value) void preloadPanel(panel.value ?? 'templates');
    })();
    void loadMediaHooks();
    const unKeys = installShortcuts();
    // test hook (mock mode or automated browsers only): lets Playwright read the current document
    if (new URLSearchParams(location.search).get('mock') === '1' || navigator.webdriver) (window as any).__sfaDoc = () => doc.value;
    return () => { dead = true; unKeys(); off?.(); e?.destroy(); engine.value = null; };
  }, []);

  // close popovers on selection change; on phones a new selection closes the sheet
  useEffect(() => effect(() => {
    const ids = selection.value;
    popover.value = null;
    if (isMobile.value && ids.length) panel.value = null;
    // format painter: paint the copied style on the next element picked
    const ps = paintStyle.peek();
    if (ps && ids.length && !ids.includes(ps.src)) {
      paintStyle.value = null;
      queueMicrotask(() => { updateSelected((o) => styleFor(ps.style, o)); toast(t('tb.painted')); });
    }
  }), []);
  useEffect(() => effect(() => { document.body.classList.toggle('sf-painting', !!paintStyle.value); }), []);

  useEffect(() => { document.documentElement.lang = locale.value; }, [locale.value]);

  const mobile = isMobile.value;
  const home = view.value === 'home';
  const ro = readOnly.value;
  return (
    <div class={`sf-app${mobile ? ' is-mobile' : ''}${tablet ? ' is-tablet' : ''}${home ? ' is-home' : ''}${ro ? ' is-readonly' : ''}`} lang={locale.value} data-locale={locale.value}>
      <TopBar />
      <div class="sf-main">
        {!mobile && !ro && <Rail />}
        {!mobile && !ro && <PanelHost />}
        <main class="sf-stage" aria-label={doc.value?.name ?? t('app.untitled')}>
          {!mobile && !ro && <ContextToolbar />}
          <Workspace onHost={(el) => (host.current = el)} />
          {ro && (
            <div class="sf-robar" role="region" aria-label={t('share.viewOnly')} data-testid="readonly-bar">
              <Icon name="eye" size={18} />
              <span>{t('share.roText')}</span>
              <button type="button" class="sf-btn sf-btn--primary has-text" onClick={editSharedCopy} data-testid="edit-copy"><Icon name="edit" />{t('share.editCopy')}</button>
            </div>
          )}
          {mobile && <MobilePages />}
          {!mobile && <PageStrip />}
        </main>
      </div>
      {mobile && !ro && <ContextToolbar />}
      {mobile && !ro && <PanelHost />}
      {mobile && !ro && <TabBar />}
      {dialog.value === 'download' && doc.value && <DownloadDialog />}
      {dialog.value === 'share' && doc.value && <ShareDialog />}
      {dialog.value === 'pages' && doc.value && <PagesDialog />}
      {dialog.value === 'find' && doc.value && <FindDialog />}
      {dialog.value === 'shortcuts' && <ShortcutsDialog />}
      {dialog.value === 'versions' && doc.value && <VersionsDialog />}
      {home && <Home />}
      <MediaHost />
      <ImportHost />
      <Toasts />
    </div>
  );
}
