import type { Page } from '@playwright/test';

/**
 * Synthetic multi-touch for browsers without CDP (WebKit, Firefox): dispatches pointer events
 * (pointerType 'touch', what the engine's gestures use) plus, for Fabric, real TouchEvents where the
 * browser can construct them (Firefox) or mouse events for the primary finger (WebKit: `new Touch()` is
 * an illegal constructor there). Points are viewport px.
 */
export async function installSynthTouch(page: Page) {
  await page.evaluate(() => {
    const w = window as any;
    let canTouch = false;
    try {
      new Touch({ identifier: 0, target: document.body, clientX: 0, clientY: 0 });
      canTouch = true;
    } catch {
      canTouch = false;
    }
    const active = new Map<number, { x: number; y: number; target: Element }>();
    const touchList = (ids: number[]) =>
      ids.map((id) => {
        const t = active.get(id)!;
        return new Touch({ identifier: id, target: t.target, clientX: t.x, clientY: t.y, radiusX: 2, radiusY: 2, force: 1 });
      });
    const fire = (type: 'start' | 'move' | 'end', pts: [number, number][]) => {
      const ids = pts.map((_, i) => i);
      const changed: number[] = [];
      if (type === 'start') {
        pts.forEach(([x, y], id) => {
          if (!active.has(id)) {
            active.set(id, { x, y, target: document.elementFromPoint(x, y) ?? document.body });
            changed.push(id);
          }
        });
      } else if (type === 'move') {
        pts.forEach(([x, y], id) => {
          const t = active.get(id);
          if (t && (t.x !== x || t.y !== y)) {
            t.x = x;
            t.y = y;
            changed.push(id);
          }
        });
      } else changed.push(...active.keys());
      const pType = type === 'start' ? 'pointerdown' : type === 'move' ? 'pointermove' : 'pointerup';
      for (const id of changed) {
        const t = active.get(id)!;
        t.target.dispatchEvent(
          new PointerEvent(pType, {
            pointerId: 100 + id, pointerType: 'touch', isPrimary: id === 0, clientX: t.x, clientY: t.y,
            button: type === 'move' ? -1 : 0, buttons: type === 'end' ? 0 : 1, bubbles: true, cancelable: true, composed: true,
          }),
        );
      }
      if (canTouch) {
        const all = type === 'end' ? [] : ids.filter((id) => active.has(id));
        const tType = type === 'start' ? 'touchstart' : type === 'move' ? 'touchmove' : 'touchend';
        if (changed.length) {
          const tgt = active.get(changed[0]!)!.target;
          tgt.dispatchEvent(
            new TouchEvent(tType, {
              touches: type === 'end' ? [] : touchList(all),
              targetTouches: type === 'end' ? [] : touchList(all),
              changedTouches: touchList(changed),
              bubbles: true, cancelable: true, composed: true,
            }),
          );
        }
      } else if (changed.includes(0)) {
        const t = active.get(0)!;
        const mType = type === 'start' ? 'mousedown' : type === 'move' ? 'mousemove' : 'mouseup';
        // like a browser: mousemove goes to the element under the finger, Fabric listens on document while dragging
        t.target.dispatchEvent(new MouseEvent(mType, { clientX: t.x, clientY: t.y, button: 0, buttons: type === 'end' ? 0 : 1, bubbles: true, cancelable: true, composed: true }));
      }
      if (type === 'end') active.clear();
    };
    w.__touch = fire;
  });
  const touch = (type: 'start' | 'move' | 'end', pts: [number, number][] = []) =>
    page.evaluate(([type, pts]) => (window as any).__touch(type, pts), [type, pts] as const);
  return {
    touch,
    tap: async (p: { x: number; y: number }) => {
      await touch('start', [[p.x, p.y]]);
      await touch('end');
      await page.waitForTimeout(60);
    },
    longPress: async (p: { x: number; y: number }) => {
      await touch('start', [[p.x, p.y]]);
      await page.waitForTimeout(650);
      await touch('end');
      await page.waitForTimeout(60);
    },
  };
}
