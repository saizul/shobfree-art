import type { Command, DesignDoc, GroupObj, Obj, Page } from '@art/schema';
import { walk } from '@art/schema';
import { alignPatches, distributePatches } from './align';
import { aabb, r3, union } from './geom';
import { scaleObjAbout, transformObj } from './scale';
import { CommandError, arrayAt, editArrayAt, getPage, locate, pageIndex, replaceAt, withPage } from './tree';

export interface ApplyResult {
  doc: DesignDoc;
  /** Command that restores the previous doc exactly (deep-equal). */
  inverse: Command;
  /** True when nothing changed (doc is the same reference). Engines should not record history. */
  noop?: boolean;
}

const NOOP_INV: Command = { type: 'batch', cmds: [] };
const GEOM = ['x', 'y', 'w', 'h', 'rot'] as const;

type AnyPatch = Record<string, unknown>;

/** Apply a patch to one object. Groups carry their page-coordinate children along. */
export function patchObj(o: Obj, patch: AnyPatch): { obj: Obj; old: AnyPatch } {
  const old: AnyPatch = {};
  const n: any = { ...o };
  for (const k of Object.keys(patch)) {
    if (k === 'id' || k === 'type') continue;
    old[k] = (o as any)[k];
    const v = patch[k];
    if (v === undefined) delete n[k];
    else n[k] = v;
  }
  if (o.type === 'group' && !('children' in patch) && GEOM.some((k) => k in patch && patch[k] !== (o as any)[k])) {
    old.children = o.children;
    n.children = (o.children as Obj[]).map((c) => transformObj(c, o, n));
  }
  return { obj: n, old };
}

function updateOne(page: Page, id: string, patch: AnyPatch): { page: Page; old: AnyPatch } {
  const loc = locate(page.objects, id);
  if (!loc) throw new CommandError(`object ${id} not found`);
  const { obj, old } = patchObj(loc.obj, patch);
  return { page: { ...page, objects: replaceAt(page.objects, loc.path, obj) }, old };
}

function updateMany(doc: DesignDoc, pageId: string, patches: { id: string; patch: AnyPatch }[]): ApplyResult {
  if (!patches.length) return { doc, inverse: NOOP_INV, noop: true };
  const olds: { id: string; patch: AnyPatch }[] = [];
  const nd = withPage(doc, pageId, (p) => {
    let page = p;
    for (const { id, patch } of patches) {
      const r = updateOne(page, id, patch);
      page = r.page;
      olds.push({ id, patch: r.old });
    }
    return page;
  });
  return { doc: nd, inverse: { type: 'obj.updateMany', pageId, patches: olds.reverse() as any } };
}

/** Deterministic ids for copies: `${base}-${n}` in walk order. */
export function reId(objs: Obj[], base: string, counter = { n: 0 }): Obj[] {
  return objs.map((o) => {
    const n: any = { ...o, id: `${base}-${(counter.n++).toString(36)}` };
    if (o.type === 'group') n.children = reId(o.children, base, counter);
    return n;
  });
}

function clampIdx(i: number, len: number) {
  return Math.max(0, Math.min(len, Math.round(i)));
}

/**
 * Pure, DOM-free command application. The input doc is never mutated; unchanged parts are
 * shared between the old and new doc (so `===` tells what changed).
 */
export function applyCommand(doc: DesignDoc, cmd: Command): ApplyResult {
  switch (cmd.type) {
    case 'obj.add': {
      let index = 0;
      const nd = withPage(doc, cmd.pageId, (p) => {
        if (locate(p.objects, cmd.obj.id)) throw new CommandError(`duplicate id ${cmd.obj.id}`);
        const objects = p.objects.slice();
        index = cmd.index === undefined ? objects.length : clampIdx(cmd.index, objects.length);
        objects.splice(index, 0, cmd.obj);
        return { ...p, objects };
      });
      return { doc: nd, inverse: { type: 'obj.remove', pageId: cmd.pageId, ids: [cmd.obj.id] } };
    }

    case 'obj.update':
      return updateMany(doc, cmd.pageId, [{ id: cmd.id, patch: cmd.patch as AnyPatch }]);

    case 'obj.updateMany':
      return updateMany(doc, cmd.pageId, cmd.patches as any);

    case 'obj.remove': {
      const page = getPage(doc, cmd.pageId);
      const top: { i: number; obj: Obj }[] = [];
      const nested: number[][] = [];
      const ancestors = new Map<number, GroupObj>();
      for (const id of new Set(cmd.ids)) {
        const loc = locate(page.objects, id);
        if (!loc) continue;
        if (loc.path.length === 1) top.push({ i: loc.path[0]!, obj: loc.obj });
        else {
          nested.push(loc.path);
          ancestors.set(loc.path[0]!, page.objects[loc.path[0]!] as GroupObj);
        }
      }
      if (!top.length && !nested.length) return { doc, inverse: NOOP_INV, noop: true };
      let objects = page.objects;
      // nested removals: deepest/highest index first so paths stay valid
      nested.sort((a, b) => (b.length - a.length) || cmpPathDesc(a, b));
      for (const path of nested) objects = editArrayAt(objects, path, (a) => void a.splice(path[path.length - 1]!, 1));
      top.sort((a, b) => b.i - a.i);
      objects = objects.slice();
      for (const t of top) objects.splice(t.i, 1);
      const nd = withPage(doc, cmd.pageId, (p) => ({ ...p, objects }));
      const topIdx = new Set(top.map((t) => t.i));
      const inv: Command[] = top
        .slice()
        .sort((a, b) => a.i - b.i)
        .map((t) => ({ type: 'obj.add', pageId: cmd.pageId, obj: t.obj, index: t.i }) as Command);
      for (const [i, g] of ancestors)
        if (!topIdx.has(i)) inv.push({ type: 'obj.update', pageId: cmd.pageId, id: g.id, patch: { children: g.children } as any });
      return { doc: nd, inverse: inv.length === 1 ? inv[0]! : { type: 'batch', cmds: inv } };
    }

    case 'obj.reorder': {
      const page = getPage(doc, cmd.pageId);
      const loc = locate(page.objects, cmd.id);
      if (!loc) throw new CommandError(`object ${cmd.id} not found`);
      const arr = arrayAt(page.objects, loc.path);
      const from = loc.path[loc.path.length - 1]!;
      const last = arr.length - 1;
      const to =
        cmd.to === 'front' ? last : cmd.to === 'back' ? 0 : cmd.to === 'forward' ? Math.min(last, from + 1) : cmd.to === 'backward' ? Math.max(0, from - 1) : Math.max(0, Math.min(last, Math.round(cmd.to)));
      if (to === from) return { doc, inverse: NOOP_INV, noop: true };
      const objects = editArrayAt(page.objects, loc.path, (a) => {
        const [o] = a.splice(from, 1);
        a.splice(to, 0, o!);
      });
      return {
        doc: withPage(doc, cmd.pageId, (p) => ({ ...p, objects })),
        inverse: { type: 'obj.reorder', pageId: cmd.pageId, id: cmd.id, to: from },
      };
    }

    case 'obj.group': {
      const page = getPage(doc, cmd.pageId);
      if (locate(page.objects, cmd.groupId)) throw new CommandError(`duplicate id ${cmd.groupId}`);
      const picked: { i: number; obj: Obj }[] = [];
      for (const id of new Set(cmd.ids)) {
        const i = page.objects.findIndex((o) => o.id === id);
        if (i < 0) throw new CommandError(`obj.group: ${id} is not a top-level object`);
        picked.push({ i, obj: page.objects[i]! });
      }
      if (picked.length < 2) return { doc, inverse: NOOP_INV, noop: true };
      picked.sort((a, b) => a.i - b.i);
      const children = picked.map((p) => p.obj);
      const b = union(children.map(aabb))!;
      const group: GroupObj = { id: cmd.groupId, type: 'group', x: r3(b.x), y: r3(b.y), w: r3(b.w), h: r3(b.h), rot: 0, opacity: 1, children };
      const maxI = picked[picked.length - 1]!.i;
      const objects = page.objects.filter((_, i) => !picked.some((p) => p.i === i));
      objects.splice(maxI - (picked.length - 1), 0, group);
      return {
        doc: withPage(doc, cmd.pageId, (p) => ({ ...p, objects })),
        inverse: {
          type: 'batch',
          cmds: [
            { type: 'obj.remove', pageId: cmd.pageId, ids: [cmd.groupId] },
            ...picked.map((p) => ({ type: 'obj.add', pageId: cmd.pageId, obj: p.obj, index: p.i }) as Command),
          ],
        },
      };
    }

    case 'obj.ungroup': {
      const page = getPage(doc, cmd.pageId);
      const i = page.objects.findIndex((o) => o.id === cmd.id);
      const g = page.objects[i];
      if (!g || g.type !== 'group') throw new CommandError(`obj.ungroup: ${cmd.id} is not a top-level group`);
      const kids = g.children.map((c) => {
        let n: any = c;
        if (g.opacity !== 1) n = { ...n, opacity: r3(c.opacity * g.opacity) };
        if (g.hidden && !c.hidden) n = { ...n, hidden: true };
        return n as Obj;
      });
      const objects = page.objects.slice();
      objects.splice(i, 1, ...kids);
      return {
        doc: withPage(doc, cmd.pageId, (p) => ({ ...p, objects })),
        inverse: {
          type: 'batch',
          cmds: [
            { type: 'obj.remove', pageId: cmd.pageId, ids: kids.map((k) => k.id) },
            { type: 'obj.add', pageId: cmd.pageId, obj: g, index: i },
          ],
        },
      };
    }

    case 'obj.align':
    case 'obj.distribute': {
      const page = getPage(doc, cmd.pageId);
      const objs = cmd.ids.map((id) => locate(page.objects, id)?.obj).filter((o): o is Obj => !!o);
      const patches =
        cmd.type === 'obj.align' ? alignPatches(objs, cmd.to, cmd.relativeTo, doc.size) : distributePatches(objs, cmd.axis);
      return updateMany(doc, cmd.pageId, patches);
    }

    case 'page.add': {
      if (doc.pages.some((p) => p.id === cmd.page.id)) throw new CommandError(`duplicate page ${cmd.page.id}`);
      const pages = doc.pages.slice();
      const idx = cmd.index === undefined ? pages.length : clampIdx(cmd.index, pages.length);
      pages.splice(idx, 0, cmd.page);
      return { doc: { ...doc, pages }, inverse: { type: 'page.remove', pageId: cmd.page.id } };
    }

    case 'page.duplicate': {
      const i = pageIndex(doc, cmd.pageId);
      if (doc.pages.some((p) => p.id === cmd.newId)) throw new CommandError(`duplicate page ${cmd.newId}`);
      const src = doc.pages[i]!;
      const copy: Page = { ...src, id: cmd.newId, objects: reId(src.objects, cmd.newId) };
      const pages = doc.pages.slice();
      pages.splice(i + 1, 0, copy);
      return { doc: { ...doc, pages }, inverse: { type: 'page.remove', pageId: cmd.newId } };
    }

    case 'page.remove': {
      const i = doc.pages.findIndex((p) => p.id === cmd.pageId);
      if (i < 0 || doc.pages.length <= 1) return { doc, inverse: NOOP_INV, noop: true };
      const page = doc.pages[i]!;
      const pages = doc.pages.filter((_, k) => k !== i);
      return { doc: { ...doc, pages }, inverse: { type: 'page.add', page, index: i } };
    }

    case 'page.reorder': {
      const from = pageIndex(doc, cmd.pageId);
      const to = Math.max(0, Math.min(doc.pages.length - 1, Math.round(cmd.to)));
      if (to === from) return { doc, inverse: NOOP_INV, noop: true };
      const pages = doc.pages.slice();
      const [p] = pages.splice(from, 1);
      pages.splice(to, 0, p!);
      return { doc: { ...doc, pages }, inverse: { type: 'page.reorder', pageId: cmd.pageId, to: from } };
    }

    case 'page.update': {
      const old: AnyPatch = {};
      const nd = withPage(doc, cmd.pageId, (p) => {
        const n: any = { ...p };
        for (const [k, v] of Object.entries(cmd.patch)) {
          if (k === 'id' || k === 'objects') continue;
          old[k] = (p as any)[k];
          if (v === undefined) delete n[k];
          else n[k] = v;
        }
        return n;
      });
      return { doc: nd, inverse: { type: 'page.update', pageId: cmd.pageId, patch: old as any } };
    }

    case 'page.bg': {
      let old: Page['bg'] | undefined;
      const nd = withPage(doc, cmd.pageId, (p) => {
        old = p.bg;
        return { ...p, bg: cmd.bg };
      });
      return { doc: nd, inverse: { type: 'page.bg', pageId: cmd.pageId, bg: old! } };
    }

    case 'doc.resize': {
      const os = doc.size;
      const size: any = { ...os, w: cmd.w, h: cmd.h };
      if (cmd.unit !== undefined) size.unit = cmd.unit;
      if (cmd.dpi !== undefined) size.dpi = cmd.dpi;
      if (cmd.presetId !== undefined) size.presetId = cmd.presetId;
      else delete size.presetId;
      let pages = doc.pages;
      if (cmd.scaleContent && (cmd.w !== os.w || cmd.h !== os.h)) {
        const s = Math.min(cmd.w / os.w, cmd.h / os.h);
        const ox = (cmd.w - os.w * s) / 2,
          oy = (cmd.h - os.h * s) / 2;
        pages = doc.pages.map((p) => ({ ...p, objects: p.objects.map((o) => scaleObjAbout(o, s, ox, oy)) }));
        return { doc: { ...doc, size, pages }, inverse: { type: 'doc.replace', doc } };
      }
      const inv: any = { type: 'doc.resize', w: os.w, h: os.h, unit: os.unit, scaleContent: false };
      if (os.dpi !== undefined) inv.dpi = os.dpi;
      if (os.presetId !== undefined) inv.presetId = os.presetId;
      // dpi absent before but set now: restore exactly through doc.replace
      if (os.dpi === undefined && cmd.dpi !== undefined) return { doc: { ...doc, size }, inverse: { type: 'doc.replace', doc } };
      return { doc: { ...doc, size }, inverse: inv };
    }

    case 'doc.rename':
      if (cmd.name === doc.name) return { doc, inverse: NOOP_INV, noop: true };
      return { doc: { ...doc, name: cmd.name }, inverse: { type: 'doc.rename', name: doc.name } };

    case 'asset.add': {
      if (doc.assets[cmd.asset.id]) return { doc, inverse: NOOP_INV, noop: true };
      return { doc: { ...doc, assets: { ...doc.assets, [cmd.asset.id]: cmd.asset } }, inverse: { type: 'asset.remove', id: cmd.asset.id } };
    }

    case 'asset.remove': {
      const a = doc.assets[cmd.id];
      if (!a || assetReferenced(doc, cmd.id)) return { doc, inverse: NOOP_INV, noop: true };
      const assets = { ...doc.assets };
      delete assets[cmd.id];
      return { doc: { ...doc, assets }, inverse: { type: 'asset.add', asset: a } };
    }

    case 'doc.replace':
      return { doc: cmd.doc, inverse: { type: 'doc.replace', doc } };

    case 'batch': {
      let d = doc;
      const inv: Command[] = [];
      for (const c of cmd.cmds) {
        const r = applyCommand(d, c);
        if (r.noop) continue;
        d = r.doc;
        inv.push(r.inverse);
      }
      if (d === doc) return { doc, inverse: NOOP_INV, noop: true };
      inv.reverse();
      return { doc: d, inverse: { type: 'batch', ...(cmd.label ? { label: cmd.label } : {}), cmds: inv } };
    }

    default:
      throw new CommandError(`unknown command ${(cmd as Command).type}`);
  }
}

/** True when any page background, image object or image fill uses the asset. */
export function assetReferenced(doc: DesignDoc, id: string): boolean {
  const usesFill = (f: { t: string; asset?: string } | undefined) => f?.t === 'image' && f.asset === id;
  for (const p of doc.pages) {
    if (usesFill(p.bg as any)) return true;
    for (const o of walk(p.objects)) {
      if (o.type === 'image' && o.asset === id) return true;
      if ('fill' in o && usesFill(o.fill as any)) return true;
    }
  }
  return false;
}

function cmpPathDesc(a: number[], b: number[]) {
  for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return b[i]! - a[i]!;
  return 0;
}

/** Apply many commands in sequence (convenience for scripts/tests). */
export function applyAll(doc: DesignDoc, cmds: Command[]): DesignDoc {
  return cmds.reduce((d, c) => applyCommand(d, c).doc, doc);
}
