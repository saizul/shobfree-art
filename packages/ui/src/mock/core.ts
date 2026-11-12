/**
 * Mock document core (pure, no DOM). Used ONLY by the mock engine so the UI can be developed
 * before @art/engine lands. The real engine (WP1) owns the authoritative implementation.
 */
import { clone, uid, type Command, type DesignDoc, type Obj, type Page } from '@art/schema';

export function findPage(doc: DesignDoc, pageId: string): Page {
  const p = doc.pages.find((x) => x.id === pageId);
  if (!p) throw new Error(`page ${pageId} not found`);
  return p;
}

/** Locate an object (also inside groups). Returns its parent array and index. */
export function locate(objs: Obj[], id: string): { arr: Obj[]; i: number; obj: Obj } | null {
  for (let i = 0; i < objs.length; i++) {
    const o = objs[i]!;
    if (o.id === id) return { arr: objs, i, obj: o };
    if (o.type === 'group') {
      const r = locate(o.children, id);
      if (r) return r;
    }
  }
  return null;
}

export function bbox(objs: Pick<Obj, 'x' | 'y' | 'w' | 'h'>[]) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const o of objs) {
    x0 = Math.min(x0, o.x); y0 = Math.min(y0, o.y);
    x1 = Math.max(x1, o.x + o.w); y1 = Math.max(y1, o.y + o.h);
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Move/scale a group's children when the group box changes (children use page coords). */
function syncGroupChildren(g: Obj, before: { x: number; y: number; w: number; h: number }) {
  if (g.type !== 'group') return;
  const sx = before.w ? g.w / before.w : 1;
  const sy = before.h ? g.h / before.h : 1;
  const map = (c: Obj) => {
    c.x = g.x + (c.x - before.x) * sx;
    c.y = g.y + (c.y - before.y) * sy;
    c.w *= sx; c.h *= sy;
    if (c.type === 'group') c.children.forEach(map);
  };
  g.children.forEach(map);
}

function reids(o: Obj): Obj {
  const n = { ...o, id: uid() } as Obj;
  if (n.type === 'group') n.children = n.children.map(reids);
  return n;
}

/** Applies a command to a deep copy of doc and returns the new doc. */
export function applyCommand(doc: DesignDoc, cmd: Command): DesignDoc {
  const d = clone(doc);
  run(d, cmd);
  d.updatedAt = Date.now();
  return d;
}

function run(d: DesignDoc, cmd: Command): void {
  switch (cmd.type) {
    case 'obj.add': {
      const p = findPage(d, cmd.pageId);
      p.objects.splice(cmd.index ?? p.objects.length, 0, clone(cmd.obj));
      return;
    }
    case 'obj.update':
      return patchObj(findPage(d, cmd.pageId), cmd.id, cmd.patch);
    case 'obj.updateMany': {
      const p = findPage(d, cmd.pageId);
      for (const x of cmd.patches) patchObj(p, x.id, x.patch);
      return;
    }
    case 'obj.remove': {
      const p = findPage(d, cmd.pageId);
      for (const id of cmd.ids) {
        const r = locate(p.objects, id);
        if (r) r.arr.splice(r.i, 1);
      }
      return;
    }
    case 'obj.reorder': {
      const p = findPage(d, cmd.pageId);
      const r = locate(p.objects, cmd.id);
      if (!r) return;
      const { arr, i } = r;
      const [o] = arr.splice(i, 1);
      let to: number;
      if (cmd.to === 'front') to = arr.length;
      else if (cmd.to === 'back') to = 0;
      else if (cmd.to === 'forward') to = Math.min(arr.length, i + 1);
      else if (cmd.to === 'backward') to = Math.max(0, i - 1);
      else to = Math.max(0, Math.min(arr.length, cmd.to));
      arr.splice(to, 0, o!);
      return;
    }
    case 'obj.group': {
      const p = findPage(d, cmd.pageId);
      const members = p.objects.filter((o) => cmd.ids.includes(o.id));
      if (members.length < 2) return;
      const at = Math.max(...members.map((m) => p.objects.indexOf(m))) - (members.length - 1);
      p.objects = p.objects.filter((o) => !cmd.ids.includes(o.id));
      const b = bbox(members);
      p.objects.splice(at, 0, { id: cmd.groupId, type: 'group', ...b, rot: 0, opacity: 1, children: members });
      return;
    }
    case 'obj.ungroup': {
      const p = findPage(d, cmd.pageId);
      const i = p.objects.findIndex((o) => o.id === cmd.id);
      const g = p.objects[i];
      if (!g || g.type !== 'group') return;
      p.objects.splice(i, 1, ...g.children);
      return;
    }
    case 'obj.align': {
      const p = findPage(d, cmd.pageId);
      const objs = cmd.ids.map((id) => locate(p.objects, id)?.obj).filter(Boolean) as Obj[];
      const ref = cmd.relativeTo === 'page' || objs.length < 2 ? { x: 0, y: 0, w: d.size.w, h: d.size.h } : bbox(objs);
      for (const o of objs) {
        if (o.locked) continue;
        const before = { x: o.x, y: o.y, w: o.w, h: o.h };
        if (cmd.to === 'left') o.x = ref.x;
        if (cmd.to === 'hcenter') o.x = ref.x + (ref.w - o.w) / 2;
        if (cmd.to === 'right') o.x = ref.x + ref.w - o.w;
        if (cmd.to === 'top') o.y = ref.y;
        if (cmd.to === 'vcenter') o.y = ref.y + (ref.h - o.h) / 2;
        if (cmd.to === 'bottom') o.y = ref.y + ref.h - o.h;
        syncGroupChildren(o, before);
      }
      return;
    }
    case 'obj.distribute': {
      const p = findPage(d, cmd.pageId);
      const objs = cmd.ids.map((id) => locate(p.objects, id)?.obj).filter(Boolean) as Obj[];
      if (objs.length < 3) return;
      const k = cmd.axis === 'h' ? 'x' : 'y';
      const s = cmd.axis === 'h' ? 'w' : 'h';
      objs.sort((a, b) => a[k] - b[k]);
      const first = objs[0]!, last = objs[objs.length - 1]!;
      const total = objs.reduce((n, o) => n + o[s], 0);
      const gap = (last[k] + last[s] - first[k] - total) / (objs.length - 1);
      let pos = first[k];
      for (const o of objs) {
        const before = { x: o.x, y: o.y, w: o.w, h: o.h };
        o[k] = pos;
        pos += o[s] + gap;
        syncGroupChildren(o, before);
      }
      return;
    }
    case 'page.add':
      d.pages.splice(cmd.index ?? d.pages.length, 0, clone(cmd.page));
      return;
    case 'page.duplicate': {
      const i = d.pages.findIndex((p) => p.id === cmd.pageId);
      if (i < 0) return;
      const src = d.pages[i]!;
      d.pages.splice(i + 1, 0, { ...clone(src), id: cmd.newId, objects: src.objects.map((o) => reids(clone(o))) });
      return;
    }
    case 'page.remove':
      if (d.pages.length > 1) d.pages = d.pages.filter((p) => p.id !== cmd.pageId);
      return;
    case 'page.reorder': {
      const i = d.pages.findIndex((p) => p.id === cmd.pageId);
      if (i < 0) return;
      const [p] = d.pages.splice(i, 1);
      d.pages.splice(Math.max(0, Math.min(d.pages.length, cmd.to)), 0, p!);
      return;
    }
    case 'page.update':
      Object.assign(findPage(d, cmd.pageId), clone(cmd.patch));
      return;
    case 'page.bg':
      findPage(d, cmd.pageId).bg = clone(cmd.bg);
      return;
    case 'doc.resize': {
      const sx = cmd.w / d.size.w, sy = cmd.h / d.size.h;
      if (cmd.scaleContent) {
        const s = Math.min(sx, sy);
        const ox = (cmd.w - d.size.w * s) / 2, oy = (cmd.h - d.size.h * s) / 2;
        const map = (o: Obj) => {
          o.x = o.x * s + ox; o.y = o.y * s + oy; o.w *= s; o.h *= s;
          if (o.type === 'text') o.size *= s;
          if (o.type === 'group') o.children.forEach(map);
        };
        d.pages.forEach((p) => p.objects.forEach(map));
      }
      d.size = { ...d.size, w: cmd.w, h: cmd.h, unit: cmd.unit ?? d.size.unit, dpi: cmd.dpi ?? d.size.dpi, presetId: cmd.presetId };
      return;
    }
    case 'doc.rename':
      d.name = cmd.name;
      return;
    case 'doc.replace': {
      const n = clone(cmd.doc);
      for (const k of Object.keys(d) as (keyof DesignDoc)[]) delete (d as any)[k];
      Object.assign(d, n);
      return;
    }
    case 'batch':
      for (const c of cmd.cmds) run(d, c);
      return;
    case 'asset.add':
      if (!d.assets[cmd.asset.id]) d.assets[cmd.asset.id] = clone(cmd.asset);
      return;
    case 'asset.remove':
      return; // mock keeps assets (harmless for previews)
  }
}

function patchObj(p: Page, id: string, patch: Partial<Obj>) {
  const r = locate(p.objects, id);
  if (!r) return;
  const before = { x: r.obj.x, y: r.obj.y, w: r.obj.w, h: r.obj.h };
  Object.assign(r.obj, clone(patch));
  syncGroupChildren(r.obj, before);
}

/** Simple snapshot history with coalescing of rapid same-target updates (slider drags). */
export class History {
  private undoStack: { doc: DesignDoc; key: string | null; t: number }[] = [];
  private redoStack: DesignDoc[] = [];
  constructor(private max = 200) {}

  push(before: DesignDoc, cmd: Command, now = Date.now()) {
    const key = coalesceKey(cmd);
    const top = this.undoStack[this.undoStack.length - 1];
    if (key && top && top.key === key && now - top.t < 700) {
      top.t = now; // keep the older snapshot: one undo step for the whole drag
    } else {
      this.undoStack.push({ doc: before, key, t: now });
      if (this.undoStack.length > this.max) this.undoStack.shift();
    }
    this.redoStack = [];
  }
  undo(current: DesignDoc): DesignDoc | null {
    const e = this.undoStack.pop();
    if (!e) return null;
    this.redoStack.push(current);
    return e.doc;
  }
  redo(current: DesignDoc): DesignDoc | null {
    const d = this.redoStack.pop();
    if (!d) return null;
    this.undoStack.push({ doc: current, key: null, t: 0 });
    return d;
  }
  get canUndo() { return this.undoStack.length > 0; }
  get canRedo() { return this.redoStack.length > 0; }
}

function coalesceKey(cmd: Command): string | null {
  if (cmd.type === 'obj.update') return `u:${cmd.id}:${Object.keys(cmd.patch).sort().join(',')}`;
  if (cmd.type === 'obj.updateMany') return `m:${cmd.patches.map((p) => p.id + ':' + Object.keys(p.patch).sort().join(',')).join('|')}`;
  if (cmd.type === 'page.bg') return `bg:${cmd.pageId}`;
  return null;
}
