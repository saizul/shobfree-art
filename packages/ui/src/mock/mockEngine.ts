/**
 * Mock Engine — implements the frozen `Engine` interface with a plain <canvas>, so the UI can be
 * built and tested before @art/engine (WP1) lands. Selected with `?mock=1` or when @art/engine
 * exports no `createEngine`. Supports: select / shift-select / marquee, move, corner resize,
 * rotate, wheel + pinch zoom/pan, double-click text editing via the UI overlay, undo/redo.
 */
import { clone, uid, walk, type Command, type CreateEngine, type DesignDoc, type Engine, type EngineEvent, type Obj, type Page, type RenderOptions, type TextObj, type Viewport } from '@art/schema';
import { applyCommand, findPage, History, locate } from './core';
import { capture } from '../lib/dom';
import { drawObj, drawPage, iconSvg, measureTextHeight, type Resources } from './render';

const ACCENT = '#4f46e5';
const HANDLE = 9;

type Drag =
  | { kind: 'move'; sx: number; sy: number; ids: string[]; orig: Map<string, { x: number; y: number }>; moved: boolean }
  | { kind: 'resize'; id: string; corner: number; orig: Obj; sx: number; sy: number }
  | { kind: 'rotate'; id: string; cx: number; cy: number }
  | { kind: 'marquee'; sx: number; sy: number; x: number; y: number }
  | { kind: 'pan'; sx: number; sy: number; px: number; py: number };

export const createMockEngine: CreateEngine = (opts) => {
  let doc: DesignDoc | null = null;
  let pageId = '';
  let sel: string[] = [];
  let vp: Viewport = { zoom: 1, panX: 0, panY: 0 };
  let guides = { snap: true, grid: 0 as number | 0, rulers: false, smartGuides: true };
  const hist = new History();
  const listeners = new Map<EngineEvent, Set<(...a: any[]) => void>>();
  let host: HTMLElement | null = null;
  let canvas: HTMLCanvasElement | null = null;
  let ro: ResizeObserver | null = null;
  let drag: Drag | null = null;
  let draft: Map<string, Partial<Obj>> = new Map(); // live preview during drags
  let editing: { id: string; value: string } | null = null;
  const pointers = new Map<number, { x: number; y: number }>();
  let pinch: { d: number; zoom: number; cx: number; cy: number; px: number; py: number } | null = null;
  let raf = 0;

  /* ---------- resources ---------- */
  const images = new Map<string, CanvasImageSource | 'loading' | 'error'>();
  const icons = new Map<string, HTMLImageElement | 'loading' | 'error'>();
  const iconData = new Map<string, Promise<import('@art/schema').IconData>>();
  const pending = new Set<Promise<unknown>>();
  const track = <T,>(p: Promise<T>) => { pending.add(p); p.finally(() => { pending.delete(p); redraw(); }); return p; };

  const res: Resources = {
    image(id) {
      const v = images.get(id);
      if (v && v !== 'loading' && v !== 'error') return v;
      if (!v && doc?.assets[id]) {
        images.set(id, 'loading');
        track(opts.loadAsset(doc.assets[id]!).then((b) => void images.set(id, b), () => void images.set(id, 'error')));
      }
      return null;
    },
    icon(ref, color) {
      const key = ref + '|' + color;
      const v = icons.get(key);
      if (v && v !== 'loading' && v !== 'error') return v.complete ? v : null;
      if (!v) {
        icons.set(key, 'loading');
        if (!iconData.has(ref)) iconData.set(ref, opts.loadIcon(ref));
        track(iconData.get(ref)!.then((d) => new Promise<void>((ok, bad) => {
          const img = new Image();
          img.onload = () => { icons.set(key, img); ok(); };
          img.onerror = () => { icons.set(key, 'error'); bad(); };
          img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSvg(d, color));
        })).catch(() => void icons.set(key, 'error')));
      }
      return null;
    },
  };

  async function settle() {
    for (let i = 0; i < 5 && pending.size; i++) await Promise.allSettled([...pending]);
  }
  function primeResources(page: Page) {
    const scratch = new OffscreenCanvas(1, 1).getContext('2d') as unknown as CanvasRenderingContext2D;
    drawPage(scratch, doc!, page, res);
  }
  async function loadFonts(d: DesignDoc) {
    const jobs: Promise<void>[] = [];
    for (const p of d.pages) for (const o of walk(p.objects)) if (o.type === 'text') jobs.push(opts.loadFont(o.font, o.weight, !!o.italic, o.runs.map((r) => r.text).join('')).catch(() => {}));
    await Promise.all(jobs);
  }

  /* ---------- events ---------- */
  const emit = (ev: EngineEvent, ...a: unknown[]) => listeners.get(ev)?.forEach((fn) => fn(...a));

  /* ---------- helpers ---------- */
  const page = () => findPage(doc!, pageId);
  const live = (o: Obj): Obj => (draft.has(o.id) ? ({ ...o, ...draft.get(o.id) } as Obj) : o);
  const toPage = (sx: number, sy: number) => ({ x: (sx - vp.panX) / vp.zoom, y: (sy - vp.panY) / vp.zoom });
  const measureCtx = () => (canvas ?? document.createElement('canvas')).getContext('2d')!;

  function fitText(d: DesignDoc) {
    const ctx = measureCtx();
    for (const p of d.pages) for (const o of walk(p.objects))
      if (o.type === 'text' && o.autoH !== false) {
        const h = Math.ceil(measureTextHeight(ctx, o));
        if (Math.abs(h - o.h) > 0.5) o.h = h;
      }
  }

  function hit(px: number, py: number): Obj | null {
    const objs = page().objects;
    for (let i = objs.length - 1; i >= 0; i--) {
      const o = live(objs[i]!);
      if (o.hidden) continue;
      const l = local(o, px, py);
      const pad = 4 / vp.zoom;
      if (l.x >= -pad && l.y >= -pad && l.x <= o.w + pad && l.y <= o.h + pad) return objs[i]!;
    }
    return null;
  }
  function local(o: Obj, px: number, py: number) {
    const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
    const a = (-o.rot * Math.PI) / 180;
    const dx = px - cx, dy = py - cy;
    return { x: dx * Math.cos(a) - dy * Math.sin(a) + o.w / 2, y: dx * Math.sin(a) + dy * Math.cos(a) + o.h / 2 };
  }
  function corners(o: Obj) {
    const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
    const a = (o.rot * Math.PI) / 180;
    return [[0, 0], [o.w, 0], [o.w, o.h], [0, o.h]].map(([lx, ly]) => {
      const dx = lx! - o.w / 2, dy = ly! - o.h / 2;
      return { x: cx + dx * Math.cos(a) - dy * Math.sin(a), y: cy + dx * Math.sin(a) + dy * Math.cos(a) };
    });
  }
  function rotHandle(o: Obj) {
    const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
    const a = (o.rot * Math.PI) / 180;
    const d = o.h / 2 + 28 / vp.zoom;
    return { x: cx + Math.sin(a) * d, y: cy - Math.cos(a) * d };
  }
  function selObj(): Obj | null {
    if (sel.length !== 1) return null;
    const r = locate(page().objects, sel[0]!);
    return r ? live(r.obj) : null;
  }

  /* ---------- drawing ---------- */
  function redraw() {
    if (raf || !canvas) return;
    raf = requestAnimationFrame(() => { raf = 0; draw(); });
  }
  function draw() {
    if (!canvas || !doc || !host) return;
    const dpr = window.devicePixelRatio || 1;
    const W = host.clientWidth, H = host.clientHeight;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    }
    const ctx = canvas.getContext('2d')!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(vp.panX, vp.panY);
    ctx.scale(vp.zoom, vp.zoom);
    const { w, h } = doc.size;
    ctx.save();
    ctx.shadowColor = 'rgba(15,23,42,0.08)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 2;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    const p = page();
    const view: Page = { ...p, objects: p.objects.map(live) };
    drawPage(ctx, doc, view, res, editing ? { editingId: editing.id, editingText: editing.value } : {});
    if (guides.grid) {
      ctx.strokeStyle = 'rgba(79,70,229,0.12)'; ctx.lineWidth = 1 / vp.zoom;
      for (let x = guides.grid; x < w; x += guides.grid) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = guides.grid; y < h; y += guides.grid) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    }
    ctx.restore();
    // selection chrome
    ctx.lineWidth = 1.5 / vp.zoom;
    ctx.strokeStyle = ACCENT;
    for (const id of sel) {
      const r = locate(p.objects, id);
      if (!r) continue;
      const o = live(r.obj);
      const c = corners(o);
      ctx.beginPath(); c.forEach((pt, i) => (i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y))); ctx.closePath(); ctx.stroke();
    }
    const one = selObj();
    if (one && !one.locked && !editing) {
      const hs = HANDLE / vp.zoom;
      ctx.fillStyle = '#fff';
      for (const pt of corners(one)) {
        ctx.beginPath(); ctx.roundRect(pt.x - hs / 2, pt.y - hs / 2, hs, hs, 2 / vp.zoom); ctx.fill(); ctx.stroke();
      }
      const rh = rotHandle(one);
      ctx.beginPath(); ctx.arc(rh.x, rh.y, hs * 0.65, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    if (drag?.kind === 'marquee') {
      const a = toPage(drag.sx, drag.sy), b = toPage(drag.x, drag.y);
      ctx.fillStyle = 'rgba(79,70,229,0.08)';
      ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y);
      ctx.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y);
    }
    ctx.restore();
  }

  /* ---------- pointer ---------- */
  const pos = (e: PointerEvent | MouseEvent) => {
    const r = canvas!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  function onDown(e: PointerEvent) {
    if (!doc) return;
    const s = pos(e);
    pointers.set(e.pointerId, s);
    capture(canvas, e.pointerId);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a!.x - b!.x, a!.y - b!.y), zoom: vp.zoom, cx: (a!.x + b!.x) / 2, cy: (a!.y + b!.y) / 2, px: vp.panX, py: vp.panY };
      drag = null; draft.clear();
      return;
    }
    if (editing) return;
    if (e.button === 1 || e.altKey) { drag = { kind: 'pan', sx: s.x, sy: s.y, px: vp.panX, py: vp.panY }; return; }
    const p = toPage(s.x, s.y);
    const one = selObj();
    if (one && !one.locked) {
      const tol = (HANDLE + 4) / vp.zoom;
      const rh = rotHandle(one);
      if (Math.hypot(rh.x - p.x, rh.y - p.y) < tol) {
        drag = { kind: 'rotate', id: one.id, cx: one.x + one.w / 2, cy: one.y + one.h / 2 };
        return;
      }
      const ci = corners(one).findIndex((c) => Math.hypot(c.x - p.x, c.y - p.y) < tol);
      if (ci >= 0) { drag = { kind: 'resize', id: one.id, corner: ci, orig: clone(one), sx: p.x, sy: p.y }; return; }
    }
    const o = hit(p.x, p.y);
    if (!o) {
      if (!e.shiftKey) setSel([]);
      drag = { kind: 'marquee', sx: s.x, sy: s.y, x: s.x, y: s.y };
      return;
    }
    if (e.shiftKey) setSel(sel.includes(o.id) ? sel.filter((x) => x !== o.id) : [...sel, o.id]);
    else if (!sel.includes(o.id)) setSel([o.id]);
    const ids = sel.filter((id) => !locate(page().objects, id)?.obj.locked);
    const orig = new Map(ids.map((id) => { const r = locate(page().objects, id)!.obj; return [id, { x: r.x, y: r.y }]; }));
    drag = { kind: 'move', sx: p.x, sy: p.y, ids, orig, moved: false };
  }
  function onMove(e: PointerEvent) {
    if (!doc) return;
    const s = pos(e);
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, s);
    if (pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a!.x - b!.x, a!.y - b!.y);
      const z = clampZoom(pinch.zoom * (d / pinch.d));
      const cx = (a!.x + b!.x) / 2, cy = (a!.y + b!.y) / 2;
      const k = z / pinch.zoom;
      setVp({ zoom: z, panX: cx - (pinch.cx - pinch.px) * k, panY: cy - (pinch.cy - pinch.py) * k });
      return;
    }
    if (!drag) {
      const p = toPage(s.x, s.y);
      canvas!.style.cursor = hit(p.x, p.y) ? 'move' : 'default';
      return;
    }
    const p = toPage(s.x, s.y);
    if (drag.kind === 'pan') { setVp({ panX: drag.px + s.x - drag.sx, panY: drag.py + s.y - drag.sy }); return; }
    if (drag.kind === 'marquee') { drag.x = s.x; drag.y = s.y; redraw(); return; }
    if (drag.kind === 'move') {
      let dx = p.x - drag.sx, dy = p.y - drag.sy;
      if (!drag.moved && Math.hypot(dx, dy) * vp.zoom < 3) return;
      drag.moved = true;
      if (guides.snap && drag.ids.length === 1) {
        const o = locate(page().objects, drag.ids[0]!)!.obj;
        const o0 = drag.orig.get(o.id)!;
        const t = 6 / vp.zoom, W = doc.size.w, H = doc.size.h;
        const nx = o0.x + dx, ny = o0.y + dy;
        for (const target of [0, W / 2 - o.w / 2, W - o.w]) if (Math.abs(nx - target) < t) dx = target - o0.x;
        for (const target of [0, H / 2 - o.h / 2, H - o.h]) if (Math.abs(ny - target) < t) dy = target - o0.y;
      }
      for (const id of drag.ids) { const o0 = drag.orig.get(id)!; draft.set(id, { x: o0.x + dx, y: o0.y + dy }); }
      redraw();
      return;
    }
    if (drag.kind === 'rotate') {
      let a = (Math.atan2(p.y - drag.cy, p.x - drag.cx) * 180) / Math.PI + 90;
      if (e.shiftKey) a = Math.round(a / 15) * 15;
      else for (const s0 of [0, 90, 180, 270, 360]) if (Math.abs(((a + 360) % 360) - s0) < 3) a = s0;
      draft.set(drag.id, { rot: Math.round(((a % 360) + 360) % 360) });
      redraw();
      return;
    }
    if (drag.kind === 'resize') {
      const o = drag.orig;
      const a = (-o.rot * Math.PI) / 180;
      const ddx = p.x - drag.sx, ddy = p.y - drag.sy;
      const lx = ddx * Math.cos(a) - ddy * Math.sin(a), ly = ddx * Math.sin(a) + ddy * Math.cos(a);
      const sxs = drag.corner === 1 || drag.corner === 2 ? 1 : -1;
      const sys = drag.corner >= 2 ? 1 : -1;
      let w = Math.max(8, o.w + lx * sxs), h = Math.max(8, o.h + ly * sys);
      const keep = o.type !== 'shape' || e.shiftKey;
      if (keep && o.type !== 'text') { const k = Math.max(w / o.w, h / o.h); w = o.w * k; h = o.h * k; }
      if (o.type === 'text') h = o.h; // text: width only, height follows
      const x = sxs < 0 ? o.x + o.w - w : o.x;
      const y = sys < 0 ? o.y + o.h - h : o.y;
      const patch: Partial<Obj> = { x, y, w, h };
      if (o.type === 'text' && e.shiftKey) (patch as Partial<TextObj>).size = Math.max(4, (o as TextObj).size * (w / o.w));
      draft.set(o.id, patch);
      redraw();
    }
  }
  function onUp(e: PointerEvent) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (!drag || !doc) return;
    const d = drag;
    drag = null;
    if (d.kind === 'marquee') {
      const a = toPage(d.sx, d.sy), b = toPage(d.x, d.y);
      const x0 = Math.min(a.x, b.x), x1 = Math.max(a.x, b.x), y0 = Math.min(a.y, b.y), y1 = Math.max(a.y, b.y);
      if (x1 - x0 > 2 && y1 - y0 > 2) {
        const ids = page().objects.filter((o) => !o.hidden && o.x >= x0 && o.y >= y0 && o.x + o.w <= x1 && o.y + o.h <= y1).map((o) => o.id);
        setSel(e.shiftKey ? [...new Set([...sel, ...ids])] : ids);
      }
      redraw();
      return;
    }
    if (draft.size) {
      const patches = [...draft.entries()].map(([id, patch]) => ({ id, patch }));
      draft = new Map();
      if (patches.length === 1) exec({ type: 'obj.update', pageId, id: patches[0]!.id, patch: patches[0]!.patch });
      else exec({ type: 'obj.updateMany', pageId, patches });
    }
    redraw();
  }
  function onDbl(e: MouseEvent) {
    if (!doc) return;
    const s = pos(e);
    const p = toPage(s.x, s.y);
    const o = hit(p.x, p.y);
    if (o?.type === 'text' && !o.locked) api.beginTextEdit(o.id);
  }
  function onWheel(e: WheelEvent) {
    if (!doc) return;
    e.preventDefault();
    const s = pos(e);
    if (e.ctrlKey || e.metaKey) {
      const z = clampZoom(vp.zoom * Math.exp(-e.deltaY * 0.01));
      const k = z / vp.zoom;
      setVp({ zoom: z, panX: s.x - (s.x - vp.panX) * k, panY: s.y - (s.y - vp.panY) * k });
    } else setVp({ panX: vp.panX - e.deltaX, panY: vp.panY - e.deltaY });
  }
  const clampZoom = (z: number) => Math.min(8, Math.max(0.05, z));

  function setSel(ids: string[]) {
    const same = ids.length === sel.length && ids.every((x, i) => x === sel[i]);
    sel = ids;
    if (!same) emit('selection', [...sel]);
    redraw();
  }
  function setVp(v: Partial<Viewport>) {
    vp = { ...vp, ...v };
    emit('viewport', { ...vp });
    if (editing) emitTextEdit();
    redraw();
  }
  function emitTextEdit() {
    if (!editing) return emit('textedit', null);
    const r = locate(page().objects, editing.id);
    if (!r) return;
    const o = r.obj as TextObj;
    const h = Math.max(o.h, measureTextHeight(measureCtx(), o, editing.value));
    emit('textedit', { id: o.id, rect: { x: vp.panX + o.x * vp.zoom, y: vp.panY + o.y * vp.zoom, w: o.w * vp.zoom, h: h * vp.zoom, rot: o.rot } });
  }

  function exec(cmd: Command) {
    if (!doc) return;
    const before = doc;
    const next = applyCommand(doc, cmd);
    fitText(next);
    hist.push(before, cmd);
    commit(next, cmd);
  }
  function commit(next: DesignDoc, cmd: Command | null) {
    doc = next;
    if (!doc.pages.some((p) => p.id === pageId)) { pageId = doc.pages[0]!.id; emit('page', pageId); }
    const alive = sel.filter((id) => locate(page().objects, id));
    if (alive.length !== sel.length) setSel(alive);
    primeResources(page());
    emit('change', clone(doc), cmd);
    redraw();
  }

  const api: Engine = {
    mount(el) {
      host = el;
      canvas = document.createElement('canvas');
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block';
      canvas.setAttribute('aria-label', 'Design canvas');
      canvas.dataset.engine = 'mock';
      el.appendChild(canvas);
      canvas.addEventListener('pointerdown', onDown);
      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerup', onUp);
      canvas.addEventListener('pointercancel', onUp);
      canvas.addEventListener('dblclick', onDbl);
      canvas.addEventListener('wheel', onWheel, { passive: false });
      let first = true;
      ro = new ResizeObserver(() => { if (first && doc) api.zoomToFit(); first = false; redraw(); });
      ro.observe(el);
    },
    destroy() {
      ro?.disconnect();
      canvas?.remove();
      canvas = null; host = null;
      listeners.clear();
    },
    async load(d, pid) {
      doc = clone(d);
      pageId = pid && d.pages.some((p) => p.id === pid) ? pid : d.pages[0]!.id;
      sel = [];
      await loadFonts(doc);
      fitText(doc);
      primeResources(page());
      await settle();
      if (host) api.zoomToFit();
      emit('page', pageId);
      emit('change', clone(doc), null);
      emit('ready');
      redraw();
    },
    toDoc: () => clone(doc!),
    getActivePage: () => pageId,
    async setActivePage(id) {
      if (!doc || id === pageId || !doc.pages.some((p) => p.id === id)) return;
      if (editing) api.endTextEdit(true);
      pageId = id;
      setSel([]);
      primeResources(page());
      emit('page', id);
      redraw();
    },
    exec,
    undo() {
      if (!doc) return;
      const d = hist.undo(doc);
      if (d) commit(d, null);
    },
    redo() {
      if (!doc) return;
      const d = hist.redo(doc);
      if (d) commit(d, null);
    },
    canUndo: () => hist.canUndo,
    canRedo: () => hist.canRedo,
    select(ids) { setSel(ids.filter((id) => doc && locate(page().objects, id))); },
    getSelection: () => [...sel],
    getObject(id) {
      if (!doc) return undefined;
      const r = locate(page().objects, id);
      return r ? clone(r.obj) : undefined;
    },
    setViewport(v) { setVp(v); },
    getViewport: () => ({ ...vp }),
    zoomToFit() {
      if (!host || !doc) return;
      const W = host.clientWidth, H = host.clientHeight;
      const m = W < 600 ? 24 : 64;
      const z = clampZoom(Math.min((W - m * 2) / doc.size.w, (H - m * 2) / doc.size.h));
      setVp({ zoom: z, panX: (W - doc.size.w * z) / 2, panY: (H - doc.size.h * z) / 2 });
    },
    setGuides(g) { guides = { ...guides, ...g }; redraw(); },
    beginTextEdit(id) {
      if (!doc) return;
      const r = locate(page().objects, id);
      if (!r || r.obj.type !== 'text') return;
      setSel([id]);
      editing = { id, value: r.obj.runs.map((x) => x.text).join('') };
      emitTextEdit();
      redraw();
    },
    updateTextEdit(value) {
      if (!editing) return;
      editing.value = value;
      emitTextEdit();
      redraw();
    },
    endTextEdit(commitIt) {
      if (!editing || !doc) return;
      const { id, value } = editing;
      editing = null;
      emit('textedit', null);
      const r = locate(page().objects, id);
      if (commitIt && r && r.obj.type === 'text') {
        const old = r.obj.runs.map((x) => x.text).join('');
        if (!value.trim()) exec({ type: 'obj.remove', pageId, ids: [id] });
        else if (value !== old) exec({ type: 'obj.update', pageId, id, patch: { runs: [{ ...r.obj.runs[0], text: value }] } as Partial<Obj> });
      }
      redraw();
    },
    copy() {
      if (!doc) return [];
      return sel.map((id) => locate(page().objects, id)?.obj).filter(Boolean).map((o) => clone(o!));
    },
    paste(objs, offset = 20) {
      if (!doc || !objs.length) return;
      const re = (o: Obj): Obj => {
        const n = { ...clone(o), id: uid(), x: o.x + offset, y: o.y + offset } as Obj;
        if (n.type === 'group') n.children = n.children.map(re);
        return n;
      };
      const added = objs.map(re);
      exec({ type: 'batch', label: 'paste', cmds: added.map((obj) => ({ type: 'obj.add', pageId, obj })) });
      setSel(added.map((o) => o.id));
    },
    async renderPage(pid, o: RenderOptions) {
      if (!doc) throw new Error('no doc');
      const p = findPage(doc, pid);
      primeResources(p);
      await settle();
      const b = o.bleed ?? 0;
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round((doc.size.w + b * 2) * o.scale));
      c.height = Math.max(1, Math.round((doc.size.h + b * 2) * o.scale));
      const ctx = c.getContext('2d')!;
      ctx.scale(o.scale, o.scale);
      ctx.translate(b, b);
      drawPage(ctx, doc, p, res, { transparent: o.transparent });
      return c;
    },
    on(ev, fn) {
      if (!listeners.has(ev)) listeners.set(ev, new Set());
      listeners.get(ev)!.add(fn);
      return () => listeners.get(ev)?.delete(fn);
    },
  };
  void drawObj;
  return api;
};
