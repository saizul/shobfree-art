import { newPage, uid, type Asset, type DesignDoc, type Fill, type GroupObj, type Obj, type ShapeKind, type TemplateMeta, type TextObj } from '@art/schema';
import { buildTable, defaultCells, TABLE_DEFAULTS } from './table';
import { buildChart, defaultChart } from './chart';
import { connectorObj } from './connector';
import { withApp, type ChartType } from './app';
import { buildGrid, placeholder } from './frames';
import { t, locale } from '../i18n';
import { canvasHost } from './dom';
import { loadTemplate } from './content';
import { remember } from './recents';
import { doc, engine, exec, pageId, selected, selection, toast, update, viewport } from '../state/store';

const size = () => doc.value?.size ?? { w: 1080, h: 1080 };
const center = (w: number, h: number) => { const s = size(); return { x: (s.w - w) / 2, y: (s.h - h) / 2 }; };
const base = { rot: 0, opacity: 1 } as const;

export function add(obj: Obj, edit = false) {
  const e = engine.value;
  if (!e) return;
  exec({ type: 'obj.add', pageId: pageId.value, obj });
  e.select([obj.id]);
  if (edit && obj.type === 'text') e.beginTextEdit(obj.id);
}

export type TextKind = 'heading' | 'subheading' | 'body' | 'bn';
export function addText(kind: TextKind = 'heading', o: Partial<TextObj> = {}) {
  const s = size();
  const k = Math.min(s.w, s.h) / 1080;
  const spec = {
    heading: { size: 96, weight: 700, text: t('text.defaultHeading'), font: locale.value === 'bn' ? 'hind-siliguri' : 'inter' },
    subheading: { size: 56, weight: 500, text: t('text.defaultSub'), font: locale.value === 'bn' ? 'hind-siliguri' : 'inter' },
    body: { size: 36, weight: 400, text: t('text.defaultBody'), font: locale.value === 'bn' ? 'noto-sans-bengali' : 'inter' },
    bn: { size: 96, weight: 700, text: t('text.defaultBn'), font: 'hind-siliguri' },
  }[kind];
  const fs = o.size ?? Math.round(spec.size * k);
  const txt = o.runs ? o.runs.map((r) => r.text).join('') : spec.text;
  const w = o.w ?? Math.round(Math.min(s.w * 0.8, Math.max(fs * txt.length * 0.6, fs * 4)));
  const h = Math.round(fs * 1.25);
  add({
    id: uid(), type: 'text', ...center(w, h), w, h, ...base, runs: [{ text: spec.text }], font: spec.font, size: fs, weight: spec.weight,
    align: 'center', lineH: 1.25, letterSp: 0, fill: { t: 'solid', c: '#111827' }, autoH: true, ...o,
  } as TextObj);
}

export function addShape(kind: ShapeKind | 'rounded' | 'dashed') {
  const s = size();
  const d = Math.round(Math.min(s.w, s.h) * 0.35);
  const fill: Fill = { t: 'solid', c: '#a5b4fc' };
  if (kind === 'line' || kind === 'arrow' || kind === 'dashed') {
    const w = Math.round(s.w * 0.4), h = Math.max(8, Math.round(d * 0.06));
    add({ id: uid(), type: 'shape', shape: kind === 'dashed' ? 'line' : kind, ...center(w, h), w, h, ...base, fill: { t: 'solid', c: '#111827' },
      stroke: { c: '#111827', w: Math.max(3, Math.round(d * 0.025)), dash: kind === 'dashed' ? [12, 10] : undefined, cap: 'round' } });
    return;
  }
  const shape: ShapeKind = kind === 'rounded' ? 'rect' : kind;
  const w = kind === 'speech' ? Math.round(d * 1.3) : d;
  add({ id: uid(), type: 'shape', shape, ...center(w, d), w, h: d, ...base, fill, radius: kind === 'rounded' ? Math.round(d * 0.15) : 0, points: shape === 'poly' ? 6 : shape === 'star' ? 5 : undefined });
}

/* ---------- smart elements (WP14) ---------- */
/** Box of a given aspect, `frac` of the page's smaller side, centred on the page. */
export function centeredBox(aspect: number, frac = 0.6) {
  const s = size();
  const m = Math.min(s.w, s.h) * frac;
  const w = Math.round(aspect >= 1 ? m : m * aspect), h = Math.round(aspect >= 1 ? m / aspect : m);
  return { ...center(w, h), w, h };
}
export function addTable(rows = 3, cols = 3) {
  const box = centeredBox(cols / rows * 1.6 > 2.4 ? 2.4 : (cols / rows) * 1.6, 0.7);
  const k = Math.min(size().w, size().h) / 1080;
  const app = { ...TABLE_DEFAULTS, rows, cols, size: Math.round(28 * k), border: { ...TABLE_DEFAULTS.border, w: Math.max(1, Math.round(2 * k)) } };
  add(buildTable(app, defaultCells(rows, cols, app.header), box));
}
export function addChart(type: ChartType) {
  const pie = type === 'pie' || type === 'donut';
  add(buildChart(defaultChart(type), centeredBox(pie ? 0.9 : 4 / 3, 0.7)));
}
export function addConnector(style: 'elbow' | 'curved', end: 'none' | 'arrow' = 'arrow') {
  const k = Math.min(size().w, size().h) / 1080;
  add(connectorObj({ kind: 'connector', style, start: 'none', end }, centeredBox(2, 0.5), '#111827', Math.max(2, Math.round(6 * k))));
}
export function addDoubleArrow() {
  addShape('arrow');
  const o = selected.value[0];
  if (o?.type === 'shape') update(o.id, { heads: { start: 'arrow', end: 'arrow' } } as Partial<Obj>);
}
export const STICKY_COLORS = ['#fef08a', '#fbcfe8', '#bae6fd', '#bbf7d0', '#fed7aa', '#e9d5ff'];
export function addSticky(c = STICKY_COLORS[0]!) {
  const box = centeredBox(1, 0.32);
  const fs = Math.round(box.w / 9);
  const pad = Math.round(box.w * 0.09);
  const g: GroupObj = {
    id: uid(), type: 'group', name: 'Sticky note', ...box, ...base, children: [
      { id: uid(), type: 'shape', shape: 'rect', name: 'Note', ...box, ...base, radius: Math.round(box.w * 0.02), fill: { t: 'solid', c },
        shadow: { c: 'rgba(15,20,36,0.18)', x: 0, y: Math.round(box.w * 0.03), blur: Math.round(box.w * 0.07) } },
      { id: uid(), type: 'text', name: 'Note text', x: box.x + pad, y: box.y + pad, w: box.w - pad * 2, h: box.h - pad * 2, ...base,
        runs: [{ text: t('tools.stickyText') }], font: 'caveat', size: fs, weight: 500, align: 'left', vAlign: 'top', lineH: 1.2, letterSp: 0,
        fill: { t: 'solid', c: '#1f2937' }, autoH: false },
    ],
  };
  add(withApp(g, { kind: 'sticky' }));
}

export function addFrame(frame: string) {
  const box = centeredBox(frame === 'rect' || frame === 'rounded' ? 4 / 3 : 1, 0.5);
  add(placeholder(box, frame));
}
export function addGrid(layout: string) {
  const s = size();
  const gap = Math.round(Math.min(s.w, s.h) * 0.012);
  const g = buildGrid(layout, { x: 0, y: 0, w: s.w, h: s.h }, gap);
  add(g);
}

export function addIcon(ref: string) {
  const d = Math.round(Math.min(size().w, size().h) * 0.25);
  remember('icon', ref);
  add({ id: uid(), type: 'icon', icon: ref, ...center(d, d), w: d, h: d, ...base, fill: { t: 'solid', c: '#111827' } });
}

export function addQr(text: string) {
  const d = Math.round(Math.min(size().w, size().h) * 0.3);
  add({ id: uid(), type: 'qr', text, ...center(d, d), w: d, h: d, ...base, fg: '#111827', bg: '#ffffff', ecc: 'M' });
}

/** Adds an image: `asset.add` (schema v1.1, no-op if present) + `obj.add` in one undo step. */
export function addImage(a: Asset, frame?: string) {
  const d0 = doc.value;
  if (!d0 || !engine.value) return;
  const s = size();
  const k = Math.min((s.w * 0.6) / a.w, (s.h * 0.6) / a.h, 1);
  const w = Math.round(a.w * k), h = Math.round(a.h * k);
  const obj: Obj = { id: uid(), type: 'image', asset: a.id, ...center(w, h), w, h, ...base, ...(frame ? { mask: { frame } } : {}) };
  exec({ type: 'batch', label: 'add image', cmds: [...(d0.assets[a.id] ? [] : [{ type: 'asset.add' as const, asset: a }]), { type: 'obj.add', pageId: pageId.value, obj }] });
  engine.value.select([obj.id]);
}


export function setBackground(bg: Fill, asset?: Asset) {
  const d0 = doc.value;
  if (!d0) return;
  if (asset && !d0.assets[asset.id]) exec({ type: 'batch', label: 'background', cmds: [{ type: 'asset.add', asset }, { type: 'page.bg', pageId: pageId.value, bg }] });
  else exec({ type: 'page.bg', pageId: pageId.value, bg });
}

export async function applyTemplate(meta: TemplateMeta) {
  const f = await loadTemplate(meta);
  const d0 = doc.value;
  if (!d0 || !engine.value) return;
  const tpl = structuredClone(f.doc);
  const next: DesignDoc = { ...tpl, id: d0.id, name: d0.name === t('app.untitled') || !d0.name ? (meta.title[locale.value] ?? meta.title.en) : d0.name, createdAt: d0.createdAt, meta: { ...tpl.meta, templateId: meta.id } };
  exec({ type: 'doc.replace', doc: next });
  remember('template', meta.id);
  await engine.value.setActivePage(next.pages[0]!.id);
  engine.value.zoomToFit();
  toast(t('tpl.applied'), { label: t('toast.undo'), run: () => engine.value?.undo() });
}

/* ---------- selection ops ---------- */
export function removeSelected() {
  const ids = selected.value.filter((o) => !o.locked).map((o) => o.id);
  if (!ids.length) return;
  exec({ type: 'obj.remove', pageId: pageId.value, ids });
}
let clip: Obj[] = [];
export function copy() {
  const e = engine.value;
  if (!e || !selection.value.length) return;
  clip = e.copy();
  try { navigator.clipboard?.writeText(JSON.stringify({ 'shobfree-art': 1, objs: clip })).catch(() => {}); } catch { /* ignore */ }
  toast(t('toast.copied'));
}
export function paste() {
  if (clip.length) engine.value?.paste(clip, 20);
}
export function duplicate() {
  const e = engine.value;
  if (!e || !selection.value.length) return;
  e.paste(e.copy(), 20);
}
export function group() {
  const ids = selection.value;
  if (ids.length < 2) return;
  const gid = uid();
  exec({ type: 'obj.group', pageId: pageId.value, ids, groupId: gid });
  engine.value?.select([gid]);
}
export function ungroup() {
  const g = selected.value.find((o) => o.type === 'group');
  if (!g || g.type !== 'group') return;
  const kids = g.children.map((c) => c.id);
  exec({ type: 'obj.ungroup', pageId: pageId.value, id: g.id });
  engine.value?.select(kids);
}
export function nudge(dx: number, dy: number) {
  const objs = selected.value.filter((o) => !o.locked);
  if (!objs.length) return;
  exec({ type: 'obj.updateMany', pageId: pageId.value, patches: objs.map((o) => ({ id: o.id, patch: { x: o.x + dx, y: o.y + dy } })) });
}
export function selectAll() {
  const p = doc.value?.pages.find((x) => x.id === pageId.value);
  if (p) engine.value?.select(p.objects.filter((o) => !o.locked && !o.hidden).map((o) => o.id));
}
export function toggleLock() {
  const objs = selected.value;
  const lock = !objs.every((o) => o.locked);
  objs.forEach((o) => update(o.id, { locked: lock }));
}
export function reorder(to: 'front' | 'back' | 'forward' | 'backward') {
  for (const o of selected.value) exec({ type: 'obj.reorder', pageId: pageId.value, id: o.id, to });
}
export function align(to: 'left' | 'hcenter' | 'right' | 'top' | 'vcenter' | 'bottom', toPage = false) {
  const ids = selection.value;
  if (!ids.length) return;
  exec({ type: 'obj.align', pageId: pageId.value, ids, to, relativeTo: ids.length > 1 && !toPage ? 'selection' : 'page' });
}
export function distribute(axis: 'h' | 'v') {
  if (selection.value.length >= 3) exec({ type: 'obj.distribute', pageId: pageId.value, ids: selection.value, axis });
}

/* ---------- zoom ---------- */
export function zoomBy(f: number) {
  const e = engine.value;
  const host = canvasHost();
  if (!e || !host) return;
  const v = viewport.value;
  const z = Math.min(8, Math.max(0.05, v.zoom * f));
  const cx = host.clientWidth / 2, cy = host.clientHeight / 2;
  e.setViewport({ zoom: z, panX: cx - (cx - v.panX) * (z / v.zoom), panY: cy - (cy - v.panY) * (z / v.zoom) });
}
export function zoomTo(z: number) { zoomBy(z / viewport.value.zoom); }

/* ---------- pages ---------- */
export async function addPage() {
  const d = doc.value;
  if (!d) return;
  const p = newPage();
  const i = d.pages.findIndex((x) => x.id === pageId.value);
  exec({ type: 'page.add', page: p, index: i + 1 });
  await engine.value?.setActivePage(p.id);
}
export async function duplicatePage(id = pageId.value) {
  const nid = uid();
  exec({ type: 'page.duplicate', pageId: id, newId: nid });
  await engine.value?.setActivePage(nid);
}
export function removePage(id = pageId.value) {
  if ((doc.value?.pages.length ?? 0) > 1) exec({ type: 'page.remove', pageId: id });
}
export function movePage(id: string, to: number) {
  exec({ type: 'page.reorder', pageId: id, to });
}
