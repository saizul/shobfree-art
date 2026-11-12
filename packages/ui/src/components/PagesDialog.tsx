/** Page manager grid (drag to reorder), page notes and Find & replace (WP14). */
import { useMemo, useState } from 'preact/hooks';
import type { Page } from '@art/schema';
import { dialog, doc, engine, exec, pageId, toast } from '../state/store';
import { t } from '../i18n';
import { Icon } from './Icon';
import { Modal } from './Dialogs';
import { Thumb } from './PageStrip';
import { addPage, duplicatePage, movePage, removePage } from '../lib/actions';
import { findAll, replaceAllCmd } from '../lib/findreplace';
import { Toggle } from './ui';

/** Page notes live in an optional `notes` field (requested as an additive schema field, see docs/art/requests/WP14-app-data.md). */
export const notesOf = (p: Page | null | undefined) => ((p as (Page & { notes?: string }) | null | undefined)?.notes ?? '');
export function setNotes(id: string, notes: string) {
  exec({ type: 'page.update', pageId: id, patch: { notes: notes || undefined } as Partial<Omit<Page, 'objects' | 'id'>> });
}

export function PagesDialog() {
  const d = doc.value!;
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const ar = d.size.w / d.size.h;
  return (
    <Modal title={t('pages.grid')} onClose={() => (dialog.value = null)} wide testid="pages-dialog">
      <p class="sf-hint">{t('pages.gridHint')}</p>
      <div class="sf-pagegrid" role="list">
        {d.pages.map((p, i) => (
          <div role="listitem" class={`sf-pagecard${p.id === pageId.value ? ' is-active' : ''}${drag === p.id ? ' is-drag' : ''}${over === i ? ' is-over' : ''}`} draggable data-page={i}
            onDragStart={(e) => { setDrag(p.id); e.dataTransfer?.setData('text/plain', p.id); }}
            onDragEnd={() => { setDrag(null); setOver(null); }}
            onDragOver={(e) => { e.preventDefault(); setOver(i); }}
            onDrop={(e) => { e.preventDefault(); if (drag && drag !== p.id) movePage(drag, i); setDrag(null); setOver(null); }}>
            <button type="button" class="sf-pagecard__thumb" style={{ aspectRatio: `${ar}` }} onClick={() => { void engine.value?.setActivePage(p.id); dialog.value = null; }} aria-label={t('pages.of', { n: i + 1, m: d.pages.length })}>
              <Thumb p={p} w={d.size.w} h={d.size.h} version={JSON.stringify(p).length} />
            </button>
            <div class="sf-pagecard__bar">
              <span>{i + 1}{p.name ? ` · ${p.name}` : ''}</span>
              {notesOf(p) && <Icon name="notes" size={14} />}
              <span class="sf-grow" />
              <button type="button" class="sf-iconbtn" aria-label={t('pages.dup')} data-tip={t('pages.dup')} onClick={() => void duplicatePage(p.id)}><Icon name="copy" size={16} /></button>
              <button type="button" class="sf-iconbtn" aria-label={t('pages.del')} data-tip={t('pages.del')} disabled={d.pages.length < 2} onClick={() => removePage(p.id)}><Icon name="trash" size={16} /></button>
            </div>
          </div>
        ))}
        <button type="button" class="sf-pagecard sf-pagecard--add" style={{ aspectRatio: `${ar}` }} onClick={() => void addPage()}><Icon name="plus" size={28} />{t('pages.add')}</button>
      </div>
    </Modal>
  );
}

export function NotesBody() {
  const d = doc.value;
  const p = d?.pages.find((x) => x.id === pageId.value);
  const [v, setV] = useState(notesOf(p));
  if (!p) return null;
  return (
    <div class="sf-popbody sf-notes">
      <h3 class="sf-popbody__title">{t('notes.title')}</h3>
      <textarea class="sf-textarea" rows={6} value={v} placeholder={t('notes.placeholder')} onInput={(e) => setV((e.currentTarget as HTMLTextAreaElement).value)} onBlur={() => v !== notesOf(p) && setNotes(p.id, v)} data-testid="page-notes" />
      <p class="sf-hint">{t('notes.hint')}</p>
    </div>
  );
}

export function FindDialog() {
  const d = doc.value!;
  const [q, setQ] = useState('');
  const [rep, setRep] = useState('');
  const [mc, setMc] = useState(false);
  const [whole, setWhole] = useState(false);
  const hits = useMemo(() => findAll(d, q, mc, whole), [d, q, mc, whole]);
  const total = hits.reduce((a, h) => a + h.count, 0);
  const go = async (i: number) => {
    const h = hits[i];
    if (!h || !engine.value) return;
    await engine.value.setActivePage(h.pageId);
    engine.value.select([h.id]);
  };
  return (
    <Modal title={t('find.title')} onClose={() => (dialog.value = null)} testid="find-dialog">
      <label class="sf-field"><span>{t('find.find')}</span><input value={q} onInput={(e) => setQ((e.currentTarget as HTMLInputElement).value)} data-testid="find-q" /></label>
      <label class="sf-field"><span>{t('find.replace')}</span><input value={rep} onInput={(e) => setRep((e.currentTarget as HTMLInputElement).value)} data-testid="find-rep" /></label>
      <Toggle label={t('find.case')} checked={mc} onChange={setMc} />
      <Toggle label={t('find.whole')} checked={whole} onChange={setWhole} />
      <p class="sf-hint" data-testid="find-count">{q ? t('find.count', { n: total, m: hits.length }) : t('find.hint')}</p>
      <ul class="sf-findlist">
        {hits.slice(0, 50).map((h, i) => (
          <li><button type="button" onClick={() => void go(i)}><span class="sf-findlist__p">{t('pages.page', { n: h.pageIndex + 1 })}</span>{h.text.slice(0, 80)}</button></li>
        ))}
      </ul>
      <button type="button" class="sf-btn sf-btn--primary has-text sf-wide" disabled={!total} data-testid="find-replace-all"
        onClick={() => { const c = replaceAllCmd(d, q, rep, mc, whole); if (c) { exec(c); toast(t('find.done', { n: total }), { label: t('toast.undo'), run: () => engine.value?.undo() }); } }}>
        {t('find.replaceAll')}
      </button>
    </Modal>
  );
}
