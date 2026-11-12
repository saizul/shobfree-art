/**
 * Pure helpers for the editor URL (no DOM): what to open on start, and the URLs we write back.
 * Params: d (stored design id), size (PresetId), w+h, template, cat, panel; mock/fixtures are dev flags.
 */
import { presetById } from '@art/schema';
import type { PanelId } from '../state/store';

export type StartIntent =
  | { kind: 'open'; id: string }
  | { kind: 'new'; presetId?: string; w?: number; h?: number; template?: string }
  | { kind: 'home' };

export interface StartState {
  intent: StartIntent;
  cat?: string;
  panel?: PanelId;
}

const PANEL_ALIASES: Record<string, PanelId> = {
  templates: 'templates', template: 'templates',
  elements: 'elements', icons: 'elements', shapes: 'elements',
  text: 'text', fonts: 'text',
  uploads: 'uploads', photos: 'uploads', images: 'uploads',
  background: 'background', layers: 'layers', resize: 'resize', more: 'more',
};
const ID_RE = /^[a-z0-9_-]{1,64}$/i;
const DEV_FLAGS = ['mock', 'fixtures'];

export function panelFromParam(v: string | null | undefined): PanelId | undefined {
  return v ? PANEL_ALIASES[v.toLowerCase()] : undefined;
}

/** Decide what the editor opens from `location.search`. Unknown values are ignored silently. */
export function parseStart(search: string): StartState {
  const q = new URLSearchParams(search);
  const out: StartState = { intent: { kind: 'home' } };
  const cat = q.get('cat');
  if (cat && ID_RE.test(cat)) out.cat = cat;
  const panel = panelFromParam(q.get('panel'));
  if (panel) out.panel = panel;
  const d = q.get('d');
  if (d && ID_RE.test(d)) {
    out.intent = { kind: 'open', id: d };
    return out;
  }
  const size = q.get('size') ?? '';
  const tpl = q.get('template');
  const w = Number(q.get('w')), h = Number(q.get('h'));
  const intent: StartIntent & { kind: 'new' } = { kind: 'new' };
  let isNew = false;
  if (presetById(size)) { intent.presetId = size; isNew = true; }
  else if (w > 0 && h > 0 && Number.isFinite(w) && Number.isFinite(h)) { intent.w = Math.min(Math.round(w), 10000); intent.h = Math.min(Math.round(h), 10000); isNew = true; }
  if (tpl && ID_RE.test(tpl)) { intent.template = tpl; isNew = true; }
  // a category or panel link (from the site's landing pages) also means "start designing"
  if (out.cat || out.panel) isNew = true;
  if (isNew) out.intent = intent;
  return out;
}

function keepDevFlags(search: string): URLSearchParams {
  const q = new URLSearchParams(search);
  const next = new URLSearchParams();
  for (const k of DEV_FLAGS) if (q.has(k)) next.set(k, q.get(k)!);
  return next;
}

/** URL of a stored design: `<path>?d=<id>` (dev flags kept, everything else consumed). */
export function designUrl(pathname: string, search: string, id: string): string {
  const q = keepDevFlags(search);
  q.set('d', id);
  return `${pathname}?${q.toString()}`;
}

/** URL of a fresh, not yet saved design (a reload opens the same blank size again). */
export function newDesignUrl(pathname: string, search: string, o: { presetId?: string; w?: number; h?: number }): string {
  const q = keepDevFlags(search);
  if (o.presetId) q.set('size', o.presetId);
  else if (o.w && o.h) { q.set('w', String(o.w)); q.set('h', String(o.h)); }
  const s = q.toString();
  return s ? `${pathname}?${s}` : pathname;
}

/** URL of the start screen. */
export function homeUrl(pathname: string, search: string): string {
  const s = keepDevFlags(search).toString();
  return s ? `${pathname}?${s}` : pathname;
}

/** Largest thumbnail side is `max` px; never upscale. */
export function thumbScale(w: number, h: number, max = 400): number {
  return Math.min(1, max / Math.max(w, h, 1));
}

/** "5 minutes ago" / "৫ মিনিট আগে"; dates after a week. */
export function relTime(ts: number, locale: 'en' | 'bn', now = Date.now()): string {
  const tag = locale === 'bn' ? 'bn-BD' : 'en';
  const s = Math.round((ts - now) / 1000);
  const a = Math.abs(s);
  if (a < 45) return locale === 'bn' ? 'এইমাত্র' : 'just now';
  const rtf = new Intl.RelativeTimeFormat(tag, { numeric: 'auto' });
  if (a < 3600) return rtf.format(Math.round(s / 60), 'minute');
  if (a < 86400) return rtf.format(Math.round(s / 3600), 'hour');
  if (a < 7 * 86400) return rtf.format(Math.round(s / 86400), 'day');
  return new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'short', year: 'numeric' }).format(ts);
}

/** Human file size: 12 KB / 1.4 MB (digits localised by the caller). */
export function fmtBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
