import { computed, signal } from '@preact/signals';
import { walk, type Command, type DesignDoc, type Engine, type Obj, type TextEditState, type Viewport } from '@art/schema';

export type PanelId = 'templates' | 'elements' | 'text' | 'uploads' | 'draw' | 'tools' | 'projects' | 'apps' | 'background' | 'layers' | 'resize' | 'more';
export type Popover = string | null; // id of the open toolbar popover

export const engine = signal<Engine | null>(null);
export const engineKind = signal<'real' | 'mock'>('mock');
export const ready = signal(false);
export const doc = signal<DesignDoc | null>(null);
export const pageId = signal('');
export const selection = signal<string[]>([]);
export const viewport = signal<Viewport>({ zoom: 1, panX: 0, panY: 0 });
export const textEdit = signal<TextEditState | null>(null);
export const canUndo = signal(false);
export const canRedo = signal(false);
/** Real autosave status from @art/storage (see lib/session.ts). 'idle' = new design, nothing to save yet. */
export const saveState = signal<'idle' | 'pending' | 'saving' | 'saved' | 'error'>('idle');
export const saveError = signal<{ code: string; text(l: 'en' | 'bn'): string } | null>(null);
/** Start screen ("home") or the editor. The editor stays mounted under the home screen. */
export const view = signal<'home' | 'editor'>('editor');
/** Template category to pre-select in the Templates panel (?cat=). */
export const tplCat = signal<string | null>(null);

export const panel = signal<PanelId | null>('templates');
export const sheetSnap = signal<'half' | 'full'>('half');
export const popover = signal<Popover>(null);
export const dialog = signal<'download' | 'shortcuts' | 'storage' | 'versions' | 'share' | 'pages' | 'find' | null>(null);
/** View-only share link (#v=…): the design is shown read-only with an "Edit a copy" button. */
export const readOnly = signal(false);
/** Active canvas tool. 'select' = normal engine interaction; drawing tools put an overlay over the canvas. */
export type ToolId = 'select' | 'pen' | 'marker' | 'highlighter' | 'eraser' | 'signature';
export const tool = signal<ToolId>('select');
export const drawStyle = signal({ c: '#111827', w: 6 });
/** Format painter: style copied from `src`, painted on the next object selected. */
export const paintStyle = signal<{ src: string; style: import('../lib/style').CopiedStyle } | null>(null);
/** Elements panel category (Apps tiles can open a category). */
export const elCat = signal<'all' | 'shapes' | 'lines' | 'frames' | 'grids' | 'stickers' | 'icons' | 'emoji' | 'photos' | 'charts' | 'tables'>('all');
export const guides = signal({ rulers: false, snap: true, grid: 0 });
export const isMobile = signal(false);
/** Custom guides dragged out of the rulers (page px). */
export const userGuides = signal<{ x: number[]; y: number[] }>({ x: [], y: [] });

export const page = computed(() => doc.value?.pages.find((p) => p.id === pageId.value) ?? doc.value?.pages[0] ?? null);

/** Selected objects (from the doc snapshot so components re-render on change). */
export const selected = computed<Obj[]>(() => {
  const p = page.value;
  if (!p) return [];
  const ids = new Set(selection.value);
  const out: Obj[] = [];
  for (const o of walk(p.objects)) if (ids.has(o.id)) out.push(o);
  return out;
});
export const single = computed<Obj | null>(() => (selected.value.length === 1 ? selected.value[0]! : null));

/* ---------- toasts ---------- */
export interface Toast { id: number; text: string; action?: { label: string; run: () => void } }
export const toasts = signal<Toast[]>([]);
let tid = 0;
export function toast(text: string, action?: Toast['action'], ms = 3200) {
  const id = ++tid;
  toasts.value = [...toasts.value.slice(-2), { id, text, action }];
  setTimeout(() => (toasts.value = toasts.value.filter((x) => x.id !== id)), ms);
}

/* ---------- engine helpers ---------- */
export function exec(cmd: Command) {
  engine.value?.exec(cmd);
}
export function update(id: string, patch: Partial<Obj>) {
  exec({ type: 'obj.update', pageId: pageId.value, id, patch });
}
/** Apply the same patch (or a per-object patch) to every selected object. */
export function updateSelected(patch: Partial<Obj> | ((o: Obj) => Partial<Obj> | null)) {
  const objs = selected.value;
  const patches = objs.map((o) => ({ id: o.id, patch: typeof patch === 'function' ? patch(o) : patch })).filter((p) => p.patch) as { id: string; patch: Partial<Obj> }[];
  if (!patches.length) return;
  if (patches.length === 1) update(patches[0]!.id, patches[0]!.patch);
  else exec({ type: 'obj.updateMany', pageId: pageId.value, patches });
}

/** Bind an engine instance to the signals; returns an unsubscribe. */
export function bindEngine(e: Engine): () => void {
  engine.value = e;
  const offs = [
    e.on('change', (d: DesignDoc) => {
      doc.value = d;
      canUndo.value = e.canUndo();
      canRedo.value = e.canRedo();
    }),
    e.on('selection', (ids: string[]) => (selection.value = ids)),
    e.on('viewport', (v: Viewport) => (viewport.value = v)),
    e.on('page', (id: string) => (pageId.value = id)),
    e.on('textedit', (s: TextEditState | null) => (textEdit.value = s)),
    e.on('ready', () => (ready.value = true)),
  ];
  return () => offs.forEach((f) => f());
}
