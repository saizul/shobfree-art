/**
 * "Smart element" data kept on an object so it can be edited again later (tables, charts, photo frames,
 * connectors, sticky notes). Stored as an extra optional `app` field on the object — requested as an additive
 * schema field in docs/art/requests/WP14-app-data.md. Until the lead adds it to @art/schema, this module is the
 * only place that reads/writes it (plain JSON: it survives undo, autosave, project files and share links).
 */
import type { Obj } from '@art/schema';

export interface TableApp {
  kind: 'table';
  rows: number;
  cols: number;
  header: boolean;
  border: { c: string; w: number };
  fill: string;
  headerFill: string;
  headerText: string;
  text: string;
  font: string;
  size: number;
  align: 'left' | 'center' | 'right';
  /** Relative column widths (sum 1); absent = equal. */
  colW?: number[];
}

export type ChartType = 'bar' | 'hbar' | 'line' | 'area' | 'pie' | 'donut';
export interface ChartSeries { name: string; values: number[]; color: string }
export interface ChartApp {
  kind: 'chart';
  type: ChartType;
  labels: string[];
  series: ChartSeries[];
  title: string;
  showValues: boolean;
  showLegend: boolean;
  showGrid: boolean;
  font: string;
  text: string;
}

export interface FrameApp { kind: 'frame'; frame: string }
export interface ConnectorApp { kind: 'connector'; style: 'elbow' | 'curved'; start: 'none' | 'arrow'; end: 'none' | 'arrow' }
export interface StickyApp { kind: 'sticky' }
export interface MockupApp { kind: 'mockup'; id: string }

export type AppData = TableApp | ChartApp | FrameApp | ConnectorApp | StickyApp | MockupApp;
export type WithApp<T extends Obj = Obj> = T & { app?: AppData };

export function appOf(o: Obj | null | undefined): AppData | undefined {
  return o ? (o as WithApp).app : undefined;
}
export function appKind<K extends AppData['kind']>(o: Obj | null | undefined, kind: K): Extract<AppData, { kind: K }> | undefined {
  const a = appOf(o);
  return a && a.kind === kind ? (a as Extract<AppData, { kind: K }>) : undefined;
}
/** Patch fragment that sets the app data (typed escape hatch for Partial<Obj>). */
export const appPatch = (app: AppData | undefined): Partial<Obj> => ({ app } as unknown as Partial<Obj>);
export const withApp = <T extends Obj>(o: T, app: AppData): T => ({ ...o, app } as T);
