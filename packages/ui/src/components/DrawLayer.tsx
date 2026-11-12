import { useEffect, useRef } from 'preact/hooks';
import type { PathObj } from '@art/schema';
import { drawStyle, engine, exec, page, pageId, tool, viewport } from '../state/store';
import { erasedBy, strokeObj, strokesObj, toPagePt, DRAW_KINDS, type DrawKind, type P } from '../lib/draw';
import { t } from '../i18n';

type Batchy = { beginBatch?: (l?: string) => void; endBatch?: () => void };

/** Signature being drawn: strokes (page px) merged into one path object until the tool changes. */
let sig: { id: string; pageId: string; strokes: P[][] } | null = null;
export const endSignature = () => { sig = null; };

/**
 * Transparent layer over the canvas while a drawing tool is active: collects pointer strokes,
 * previews them, and commits each stroke as a `path` object (one undo step per stroke / eraser drag).
 */
export function DrawLayer() {
  const cv = useRef<HTMLCanvasElement>(null);
  const cur = useRef<{ id: number; pts: P[]; screen: P[]; erased: Set<string> } | null>(null);
  const hover = useRef<P | null>(null);
  const tl = tool.value;
  useEffect(() => { if (tl !== 'signature') sig = null; }, [tl]);
  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const ro = new ResizeObserver(() => { const r = c.getBoundingClientRect(); c.width = Math.round(r.width * devicePixelRatio); c.height = Math.round(r.height * devicePixelRatio); paint(); });
    ro.observe(c);
    engine.value?.select([]);
    return () => ro.disconnect();
  }, [tl !== 'select']);
  if (tl === 'select') return null;

  const z = viewport.value.zoom;
  const st = drawStyle.value;
  const eraser = tl === 'eraser';
  const kind = (eraser ? 'pen' : tl) as DrawKind;
  const k = DRAW_KINDS[kind];
  const eraserR = Math.max(6, st.w * 1.5);

  function paint() {
    const c = cv.current;
    if (!c) return;
    const x = c.getContext('2d')!;
    x.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    x.clearRect(0, 0, c.width, c.height);
    const s = cur.current;
    if (s && s.screen.length) {
      x.lineCap = 'round'; x.lineJoin = 'round';
      if (eraser) {
        x.strokeStyle = 'rgba(220, 38, 38, .35)';
        x.lineWidth = eraserR * 2 * z;
      } else {
        x.globalAlpha = k.opacity;
        x.strokeStyle = st.c;
        x.lineWidth = Math.max(0.5, st.w * k.mul) * z;
      }
      x.beginPath();
      s.screen.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y)));
      if (s.screen.length === 1) x.lineTo(s.screen[0]!.x + 0.01, s.screen[0]!.y);
      x.stroke();
      x.globalAlpha = 1;
    }
    const h = hover.current;
    if (h) { // brush outline
      x.beginPath();
      x.arc(h.x, h.y, Math.max(2, (eraser ? eraserR : (st.w * k.mul) / 2) * z), 0, Math.PI * 2);
      x.strokeStyle = 'rgba(17, 24, 39, .55)'; x.lineWidth = 1; x.setLineDash([3, 3]); x.stroke(); x.setLineDash([]);
    }
  }
  const local = (e: PointerEvent): P => { const r = cv.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const erase = (pp: P) => {
    const s = cur.current!;
    const objs = page.value?.objects ?? [];
    const hits = erasedBy(objs, pp, eraserR).filter((id) => !s.erased.has(id));
    if (!hits.length) return;
    hits.forEach((id) => s.erased.add(id));
    exec({ type: 'obj.remove', pageId: pageId.value, ids: hits });
  };
  const down = (e: PointerEvent) => {
    if (e.button !== 0 || cur.current) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const sp = local(e);
    const pp = toPagePt(viewport.value, sp.x, sp.y);
    cur.current = { id: e.pointerId, pts: [pp], screen: [sp], erased: new Set() };
    if (eraser) { (engine.value as Batchy | null)?.beginBatch?.('erase'); erase(pp); }
    paint();
  };
  const move = (e: PointerEvent) => {
    const s = cur.current;
    hover.current = e.pointerType === 'mouse' ? local(e) : null;
    if (!s || s.id !== e.pointerId) { paint(); return; }
    const evs = (e as PointerEvent & { getCoalescedEvents?: () => PointerEvent[] }).getCoalescedEvents?.() ?? [e];
    for (const ev of evs.length ? evs : [e]) {
      const sp = local(ev);
      const pp = toPagePt(viewport.value, sp.x, sp.y);
      s.screen.push(sp); s.pts.push(pp);
      if (eraser) erase(pp);
    }
    paint();
  };
  const up = (e: PointerEvent) => {
    const s = cur.current;
    if (!s || s.id !== e.pointerId) return;
    cur.current = null;
    if (eraser) (engine.value as Batchy | null)?.endBatch?.();
    else commit(s.pts);
    paint();
  };
  const commit = (pts: P[]) => {
    const pid = pageId.value;
    if (tl === 'signature') {
      const existing = sig && sig.pageId === pid ? page.value?.objects.find((o) => o.id === sig!.id) : undefined;
      if (!existing) sig = null;
      const strokes = [...(sig?.strokes ?? []), pts];
      const o = strokesObj(strokes, 'signature', st.c, st.w, sig?.id);
      if (!o) return;
      if (existing) {
        const { id: _id, type: _t, ...patch } = o as PathObj;
        exec({ type: 'obj.update', pageId: pid, id: o.id, patch });
      } else exec({ type: 'obj.add', pageId: pid, obj: o });
      sig = { id: o.id, pageId: pid, strokes };
      return;
    }
    const o = strokeObj(pts, kind, st.c, st.w);
    if (o) exec({ type: 'obj.add', pageId: pid, obj: o });
  };
  return (
    <canvas
      ref={cv}
      class={`sf-drawlayer is-${tl}`}
      aria-label={t('draw.layer')}
      data-testid="draw-layer"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerLeave={() => { hover.current = null; paint(); }}
    />
  );
}
