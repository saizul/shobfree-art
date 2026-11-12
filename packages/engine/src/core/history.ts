import type { Command, DesignDoc } from '@art/schema';
import { applyCommand } from './apply';

interface Entry {
  fwd: Command;
  inv: Command;
  key?: string;
  t: number;
}

export interface HistoryOptions {
  /** Max undo steps (default 200). */
  limit?: number;
  /** Rapid commands with the same coalesce key within this window merge into one step (default 800 ms). */
  coalesceMs?: number;
  now?: () => number;
}

/**
 * Key used to merge rapid repeated edits (drags, nudges, slider scrubs) into a single undo step.
 * Two commands coalesce when they touch the same object(s) and the same set of properties.
 */
export function coalesceKey(cmd: Command): string | undefined {
  switch (cmd.type) {
    case 'obj.update':
      return `u|${cmd.pageId}|${cmd.id}|${Object.keys(cmd.patch).sort().join(',')}`;
    case 'obj.updateMany':
      return `m|${cmd.pageId}|${cmd.patches.map((p) => `${p.id}:${Object.keys(p.patch).sort().join(',')}`).join(';')}`;
    case 'page.bg':
      return `bg|${cmd.pageId}`;
    case 'page.update':
      return `pu|${cmd.pageId}|${Object.keys(cmd.patch).sort().join(',')}`;
    case 'batch':
      return cmd.label?.startsWith('~') ? `b|${cmd.label}` : undefined;
    default:
      return undefined;
  }
}

/**
 * Linear undo/redo stack of (forward, inverse) command pairs.
 * The history does not own the doc: undo/redo take the current doc and return the new one.
 */
export class History {
  private undoStack: Entry[] = [];
  private redoStack: Entry[] = [];
  private tx: { fwd: Command[]; inv: Command[]; label?: string } | null = null;
  private broken = false;
  readonly limit: number;
  readonly coalesceMs: number;
  private now: () => number;

  constructor(o: HistoryOptions = {}) {
    this.limit = o.limit ?? 200;
    this.coalesceMs = o.coalesceMs ?? 800;
    this.now = o.now ?? (() => Date.now());
  }

  /** Record an applied command and its inverse. */
  record(fwd: Command, inv: Command) {
    this.redoStack = [];
    if (this.tx) {
      this.tx.fwd.push(fwd);
      this.tx.inv.unshift(inv);
      return;
    }
    const t = this.now();
    const key = coalesceKey(fwd);
    const top = this.undoStack[this.undoStack.length - 1];
    if (!this.broken && key && top && top.key === key && t - top.t <= this.coalesceMs) {
      // same object(s) + same properties: the newest forward wins, the oldest inverse is kept
      top.fwd = fwd;
      top.t = t;
      return;
    }
    this.broken = false;
    this.undoStack.push({ fwd, inv, key, t });
    if (this.undoStack.length > this.limit) this.undoStack.splice(0, this.undoStack.length - this.limit);
  }

  /** Next record never merges with the previous step (e.g. on pointer up). */
  breakCoalescing() {
    this.broken = true;
  }

  /** Group everything recorded until end() into one undo step. Nested begin() calls are flattened. */
  begin(label?: string) {
    if (!this.tx) this.tx = { fwd: [], inv: [], label };
  }

  end() {
    const tx = this.tx;
    this.tx = null;
    if (!tx || !tx.fwd.length) return;
    const lab = tx.label ? { label: tx.label } : {};
    this.broken = true;
    this.record({ type: 'batch', ...lab, cmds: tx.fwd }, { type: 'batch', ...lab, cmds: tx.inv });
    this.broken = true;
  }

  get inTransaction() {
    return !!this.tx;
  }

  canUndo() {
    return this.undoStack.length > 0;
  }
  canRedo() {
    return this.redoStack.length > 0;
  }
  get size() {
    return this.undoStack.length;
  }

  undo(doc: DesignDoc): { doc: DesignDoc; cmd: Command } | null {
    const e = this.undoStack.pop();
    if (!e) return null;
    const r = applyCommand(doc, e.inv);
    this.redoStack.push({ ...e, inv: e.inv });
    this.broken = true;
    return { doc: r.doc, cmd: e.inv };
  }

  redo(doc: DesignDoc): { doc: DesignDoc; cmd: Command } | null {
    const e = this.redoStack.pop();
    if (!e) return null;
    const r = applyCommand(doc, e.fwd);
    this.undoStack.push({ fwd: e.fwd, inv: r.noop ? e.inv : r.inverse, key: e.key, t: 0 });
    this.broken = true;
    return { doc: r.doc, cmd: e.fwd };
  }

  clear() {
    this.undoStack = [];
    this.redoStack = [];
    this.tx = null;
  }
}
