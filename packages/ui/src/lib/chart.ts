/** Charts drawn with native vector objects (rects, path shapes, ellipses, texts) inside one group. Pure. */
import { uid, type GroupObj, type Obj, type ShapeObj, type TextObj } from '@art/schema';
import { withApp, type ChartApp, type ChartType } from './app';

export const CHART_COLORS = ['#0738ca', '#08cabf', '#f97316', '#a7da55', '#ec4899', '#7c3aed', '#facc15', '#0696ff'];

export function defaultChart(type: ChartType): ChartApp {
  const pie = type === 'pie' || type === 'donut';
  return {
    kind: 'chart', type, title: pie ? 'Share of sales' : 'Monthly sales',
    labels: pie ? ['Online', 'Shop', 'Wholesale', 'Other'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    series: pie
      ? [{ name: 'Share', values: [45, 30, 15, 10], color: CHART_COLORS[0]! }]
      : [{ name: '2025', values: [12, 19, 15, 24, 28], color: CHART_COLORS[0]! }, { name: '2026', values: [16, 22, 21, 30, 35], color: CHART_COLORS[1]! }],
    showValues: true, showLegend: true, showGrid: true, font: 'inter', text: '#1f2937',
  };
}

type Box = { x: number; y: number; w: number; h: number };
const r2 = (v: number) => Math.round(v * 100) / 100;

/** "Nice" axis maximum and step (1/2/5 × 10^n). */
export function niceScale(max: number, ticks = 5): { max: number; step: number } {
  if (!(max > 0)) return { max: 1, step: 0.2 };
  const raw = max / ticks;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw)!;
  return { max: Math.ceil(max / step) * step, step };
}

const fmt = (v: number) => (Math.abs(v) >= 1000 ? `${Math.round(v / 100) / 10}k` : String(Math.round(v * 100) / 100));

/** Pie / donut slice path in a box of size (w, h) centred at (cx, cy), angles in radians from 12 o'clock. */
export function slicePath(cx: number, cy: number, r: number, a0: number, a1: number, inner = 0): string {
  const pt = (a: number, rr: number) => `${r2(cx + rr * Math.sin(a))} ${r2(cy - rr * Math.cos(a))}`;
  if (a1 - a0 >= Math.PI * 2 - 1e-6) {
    const full = `M${pt(0, r)}A${r2(r)} ${r2(r)} 0 1 1 ${pt(Math.PI, r)}A${r2(r)} ${r2(r)} 0 1 1 ${pt(0, r)}Z`;
    return inner > 0 ? full + `M${pt(0, inner)}A${r2(inner)} ${r2(inner)} 0 1 0 ${pt(Math.PI, inner)}A${r2(inner)} ${r2(inner)} 0 1 0 ${pt(0, inner)}Z` : full;
  }
  const large = a1 - a0 > Math.PI ? 1 : 0;
  if (inner > 0) return `M${pt(a0, r)}A${r2(r)} ${r2(r)} 0 ${large} 1 ${pt(a1, r)}L${pt(a1, inner)}A${r2(inner)} ${r2(inner)} 0 ${large} 0 ${pt(a0, inner)}Z`;
  return `M${r2(cx)} ${r2(cy)}L${pt(a0, r)}A${r2(r)} ${r2(r)} 0 ${large} 1 ${pt(a1, r)}Z`;
}

export function buildChart(app: ChartApp, box: Box, id = uid()): GroupObj {
  const kids: Obj[] = [];
  let n = 0;
  const cid = () => `${id}-${(n++).toString(36)}`;
  const base = { rot: 0, opacity: 1 } as const;
  const fs = Math.max(10, Math.round(Math.min(box.w, box.h) / 22));
  const text = (s: string, x: number, y: number, w: number, o: Partial<TextObj> = {}): TextObj => ({
    id: cid(), type: 'text', x: r2(x), y: r2(y), w: r2(Math.max(8, w)), h: r2(fs * 1.3), ...base, runs: [{ text: s }], font: app.font, size: fs, weight: 400,
    align: 'center', lineH: 1.2, letterSp: 0, fill: { t: 'solid', c: app.text }, autoH: true, ...o,
  });
  const rect = (x: number, y: number, w: number, h: number, c: string, o: Partial<ShapeObj> = {}): ShapeObj => ({
    id: cid(), type: 'shape', shape: 'rect', x: r2(x), y: r2(y), w: r2(Math.max(0.5, w)), h: r2(Math.max(0.5, h)), ...base, fill: { t: 'solid', c }, ...o,
  });
  let top = box.y;
  if (app.title) { kids.push(text(app.title, box.x, top, box.w, { size: Math.round(fs * 1.35), weight: 700, h: r2(fs * 1.35 * 1.3) })); top += fs * 2.2; }
  const legendH = app.showLegend && (app.series.length > 1 || app.type === 'pie' || app.type === 'donut') ? fs * 2 : 0;
  const area: Box = { x: box.x, y: top, w: box.w, h: box.y + box.h - top - legendH };
  const pie = app.type === 'pie' || app.type === 'donut';

  if (pie) {
    const vals = (app.series[0]?.values ?? []).map((v) => Math.max(0, v || 0));
    const sum = vals.reduce((a, b) => a + b, 0) || 1;
    const r = Math.min(area.w, area.h) / 2 * 0.92;
    const cx = area.x + area.w / 2, cy = area.y + area.h / 2;
    const inner = app.type === 'donut' ? r * 0.58 : 0;
    let a = 0;
    vals.forEach((v, i) => {
      const a1 = a + (v / sum) * Math.PI * 2;
      if (v > 0) {
        const bx = cx - r, by = cy - r;
        kids.push({ id: cid(), type: 'shape', shape: 'path', name: app.labels[i] ?? '', x: r2(bx), y: r2(by), w: r2(r * 2), h: r2(r * 2), ...base,
          d: slicePath(r, r, r, a, a1, inner), fill: { t: 'solid', c: pieColor(app, i) }, stroke: { c: '#ffffff', w: Math.max(1, r / 90) } } as ShapeObj);
        if (app.showValues && v / sum > 0.04) {
          const mid = (a + a1) / 2, rr = inner ? (r + inner) / 2 : r * 0.62;
          const lx = cx + rr * Math.sin(mid), ly = cy - rr * Math.cos(mid);
          kids.push(text(`${Math.round((v / sum) * 100)}%`, lx - fs * 2, ly - fs * 0.65, fs * 4, { fill: { t: 'solid', c: '#ffffff' }, weight: 700 }));
        }
      }
      a = a1;
    });
  } else {
    const all = app.series.flatMap((s) => s.values.map((v) => v || 0));
    const { max, step } = niceScale(Math.max(0, ...all));
    const horizontal = app.type === 'hbar';
    const axisW = horizontal ? Math.min(area.w * 0.3, fs * 6) : fs * 3;
    const labH = fs * 1.8;
    const plot: Box = horizontal
      ? { x: area.x + axisW, y: area.y, w: area.w - axisW - fs, h: area.h - labH }
      : { x: area.x + axisW, y: area.y + fs * 0.6, w: area.w - axisW, h: area.h - labH - fs * 0.6 };
    const gridC = '#e5e7eb';
    for (let v = 0; v <= max + 1e-9; v += step) {
      if (horizontal) {
        const x = plot.x + (v / max) * plot.w;
        if (app.showGrid) kids.push(rect(x, plot.y, 1, plot.h, gridC));
        kids.push(text(fmt(v), x - fs * 2, plot.y + plot.h + fs * 0.3, fs * 4, { fill: { t: 'solid', c: '#6b7280' } }));
      } else {
        const y = plot.y + plot.h - (v / max) * plot.h;
        if (app.showGrid) kids.push(rect(plot.x, y, plot.w, 1, gridC));
        kids.push(text(fmt(v), area.x, y - fs * 0.65, axisW - fs * 0.4, { align: 'right', fill: { t: 'solid', c: '#6b7280' } }));
      }
    }
    const L = app.labels.length || 1;
    const S = app.series.length || 1;
    const slot = (horizontal ? plot.h : plot.w) / L;
    if (app.type === 'bar' || horizontal) {
      const gw = slot * 0.72, bw = gw / S;
      app.labels.forEach((lab, i) => {
        app.series.forEach((s, k) => {
          const v = Math.max(0, s.values[i] || 0);
          const len = (v / max) * (horizontal ? plot.w : plot.h);
          if (horizontal) {
            const y = plot.y + i * slot + (slot - gw) / 2 + k * bw;
            kids.push(rect(plot.x, y, len, bw * 0.9, s.color, { radius: Math.min(bw * 0.2, 8) }));
            if (app.showValues) kids.push(text(fmt(v), plot.x + len + fs * 0.3, y + bw * 0.45 - fs * 0.65, fs * 4, { align: 'left' }));
          } else {
            const x = plot.x + i * slot + (slot - gw) / 2 + k * bw;
            kids.push(rect(x + bw * 0.05, plot.y + plot.h - len, bw * 0.9, len, s.color, { radius: Math.min(bw * 0.2, 8) }));
            if (app.showValues) kids.push(text(fmt(v), x - fs, plot.y + plot.h - len - fs * 1.4, bw + fs * 2));
          }
        });
        if (horizontal) kids.push(text(lab, area.x, plot.y + i * slot + slot / 2 - fs * 0.65, axisW - fs * 0.5, { align: 'right' }));
        else kids.push(text(lab, plot.x + i * slot, plot.y + plot.h + fs * 0.4, slot));
      });
    } else {
      // line / area
      app.series.forEach((s) => {
        const pts = app.labels.map((_, i) => ({ x: plot.x + i * slot + slot / 2, y: plot.y + plot.h - (Math.max(0, s.values[i] || 0) / max) * plot.h }));
        if (!pts.length) return;
        const bx = plot.x, by = plot.y;
        const line = pts.map((p, i) => `${i ? 'L' : 'M'}${r2(p.x - bx)} ${r2(p.y - by)}`).join('');
        if (app.type === 'area') {
          const d = `${line}L${r2(pts[pts.length - 1]!.x - bx)} ${r2(plot.h)}L${r2(pts[0]!.x - bx)} ${r2(plot.h)}Z`;
          kids.push({ id: cid(), type: 'shape', shape: 'path', x: r2(bx), y: r2(by), w: r2(plot.w), h: r2(plot.h), ...base, opacity: 0.35, d, fill: { t: 'solid', c: s.color } } as ShapeObj);
        }
        kids.push({ id: cid(), type: 'shape', shape: 'path', name: s.name, x: r2(bx), y: r2(by), w: r2(plot.w), h: r2(plot.h), ...base, d: line, fill: { t: 'none' },
          stroke: { c: s.color, w: Math.max(2, fs / 4), cap: 'round', join: 'round' } } as ShapeObj);
        const dot = Math.max(5, fs * 0.55);
        pts.forEach((p, i) => {
          kids.push({ id: cid(), type: 'shape', shape: 'ellipse', x: r2(p.x - dot / 2), y: r2(p.y - dot / 2), w: r2(dot), h: r2(dot), ...base, fill: { t: 'solid', c: '#ffffff' }, stroke: { c: s.color, w: Math.max(2, fs / 5) } } as ShapeObj);
          if (app.showValues) kids.push(text(fmt(s.values[i] || 0), p.x - fs * 2, p.y - fs * 1.8, fs * 4));
        });
      });
      app.labels.forEach((lab, i) => kids.push(text(lab, plot.x + i * slot, plot.y + plot.h + fs * 0.4, slot)));
    }
    kids.push(rect(plot.x, horizontal ? plot.y : plot.y + plot.h - 1, horizontal ? 1.5 : plot.w, horizontal ? plot.h : 1.5, '#9ca3af'));
  }

  if (legendH) {
    const items = pie ? app.labels.map((l, i) => ({ l, c: pieColor(app, i) })) : app.series.map((s) => ({ l: s.name, c: s.color }));
    const iw = Math.min(box.w / Math.max(1, items.length), fs * 9);
    let x = box.x + (box.w - iw * items.length) / 2;
    const y = box.y + box.h - legendH + fs * 0.4;
    for (const it of items) {
      kids.push(rect(x, y + fs * 0.2, fs * 0.9, fs * 0.9, it.c, { radius: fs * 0.2 }));
      kids.push(text(it.l, x + fs * 1.3, y - fs * 0.05, iw - fs * 1.5, { align: 'left' }));
      x += iw;
    }
  }
  const g: GroupObj = { id, type: 'group', name: 'Chart', x: r2(box.x), y: r2(box.y), w: r2(box.w), h: r2(box.h), rot: 0, opacity: 1, children: kids };
  return withApp(g, app);
}

export function pieColor(app: ChartApp, i: number): string {
  const s = app.series[0];
  return i === 0 && s ? s.color : CHART_COLORS[i % CHART_COLORS.length]!;
}
