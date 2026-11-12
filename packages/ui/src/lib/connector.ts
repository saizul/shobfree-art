/** Elbow and curved lines/arrows as `shape: 'path'` objects (box-space d, open chevron heads). Pure. */
import { uid, type ShapeObj } from '@art/schema';
import { withApp, type ConnectorApp } from './app';

const r2 = (v: number) => Math.round(v * 100) / 100;

/** Path from the box's left-bottom area to the right-top area. */
export function connectorD(app: ConnectorApp, w: number, h: number, sw: number): string {
  const head = Math.max(sw * 3.2, 10);
  const x0 = 0, y0 = h, x1 = w, y1 = 0;
  let d: string;
  let endDir: [number, number], startDir: [number, number];
  if (app.style === 'elbow') {
    const mx = w / 2;
    d = `M${r2(x0)} ${r2(y0)}L${r2(mx)} ${r2(y0)}L${r2(mx)} ${r2(y1)}L${r2(x1)} ${r2(y1)}`;
    endDir = [1, 0]; startDir = [-1, 0];
  } else {
    const c1x = w * 0.55, c1y = h, c2x = w * 0.45, c2y = 0;
    d = `M${r2(x0)} ${r2(y0)}C${r2(c1x)} ${r2(c1y)} ${r2(c2x)} ${r2(c2y)} ${r2(x1)} ${r2(y1)}`;
    endDir = norm(x1 - c2x, y1 - c2y); startDir = norm(x0 - c1x, y0 - c1y);
  }
  if (app.end === 'arrow') d += chevron(x1, y1, endDir, head);
  if (app.start === 'arrow') d += chevron(x0, y0, startDir, head);
  return d;
}

function norm(x: number, y: number): [number, number] {
  const l = Math.hypot(x, y) || 1;
  return [x / l, y / l];
}
function chevron(x: number, y: number, [dx, dy]: [number, number], s: number): string {
  const px = -dy, py = dx;
  const bx = x - dx * s, by = y - dy * s;
  return `M${r2(bx + px * s * 0.6)} ${r2(by + py * s * 0.6)}L${r2(x)} ${r2(y)}L${r2(bx - px * s * 0.6)} ${r2(by - py * s * 0.6)}`;
}

export function connectorObj(app: ConnectorApp, box: { x: number; y: number; w: number; h: number }, c = '#111827', sw = 6): ShapeObj {
  const o: ShapeObj = {
    id: uid(), type: 'shape', shape: 'path', name: app.style === 'elbow' ? 'Elbow line' : 'Curved line',
    x: box.x, y: box.y, w: box.w, h: box.h, rot: 0, opacity: 1,
    d: connectorD(app, box.w, box.h, sw), fill: { t: 'none' }, stroke: { c, w: sw, cap: 'round', join: 'round' },
  };
  return withApp(o, app);
}
