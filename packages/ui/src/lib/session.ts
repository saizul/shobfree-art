/**
 * Session glue between the engine, @art/storage and the URL:
 * autosave (+ thumbnails), open/new/copy/import/export, start screen, prefs and the storage notice.
 */
import { signal } from '@preact/signals';
import { newDoc, presetById, type Command, type DesignDoc, type Engine } from '@art/schema';
import {
  createAutosaver, duplicateDesign, exportProject, getDesign, getPrefs, importProject, isPrivateModeLikely, isSafari,
  isQuotaError, projectFileName, restoreDesign, restoreVersion, saveDesign, setPrefs, storageEstimate, StorageError,
  decodeShare, parseShareHash,
  type Autosaver, type Prefs, type StorageNoticeContext,
} from '@art/storage';
import { locale, t } from '../i18n';
import { dialog, doc, engine, guides, panel, popover, readOnly, saveError, saveState, toast, tplCat, view } from '../state/store';
import { designUrl, homeUrl, newDesignUrl, thumbScale, type StartState } from './urlstate';
import { adoptDocAssets } from './assets';
import { loadRecents } from './recents';
import { downloadBlob } from './exporter';
import { templatesIn } from './content';
import { applyTemplate } from './actions';

export const prefs = signal<Prefs>({ locale: 'en', grid: false, snap: true });
export const noticeCtx = signal<StorageNoticeContext>({});
/** There is a design in the editor worth going back to (saved, or edited). */
export const hasOpenDesign = signal(false);
/** The open design is in the trash. */
export const currentTrashed = signal(false);
/** Bumped whenever the stored designs list may have changed (home screen re-reads). */
export const listVersion = signal(0);

let saver: Autosaver | null = null;
let loading = 0;
let pristine = true; // a fresh design nobody touched yet: never saved
let lastDoc: DesignDoc | null = null;
let urlFor = ''; // design id the address bar points to
let editorHref = ''; // where "back to design" returns

export function toStorageErrorLike(e: unknown): StorageError {
  if (e instanceof StorageError) return e;
  if (isQuotaError(e)) return new StorageError('quota');
  return new StorageError('unknown', e instanceof Error ? e.message : String(e));
}

const fingerprint = (d: DesignDoc) => JSON.stringify([d.name, d.size, d.pages, d.assets]);
const errText = (e: unknown) => toStorageErrorLike(e).text(locale.value);

function setUrl(u: string) {
  try { history.replaceState(history.state, '', u + location.hash); } catch { /* sandboxed */ }
}

function onChange(d: DesignDoc, cmd: Command | null) {
  const prev = lastDoc;
  lastDoc = d;
  if (loading) return;
  // silent engine fixes (cmd = null) only count when the content really changed (mock undo/redo also send null)
  if (!cmd && (!prev || fingerprint(prev) === fingerprint(d))) return;
  if (pristine) {
    if (!cmd) return;
    pristine = false;
  }
  hasOpenDesign.value = true;
  saver?.notifyChange();
}

async function makeThumb(): Promise<Blob | null> {
  const e = engine.value;
  const d = doc.value;
  if (!e || !d?.pages[0]) return null;
  try {
    const c = await e.renderPage(d.pages[0].id, { scale: thumbScale(d.size.w, d.size.h, 400) });
    return await new Promise<Blob | null>((ok) => c.toBlob((b) => ok(b), 'image/webp', 0.8));
  } catch {
    return null;
  }
}

function onStatus(s: 'idle' | 'pending' | 'saving' | 'saved' | 'error', err?: unknown) {
  saveState.value = s;
  saveError.value = s === 'error' && err ? toStorageErrorLike(err) : null;
  if (s === 'saved') {
    const d = doc.value;
    if (d && urlFor !== d.id && view.value === 'editor') {
      urlFor = d.id;
      setUrl(designUrl(location.pathname, location.search, d.id));
    }
    listVersion.value++;
    if (noticeCtx.value.persisted !== true) setTimeout(() => void refreshNotice(), 400); // persist() was asked after the first save
  }
}

export async function refreshNotice(): Promise<void> {
  try {
    const [est, priv] = await Promise.all([storageEstimate(), isPrivateModeLikely()]);
    noticeCtx.value = { persisted: est.persisted, privateLikely: priv, safari: isSafari(), ...(est.ratio !== undefined ? { ratio: est.ratio } : {}) };
  } catch { /* keep defaults */ }
}

/** Writes pending changes; never throws (errors show in the status). */
export async function flushSafe(): Promise<boolean> {
  try { await saver?.flush(); return true; } catch { return false; }
}

async function loadDoc(d: DesignDoc, fresh: boolean) {
  const e = engine.value;
  if (!e) return;
  loading++;
  try { await e.load(d); } finally { loading--; }
  lastDoc = doc.value;
  pristine = fresh;
  hasOpenDesign.value = !fresh;
  popover.value = null;
  void adoptDocAssets(d);
}

/** Opens a stored design. Resolves false when it does not exist in this browser. */
export async function openDesign(id: string): Promise<boolean> {
  await flushSafe();
  let rec;
  try { rec = await getDesign(id); } catch (e) { toast(errText(e)); return false; }
  if (!rec) return false;
  await loadDoc(rec.doc, false);
  currentTrashed.value = !!rec.trashedAt;
  saveState.value = 'saved';
  saveError.value = null;
  urlFor = id;
  setUrl(designUrl(location.pathname, location.search, id));
  view.value = 'editor';
  if (!rec.thumbKey) void addMissingThumb(id); // imported files have no thumbnail yet
  if (rec.trashedAt) toast(t('home.inTrash'), { label: t('home.restore'), run: () => void restoreCurrent() }, 8000);
  return true;
}

async function addMissingThumb(id: string) {
  const e = engine.value;
  if (!e || doc.value?.id !== id) return;
  await flushSafe();
  const b = await makeThumb();
  if (!b || doc.value?.id !== id) return;
  try { await saveDesign(e.toDoc(), b); listVersion.value++; } catch { /* the next autosave retries */ }
}

/** Starts a new, empty design (not stored until the first edit). */
export async function newDesign(o: { presetId?: string; w?: number; h?: number } = {}, writeUrl = true, show = true): Promise<void> {
  await flushSafe();
  const name = t('app.untitled');
  const p = o.presetId && presetById(o.presetId) ? o.presetId : undefined;
  const d = p ? newDoc({ presetId: p, name }) : o.w && o.h ? newDoc({ w: o.w, h: o.h, name }) : newDoc({ presetId: prefs.value.lastPreset && presetById(prefs.value.lastPreset) ? prefs.value.lastPreset : 'fb-post', name });
  await loadDoc(d, true);
  currentTrashed.value = false;
  saveState.value = 'idle';
  saveError.value = null;
  urlFor = '';
  if (writeUrl) setUrl(newDesignUrl(location.pathname, location.search, p ? { presetId: p } : { w: d.size.w, h: d.size.h }));
  if (p) rememberPreset(p);
  if (show) view.value = 'editor';
}

/** After a permanent delete on the start screen: forget the open design if it no longer exists. */
export async function afterPermanentDelete() {
  const d = doc.value;
  if (!d || pristine) return;
  const still = await getDesign(d.id).catch(() => undefined);
  if (!still) {
    await newDesign({}, false, false);
    editorHref = '';
  }
}

/** Keep the open design's trash flag in sync with start-screen actions. */
export function markTrashed(id: string, trashed: boolean) {
  if (doc.value?.id === id) currentTrashed.value = trashed;
}

export function rememberPreset(id: string) {
  if (prefs.value.lastPreset === id) return;
  prefs.value = { ...prefs.value, lastPreset: id };
  setPrefs({ lastPreset: id }).catch(() => {});
}

export function savePrefs(patch: Partial<Prefs>) {
  prefs.value = { ...prefs.value, ...patch };
  setPrefs(patch).catch(() => {});
}

/** Restores the open design from the trash. */
export async function restoreCurrent() {
  const d = doc.value;
  if (!d) return;
  try { await restoreDesign(d.id); currentTrashed.value = false; listVersion.value++; toast(t('home.restored')); } catch (e) { toast(errText(e)); }
}

/** File menu: duplicate the open design and switch to the copy. */
export async function makeCopy() {
  const d = doc.value;
  if (!d) return;
  if (pristine) { toast(t('file.nothingYet')); return; }
  if (!(await flushSafe())) { toast(t('file.saveFirst')); return; }
  try {
    const s = await duplicateDesign(d.id, t('file.copyName', { name: d.name }));
    await openDesign(s.id);
    toast(t('file.copied'));
  } catch (e) { toast(errText(e)); }
}

/** Download a .shobfree.json project file. */
export async function saveToDevice(d: DesignDoc | null = engine.value?.toDoc() ?? null) {
  if (!d) return;
  try {
    downloadBlob(await exportProject(d), projectFileName(d));
    toast(t('file.savedDevice'));
  } catch (e) { toast(errText(e)); }
}

/** Open a project file (imports it into this browser, then opens it). */
export async function openFromDevice(f: File) {
  await flushSafe();
  try {
    const d = await importProject(f);
    listVersion.value++;
    await openDesign(d.id);
    toast(t('file.opened', { name: d.name }));
  } catch (e) {
    const se = toStorageErrorLike(e);
    toast(se.code === 'invalid' ? t('file.badFile') : se.text(locale.value), undefined, 5000);
  }
}

/** Explicit version ("Save version now"). */
export async function snapshotNow() {
  const e = engine.value;
  if (!e) return;
  if (pristine) { toast(t('file.nothingYet')); return; }
  await flushSafe();
  try { await saveDesign(e.toDoc(), (await makeThumb()) ?? undefined, { snapshot: true }); toast(t('ver.saved')); } catch (err) { toast(errText(err)); }
}

/** Restore a version as one undoable step. */
export async function restoreVersionTs(ts: number) {
  const e = engine.value;
  const d = doc.value;
  if (!e || !d) return;
  await flushSafe();
  try {
    const old = await restoreVersion(d.id, ts);
    e.exec({ type: 'doc.replace', doc: { ...old, id: d.id } });
    await flushSafe();
    dialog.value = null;
    toast(t('ver.restored'), { label: t('toast.undo'), run: () => e.undo() }, 6000);
  } catch (err) { toast(errText(err)); }
}

/** Show the start screen over the editor (the design is saved first). */
export async function showHome() {
  await flushSafe();
  editorHref = location.pathname + location.search;
  dialog.value = null;
  popover.value = null;
  view.value = 'home';
  setUrl(homeUrl(location.pathname, location.search));
}

export function backToEditor() {
  if (!hasOpenDesign.value) return;
  view.value = 'editor';
  if (editorHref) setUrl(editorHref);
}

async function applyTemplateById(id: string) {
  try {
    const m = (await templatesIn(null)).find((x) => x.id === id);
    if (m) await applyTemplate(m);
  } catch { /* ignore unknown template */ }
}

/* ---------- share links (#d= edit a copy, #v= view only; WP14) ---------- */
function clearHash() {
  try { history.replaceState(history.state, '', location.pathname + location.search); } catch { /* sandboxed */ }
}

/** Opens the design carried in a share-link fragment. Returns false when the hash is not a share link. */
export async function openShared(hash: string): Promise<boolean> {
  const sh = parseShareHash(hash);
  if (!sh) return false;
  await flushSafe();
  let d: DesignDoc;
  try { d = await decodeShare(sh.payload); } catch { toast(t('share.badLink'), undefined, 6000); clearHash(); return false; }
  currentTrashed.value = false;
  saveError.value = null;
  urlFor = '';
  view.value = 'editor';
  if (sh.mode === 'view') {
    readOnly.value = true;
    panel.value = null;
    await loadDoc(d, true); // pristine: never stored unless the visitor makes an editable copy
    saveState.value = 'idle';
    engine.value?.select([]);
    return true;
  }
  readOnly.value = false;
  await loadDoc(d, false);
  clearHash();
  setUrl(newDesignUrl(location.pathname, location.search.replace(/[?&]d=[^&]*/, ''), { w: d.size.w, h: d.size.h }));
  saver?.notifyChange();
  toast(t('share.openedCopy'), undefined, 5000);
  return true;
}

/** View-only link → an editable local copy (stored in this browser). */
export function editSharedCopy() {
  if (!readOnly.value) return;
  readOnly.value = false;
  pristine = false;
  hasOpenDesign.value = true;
  clearHash();
  saver?.notifyChange();
  toast(t('share.openedCopy'), undefined, 5000);
}

/** Called once after the engine is mounted. */
export async function startSession(e: Engine, start: StartState): Promise<void> {
  saver?.dispose();
  saver = createAutosaver(() => (pristine ? null : engine.value?.toDoc()), makeThumb, { onStatus });
  e.on('change', onChange);
  void loadRecents();
  void refreshNotice();
  try { prefs.value = await getPrefs(); } catch { /* defaults */ }
  guides.value = { ...guides.value, snap: prefs.value.snap, grid: prefs.value.grid ? 40 : 0 };
  e.setGuides({ snap: guides.value.snap, rulers: guides.value.rulers, grid: guides.value.grid, smartGuides: guides.value.snap });
  addEventListener('hashchange', () => { if (parseShareHash(location.hash)) void openShared(location.hash); });
  if (await openShared(location.hash)) return;
  if (start.cat) tplCat.value = start.cat;
  if (start.panel) panel.value = start.panel;
  else if (start.cat) panel.value = 'templates';
  const it = start.intent;
  if (it.kind === 'open') {
    if (await openDesign(it.id)) return;
    await newDesign({}, false, false);
    view.value = 'home';
    setUrl(homeUrl(location.pathname, location.search));
    toast(t('home.notFound'), undefined, 6000);
    return;
  }
  if (it.kind === 'new') {
    await newDesign({ presetId: it.presetId, w: it.w, h: it.h }, false);
    if (it.template) await applyTemplateById(it.template);
    return;
  }
  await newDesign({}, false, false);
  view.value = 'home';
}

/** Test/debug hook. */
export const _session = { get pristine() { return pristine; }, flush: flushSafe };
