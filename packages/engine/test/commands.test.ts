import { describe, expect, it } from 'vitest';
import type { Command, DesignDoc, Obj } from '@art/schema';
import { validateDoc } from '@art/schema';
import sample from '@art/schema/samples/sample-doc.json';
import { applyCommand, History, aabb, locate } from '../src/core';

const rect = (id: string, x: number, y: number, w = 100, h = 50, extra: Partial<Obj> = {}): Obj =>
  ({ id, type: 'shape', shape: 'rect', x, y, w, h, rot: 0, opacity: 1, fill: { t: 'solid', c: '#f00' }, ...extra }) as Obj;

function fixture(): DesignDoc {
  return {
    v: 1,
    id: 'doc1',
    name: 'Test',
    createdAt: 1,
    updatedAt: 1,
    size: { w: 1000, h: 800, unit: 'px', dpi: 96, presetId: 'x' },
    assets: {},
    pages: [
      {
        id: 'p1',
        bg: { t: 'solid', c: '#fff' },
        objects: [
          rect('a', 10, 10),
          rect('b', 200, 100, 80, 80, { rot: 30 }),
          {
            id: 'g',
            type: 'group',
            x: 400,
            y: 400,
            w: 200,
            h: 100,
            rot: 0,
            opacity: 0.5,
            children: [rect('g1', 400, 400), rect('g2', 500, 450), { id: 'gg', type: 'group', x: 400, y: 450, w: 50, h: 50, rot: 0, opacity: 1, children: [rect('gg1', 400, 450, 50, 50)] }],
          },
          {
            id: 't',
            type: 'text',
            x: 50,
            y: 600,
            w: 400,
            h: 60,
            rot: 0,
            opacity: 1,
            runs: [{ text: 'ক্ষ ত্র ' }, { text: 'Hello', font: 'inter', size: 20 }],
            font: 'noto-sans-bengali',
            size: 40,
            weight: 400,
            align: 'left',
            lineH: 1.2,
            letterSp: 0,
            fill: { t: 'solid', c: '#000' },
            stroke: { c: '#fff', w: 2 },
            shadow: { c: '#0003', x: 2, y: 2, blur: 4 },
          },
          rect('c', 700, 50, 60, 60),
        ],
      },
      { id: 'p2', bg: { t: 'solid', c: '#eee' }, objects: [rect('z', 0, 0)] },
    ],
  };
}

const cmds: [string, Command][] = [
  ['obj.add', { type: 'obj.add', pageId: 'p1', obj: rect('new', 5, 5), index: 1 }],
  ['obj.add end', { type: 'obj.add', pageId: 'p1', obj: rect('new2', 5, 5) }],
  ['obj.update', { type: 'obj.update', pageId: 'p1', id: 'a', patch: { x: 99, opacity: 0.4, name: 'A' } as any }],
  ['obj.update delete key', { type: 'obj.update', pageId: 'p1', id: 't', patch: { stroke: undefined } as any }],
  ['obj.update nested', { type: 'obj.update', pageId: 'p1', id: 'gg1', patch: { fill: { t: 'solid', c: '#00f' } } as any }],
  ['obj.update group move', { type: 'obj.update', pageId: 'p1', id: 'g', patch: { x: 420, y: 380 } as any }],
  ['obj.update group scale+rot', { type: 'obj.update', pageId: 'p1', id: 'g', patch: { w: 400, h: 200, rot: 45 } as any }],
  ['obj.updateMany', { type: 'obj.updateMany', pageId: 'p1', patches: [{ id: 'a', patch: { x: 1 } }, { id: 'a', patch: { x: 2 } }, { id: 'b', patch: { rot: 0 } }] as any }],
  ['obj.remove top', { type: 'obj.remove', pageId: 'p1', ids: ['a', 'c', 'missing'] }],
  ['obj.remove nested + top', { type: 'obj.remove', pageId: 'p1', ids: ['g2', 'gg1', 'b'] }],
  ['obj.remove nested in removed group', { type: 'obj.remove', pageId: 'p1', ids: ['g1', 'g'] }],
  ['obj.reorder front', { type: 'obj.reorder', pageId: 'p1', id: 'a', to: 'front' }],
  ['obj.reorder back', { type: 'obj.reorder', pageId: 'p1', id: 'c', to: 'back' }],
  ['obj.reorder forward', { type: 'obj.reorder', pageId: 'p1', id: 'b', to: 'forward' }],
  ['obj.reorder backward', { type: 'obj.reorder', pageId: 'p1', id: 'b', to: 'backward' }],
  ['obj.reorder index', { type: 'obj.reorder', pageId: 'p1', id: 'a', to: 3 }],
  ['obj.reorder nested', { type: 'obj.reorder', pageId: 'p1', id: 'g1', to: 'front' }],
  ['obj.group', { type: 'obj.group', pageId: 'p1', ids: ['c', 'a', 't'], groupId: 'G' }],
  ['obj.ungroup', { type: 'obj.ungroup', pageId: 'p1', id: 'g' }],
  ['obj.align left sel', { type: 'obj.align', pageId: 'p1', ids: ['a', 'b', 'c'], to: 'left', relativeTo: 'selection' }],
  ['obj.align vcenter page', { type: 'obj.align', pageId: 'p1', ids: ['a', 'g'], to: 'vcenter', relativeTo: 'page' }],
  ['obj.distribute', { type: 'obj.distribute', pageId: 'p1', ids: ['a', 'b', 'c', 'g'], axis: 'h' }],
  ['page.add', { type: 'page.add', page: { id: 'p3', bg: { t: 'none' }, objects: [] }, index: 0 }],
  ['page.duplicate', { type: 'page.duplicate', pageId: 'p1', newId: 'p1copy' }],
  ['page.remove', { type: 'page.remove', pageId: 'p1' }],
  ['page.reorder', { type: 'page.reorder', pageId: 'p2', to: 0 }],
  ['page.update', { type: 'page.update', pageId: 'p1', patch: { name: 'Cover', durationMs: 3000 } }],
  ['page.bg', { type: 'page.bg', pageId: 'p2', bg: { t: 'linear', angle: 90, stops: [{ o: 0, c: '#000' }, { o: 1, c: '#fff' }] } }],
  ['doc.resize no scale', { type: 'doc.resize', w: 500, h: 500, scaleContent: false }],
  ['doc.resize scale', { type: 'doc.resize', w: 2000, h: 800, unit: 'px', presetId: 'yt', scaleContent: true }],
  ['doc.rename', { type: 'doc.rename', name: 'Renamed' }],
  ['asset.add', { type: 'asset.add', asset: { id: 'img9', mime: 'image/png', w: 10, h: 10, blobKey: 'k9' } }],
  ['doc.replace',{ type: 'doc.replace', doc: sample as DesignDoc }],
  [
    'batch',
    {
      type: 'batch',
      label: 'mix',
      cmds: [
        { type: 'obj.add', pageId: 'p2', obj: rect('n1', 1, 1) },
        { type: 'obj.update', pageId: 'p2', id: 'n1', patch: { x: 50 } as any },
        { type: 'obj.group', pageId: 'p2', ids: ['n1', 'z'], groupId: 'GG' },
        { type: 'page.bg', pageId: 'p1', bg: { t: 'none' } },
      ],
    },
  ],
];

describe('applyCommand round trips', () => {
  for (const [name, cmd] of cmds) {
    it(name, () => {
      const d0 = fixture();
      const snapshot = structuredClone(d0);
      const r = applyCommand(d0, cmd);
      expect(r.noop).toBeFalsy();
      expect(d0).toEqual(snapshot); // input never mutated
      expect(r.doc).not.toEqual(d0);
      expect(validateDoc(r.doc)).toEqual([]);
      const back = applyCommand(r.doc, r.inverse);
      expect(back.doc).toEqual(snapshot);
      // inverse of inverse = forward again (redo)
      const again = applyCommand(back.doc, back.inverse);
      expect(again.doc).toEqual(r.doc);
      // commands are JSON: inverse survives serialisation (undefined keys aside)
      expect(() => JSON.stringify(r.inverse)).not.toThrow();
    });
  }

  it('unchanged parts are shared (structural sharing)', () => {
    const d0 = fixture();
    const r = applyCommand(d0, { type: 'obj.update', pageId: 'p1', id: 'a', patch: { x: 3 } as any });
    expect(r.doc.pages[1]).toBe(d0.pages[1]);
    expect(r.doc.pages[0]!.objects[1]).toBe(d0.pages[0]!.objects[1]);
    expect(r.doc.pages[0]!.objects[0]).not.toBe(d0.pages[0]!.objects[0]);
  });

  it('no-ops', () => {
    const d0 = fixture();
    expect(applyCommand(d0, { type: 'obj.remove', pageId: 'p1', ids: ['nope'] }).noop).toBe(true);
    expect(applyCommand(d0, { type: 'obj.reorder', pageId: 'p1', id: 'c', to: 'front' }).noop).toBe(true);
    const one = { ...d0, pages: [d0.pages[0]!] };
    expect(applyCommand(one, { type: 'page.remove', pageId: 'p1' }).noop).toBe(true);
  });

  it('asset.add / asset.remove (no-op when present / still referenced)', () => {
    const asset = { id: 'A1', mime: 'image/png', w: 4, h: 4 };
    const d1 = applyCommand(fixture(), { type: 'asset.add', asset }).doc;
    expect(applyCommand(d1, { type: 'asset.add', asset: { ...asset, w: 9 } }).noop).toBe(true);
    const r = applyCommand(d1, { type: 'asset.remove', id: 'A1' });
    expect(r.doc.assets.A1).toBeUndefined();
    expect(applyCommand(r.doc, r.inverse).doc).toEqual(d1);
    const used = applyCommand(d1, { type: 'obj.add', pageId: 'p1', obj: { id: 'im', type: 'image', asset: 'A1', x: 0, y: 0, w: 4, h: 4, rot: 0, opacity: 1 } as Obj }).doc;
    expect(applyCommand(used, { type: 'asset.remove', id: 'A1' }).noop).toBe(true);
    const bgUsed = applyCommand(d1, { type: 'page.bg', pageId: 'p2', bg: { t: 'image', asset: 'A1', fit: 'cover' } }).doc;
    expect(applyCommand(bgUsed, { type: 'asset.remove', id: 'A1' }).noop).toBe(true);
    expect(applyCommand(d1, { type: 'asset.remove', id: 'nope' }).noop).toBe(true);
  });

  it('errors on bad references', () => {
    expect(() => applyCommand(fixture(), { type: 'obj.update', pageId: 'p1', id: 'nope', patch: {} })).toThrow();
    expect(() => applyCommand(fixture(), { type: 'obj.add', pageId: 'px', obj: rect('q', 0, 0) })).toThrow();
    expect(() => applyCommand(fixture(), { type: 'obj.add', pageId: 'p1', obj: rect('a', 0, 0) })).toThrow(/duplicate/);
  });
});

describe('semantics', () => {
  it('group move carries page-coordinate children', () => {
    const r = applyCommand(fixture(), { type: 'obj.update', pageId: 'p1', id: 'g', patch: { x: 450, y: 420 } as any });
    const g = locate(r.doc.pages[0]!.objects, 'g')!.obj as any;
    expect(g.children[0]).toMatchObject({ x: 450, y: 420 });
    expect(locate(r.doc.pages[0]!.objects, 'gg1')!.obj).toMatchObject({ x: 450, y: 470, w: 50, h: 50 });
  });

  it('group uniform scale scales children and their props', () => {
    const r = applyCommand(fixture(), { type: 'obj.update', pageId: 'p1', id: 'g', patch: { w: 400, h: 200 } as any });
    expect(locate(r.doc.pages[0]!.objects, 'g2')!.obj).toMatchObject({ x: 600, y: 500, w: 200, h: 100 });
  });

  it('group rotation rotates child centres around group centre', () => {
    const r = applyCommand(fixture(), { type: 'obj.update', pageId: 'p1', id: 'g', patch: { rot: 90 } as any });
    const c = locate(r.doc.pages[0]!.objects, 'g1')!.obj;
    // g centre (500,450); g1 centre (450,425) -> rotated 90° cw -> (525,400)
    expect(c.x + c.w / 2).toBeCloseTo(525);
    expect(c.y + c.h / 2).toBeCloseTo(400);
    expect(c.rot).toBe(90);
  });

  it('obj.group computes union bounds and keeps painter order', () => {
    const r = applyCommand(fixture(), { type: 'obj.group', pageId: 'p1', ids: ['c', 'a'], groupId: 'G' });
    const objs = r.doc.pages[0]!.objects;
    const gi = objs.findIndex((o) => o.id === 'G');
    const g = objs[gi] as any;
    expect(g.children.map((c: Obj) => c.id)).toEqual(['a', 'c']);
    expect(g).toMatchObject({ x: 10, y: 10, w: 750, h: 100 });
    expect(gi).toBe(objs.length - 1); // where 'c' (the topmost) was
  });

  it('ungroup multiplies opacity', () => {
    const r = applyCommand(fixture(), { type: 'obj.ungroup', pageId: 'p1', id: 'g' });
    expect(locate(r.doc.pages[0]!.objects, 'g1')!.obj.opacity).toBe(0.5);
    expect(r.doc.pages[0]!.objects.map((o) => o.id)).toEqual(['a', 'b', 'g1', 'g2', 'gg', 't', 'c']);
  });

  it('page.duplicate makes new unique ids deterministically', () => {
    const r = applyCommand(fixture(), { type: 'page.duplicate', pageId: 'p1', newId: 'P' });
    expect(validateDoc(r.doc)).toEqual([]);
    expect(r.doc.pages[1]!.id).toBe('P');
    expect(r.doc.pages[1]!.objects[0]!.id).toBe('P-0');
    const r2 = applyCommand(fixture(), { type: 'page.duplicate', pageId: 'p1', newId: 'P' });
    expect(r2.doc).toEqual(r.doc);
  });

  it('doc.resize with content scaling', () => {
    const r = applyCommand(fixture(), { type: 'doc.resize', w: 2000, h: 800, scaleContent: true });
    // s = min(2, 1) = 1 -> offset x 500
    expect(r.doc.pages[0]!.objects[0]).toMatchObject({ x: 510, y: 10, w: 100, h: 50 });
    const r2 = applyCommand(fixture(), { type: 'doc.resize', w: 500, h: 400, scaleContent: true });
    const t = r2.doc.pages[0]!.objects.find((o) => o.id === 't') as any;
    expect(t).toMatchObject({ x: 25, y: 300, w: 200, size: 20 });
    expect(t.runs[1].size).toBe(10);
    expect(t.stroke.w).toBe(1);
    expect(t.shadow).toMatchObject({ x: 1, blur: 2 });
    expect(r2.doc.size).toMatchObject({ w: 500, h: 400 });
    expect(r2.doc.size.presetId).toBeUndefined();
  });
});

describe('align & distribute', () => {
  it('align left to selection and right to page', () => {
    const d = fixture();
    let r = applyCommand(d, { type: 'obj.align', pageId: 'p1', ids: ['a', 'c'], to: 'left', relativeTo: 'selection' });
    expect(locate(r.doc.pages[0]!.objects, 'c')!.obj.x).toBe(10);
    r = applyCommand(d, { type: 'obj.align', pageId: 'p1', ids: ['a', 'c'], to: 'right', relativeTo: 'page' });
    expect(locate(r.doc.pages[0]!.objects, 'a')!.obj.x).toBe(900);
    expect(locate(r.doc.pages[0]!.objects, 'c')!.obj.x).toBe(940);
  });

  it('align uses rotated bounds', () => {
    const r = applyCommand(fixture(), { type: 'obj.align', pageId: 'p1', ids: ['b'], to: 'top', relativeTo: 'page' });
    const b = locate(r.doc.pages[0]!.objects, 'b')!.obj;
    expect(aabb(b).y).toBeCloseTo(0);
  });

  it('single object aligns to page; locked objects stay', () => {
    const d = fixture();
    const r = applyCommand(d, { type: 'obj.align', pageId: 'p1', ids: ['a'], to: 'hcenter', relativeTo: 'selection' });
    expect(locate(r.doc.pages[0]!.objects, 'a')!.obj.x).toBe(450);
    const d2 = applyCommand(d, { type: 'obj.update', pageId: 'p1', id: 'a', patch: { locked: true } as any }).doc;
    expect(applyCommand(d2, { type: 'obj.align', pageId: 'p1', ids: ['a'], to: 'right', relativeTo: 'page' }).noop).toBe(true);
  });

  it('distribute equal gaps', () => {
    const d = fixture();
    // a: 10..110, c: 700..760, add one in between
    const d1 = applyCommand(d, { type: 'obj.add', pageId: 'p1', obj: rect('m', 150, 0, 100, 10) }).doc;
    const r = applyCommand(d1, { type: 'obj.distribute', pageId: 'p1', ids: ['a', 'm', 'c'], axis: 'h' });
    const m = locate(r.doc.pages[0]!.objects, 'm')!.obj;
    // span 10..760 = 750, sizes 100+100+60=260, gap = 245 -> m.x = 110+245 = 355
    expect(m.x).toBe(355);
  });
});

describe('History', () => {
  it('undo/redo restores exactly', () => {
    const h = new History();
    let d = fixture();
    const d0 = d;
    let applied = 0;
    for (const [, c] of cmds) {
      let r;
      try {
        r = applyCommand(d, c);
      } catch {
        continue; // later commands may reference objects removed earlier
      }
      if (r.noop) continue;
      applied++;
      h.record(c, r.inverse);
      h.breakCoalescing();
      d = r.doc;
    }
    expect(applied).toBeGreaterThan(15);
    const end = d;
    while (h.canUndo()) d = h.undo(d)!.doc;
    expect(d).toEqual(d0);
    while (h.canRedo()) d = h.redo(d)!.doc;
    expect(d).toEqual(end);
  });

  it('coalesces rapid same-property edits into one step', () => {
    let t = 0;
    const h = new History({ now: () => t });
    let d = fixture();
    const d0 = d;
    for (let i = 1; i <= 30; i++) {
      t += 16;
      const c: Command = { type: 'obj.update', pageId: 'p1', id: 'a', patch: { x: 10 + i, y: 10 + i } as any };
      const r = applyCommand(d, c);
      h.record(c, r.inverse);
      d = r.doc;
    }
    expect(h.size).toBe(1);
    // different property -> new step
    t += 16;
    const c2: Command = { type: 'obj.update', pageId: 'p1', id: 'a', patch: { opacity: 0.2 } as any };
    const r2 = applyCommand(d, c2);
    h.record(c2, r2.inverse);
    d = r2.doc;
    expect(h.size).toBe(2);
    // after a pause -> new step
    t += 5000;
    const c3: Command = { type: 'obj.update', pageId: 'p1', id: 'a', patch: { opacity: 0.3 } as any };
    const r3 = applyCommand(d, c3);
    h.record(c3, r3.inverse);
    d = r3.doc;
    expect(h.size).toBe(3);
    d = h.undo(d)!.doc;
    d = h.undo(d)!.doc;
    d = h.undo(d)!.doc;
    expect(d).toEqual(d0);
    d = h.redo(d)!.doc;
    expect(locate(d.pages[0]!.objects, 'a')!.obj).toMatchObject({ x: 40, y: 40 });
  });

  it('breakCoalescing starts a new step; limit caps the stack', () => {
    const h = new History({ limit: 5, now: () => 0 });
    let d = fixture();
    for (let i = 0; i < 20; i++) {
      const c: Command = { type: 'obj.update', pageId: 'p1', id: 'a', patch: { x: i } as any };
      const r = applyCommand(d, c);
      h.record(c, r.inverse);
      h.breakCoalescing();
      d = r.doc;
    }
    expect(h.size).toBe(5);
  });

  it('transactions record one step', () => {
    const h = new History();
    let d = fixture();
    const d0 = d;
    h.begin('multi');
    for (const c of [
      { type: 'obj.update', pageId: 'p1', id: 'a', patch: { x: 1 } },
      { type: 'obj.remove', pageId: 'p1', ids: ['b'] },
      { type: 'page.bg', pageId: 'p1', bg: { t: 'none' } },
    ] as Command[]) {
      const r = applyCommand(d, c);
      h.record(c, r.inverse);
      d = r.doc;
    }
    h.end();
    expect(h.size).toBe(1);
    d = h.undo(d)!.doc;
    expect(d).toEqual(d0);
  });

  it('new record clears redo', () => {
    const h = new History();
    let d = fixture();
    const c: Command = { type: 'doc.rename', name: 'x' };
    const r = applyCommand(d, c);
    h.record(c, r.inverse);
    d = h.undo(r.doc)!.doc;
    expect(h.canRedo()).toBe(true);
    const c2: Command = { type: 'doc.rename', name: 'y' };
    h.record(c2, applyCommand(d, c2).inverse);
    expect(h.canRedo()).toBe(false);
  });
});
