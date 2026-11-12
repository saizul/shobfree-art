import type { Obj, TextObj } from '@art/schema';
import { dialog, engine, paintStyle, readOnly, tool, view, panel, popover, selection, single, textEdit, updateSelected } from '../state/store';
import { addFiles } from './assets';
import { addImage, addShape, addText, copy, duplicate, group, nudge, paste, removeSelected, selectAll, ungroup, zoomBy } from './actions';
import { isTyping } from './dom';
import { keyToAction, type ShortcutAction } from './keymap';

function run(a: NonNullable<ShortcutAction>): boolean {
  const e = engine.value;
  if (!e) return false;
  if (typeof a === 'object') { if (!selection.value.length) return false; nudge(...a.nudge); return true; }
  const txt = single.value?.type === 'text' ? (single.value as TextObj) : null;
  switch (a) {
    case 'undo': e.undo(); return true;
    case 'redo': e.redo(); return true;
    case 'copy': copy(); return true;
    case 'duplicate': duplicate(); return true;
    case 'group': group(); return true;
    case 'ungroup': ungroup(); return true;
    case 'delete': if (!selection.value.length) return false; removeSelected(); return true;
    case 'selectAll': selectAll(); return true;
    case 'zoomIn': zoomBy(1.25); return true;
    case 'zoomOut': zoomBy(0.8); return true;
    case 'fit': e.zoomToFit(); return true;
    case 'text': addText('heading'); return true;
    case 'rect': addShape('rect'); return true;
    case 'help': dialog.value = 'shortcuts'; return true;
    case 'find': dialog.value = 'find'; return true;
    case 'draw': panel.value = 'draw'; tool.value = 'pen'; return true;
    case 'escape':
      if (paintStyle.value) paintStyle.value = null;
      else if (tool.value !== 'select') tool.value = 'select';
      else if (popover.value) popover.value = null;
      else if (dialog.value) dialog.value = null;
      else if (selection.value.length) e.select([]);
      else if (panel.value) panel.value = null;
      return true;
    case 'edit': if (!txt || txt.locked) return false; e.beginTextEdit(txt.id); return true;
    case 'bold': if (!txt) return false; updateSelected({ weight: txt.weight >= 600 ? 400 : 700 } as Partial<Obj>); return true;
    case 'italic': if (!txt) return false; updateSelected({ italic: !txt.italic } as Partial<Obj>); return true;
    case 'underline': if (!txt) return false; updateSelected({ underline: !txt.underline } as Partial<Obj>); return true;
  }
  return false;
}

export function installShortcuts(): () => void {
  const onKey = (ev: KeyboardEvent) => {
    if (view.value === 'home') return;
    if (textEdit.value) return; // the overlay textarea owns the keyboard
    if (isTyping(ev) && ev.key !== 'Escape') return;
    if (dialog.value && ev.key !== 'Escape') return;
    const a = keyToAction(ev);
    if (!a) return;
    if (readOnly.value && !(typeof a === 'string' && ['zoomIn', 'zoomOut', 'fit', 'help', 'escape'].includes(a))) return;
    if (run(a)) ev.preventDefault();
  };
  const onPaste = async (ev: ClipboardEvent) => {
    if (view.value === 'home' || readOnly.value || textEdit.value || isTyping(ev)) return;
    const files = [...(ev.clipboardData?.files ?? [])];
    if (files.length) {
      ev.preventDefault();
      const { ok } = await addFiles(files);
      ok.forEach((a) => addImage(a));
      return;
    }
    const txt = ev.clipboardData?.getData('text/plain') ?? '';
    try {
      const j = JSON.parse(txt);
      if (j && j['shobfree-art'] && Array.isArray(j.objs)) { ev.preventDefault(); engine.value?.paste(j.objs, 20); return; }
    } catch { /* not ours */ }
    paste();
  };
  addEventListener('keydown', onKey);
  addEventListener('paste', onPaste);
  return () => { removeEventListener('keydown', onKey); removeEventListener('paste', onPaste); };
}

