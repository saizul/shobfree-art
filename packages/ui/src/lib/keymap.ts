/** Pure key -> action mapping (no DOM, unit tested). */
export type ShortcutAction =
  | 'undo' | 'redo' | 'copy' | 'duplicate' | 'group' | 'ungroup' | 'delete' | 'selectAll' | 'zoomIn' | 'zoomOut' | 'fit'
  | 'text' | 'rect' | 'help' | 'escape' | 'edit' | 'bold' | 'italic' | 'underline' | 'find' | 'draw'
  | { nudge: [number, number] } | null;

export function keyToAction(e: Pick<KeyboardEvent, 'key' | 'ctrlKey' | 'metaKey' | 'shiftKey' | 'altKey'>): ShortcutAction {
  const mod = e.ctrlKey || e.metaKey;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (mod) {
    if (k === 'z') return e.shiftKey ? 'redo' : 'undo';
    if (k === 'y') return 'redo';
    if (k === 'c') return 'copy';
    if (k === 'd') return 'duplicate';
    if (k === 'g') return e.shiftKey ? 'ungroup' : 'group';
    if (k === 'a') return 'selectAll';
    if (k === '0') return 'fit';
    if (k === '=' || k === '+') return 'zoomIn';
    if (k === '-') return 'zoomOut';
    if (k === 'b') return 'bold';
    if (k === 'i') return 'italic';
    if (k === 'u') return 'underline';
    if (k === 'f') return 'find';
    return null;
  }
  if (e.altKey) return null;
  const step = e.shiftKey ? 10 : 1;
  switch (k) {
    case 'Delete': case 'Backspace': return 'delete';
    case 'ArrowLeft': return { nudge: [-step, 0] };
    case 'ArrowRight': return { nudge: [step, 0] };
    case 'ArrowUp': return { nudge: [0, -step] };
    case 'ArrowDown': return { nudge: [0, step] };
    case '+': case '=': return 'zoomIn';
    case '-': return 'zoomOut';
    case 't': return 'text';
    case 'r': return 'rect';
    case 'd': return 'draw';
    case '?': return 'help';
    case 'Escape': return 'escape';
    case 'Enter': return 'edit';
  }
  return null;
}

