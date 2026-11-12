import type { Command, DesignDoc, Engine, EngineEvent, GroupObj, ImageObj, Obj, Page, RenderOptions, TextEditState, TextObj, Viewport } from '@art/schema';
import { migrate, uid, walk } from '@art/schema';
import { ActiveSelection, Canvas, Point, Rect as FRect, config as fabricConfig, util, type FabricObject, type TMat2D } from 'fabric';
import {
  History,
  aabb,
  applyCommand,
  caretRect,
  coalesceKey,
  cropDrag,
  cropHit,
  cropPatch,
  cropStart,
  pageToLocal,
  pageVecToLocal,
  rotatePt,
  union,
  type CropHandle,
  type CropState,
  graphemeBoundaries,
  locate,
  normDeg,
  offsetAt,
  r3,
  scaleProps,
  scalePathD,
  selectionRects,
  snapToGrapheme,
  spliceRuns,
  plainText,
  type Rect,
} from '../core';
import { ArtObject, PageBg, styleControls } from './art-object';
import { drawPageBg, drawPlaced, textBoxH, type DrawEnv } from './draw';
import { attachGestures } from './gestures';
import { Resources, type EngineDeps } from './resources';
import { buildSnapTargets, snapRect, snapThreshold, snapWithSpacing, type GuideLine, type SnapTargets, type SpacingHint } from './snap';

export interface EngineOptions extends EngineDeps {
  /** Selection/handle accent colour. */
  accent?: string;
  /** Screen px kept free around the page by zoomToFit (default: 6 % of the smaller side, max 48). */
  fitPadding?: number;
  /** Two fingers that both land on the selection rotate it (default true); elsewhere they pinch-zoom/pan. */
  touchRotate?: boolean;
}

export interface GuideSettings {
  snap: boolean;
  grid: number;
  rulers: boolean;
  smartGuides: boolean;
}

/** Engine plus the extra helpers the UI may call (all optional to use). */
export interface ArtEngine extends Engine {
  nudge(dx: number, dy: number): void;
  deleteSelection(): void;
  duplicateSelection(offset?: number): void;
  groupSelection(): string | undefined;
  ungroupSelection(): void;
  selectAll(): void;
  /** Group several exec() calls into one undo step. */
  beginBatch(label?: string): void;
  endBatch(): void;
  /** Screen rect (relative to the mount element) of an object, or of the page when id is omitted. */
  screenRect(id?: string): { x: number; y: number; w: number; h: number; rot: number } | undefined;
  /** Text offset under a screen point while editing (for click-to-place-caret in the overlay). */
  textOffsetAt(screenX: number, screenY: number): number | undefined;
  /** `spacing` = equal-spacing hints shown while dragging (WP11). */
  /** Image crop mode (WP11). beginCrop() without id crops the selected image. Enter commits, Esc cancels. */
  beginCrop(id?: string): boolean;
  endCrop(commit: boolean): void;
  getCrop(): { id: string } | null;
  /** Called with the image id when crop mode starts and with null when it ends. */
  onCrop(fn: (id: string | null) => void): () => void;
  /** Edit inside a group (WP11): the group id being edited, enter it at a child, leave it (selects the group). */
  getEditingGroup(): string | null;
  enterGroup(childId: string): boolean;
  exitGroup(): void;
  getGuides(): { settings: GuideSettings; active: GuideLine[]; spacing: SpacingHint[]; user: { x: number[]; y: number[] } };
  setUserGuides(g: { x: number[]; y: number[] }): void;
  /** Page px -> screen px and back (for rulers). */
  toScreen(p: { x: number; y: number }): { x: number; y: number };
  toPage(p: { x: number; y: number }): { x: number; y: number };
  /** Internal access for tests/perf tooling. */
  readonly _fabric: Canvas | null;
}

const isText = (o: Obj | undefined): o is TextObj => o?.type === 'text';

export function createEngine(opts: EngineOptions): ArtEngine {
  const accent = opts.accent ?? '#0a57d6';
  styleControls(accent);
  // Fabric's default minimum cache side (256 px) makes 500 small objects paint ~32 M px per frame.
  fabricConfig.configure({ minCacheSideLimit: 8 });
  const res = new Resources(opts);
  const history = new History({ limit: 200 });
  const listeners = new Map<string, Set<(...a: any[]) => void>>();
  const emit = (ev: EngineEvent, ...a: any[]) => listeners.get(ev)?.forEach((fn) => fn(...a));

  let doc: DesignDoc | null = null;
  let pageId = '';
  const env: DrawEnv = { res, doc: { assets: {} } };
  let canvas: Canvas | null = null;
  let host: HTMLElement | null = null;
  let ro: ResizeObserver | null = null;
  let detachGestures: (() => void) | null = null;
  const views = new Map<string, ArtObject>();
  let pageBg: PageBg | null = null;
  let selIds: string[] = [];
  let silentSel = 0;
  let viewport: Viewport = { zoom: 1, panX: 0, panY: 0 };
  let fitted = false;
  const guides: GuideSettings = { snap: true, grid: 0, rulers: false, smartGuides: true };
  let userGuides = { x: [] as number[], y: [] as number[] };
  let activeGuides: GuideLine[] = [];
  let activeSpacing: SpacingHint[] = [];
  let snapCache: { t: unknown; targets: SnapTargets; others: Rect[] } | null = null;
  let hoverId: string | null = null;
  let edit: { id: string; orig: TextObj; runs: TextObj['runs']; a: number; b: number; blink: boolean; timer: number } | null = null;
  let lastEditRect = '';
  /** Top-level group whose children are being edited one by one (double-click a group). */
  let groupEdit: string | null = null;
  /** Image crop mode. */
  let crop: { id: string; orig: ImageObj; st: CropState; p0: string; drag: { h: CropHandle; x: number; y: number; st0: CropState; pid: number } | null; hover: CropHandle | undefined; touch: boolean } | null = null;
  let detachCrop: (() => void) | null = null;
  let detachKeys: (() => void) | null = null;
  let touchRot: { target: FabricObject; a0: number } | null = null;

  const page = (): Page | undefined => doc?.pages.find((p) => p.id === pageId);
  const curObj = (id: string) => (page() ? locate(page()!.objects, id)?.obj : undefined);

  /* ---------------- doc <-> view ---------------- */

  const artFor = (o: Obj): Obj => (edit && o.id === edit.id && isText(o) ? { ...o, runs: edit.runs } : o);

  let syncing = 0;
  function sync() {
    if (!canvas || !doc || syncing) return;
    const p = page();
    if (!p) return;
    syncing++;
    try {
      syncInner(p);
    } finally {
      syncing--;
    }
  }

  function syncInner(p: Page) {
    if (!canvas || !doc) return;
    const keepSel = selIds.slice();
    const active = canvas.getActiveObject();
    if (active instanceof ActiveSelection) {
      silentSel++;
      canvas.discardActiveObject();
      silentSel--;
    }
    const seen = new Set<string>();
    if (groupEdit && !p.objects.some((o) => o.id === groupEdit && o.type === 'group')) groupEdit = null;
    const items = viewItems(p);
    items.forEach((o, i) => {
      seen.add(o.id);
      const want = inGroupArt(artFor(o));
      let v = views.get(o.id);
      if (!v) {
        v = new ArtObject(want, env);
        views.set(o.id, v);
        canvas!.insertAt(Math.min(i, canvas!.getObjects().length), v);
      } else if (v.art !== want && !(edit && o.id === edit.id && v.art.type === 'text' && sameButRuns(v.art, want))) {
        v.setArt(want);
      }
    });
    for (const [id, v] of views)
      if (!seen.has(id)) {
        canvas.remove(v);
        views.delete(id);
      }
    // painter's order
    const objs = canvas.getObjects();
    items.forEach((o, i) => {
      const v = views.get(o.id)!;
      if (objs[i] !== v) canvas!.moveObjectTo(v, i);
    });
    if (!pageBg) pageBg = new PageBg(env);
    pageBg.setPage(p.bg, doc.size.w, doc.size.h);
    canvas.backgroundImage = pageBg;
    const clip = canvas.clipPath as FRect | undefined;
    if (!clip || clip.width !== doc.size.w || clip.height !== doc.size.h)
      canvas.clipPath = new FRect({ left: 0, top: 0, width: doc.size.w, height: doc.size.h, originX: 'left', originY: 'top', absolutePositioned: true, objectCaching: false });
    // restore selection
    const still = keepSel.filter((id) => views.has(id) && !views.get(id)!.art.hidden);
    selectViews(still, true);
    if (still.length !== keepSel.length) setSel(still);
    canvas.requestRenderAll();
  }

  /* ---------------- edit inside a group ---------------- */

  /** Objects that get their own Fabric view: top-level objects, with the group being edited replaced by its children. */
  function viewItems(p: Page): Obj[] {
    if (!groupEdit) return p.objects;
    const out: Obj[] = [];
    for (const o of p.objects) {
      if (o.id === groupEdit && o.type === 'group') out.push(...o.children);
      else out.push(o);
    }
    return out;
  }

  const groupedArt = new WeakMap<Obj, Obj>();
  /** While a group is edited its children are shown one by one; the group's opacity is applied to each. */
  function inGroupArt(o: Obj): Obj {
    if (!groupEdit) return o;
    const g = page()?.objects.find((x) => x.id === groupEdit);
    if (!g || g.type !== 'group' || g.opacity >= 1 || !g.children.some((c) => c.id === o.id)) return o;
    let w = groupedArt.get(o);
    if (!w) groupedArt.set(o, (w = { ...o, opacity: o.opacity * g.opacity }));
    return w;
  }

  /** Top-level group that directly contains `id` (one level). */
  function parentGroup(id: string) {
    return page()?.objects.find((g) => g.type === 'group' && g.children.some((c) => c.id === id)) as GroupObj | undefined;
  }

  function enterGroupEdit(gid: string, childIds: string[]) {
    const g = page()?.objects.find((o) => o.id === gid);
    if (!g || g.type !== 'group' || g.locked) return false;
    if (edit) endTextEdit(true);
    if (crop) endCrop(true);
    groupEdit = gid;
    selIds = [];
    if (canvas) {
      silentSel++;
      canvas.discardActiveObject();
      silentSel--;
    }
    sync();
    selectViews(childIds, true);
    setSel(childIds.filter((id) => views.has(id)));
    return true;
  }

  function exitGroupEdit(selectGroup: boolean, keep?: string[]) {
    if (!groupEdit) return;
    const gid = groupEdit;
    if (edit) endTextEdit(true);
    if (crop) endCrop(true);
    groupEdit = null;
    const next = selectGroup ? [gid] : (keep ?? selIds).filter((id) => page()?.objects.some((o) => o.id === id));
    selIds = next;
    sync();
    emit('selection', selIds.slice());
  }

  /** Child of a group under a page point (topmost first). */
  function childAt(g: GroupObj, pt: { x: number; y: number }): string | undefined {
    for (let i = g.children.length - 1; i >= 0; i--) {
      const c = g.children[i]!;
      if (c.hidden) continue;
      const h = c.type === 'text' ? textBoxH(c, env) : c.h;
      const l = rotatePt(pt, { x: c.x + c.w / 2, y: c.y + h / 2 }, -c.rot);
      if (l.x >= c.x && l.x <= c.x + c.w && l.y >= c.y && l.y <= c.y + h) return c.id;
    }
    return undefined;
  }

  /**
   * Keep a group's box around its children after a child changed (only for unrotated groups whose own
   * geometry did not change in the same command). `children` is part of the patch so they do not move.
   */
  function groupBoundsFix(prev: DesignDoc, next: DesignDoc): Command | undefined {
    const cmds: Command[] = [];
    for (const p of next.pages) {
      const pp = prev.pages.find((x) => x.id === p.id);
      if (!pp || pp.objects === p.objects) continue;
      const patches: { id: string; patch: any }[] = [];
      for (const g of p.objects) {
        if (g.type !== 'group' || normDeg(g.rot) !== 0 || !g.children.length) continue;
        const old = pp.objects.find((o) => o.id === g.id);
        if (!old || old === g || old.type !== 'group' || old.children === g.children) continue;
        if (old.x !== g.x || old.y !== g.y || old.w !== g.w || old.h !== g.h || old.rot !== g.rot) continue;
        const u = union(g.children.map((c) => aabb(c)))!;
        const b = { x: r3(u.x), y: r3(u.y), w: r3(u.w), h: r3(u.h) };
        if (Math.abs(b.x - g.x) > 0.5 || Math.abs(b.y - g.y) > 0.5 || Math.abs(b.w - g.w) > 0.5 || Math.abs(b.h - g.h) > 0.5)
          patches.push({ id: g.id, patch: { ...b, children: g.children } });
      }
      if (patches.length) cmds.push({ type: 'obj.updateMany', pageId: p.id, patches });
    }
    if (!cmds.length) return undefined;
    return cmds.length === 1 ? cmds[0] : { type: 'batch', cmds };
  }

  function sameButRuns(a: Obj, b: Obj) {
    return a.id === b.id && (a as TextObj).runs === (b as TextObj).runs && a.x === b.x && a.w === b.w;
  }

  function rebuildAll() {
    if (!canvas) return;
    silentSel++;
    canvas.discardActiveObject();
    silentSel--;
    for (const v of views.values()) canvas.remove(v);
    views.clear();
    sync();
  }

  function invalidateAll() {
    for (const v of views.values()) {
      v.setArt(v.art); // re-measures autoH text boxes
    }
    if (canvas) {
      const a = canvas.getActiveObject();
      if (a instanceof ActiveSelection) {
        const ids = selIds.slice();
        silentSel++;
        canvas.discardActiveObject();
        selectViews(ids, true);
        silentSel--;
      }
      canvas.requestRenderAll();
    }
  }

  /** autoH heights for text objects that changed between two docs (or all when prev is null). */
  function autoHFix(prev: DesignDoc | null, next: DesignDoc): Command | undefined {
    const cmds: Command[] = [];
    for (const p of next.pages) {
      const pp = prev?.pages.find((x) => x.id === p.id);
      if (pp && pp.objects === p.objects) continue;
      const before = new Set<Obj>();
      if (pp) for (const o of walk(pp.objects)) before.add(o);
      const patches: { id: string; patch: any }[] = [];
      for (const o of walk(p.objects)) {
        if (!isText(o) || !o.autoH || before.has(o)) continue;
        const h = r3(res.textHeight(o));
        if (Math.abs(h - o.h) > 0.5) patches.push({ id: o.id, patch: { h } });
      }
      if (patches.length) cmds.push({ type: 'obj.updateMany', pageId: p.id, patches });
    }
    if (!cmds.length) return undefined;
    return cmds.length === 1 ? cmds[0] : { type: 'batch', cmds };
  }

  function setDoc(nd: DesignDoc, cmd: Command | null) {
    const prev = doc;
    doc = { ...nd, updatedAt: Date.now() };
    env.doc = doc;
    if (!doc.pages.some((p) => p.id === pageId)) {
      const oldIdx = prev ? prev.pages.findIndex((p) => p.id === pageId) : 0;
      pageId = doc.pages[Math.max(0, Math.min(doc.pages.length - 1, oldIdx))]!.id;
      rebuildAll();
      emit('page', pageId);
    } else sync();
    emit('change', doc, cmd);
    void ensurePage();
  }

  async function ensurePage() {
    const p = page();
    if (!doc || !p) return;
    const changed = await res.ensure(doc, p.objects, [p.bg]);
    if (changed) afterResources();
  }

  function afterResources() {
    if (!doc) return;
    // fonts may change text heights: keep autoH boxes honest (silent: not an undo step)
    const fix = autoHFix(null, doc);
    if (fix) {
      try {
        doc = applyCommand(doc, fix).doc;
        env.doc = doc;
        sync();
        emit('change', doc, null);
      } catch {
        /* ignore */
      }
    }
    invalidateAll();
    emitTextEdit();
  }

  res.listeners.add(() => {
    // a font finished loading somewhere (also fonts the UI loaded for previews)
    queueMicrotask(() => afterResources());
  });

  /* ---------------- commands ---------------- */

  function touchesOnly(cmd: Command, id: string) {
    return (cmd.type === 'obj.update' && cmd.id === id) || (cmd.type === 'obj.updateMany' && cmd.patches.every((p) => p.id === id));
  }

  function exec(cmd: Command) {
    if (!doc) return;
    if (crop) endCrop(true); // commits first (re-enters exec with crop === null)
    let c = cmd;
    let continueEdit: string | null = null;
    if (edit) {
      if (touchesOnly(cmd, edit.id)) {
        continueEdit = edit.id;
        if (edit.runs !== edit.orig.runs && cmd.type === 'obj.update' && !('runs' in cmd.patch))
          c = { ...cmd, patch: { ...cmd.patch, runs: edit.runs } as any };
      } else endTextEdit(true);
    }
    let r;
    try {
      r = applyCommand(doc, c);
    } catch (e) {
      console.warn('[engine] command rejected', c.type, (e as Error).message);
      return;
    }
    if (r.noop) return;
    let fwd = c,
      inv = r.inverse,
      nd = r.doc;
    const k = coalesceKey(c);
    const fix = autoHFix(doc, nd);
    if (fix) {
      const r2 = applyCommand(nd, fix);
      fwd = { type: 'batch', ...(k ? { label: '~' + k } : {}), cmds: [c, fix] };
      inv = { type: 'batch', cmds: [r2.inverse, inv] };
      nd = r2.doc;
    }
    const gfix = groupBoundsFix(doc, nd);
    if (gfix) {
      const r2 = applyCommand(nd, gfix);
      fwd = { type: 'batch', ...(k ? { label: '~' + k } : {}), cmds: fwd.type === 'batch' && fwd !== c ? [...fwd.cmds, gfix] : [fwd, gfix] };
      inv = { type: 'batch', cmds: [r2.inverse, inv] };
      nd = r2.doc;
    }
    history.record(fwd, inv);
    if (continueEdit && edit) {
      const o = locate(nd.pages.find((p) => p.id === pageId)?.objects ?? [], continueEdit)?.obj;
      if (isText(o)) {
        edit.orig = o;
        edit.runs = o.runs;
      }
    }
    setDoc(nd, fwd);
    if (continueEdit) emitTextEdit();
  }

  /* ---------------- selection ---------------- */

  function setSel(ids: string[]) {
    const same = ids.length === selIds.length && ids.every((x, i) => x === selIds[i]);
    selIds = ids;
    if (!same) emit('selection', ids.slice());
  }

  function selectViews(ids: string[], silent = false) {
    if (!canvas) return;
    if (silent) silentSel++;
    const vs = ids.map((id) => views.get(id)).filter((v): v is ArtObject => !!v && v.visible);
    const cur = canvas.getActiveObject();
    if (!vs.length) {
      if (cur) canvas.discardActiveObject();
    } else if (vs.length === 1) {
      if (cur !== vs[0]) canvas.setActiveObject(vs[0]!);
    } else {
      const curObjs = cur instanceof ActiveSelection ? cur.getObjects() : [];
      if (!(curObjs.length === vs.length && vs.every((v) => curObjs.includes(v)))) {
        if (cur) canvas.discardActiveObject();
        canvas.setActiveObject(new ActiveSelection(vs, { canvas }));
      }
    }
    if (silent) silentSel--;
    canvas.requestRenderAll();
  }

  function onFabricSelection() {
    if (silentSel || syncing || !canvas || crop) return;
    const ids = canvas.getActiveObjects().map((o) => (o as ArtObject).art?.id).filter(Boolean) as string[];
    if (edit && !(ids.length === 1 && ids[0] === edit.id)) endTextEdit(true);
    // keep painter's order
    const p = page();
    const order = p ? viewItems(p).map((o) => o.id) : [];
    ids.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    setSel(ids);
    if (groupEdit) {
      const g = p?.objects.find((o) => o.id === groupEdit) as GroupObj | undefined;
      const inside = !!g && ids.length > 0 && ids.every((id) => g.children.some((c) => c.id === id));
      // leaving the group (click elsewhere / empty canvas): after Fabric finished handling this pointer event
      if (!inside) queueMicrotask(() => groupEdit && exitGroupEdit(false, selIds));
    }
  }

  /* ---------------- transforms from Fabric -> commands ---------------- */

  function worldOf(v: ArtObject) {
    const own: TMat2D = util.composeMatrix({ translateX: v.left, translateY: v.top, angle: v.angle, scaleX: v.scaleX, scaleY: v.scaleY });
    const m = v.group ? util.multiplyTransformMatrices(v.group.calcTransformMatrix(), own) : own;
    const d = util.qrDecompose(m);
    return { cx: d.translateX, cy: d.translateY, angle: d.angle, sx: Math.abs(d.scaleX), sy: Math.abs(d.scaleY) };
  }

  function commitTransform(target: FabricObject) {
    if (!doc) return;
    const vs = (target instanceof ActiveSelection ? target.getObjects() : [target]) as ArtObject[];
    const patches: { id: string; patch: any }[] = [];
    for (const v of vs) {
      if (!(v instanceof ArtObject)) continue;
      const o = curObj(v.art.id);
      if (!o || o.locked) continue;
      const g = worldOf(v);
      const visW = v.width * g.sx,
        visH = v.height * g.sy;
      let patch: any = {};
      let w = visW,
        h = visH;
      if (o.type === 'text' || o.type === 'group') {
        const uniform = Math.abs(g.sx - g.sy) < 1e-3;
        if (uniform && Math.abs(g.sx - 1) > 1e-3 && o.type === 'text') {
          const s = (v.width * g.sx) / o.w;
          const sc = scaleProps(o, s);
          for (const k of ['size', 'runs', 'stroke', 'glow', 'bgBox', 'shadow'] as const) if ((sc as any)[k] !== (o as any)[k]) patch[k] = (sc as any)[k];
        }
      }
      const x = r3(g.cx - visW / 2),
        y = r3(g.cy - visH / 2);
      const rot = normDeg(g.angle);
      w = r3(w);
      h = r3(h);
      if (Math.abs(x - o.x) > 1e-3) patch.x = x;
      if (Math.abs(y - o.y) > 1e-3) patch.y = y;
      if (Math.abs(w - o.w) > 1e-3) patch.w = w;
      if (!(o.type === 'text' && o.autoH) && Math.abs(h - o.h) > 1e-3) patch.h = h;
      if (Math.abs(rot - normDeg(o.rot)) > 1e-3) patch.rot = rot;
      // freehand drawings / custom paths: `d` is in box space, so it follows the new box (WP14)
      if ((patch.w !== undefined || patch.h !== undefined) && o.w > 0 && o.h > 0) {
        const d = o.type === 'path' ? o.d : o.type === 'shape' && o.shape === 'path' ? o.d : undefined;
        if (d) patch.d = scalePathD(d, (patch.w ?? o.w) / o.w, (patch.h ?? o.h) / o.h);
      }
      if (Object.keys(patch).length) patches.push({ id: o.id, patch });
    }
    history.breakCoalescing();
    if (patches.length === 1) exec({ type: 'obj.update', pageId, id: patches[0]!.id, patch: patches[0]!.patch });
    else if (patches.length) exec({ type: 'obj.updateMany', pageId, patches });
    else sync(); // e.g. locked objects moved inside a selection: snap back
    history.breakCoalescing();
  }

  /* ---------------- snapping ---------------- */

  function sceneAabb(o: FabricObject): Rect {
    const m = o.calcTransformMatrix();
    const w = o.width / 2,
      h = o.height / 2;
    const pts = [
      [-w, -h],
      [w, -h],
      [w, h],
      [-w, h],
    ].map(([x, y]) => ({ x: m[0] * x! + m[2] * y! + m[4], y: m[1] * x! + m[3] * y! + m[5] }));
    const xs = pts.map((p) => p.x),
      ys = pts.map((p) => p.y);
    const x = Math.min(...xs),
      y = Math.min(...ys);
    return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
  }

  function onMoving(target: FabricObject, transform: unknown, ev?: Event) {
    activeGuides = [];
    activeSpacing = [];
    if (!guides.snap || !doc || !canvas) return;
    if (!snapCache || snapCache.t !== transform) {
      const moving = new Set(canvas.getActiveObjects());
      const others: Rect[] = [];
      if (guides.smartGuides)
        for (const v of views.values()) if (!moving.has(v) && v.visible) others.push(aabb({ ...v.art, h: v.boxH(), rot: v.art.rot }));
      snapCache = { t: transform, targets: buildSnapTargets(doc.size, others, userGuides), others };
    }
    const r = sceneAabb(target);
    const touch = !!ev && (ev.type.startsWith('touch') || (ev as PointerEvent).pointerType === 'touch');
    const thr = snapThreshold(viewport.zoom, touch);
    const s = guides.smartGuides
      ? snapWithSpacing(r, snapCache.targets, snapCache.others, thr, guides.grid)
      : { ...snapRect(r, snapCache.targets, thr, guides.grid), spacing: [] };
    if (s.dx || s.dy) {
      target.set({ left: target.left + s.dx, top: target.top + s.dy });
      target.setCoords();
    }
    activeGuides = guides.smartGuides ? s.guides : [];
    activeSpacing = s.spacing;
  }

  /* ---------------- overlays (guides, hover, caret) ---------------- */

  function drawOverlays(ctx: CanvasRenderingContext2D) {
    if (!canvas || !doc) return;
    const z = viewport.zoom;
    ctx.save();
    ctx.transform(...(canvas.viewportTransform as TMat2D));
    if (guides.grid > 0 && guides.rulers) {
      ctx.strokeStyle = 'rgba(100,116,139,0.18)';
      ctx.lineWidth = 1 / z;
      ctx.beginPath();
      for (let x = guides.grid; x < doc.size.w; x += guides.grid) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, doc.size.h);
      }
      for (let y = guides.grid; y < doc.size.h; y += guides.grid) {
        ctx.moveTo(0, y);
        ctx.lineTo(doc.size.w, y);
      }
      ctx.stroke();
    }
    if (userGuides.x.length || userGuides.y.length) {
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 1 / z;
      ctx.beginPath();
      for (const x of userGuides.x) {
        ctx.moveTo(x, -1e4);
        ctx.lineTo(x, 1e4);
      }
      for (const y of userGuides.y) {
        ctx.moveTo(-1e4, y);
        ctx.lineTo(1e4, y);
      }
      ctx.stroke();
    }
    if (hoverId && !selIds.includes(hoverId)) {
      const v = views.get(hoverId);
      if (v && v.visible) {
        ctx.save();
        ctx.transform(...(v.calcTransformMatrix() as TMat2D));
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5 / z;
        ctx.strokeRect(-v.width / 2, -v.height / 2, v.width, v.height);
        ctx.restore();
      }
    }
    if (activeGuides.length) {
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 1 / z;
      ctx.beginPath();
      for (const g of activeGuides) {
        if (g.axis === 'x') {
          ctx.moveTo(g.pos, g.from);
          ctx.lineTo(g.pos, g.to);
        } else {
          ctx.moveTo(g.from, g.pos);
          ctx.lineTo(g.to, g.pos);
        }
      }
      ctx.stroke();
    }
    if (activeSpacing.length) drawSpacing(ctx, z);
    if (groupEdit && !crop) {
      // the group being edited: dashed outline of its box
      const g = page()?.objects.find((o) => o.id === groupEdit);
      if (g) {
        ctx.save();
        ctx.translate(g.x + g.w / 2, g.y + g.h / 2);
        ctx.rotate((g.rot * Math.PI) / 180);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1 / z;
        ctx.setLineDash([5 / z, 4 / z]);
        ctx.strokeRect(-g.w / 2, -g.h / 2, g.w, g.h);
        ctx.restore();
      }
    }
    if (crop) drawCrop(ctx, z);
    if (edit) drawCaret(ctx, z);
    ctx.restore();
  }

  /** Equal-spacing hints: a line with end ticks across each equal gap, plus the gap size in a pill. */
  function drawSpacing(ctx: CanvasRenderingContext2D, z: number) {
    ctx.save();
    const col = '#ec4899';
    const tick = 5 / z;
    ctx.strokeStyle = col;
    ctx.lineWidth = 1 / z;
    ctx.font = `600 ${11 / z}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const h of activeSpacing)
      for (const s of h.segs) {
        const p = (a: number, c: number) => (h.axis === 'x' ? [a, c] : [c, a]) as [number, number];
        ctx.beginPath();
        ctx.moveTo(...p(s.from, s.at));
        ctx.lineTo(...p(s.to, s.at));
        ctx.moveTo(...p(s.from, s.at - tick));
        ctx.lineTo(...p(s.from, s.at + tick));
        ctx.moveTo(...p(s.to, s.at - tick));
        ctx.lineTo(...p(s.to, s.at + tick));
        ctx.stroke();
        const label = String(Math.round(h.gap));
        const [mx, my] = p((s.from + s.to) / 2, s.at);
        const tw = ctx.measureText(label).width + 8 / z,
          th = 15 / z;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.roundRect(mx - tw / 2, my - th / 2, tw, th, th / 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillText(label, mx, my + 0.5 / z);
      }
    ctx.restore();
  }

  function drawCaret(ctx: CanvasRenderingContext2D, z: number) {
    const v = edit && views.get(edit.id);
    if (!edit || !v || v.art.type !== 'text') return;
    const o = v.liveObj() as TextObj;
    ctx.save();
    ctx.transform(...(v.calcTransformMatrix() as TMat2D));
    ctx.translate(-v.width / 2, -v.height / 2);
    if (o.curve) {
      const C = res.curve(o);
      const gl = C.glyphs.find((g) => g.start >= Math.min(edit!.a, edit!.b)) ?? C.glyphs[C.glyphs.length - 1];
      if (gl && edit.blink) {
        const atEnd = gl.start < Math.min(edit.a, edit.b);
        ctx.translate(gl.x, gl.y);
        ctx.rotate(gl.rot);
        ctx.fillStyle = accent;
        ctx.fillRect((atEnd ? gl.w / 2 : -gl.w / 2) - 0.75 / z, -gl.st.size * 0.9, 1.5 / z, gl.st.size * 1.15);
      }
      ctx.restore();
      return;
    }
    const L = res.layout(o);
    const oy = o.autoH ? 0 : o.vAlign === 'middle' ? (o.h - L.height) / 2 : o.vAlign === 'bottom' ? o.h - L.height : 0;
    if (edit.a !== edit.b) {
      ctx.fillStyle = hexA(accent, 0.28);
      for (const r of selectionRects(L, edit.a, edit.b, res.measurer)) ctx.fillRect(r.x, r.y + oy, r.w, r.h);
    } else if (edit.blink) {
      const c = caretRect(L, edit.b, res.measurer);
      ctx.fillStyle = accent;
      ctx.fillRect(c.x - 0.75 / z, c.y + oy + c.h * 0.08, Math.max(1.5 / z, 1), c.h * 0.84);
    }
    ctx.restore();
  }

  /* ---------------- text editing ---------------- */

  function screenRectOfView(v: ArtObject) {
    const c = v.getCenterPoint();
    const p = toScreen(c);
    const w = v.width * v.scaleX * viewport.zoom,
      h = v.height * v.scaleY * viewport.zoom;
    return { x: p.x - w / 2, y: p.y - h / 2, w, h, rot: v.angle };
  }

  function emitTextEdit() {
    if (!edit) return;
    const v = views.get(edit.id);
    if (!v) return;
    const rect = screenRectOfView(v);
    const key = JSON.stringify(rect);
    if (key === lastEditRect) return;
    lastEditRect = key;
    const st: TextEditState = { id: edit.id, rect };
    emit('textedit', st);
  }

  function beginTextEdit(id: string) {
    const o = curObj(id);
    if (!isText(o) || o.locked || !canvas) return;
    if (edit) endTextEdit(true);
    if (crop) endCrop(true);
    const pg = parentGroup(id);
    if (pg && groupEdit !== pg.id && !enterGroupEdit(pg.id, [id])) return;
    const len = plainText(o.runs).length;
    edit = { id, orig: o, runs: o.runs, a: len, b: len, blink: true, timer: 0 };
    selectViews([id]);
    setSel([id]);
    const v = views.get(id);
    if (v) v.hasControls = false;
    edit.timer = window.setInterval(() => {
      if (!edit) return;
      edit.blink = !edit.blink;
      canvas?.requestRenderAll();
    }, 530);
    lastEditRect = '';
    emitTextEdit();
    canvas.requestRenderAll();
  }

  function updateTextEdit(value: string, selStart: number, selEnd: number) {
    if (!edit) return;
    const runs = spliceRuns(edit.runs, value);
    edit.runs = runs;
    const text = plainText(runs);
    edit.a = snapToGrapheme(text, Math.min(selStart, selEnd));
    edit.b = snapToGrapheme(text, Math.max(selStart, selEnd));
    edit.blink = true;
    const v = views.get(edit.id);
    const o = curObj(edit.id);
    if (v && isText(o)) {
      v.setArt({ ...o, runs });
      v.hasControls = false;
    }
    emitTextEdit();
    canvas?.requestRenderAll();
  }

  function endTextEdit(commit: boolean) {
    if (!edit) return;
    const e = edit;
    window.clearInterval(e.timer);
    edit = null;
    lastEditRect = '';
    const o = curObj(e.id);
    const v = views.get(e.id);
    if (v && o) v.setArt(o);
    if (commit && isText(o) && e.runs !== o.runs) {
      if (!plainText(e.runs).trim()) exec({ type: 'obj.remove', pageId, ids: [e.id] });
      else exec({ type: 'obj.update', pageId, id: e.id, patch: { runs: e.runs } as any });
    }
    emit('textedit', null);
    canvas?.requestRenderAll();
  }

  /* ---------------- image crop mode ---------------- */

  const cropListeners = new Set<(id: string | null) => void>();

  function cropPreview() {
    if (!crop) return;
    const v = views.get(crop.id);
    if (v) {
      const st = crop.st;
      const p = cropPatch(crop.orig, st);
      v.setArt(inGroupArt({ ...crop.orig, ...p }));
      v.hasControls = false;
    }
    canvas?.requestRenderAll();
  }

  /** Enter crop mode for an image (selected image when id is omitted). Returns false if not possible. */
  function beginCrop(id?: string): boolean {
    const cid = id ?? (selIds.length === 1 ? selIds[0] : undefined);
    if (!cid || !canvas || !doc) return false;
    const o = curObj(cid);
    if (!o || o.type !== 'image' || o.locked) return false;
    if (crop) endCrop(true);
    if (edit) endTextEdit(true);
    // children of a group are cropped in place: open the group first
    const pg = parentGroup(cid);
    if (pg && groupEdit !== pg.id && !enterGroupEdit(pg.id, [cid])) return false;
    const a = doc.assets[o.asset];
    const img = res.image(o.asset);
    const src = { w: a?.w || img?.width || o.w, h: a?.h || img?.height || o.h };
    const st = cropStart(o, src);
    crop = { id: cid, orig: o, st, p0: JSON.stringify(cropPatch(o, st)), drag: null, hover: undefined, touch: false };
    setSel([cid]);
    silentSel++;
    canvas.discardActiveObject();
    silentSel--;
    canvas.selection = false;
    canvas.skipTargetFind = true;
    attachCropInput();
    cropPreview();
    cropListeners.forEach((fn) => fn(cid));
    return true;
  }

  function endCrop(commit: boolean) {
    if (!crop) return;
    const c = crop;
    crop = null;
    detachCrop?.();
    detachCrop = null;
    if (canvas) {
      canvas.selection = true;
      canvas.skipTargetFind = false;
      canvas.defaultCursor = 'default';
      canvas.setCursor('default');
    }
    const v = views.get(c.id);
    const cur = curObj(c.id);
    if (v && cur) v.setArt(inGroupArt(cur));
    const p = cropPatch(c.orig, c.st);
    if (commit && JSON.stringify(p) !== c.p0) exec({ type: 'obj.update', pageId, id: c.id, patch: p as any });
    selectViews([c.id], true);
    cropListeners.forEach((fn) => fn(null));
    canvas?.requestRenderAll();
  }

  /** Local (original box) point under a mount-element screen point. */
  const cropLocal = (sx: number, sy: number) => pageToLocal(crop!.orig, toPage({ x: sx, y: sy }));

  const CROP_CURSOR: Record<CropHandle, string> = { n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize', ne: 'nesw-resize', sw: 'nesw-resize', nw: 'nwse-resize', se: 'nwse-resize', move: 'move' };

  function attachCropInput() {
    if (!host) return;
    const el = host;
    const pos = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const tolOf = (touch: boolean) => (touch ? 22 : 9) / viewport.zoom;
    const down = (e: PointerEvent) => {
      if (!crop || !(e.target instanceof Node) || !el.contains(e.target) || (e.target as HTMLElement).tagName === 'TEXTAREA') return;
      if (e.button !== 0 || crop.drag) return;
      const touch = e.pointerType === 'touch';
      const s = pos(e);
      const h = cropHit(crop.st, cropLocal(s.x, s.y), tolOf(touch));
      e.stopPropagation();
      e.preventDefault();
      if (!h) {
        // outside the image: done
        endCrop(true);
        return;
      }
      crop.touch = touch;
      crop.drag = { h, x: s.x, y: s.y, st0: crop.st, pid: e.pointerId };
    };
    const move = (e: PointerEvent) => {
      if (!crop) return;
      const s = pos(e);
      if (!crop.drag) {
        if (e.pointerType !== 'mouse' || !(e.target instanceof Node) || !el.contains(e.target)) return;
        const h = cropHit(crop.st, cropLocal(s.x, s.y), tolOf(false));
        if (h !== crop.hover && canvas) {
          crop.hover = h;
          canvas.defaultCursor = h ? CROP_CURSOR[h] : 'default';
          canvas.setCursor(canvas.defaultCursor);
        }
        return;
      }
      if (e.pointerId !== crop.drag.pid) return;
      e.stopPropagation();
      const d = pageVecToLocal(crop.orig, { x: (s.x - crop.drag.x) / viewport.zoom, y: (s.y - crop.drag.y) / viewport.zoom });
      crop.st = cropDrag(crop.drag.st0, crop.drag.h, d.x, d.y, Math.max(2, 12 / viewport.zoom));
      cropPreview();
    };
    const up = (e: PointerEvent) => {
      if (!crop?.drag || e.pointerId !== crop.drag.pid) return;
      e.stopPropagation();
      crop.drag = null;
      cropPreview();
    };
    const key = (e: KeyboardEvent) => {
      if (!crop) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        endCrop(e.key === 'Enter');
      }
    };
    const opt = { capture: true, passive: false } as AddEventListenerOptions;
    el.addEventListener('pointerdown', down, opt);
    window.addEventListener('pointermove', move, opt);
    window.addEventListener('pointerup', up, opt);
    window.addEventListener('pointercancel', up, opt);
    window.addEventListener('keydown', key, true);
    detachCrop = () => {
      el.removeEventListener('pointerdown', down, opt);
      window.removeEventListener('pointermove', move, opt);
      window.removeEventListener('pointerup', up, opt);
      window.removeEventListener('pointercancel', up, opt);
      window.removeEventListener('keydown', key, true);
    };
  }

  /** Crop overlay: dim everything, show the whole image faintly outside the frame, frame + 8 handles. */
  function drawCrop(ctx: CanvasRenderingContext2D, z: number) {
    if (!crop || !doc) return;
    const o = crop.orig;
    const { full: F, frame: R } = crop.st;
    const m = new DOMMatrix()
      .translate(o.x + o.w / 2, o.y + o.h / 2)
      .rotate(o.rot)
      .scale(o.flipX ? -1 : 1, o.flipY ? -1 : 1)
      .translate(-o.w / 2, -o.h / 2);
    const local = (r: { x: number; y: number; w: number; h: number }) => {
      const p = new Path2D();
      const q = new Path2D();
      q.rect(r.x, r.y, r.w, r.h);
      p.addPath(q, m);
      return p;
    };
    ctx.save();
    // scrim over the page and the rest of the image, frame left clear
    const scrim = new Path2D();
    scrim.rect(-1e5, -1e5, 2e5, 2e5);
    scrim.addPath(local(R));
    ctx.fillStyle = 'rgba(15,23,42,0.45)';
    ctx.fill(scrim, 'evenodd');
    // the whole source image, faint, outside the frame
    const src = res.filteredImage(o.asset, o.filters);
    if (src) {
      ctx.save();
      const clip = local(F);
      clip.addPath(local(R));
      ctx.clip(clip, 'evenodd');
      ctx.setTransform(ctx.getTransform().multiply(m));
      ctx.globalAlpha = 0.5;
      ctx.drawImage(src, F.x, F.y, F.w, F.h);
      ctx.restore();
    }
    ctx.setTransform(ctx.getTransform().multiply(m));
    ctx.lineWidth = 1 / z;
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.setLineDash([4 / z, 4 / z]);
    ctx.strokeRect(F.x, F.y, F.w, F.h);
    ctx.setLineDash([]);
    // rule-of-thirds inside the frame while dragging
    if (crop.drag) {
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath();
      for (const k of [1, 2]) {
        ctx.moveTo(R.x + (R.w * k) / 3, R.y);
        ctx.lineTo(R.x + (R.w * k) / 3, R.y + R.h);
        ctx.moveTo(R.x, R.y + (R.h * k) / 3);
        ctx.lineTo(R.x + R.w, R.y + (R.h * k) / 3);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5 / z;
    ctx.strokeRect(R.x, R.y, R.w, R.h);
    // handles: L-shaped corners and bars on the sides
    const L = Math.min(18 / z, R.w / 3, R.h / 3),
      t = 4 / z;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1 / z;
    const bar = (x: number, y: number, w: number, h: number) => {
      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x, y, w, h);
    };
    const x0 = R.x,
      y0 = R.y,
      x1 = R.x + R.w,
      y1 = R.y + R.h;
    for (const [cx, cy, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]] as const) {
      bar(sx > 0 ? cx - t / 2 : cx - L + t / 2, sy > 0 ? cy - t / 2 : cy - t / 2, L, t);
      bar(sx > 0 ? cx - t / 2 : cx - t / 2, sy > 0 ? cy - t / 2 : cy - L + t / 2, t, L);
    }
    const mx = (x0 + x1) / 2,
      my = (y0 + y1) / 2;
    bar(mx - L / 2, y0 - t / 2, L, t);
    bar(mx - L / 2, y1 - t / 2, L, t);
    bar(x0 - t / 2, my - L / 2, t, L);
    bar(x1 - t / 2, my - L / 2, t, L);
    ctx.restore();
  }

  /* ---------------- viewport ---------------- */

  function applyViewport() {
    if (!canvas) return;
    canvas.setViewportTransform([viewport.zoom, 0, 0, viewport.zoom, viewport.panX, viewport.panY]);
    for (const v of views.values()) v.setCoords();
    canvas.requestRenderAll();
  }

  function setViewport(v: Partial<Viewport>) {
    viewport = {
      zoom: Math.max(0.05, Math.min(16, v.zoom ?? viewport.zoom)),
      panX: v.panX ?? viewport.panX,
      panY: v.panY ?? viewport.panY,
    };
    applyViewport();
    emit('viewport', { ...viewport });
    emitTextEdit();
  }

  function zoomToFit() {
    if (!host || !doc) return;
    const cw = host.clientWidth,
      ch = host.clientHeight;
    if (!cw || !ch) return;
    const pad = opts.fitPadding ?? Math.min(48, Math.round(Math.min(cw, ch) * 0.06));
    const zoom = Math.max(0.05, Math.min((cw - pad * 2) / doc.size.w, (ch - pad * 2) / doc.size.h));
    fitted = true;
    setViewport({ zoom, panX: (cw - doc.size.w * zoom) / 2, panY: (ch - doc.size.h * zoom) / 2 });
  }

  const toScreen = (p: { x: number; y: number }) => ({ x: p.x * viewport.zoom + viewport.panX, y: p.y * viewport.zoom + viewport.panY });
  const toPage = (p: { x: number; y: number }) => ({ x: (p.x - viewport.panX) / viewport.zoom, y: (p.y - viewport.panY) / viewport.zoom });

  /* ---------------- mount ---------------- */

  function mount(el: HTMLElement) {
    if (canvas) destroyCanvas();
    host = el;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.style.touchAction = 'none';
    el.style.overflow = 'hidden';
    const c = document.createElement('canvas');
    el.appendChild(c);
    canvas = new Canvas(c, {
      width: el.clientWidth || 300,
      height: el.clientHeight || 150,
      preserveObjectStacking: true,
      controlsAboveOverlay: true,
      stopContextMenu: true,
      fireMiddleClick: true,
      enableRetinaScaling: true,
      renderOnAddRemove: false,
      selectionColor: hexA(accent, 0.08),
      selectionBorderColor: accent,
      selectionLineWidth: 1,
      uniformScaling: true,
      targetFindTolerance: 4,
      imageSmoothingEnabled: true,
    } as any);
    const wrapper = c.parentElement as HTMLElement | null;
    if (wrapper) {
      wrapper.style.position = 'absolute';
      wrapper.style.inset = '0';
    }
    canvas.on('selection:created', onFabricSelection);
    canvas.on('selection:updated', onFabricSelection);
    canvas.on('selection:cleared', onFabricSelection);
    canvas.on('object:moving', (e: any) => onMoving(e.target, e.transform, e.e));
    canvas.on('object:resizing', (e: any) => {
      const t = e.target;
      if (t instanceof ArtObject) t.refreshTextHeight();
    });
    canvas.on('object:modified', (e: any) => {
      activeGuides = [];
      activeSpacing = [];
      snapCache = null;
      if (e.target && !syncing && !silentSel) commitTransform(e.target);
    });
    canvas.on('mouse:up', () => {
      if (activeGuides.length || activeSpacing.length) {
        activeGuides = [];
        activeSpacing = [];
        canvas?.requestRenderAll();
      }
    });
    canvas.on('mouse:dblclick', (e: any) => {
      if (crop) return endCrop(true);
      const t = e.target;
      if (!(t instanceof ArtObject)) return;
      if (t.art.type === 'text') beginTextEdit(t.art.id);
      else if (t.art.type === 'image') beginCrop(t.art.id);
      else if (t.art.type === 'group' && page()?.objects.some((o) => o.id === t.art.id)) {
        const child = childAt(t.art, e.scenePoint ?? canvas!.getScenePoint(e.e));
        if (child) enterGroupEdit(t.art.id, [child]);
      }
    });
    canvas.on('mouse:over', (e: any) => {
      const t = e.target;
      hoverId = t instanceof ArtObject ? t.art.id : null;
      canvas?.requestRenderAll();
    });
    canvas.on('mouse:out', () => {
      if (hoverId) {
        hoverId = null;
        canvas?.requestRenderAll();
      }
    });
    canvas.on('after:render', (e: any) => {
      if (canvas && e.ctx !== canvas.contextTop) drawOverlays(e.ctx);
    });
    detachGestures = attachGestures({
      el,
      getViewport: () => ({ ...viewport }),
      setViewport,
      cancelInteraction: () => cancelFabricInteraction(),
      setCursor: (cur) => {
        if (!canvas) return;
        canvas.defaultCursor = cur ?? 'default';
        canvas.setCursor(cur ?? 'default');
      },
      selectionSnapshot: () => selIds.slice(),
      longPress: (pt, before) => {
        // long-press toggles the object under the finger into / out of the selection
        if (!canvas || crop || edit) return false;
        const id = viewAt(toPage(pt));
        if (!id) return false;
        cancelFabricInteraction();
        const next = before.includes(id) ? before.filter((x) => x !== id) : [...before, id];
        select(next);
        (navigator as any).vibrate?.(12);
        return true;
      },
      rotateStart: (a, b) => {
        if (!canvas || crop || edit || opts.touchRotate === false) return false;
        const t = canvas.getActiveObject();
        if (!t || selectedObjs().some((o) => o.locked)) return false;
        const pa = toPage(a),
          pb = toPage(b);
        if (!t.containsPoint(new Point(pa.x, pa.y)) || !t.containsPoint(new Point(pb.x, pb.y))) return false;
        touchRot = { target: t, a0: t.angle };
        return true;
      },
      rotateMove: (d) => {
        if (!touchRot || !canvas) return;
        let a = touchRot.a0 + d;
        const near = Math.round(a / 45) * 45;
        if (Math.abs(a - near) < 4) a = near; // snap to 0/45/90…
        touchRot.target.rotate(a);
        touchRot.target.setCoords();
        canvas.requestRenderAll();
      },
      rotateEnd: () => {
        const r = touchRot;
        touchRot = null;
        if (r && canvas && r.target.angle !== r.a0) commitTransform(r.target);
      },
    });
    function cancelFabricInteraction() {
        const cv = canvas as any;
        if (!cv) return;
        const t = cv._currentTransform;
        if (t?.target && t.original) {
          t.target.set(t.original);
          t.target.setCoords();
        }
        cv._currentTransform = null;
        cv._groupSelector = null;
        if (crop?.drag) {
          crop.st = crop.drag.st0;
          crop.drag = null;
          cropPreview();
        }
        cv.clearContext?.(cv.contextTop);
        activeGuides = [];
        activeSpacing = [];
        cv.requestRenderAll();
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !groupEdit || crop || edit) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      // Esc inside a group: back to the whole group selected
      e.preventDefault();
      e.stopPropagation();
      exitGroupEdit(true);
    };
    window.addEventListener('keydown', onKey, true);
    detachKeys = () => window.removeEventListener('keydown', onKey, true);
    ro = new ResizeObserver(() => {
      if (!canvas || !host) return;
      const w = host.clientWidth,
        h = host.clientHeight;
      if (!w || !h) return;
      if (w !== canvas.width || h !== canvas.height) {
        canvas.setDimensions({ width: w, height: h });
        if (!fitted) zoomToFit();
        applyViewport();
        emitTextEdit();
      }
    });
    ro.observe(el);
    if (doc) {
      rebuildAll();
      zoomToFit();
    }
  }

  function destroyCanvas() {
    if (edit) endTextEdit(false);
    if (crop) endCrop(false);
    groupEdit = null;
    detachKeys?.();
    detachKeys = null;
    detachGestures?.();
    detachGestures = null;
    ro?.disconnect();
    ro = null;
    views.clear();
    pageBg = null;
    if (canvas) {
      const el = canvas.getElement();
      void canvas.dispose();
      el.remove();
    }
    canvas = null;
    host?.querySelectorAll('.canvas-container').forEach((n) => n.remove());
  }

  /* ---------------- offscreen render ---------------- */

  async function renderPage(pid: string, o: RenderOptions): Promise<HTMLCanvasElement> {
    if (!doc) throw new Error('no document loaded');
    const p = doc.pages.find((x) => x.id === pid);
    if (!p) throw new Error(`page ${pid} not found`);
    await res.ensure(doc, p.objects, [p.bg]);
    await (document as any).fonts?.ready;
    const d = doc;
    const scale = o.scale || 1;
    const bleed = o.bleed ?? 0;
    const out = document.createElement('canvas');
    out.width = Math.max(1, Math.round((d.size.w + bleed * 2) * scale));
    out.height = Math.max(1, Math.round((d.size.h + bleed * 2) * scale));
    const ctx = out.getContext('2d')!;
    ctx.setTransform(scale, 0, 0, scale, bleed * scale, bleed * scale);
    const renv: DrawEnv = { res, doc: d };
    if (!o.transparent) drawPageBg(ctx, p.bg, d.size.w, d.size.h, renv, bleed);
    for (const ob of p.objects) drawPlaced(ctx, ob, renv);
    return out;
  }

  /* ---------------- clipboard ---------------- */

  function cloneWithNewIds(o: Obj): Obj {
    const n: any = { ...structuredClone(o), id: uid() };
    if (o.type === 'group') n.children = o.children.map(cloneWithNewIds);
    return n;
  }
  function shift(o: Obj, d: number): Obj {
    const n: any = { ...o, x: r3(o.x + d), y: r3(o.y + d) };
    if (o.type === 'group') n.children = o.children.map((c) => shift(c, d));
    return n;
  }

  function paste(objs: Obj[], offset = 20) {
    if (!doc || !objs.length) return;
    const added = objs.map((o) => shift(cloneWithNewIds(o), offset));
    exec({ type: 'batch', label: 'paste', cmds: added.map((obj) => ({ type: 'obj.add', pageId, obj })) });
    history.breakCoalescing();
    select(added.map((o) => o.id));
  }

  /** Topmost visible view (object id) under a page point. */
  function viewAt(pt: { x: number; y: number }): string | undefined {
    if (!canvas) return undefined;
    const P = new Point(pt.x, pt.y);
    const objs = canvas.getObjects();
    for (let i = objs.length - 1; i >= 0; i--) {
      const v = objs[i];
      if (v instanceof ArtObject && v.visible && v.evented && v.containsPoint(P)) return v.art.id;
    }
    return undefined;
  }

  /** Selected objects (top-level, or children of the group being edited). */
  function selectedObjs(): Obj[] {
    return selIds.map((id) => curObj(id)).filter((o): o is Obj => !!o);
  }

  function select(ids: string[]) {
    const p = page();
    if (!p) return;
    if (crop && !(ids.length === 1 && ids[0] === crop.id)) endCrop(true);
    // children of one group (e.g. picked in the layers panel): edit inside that group
    const kids = ids.filter((id) => !p.objects.some((o) => o.id === id));
    const g = kids.length ? parentGroup(kids[0]!) : undefined;
    if (g && kids.length === ids.length && ids.every((id) => g.children.some((c) => c.id === id))) {
      if (groupEdit !== g.id) {
        enterGroupEdit(g.id, ids);
        return;
      }
      if (edit && !(ids.length === 1 && ids[0] === edit.id)) endTextEdit(true);
      selectViews(ids, true);
      setSel(ids);
      return;
    }
    const valid = ids.filter((id) => p.objects.some((o) => o.id === id));
    if (groupEdit) exitGroupEdit(false, valid);
    if (edit && !(valid.length === 1 && valid[0] === edit.id)) endTextEdit(true);
    selectViews(valid, true);
    setSel(valid);
  }

  const engine: ArtEngine = {
    get _fabric() {
      return canvas;
    },
    mount,
    destroy() {
      destroyCanvas();
      res.destroy();
      listeners.clear();
      host = null;
    },
    async load(d: DesignDoc, pid?: string) {
      if (edit) endTextEdit(false);
      if (crop) endCrop(false);
      groupEdit = null;
      const nd = migrate(structuredClone(d));
      if (!nd.pages.length) throw new Error('document has no pages');
      doc = nd;
      env.doc = nd;
      pageId = pid && nd.pages.some((p) => p.id === pid) ? pid : nd.pages[0]!.id;
      history.clear();
      selIds = [];
      fitted = false;
      const p = page()!;
      await res.ensure(nd, p.objects, [p.bg]);
      await (document as any).fonts?.ready;
      const fix = autoHFix(null, doc);
      if (fix) {
        doc = applyCommand(doc, fix).doc;
        env.doc = doc;
      }
      rebuildAll();
      if (host) zoomToFit();
      emit('page', pageId);
      emit('selection', []);
      emit('change', doc, null);
      emit('ready');
      // warm other pages in the background (thumbnails, page switching)
      for (const op of doc.pages) if (op.id !== pageId) void res.ensure(doc, op.objects, [op.bg]);
    },
    toDoc: () => {
      if (!doc) throw new Error('no document loaded');
      return structuredClone(doc);
    },
    getActivePage: () => pageId,
    async setActivePage(pid: string) {
      if (!doc || pid === pageId || !doc.pages.some((p) => p.id === pid)) return;
      if (edit) endTextEdit(true);
      if (crop) endCrop(true);
      groupEdit = null;
      pageId = pid;
      selIds = [];
      const p = page()!;
      await res.ensure(doc, p.objects, [p.bg]);
      rebuildAll();
      emit('selection', []);
      emit('page', pid);
    },
    exec,
    undo() {
      if (!doc) return;
      if (edit) endTextEdit(true);
      if (crop) return endCrop(false); // first undo just leaves crop mode
      const r = history.undo(doc);
      if (r) setDoc(r.doc, r.cmd);
    },
    redo() {
      if (!doc) return;
      if (edit) endTextEdit(true);
      if (crop) endCrop(false);
      const r = history.redo(doc);
      if (r) setDoc(r.doc, r.cmd);
    },
    canUndo: () => history.canUndo(),
    canRedo: () => history.canRedo(),
    select,
    getSelection: () => selIds.slice(),
    getObject: (id) => {
      if (!doc) return undefined;
      for (const p of doc.pages) {
        const l = locate(p.objects, id);
        if (l) return structuredClone(l.obj);
      }
      return undefined;
    },
    setViewport,
    getViewport: () => ({ ...viewport }),
    zoomToFit,
    setGuides(g) {
      if (g.snap !== undefined) guides.snap = g.snap;
      if (g.grid !== undefined) guides.grid = Math.max(0, g.grid || 0);
      if (g.rulers !== undefined) guides.rulers = g.rulers;
      if (g.smartGuides !== undefined) guides.smartGuides = g.smartGuides;
      canvas?.requestRenderAll();
    },
    beginTextEdit,
    updateTextEdit,
    endTextEdit,
    copy() {
      const p = page();
      if (!p) return [];
      return selectedObjs().map((o) => structuredClone(o));
    },
    paste,
    renderPage,
    on(ev, fn) {
      let s = listeners.get(ev);
      if (!s) listeners.set(ev, (s = new Set()));
      s.add(fn);
      return () => s!.delete(fn);
    },

    /* ---- extras ---- */
    nudge(dx, dy) {
      const p = page();
      if (!p) return;
      if (crop) return;
      const patches = selectedObjs().filter((o) => !o.locked).map((o) => ({ id: o.id, patch: { x: r3(o.x + dx), y: r3(o.y + dy) } }));
      if (patches.length) exec({ type: 'obj.updateMany', pageId, patches: patches as any });
    },
    deleteSelection() {
      const p = page();
      if (!p) return;
      const objs = selectedObjs().filter((o) => !o.locked);
      if (!objs.length) return;
      const ids = objs.map((o) => o.id);
      // deleting every child of the edited group removes the group too
      const g = groupEdit ? (p.objects.find((o) => o.id === groupEdit) as GroupObj | undefined) : undefined;
      if (g && g.children.every((c) => ids.includes(c.id))) ids.push(g.id);
      exec({ type: 'obj.remove', pageId, ids });
    },
    beginCrop,
    endCrop,
    getCrop: () => (crop ? { id: crop.id } : null),
    onCrop(fn) {
      cropListeners.add(fn);
      return () => cropListeners.delete(fn);
    },
    getEditingGroup: () => groupEdit,
    enterGroup(childId: string) {
      const g = parentGroup(childId);
      return !!g && enterGroupEdit(g.id, [childId]);
    },
    exitGroup: () => exitGroupEdit(true),
    duplicateSelection(offset = 20) {
      paste(engine.copy(), offset);
    },
    groupSelection() {
      if (selIds.length < 2) return undefined;
      const gid = uid();
      exec({ type: 'obj.group', pageId, ids: selIds.slice(), groupId: gid });
      select([gid]);
      return gid;
    },
    ungroupSelection() {
      const p = page();
      if (!p || selIds.length !== 1) return;
      const g = p.objects.find((o) => o.id === selIds[0]);
      if (g?.type !== 'group') return;
      const kids = g.children.map((c) => c.id);
      exec({ type: 'obj.ungroup', pageId, id: g.id });
      select(kids);
    },
    selectAll() {
      select(page()?.objects.filter((o) => !o.hidden && !o.locked).map((o) => o.id) ?? []);
    },
    beginBatch: (label) => history.begin(label),
    endBatch: () => history.end(),
    screenRect(id?: string) {
      if (!doc) return undefined;
      if (!id) {
        const a = toScreen({ x: 0, y: 0 });
        return { x: a.x, y: a.y, w: doc.size.w * viewport.zoom, h: doc.size.h * viewport.zoom, rot: 0 };
      }
      const v = views.get(id);
      return v ? screenRectOfView(v) : undefined;
    },
    textOffsetAt(sx, sy) {
      if (!edit) return undefined;
      const v = views.get(edit.id);
      if (!v || v.art.type !== 'text') return undefined;
      const o = v.liveObj() as TextObj;
      const p = toPage({ x: sx, y: sy });
      const inv = util.invertTransform(v.calcTransformMatrix());
      const l = util.transformPoint(p as any, inv);
      const L = res.layout(o);
      const oy = o.autoH ? 0 : o.vAlign === 'middle' ? (o.h - L.height) / 2 : o.vAlign === 'bottom' ? o.h - L.height : 0;
      const off = offsetAt(L, l.x + v.width / 2, l.y + v.height / 2 - oy, res.measurer);
      void graphemeBoundaries;
      return off;
    },
    getGuides: () => ({ settings: { ...guides }, active: activeGuides.slice(), spacing: structuredClone(activeSpacing), user: { x: userGuides.x.slice(), y: userGuides.y.slice() } }),
    setUserGuides(g) {
      userGuides = { x: g.x.slice(), y: g.y.slice() };
      snapCache = null;
      canvas?.requestRenderAll();
    },
    toScreen,
    toPage,
  };
  void textBoxH;
  return engine;
}

function hexA(hex: string, a: number) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return hex;
  const n = parseInt(m[1]!, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
