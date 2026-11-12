import type { DesignDoc, GroupObj, Obj, Page } from '@art/schema';

export class CommandError extends Error {}

export interface Located {
  obj: Obj;
  /** Index path from page.objects through group children. */
  path: number[];
}

export function locate(objs: Obj[], id: string, base: number[] = []): Located | undefined {
  for (let i = 0; i < objs.length; i++) {
    const o = objs[i]!;
    if (o.id === id) return { obj: o, path: [...base, i] };
    if (o.type === 'group') {
      const r = locate(o.children, id, [...base, i]);
      if (r) return r;
    }
  }
  return undefined;
}

export function findObj(doc: DesignDoc, pageId: string, id: string): Obj | undefined {
  const p = doc.pages.find((x) => x.id === pageId);
  return p ? locate(p.objects, id)?.obj : undefined;
}

/** Array that holds the object at `path` (page.objects or a group's children). */
export function arrayAt(objs: Obj[], path: number[]): Obj[] {
  let arr = objs;
  for (let i = 0; i < path.length - 1; i++) arr = (arr[path[i]!] as GroupObj).children;
  return arr;
}

/** Copy-on-write replace of the array that holds `path`. fn receives a fresh copy to mutate. */
export function editArrayAt(objs: Obj[], path: number[], fn: (arr: Obj[]) => void): Obj[] {
  if (path.length <= 1) {
    const a = objs.slice();
    fn(a);
    return a;
  }
  const [head, ...rest] = path;
  const a = objs.slice();
  const g = a[head!] as GroupObj;
  a[head!] = { ...g, children: editArrayAt(g.children, rest, fn) };
  return a;
}

export function replaceAt(objs: Obj[], path: number[], o: Obj): Obj[] {
  return editArrayAt(objs, path, (a) => {
    a[path[path.length - 1]!] = o;
  });
}

export function pageIndex(doc: DesignDoc, pageId: string): number {
  const i = doc.pages.findIndex((p) => p.id === pageId);
  if (i < 0) throw new CommandError(`page ${pageId} not found`);
  return i;
}

export function withPage(doc: DesignDoc, pageId: string, fn: (p: Page) => Page): DesignDoc {
  const i = pageIndex(doc, pageId);
  const pages = doc.pages.slice();
  pages[i] = fn(pages[i]!);
  return { ...doc, pages };
}

export function getPage(doc: DesignDoc, pageId: string): Page {
  return doc.pages[pageIndex(doc, pageId)]!;
}
