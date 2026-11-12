import type { Viewport } from '@art/schema';

export interface GestureHost {
  el: HTMLElement;
  getViewport(): Viewport;
  setViewport(v: Partial<Viewport>): void;
  /** Abort Fabric's current drag/marquee (a second finger landed, or a pan started). */
  cancelInteraction(): void;
  setCursor(c: string | null): void;
  /** Selection when a finger lands (before Fabric reacts to the touch). */
  selectionSnapshot?(): string[];
  /** A finger stayed still for LONG_PRESS_MS: toggle the object under it into/out of `before`. */
  longPress?(p: { x: number; y: number }, before: string[]): boolean;
  /** Two fingers landed: return true to rotate the selection instead of zooming/panning. */
  rotateStart?(a: { x: number; y: number }, b: { x: number; y: number }): boolean;
  rotateMove?(deltaDeg: number): void;
  rotateEnd?(): void;
}

export const LONG_PRESS_MS = 500;
/** Finger travel (screen px) that cancels a long press. */
const LONG_PRESS_SLOP = 8;

const isTyping = (t: EventTarget | null) => {
  const el = t as HTMLElement | null;
  return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
};

/**
 * Viewport gestures: ctrl/⌘+wheel and trackpad pinch zoom at the cursor, wheel pan,
 * space+drag / middle-button pan, two-finger pinch-zoom + pan on touch screens.
 * Listeners sit on window in the capture phase so they run before Fabric's own handlers.
 */
export function attachGestures(h: GestureHost): () => void {
  const { el } = h;
  const touches = new Map<number, { x: number; y: number }>();
  let pinch: { d0: number; mid0: { x: number; y: number }; v0: Viewport } | null = null;
  let pan: { id: number; x: number; y: number } | null = null;
  let space = false;
  let over = false;
  let lp: { id: number; x: number; y: number; before: string[]; timer: number; fired: boolean } | null = null;
  let rot: { a0: number } | null = null;

  const cancelLongPress = () => {
    if (lp && !lp.fired) clearTimeout(lp.timer);
    if (lp && !lp.fired) lp = null;
  };
  const angleOf = () => {
    const [a, b] = [...touches.values()];
    return (Math.atan2(b!.y - a!.y, b!.x - a!.x) * 180) / Math.PI;
  };

  const local = (e: { clientX: number; clientY: number }) => {
    const r = el.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const inside = (e: Event) => e.target instanceof Node && el.contains(e.target);

  const pinchState = () => {
    const pts = [...touches.values()];
    const a = pts[0]!,
      b = pts[1]!;
    return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } };
  };

  const onDown = (e: PointerEvent) => {
    if (!inside(e)) return;
    if (e.pointerType === 'touch') {
      const p = local(e);
      touches.set(e.pointerId, p);
      if (touches.size === 1 && h.longPress) {
        const before = h.selectionSnapshot?.() ?? [];
        const id = e.pointerId;
        lp = {
          id,
          x: p.x,
          y: p.y,
          before,
          fired: false,
          timer: window.setTimeout(() => {
            if (!lp || lp.id !== id || touches.size !== 1) return;
            if (h.longPress!({ x: lp.x, y: lp.y }, lp.before)) lp.fired = true;
            else lp = null;
          }, LONG_PRESS_MS),
        };
      } else cancelLongPress();
      if (touches.size === 2) {
        h.cancelInteraction();
        const [a, b] = [...touches.values()];
        if (h.rotateStart?.(a!, b!)) rot = { a0: angleOf() };
        else {
          const s = pinchState();
          pinch = { d0: s.d, mid0: s.mid, v0: h.getViewport() };
        }
      }
      if (touches.size >= 2) {
        e.stopPropagation();
        e.preventDefault();
      }
      return;
    }
    if (e.button === 1 || (space && e.button === 0)) {
      h.cancelInteraction();
      pan = { id: e.pointerId, ...local(e) };
      h.setCursor('grabbing');
      e.stopPropagation();
      e.preventDefault();
    }
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch' && touches.has(e.pointerId)) {
      const p = local(e);
      touches.set(e.pointerId, p);
      if (lp && lp.id === e.pointerId) {
        if (lp.fired) {
          // the long press already acted: this finger does nothing else until it lifts
          e.stopPropagation();
          return;
        }
        if (Math.hypot(p.x - lp.x, p.y - lp.y) > LONG_PRESS_SLOP) cancelLongPress();
      }
      if (rot && rot.a0 !== Infinity && touches.size >= 2) {
        let d = angleOf() - rot.a0;
        if (d > 180) d -= 360;
        if (d < -180) d += 360;
        h.rotateMove?.(d);
        e.stopPropagation();
        e.preventDefault();
      } else if (rot) {
        e.stopPropagation();
      } else if (pinch && touches.size >= 2) {
        const s = pinchState();
        const v0 = pinch.v0;
        const zoom = Math.max(0.05, Math.min(16, (v0.zoom * s.d) / pinch.d0));
        // keep the page point under the first midpoint under the current midpoint
        const sx = (pinch.mid0.x - v0.panX) / v0.zoom,
          sy = (pinch.mid0.y - v0.panY) / v0.zoom;
        h.setViewport({ zoom, panX: s.mid.x - sx * zoom, panY: s.mid.y - sy * zoom });
        e.stopPropagation();
        e.preventDefault();
      } else if (pinch) {
        e.stopPropagation();
      }
      return;
    }
    if (pan && e.pointerId === pan.id) {
      const p = local(e);
      const v = h.getViewport();
      h.setViewport({ panX: v.panX + p.x - pan.x, panY: v.panY + p.y - pan.y });
      pan.x = p.x;
      pan.y = p.y;
      e.stopPropagation();
      e.preventDefault();
    }
  };

  const onUp = (e: PointerEvent) => {
    if (e.pointerType === 'touch' && touches.has(e.pointerId)) {
      touches.delete(e.pointerId);
      if (lp && lp.id === e.pointerId) {
        if (lp.fired) e.stopPropagation();
        cancelLongPress();
        lp = null;
      }
      if (rot) {
        e.stopPropagation();
        if (touches.size < 2 && rot.a0 !== Infinity) {
          rot.a0 = Infinity; // ended: remaining finger does nothing
          h.rotateEnd?.();
        }
        if (touches.size === 0) rot = null;
      }
      if (pinch) {
        e.stopPropagation();
        if (touches.size === 0) pinch = null;
      }
      return;
    }
    if (pan && e.pointerId === pan.id) {
      pan = null;
      h.setCursor(space ? 'grab' : null);
      e.stopPropagation();
    }
  };

  const onWheel = (e: WheelEvent) => {
    if (!inside(e)) return;
    e.preventDefault();
    e.stopPropagation();
    const v = h.getViewport();
    if (e.ctrlKey || e.metaKey) {
      const p = local(e);
      const unit = e.deltaMode === 1 ? 16 : 1;
      const zoom = Math.max(0.05, Math.min(16, v.zoom * Math.exp(-e.deltaY * unit * 0.01)));
      const sx = (p.x - v.panX) / v.zoom,
        sy = (p.y - v.panY) / v.zoom;
      h.setViewport({ zoom, panX: p.x - sx * zoom, panY: p.y - sy * zoom });
    } else {
      const unit = e.deltaMode === 1 ? 16 : 1;
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      const dy = e.shiftKey && !e.deltaX ? 0 : e.deltaY;
      h.setViewport({ panX: v.panX - dx * unit, panY: v.panY - dy * unit });
    }
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.code !== 'Space' || isTyping(e.target)) return;
    if (e.type === 'keydown') {
      if (!over && !pan) return;
      e.preventDefault();
      if (!space) {
        space = true;
        h.setCursor('grab');
      }
    } else {
      space = false;
      if (!pan) h.setCursor(null);
    }
  };
  const onEnter = () => (over = true);
  const onLeave = () => (over = false);

  const opt = { capture: true, passive: false } as AddEventListenerOptions;
  window.addEventListener('pointerdown', onDown, opt);
  window.addEventListener('pointermove', onMove, opt);
  window.addEventListener('pointerup', onUp, opt);
  window.addEventListener('pointercancel', onUp, opt);
  window.addEventListener('wheel', onWheel, opt);
  window.addEventListener('keydown', onKey, true);
  window.addEventListener('keyup', onKey, true);
  el.addEventListener('pointerenter', onEnter);
  el.addEventListener('pointerleave', onLeave);
  return () => {
    cancelLongPress();
    window.removeEventListener('pointerdown', onDown, opt);
    window.removeEventListener('pointermove', onMove, opt);
    window.removeEventListener('pointerup', onUp, opt);
    window.removeEventListener('pointercancel', onUp, opt);
    window.removeEventListener('wheel', onWheel, opt);
    window.removeEventListener('keydown', onKey, true);
    window.removeEventListener('keyup', onKey, true);
    el.removeEventListener('pointerenter', onEnter);
    el.removeEventListener('pointerleave', onLeave);
  };
}
