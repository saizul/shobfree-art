import './tokens.css';
import './editor.css';
import './home.css';
import { useEffect, useRef, useState } from 'preact/hooks';
import { effect } from '@preact/signals';
import type { Engine } from '@art/schema';
import { locale, t, type Locale } from './i18n';
import { bindEngine, dialog, doc, engine, isMobile, panel, popover, selection, view } from './state/store';
import { createEditorEngine } from './lib/boot';
import { startSession } from './lib/session';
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

export interface EditorAppProps {
  /** UI language; /bn/editor/ passes 'bn'. */
  locale?: Locale;
}

let started = false;

export function EditorApp({ locale: initial = 'en' }: EditorAppProps) {
  if (!started) {
    started = true;
    locale.value = initial;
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
  }), []);

  useEffect(() => { document.documentElement.lang = locale.value; }, [locale.value]);

  const mobile = isMobile.value;
  const home = view.value === 'home';
  return (
    <div class={`sf-app${mobile ? ' is-mobile' : ''}${tablet ? ' is-tablet' : ''}${home ? ' is-home' : ''}`} lang={locale.value} data-locale={locale.value}>
      <TopBar />
      <div class="sf-main">
        {!mobile && <Rail />}
        {!mobile && <PanelHost />}
        <main class="sf-stage" aria-label={doc.value?.name ?? t('app.untitled')}>
          {!mobile && <ContextToolbar />}
          <Workspace onHost={(el) => (host.current = el)} />
          {mobile && <MobilePages />}
          {!mobile && <PageStrip />}
        </main>
      </div>
      {mobile && <ContextToolbar />}
      {mobile && <PanelHost />}
      {mobile && <TabBar />}
      {dialog.value === 'download' && doc.value && <DownloadDialog />}
      {dialog.value === 'shortcuts' && <ShortcutsDialog />}
      {dialog.value === 'versions' && doc.value && <VersionsDialog />}
      {home && <Home />}
      <Toasts />
    </div>
  );
}
