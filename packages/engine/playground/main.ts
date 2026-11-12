import type { DesignDoc, Obj, TextEditState } from '@art/schema';
import { uid, textOf } from '@art/schema';
import { applyImageFilters, createEngine } from '../src';
import { banglaDoc, featuresDoc, loadAsset, loadFont, loadIcon, perfDoc, polishDoc, sampleDoc, BANGLA_TEST } from './fixtures';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const stage = $('stage');
const ta = $<HTMLTextAreaElement>('ta');
const info = $('info');

const engine = createEngine({ loadFont, loadIcon, loadAsset: loadAsset as any });
engine.mount(stage);

const docs: Record<string, () => DesignDoc> = { sample: sampleDoc, features: featuresDoc, bangla: banglaDoc, perf: () => perfDoc(500), polish: polishDoc };
const params = new URLSearchParams(location.search);
const which = params.get('doc') ?? 'sample';
const sel = $<HTMLSelectElement>('docSel');
sel.value = which;
sel.onchange = () => {
  params.set('doc', sel.value);
  location.search = params.toString();
};

const ready = engine.load((docs[which] ?? sampleDoc)()).then(() => {
  document.body.dataset.ready = '1';
});

const refresh = () => {
  const v = engine.getViewport();
  info.textContent = `${Math.round(v.zoom * 100)}% · sel ${engine.getSelection().length} · undo ${engine.canUndo() ? 'yes' : 'no'}`;
};
engine.on('change', refresh);
engine.on('selection', refresh);
engine.on('viewport', refresh);

/* ---------- textarea overlay: the same contract the UI (WP2) uses ---------- */
let editing: string | null = null;
engine.on('textedit', (st: TextEditState | null) => {
  if (!st) {
    editing = null;
    ta.style.display = 'none';
    ta.blur();
    return;
  }
  const o = engine.getObject(st.id);
  if (editing !== st.id && o?.type === 'text') {
    editing = st.id;
    ta.value = textOf(o);
    ta.style.display = 'block';
    ta.focus();
    ta.setSelectionRange(ta.value.length, ta.value.length);
  }
  const r = st.rect;
  const sr = stage.getBoundingClientRect();
  Object.assign(ta.style, {
    left: `${sr.left + r.x}px`,
    top: `${sr.top + r.y}px`,
    width: `${r.w}px`,
    height: `${r.h}px`,
    transformOrigin: '50% 50%',
    transform: `rotate(${r.rot}deg)`,
  });
});
const push = () => editing && engine.updateTextEdit(ta.value, ta.selectionStart, ta.selectionEnd);
ta.addEventListener('input', push);
ta.addEventListener('compositionend', push);
document.addEventListener('selectionchange', () => document.activeElement === ta && push());
ta.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') engine.endTextEdit(true);
});
ta.addEventListener('blur', () => editing && engine.endTextEdit(true));
ta.addEventListener('pointerdown', (e) => {
  const sr = stage.getBoundingClientRect();
  const off = engine.textOffsetAt(e.clientX - sr.left, e.clientY - sr.top);
  if (off !== undefined) {
    e.preventDefault();
    ta.setSelectionRange(off, off);
    push();
  }
});

/* ---------- toolbar ---------- */
const page = () => engine.getActivePage();
$('undo').onclick = () => engine.undo();
$('redo').onclick = () => engine.redo();
$('fit').onclick = () => engine.zoomToFit();
$('group').onclick = () => engine.groupSelection();
$('ungroup').onclick = () => engine.ungroupSelection();
$('dup').onclick = () => engine.duplicateSelection();
$('del').onclick = () => engine.deleteSelection();
$('addText').onclick = () => {
  const id = uid();
  const o: Obj = {
    id, type: 'text', x: 120, y: 120, w: 600, h: 80, rot: 0, opacity: 1, runs: [{ text: 'নতুন লেখা — New text' }], font: 'hind-siliguri', size: 56,
    weight: 700, align: 'left', lineH: 1.25, letterSp: 0, fill: { t: 'solid', c: '#111827' }, autoH: true,
  };
  engine.exec({ type: 'obj.add', pageId: page(), obj: o });
  engine.select([id]);
};
$('addRect').onclick = () => {
  const id = uid();
  engine.exec({ type: 'obj.add', pageId: page(), obj: { id, type: 'shape', shape: 'rect', x: 200, y: 200, w: 240, h: 160, rot: 0, opacity: 1, radius: 16, fill: { t: 'solid', c: '#a78bfa' } } });
  engine.select([id]);
};
$('png').onclick = async () => {
  const c = await engine.renderPage(page(), { scale: 1 });
  const w = window.open();
  w?.document.write(`<img src="${c.toDataURL()}" style="max-width:100%">`);
};

window.addEventListener('keydown', (e) => {
  if (document.activeElement === ta) return;
  const step = e.shiftKey ? 10 : 1;
  const k = e.key;
  if (k === 'ArrowLeft') engine.nudge(-step, 0);
  else if (k === 'ArrowRight') engine.nudge(step, 0);
  else if (k === 'ArrowUp') engine.nudge(0, -step);
  else if (k === 'ArrowDown') engine.nudge(0, step);
  else if (k === 'Delete' || k === 'Backspace') engine.deleteSelection();
  else if ((e.metaKey || e.ctrlKey) && k.toLowerCase() === 'z') e.shiftKey ? engine.redo() : engine.undo();
  else if ((e.metaKey || e.ctrlKey) && k.toLowerCase() === 'd') engine.duplicateSelection();
  else if (k === 'Enter') {
    const s = engine.getSelection();
    if (s.length === 1 && engine.getObject(s[0]!)?.type === 'text') engine.beginTextEdit(s[0]!);
  } else return;
  e.preventDefault();
});

// for Playwright
Object.assign(window as any, { engine, ready, BANGLA_TEST, applyImageFilters, photo: () => loadAsset({ id: 'photo1' }) });
