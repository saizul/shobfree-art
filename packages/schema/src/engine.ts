import type { Command } from './commands';
import type { DesignDoc, Obj } from './doc';

export interface Viewport {
  zoom: number; // 1 = 100 %
  panX: number; // screen px
  panY: number;
}

export interface RenderOptions {
  scale: number; // 1..4 (export), any for thumbnails
  transparent?: boolean; // skip page background
  /** Draw bleed area around the page (px at 1x). */
  bleed?: number;
}

export type EngineEvent =
  | 'change' // (doc: DesignDoc, cmd: Command | null) after any applied/undone command
  | 'selection' // (ids: string[])
  | 'viewport' // (v: Viewport)
  | 'page' // (pageId: string) active page changed
  | 'textedit' // (state: TextEditState | null)
  | 'ready'; // ()

export interface TextEditState {
  id: string;
  /** Screen-space rect of the text box, so the UI can position the overlay <textarea>/toolbar. */
  rect: { x: number; y: number; w: number; h: number; rot: number };
}

/**
 * The ONLY gateway to the canvas. Implemented by @art/engine (Fabric 7 inside).
 * Nothing outside @art/engine may import fabric.
 */
export interface Engine {
  mount(el: HTMLElement): void;
  destroy(): void;

  /** Loads a doc and shows a page. Resolves after fonts/assets/icons used on that page are ready. */
  load(doc: DesignDoc, pageId?: string): Promise<void>;
  toDoc(): DesignDoc; // deep copy of the current doc
  getActivePage(): string;
  setActivePage(pageId: string): Promise<void>;

  exec(cmd: Command): void;
  undo(): void;
  redo(): void;
  canUndo(): boolean;
  canRedo(): boolean;

  select(ids: string[]): void;
  getSelection(): string[];
  getObject(id: string): Obj | undefined;

  setViewport(v: Partial<Viewport>): void;
  getViewport(): Viewport;
  zoomToFit(): void;

  /** Editor aids (not part of the doc, never exported). */
  setGuides(o: { snap?: boolean; grid?: number | 0; rulers?: boolean; smartGuides?: boolean }): void;

  /** Text editing with the UI's own <textarea> overlay (needed for Bangla IME on phones). */
  beginTextEdit(id: string): void;
  /** UI pushes the textarea value + selection; engine re-renders live. */
  updateTextEdit(value: string, selStart: number, selEnd: number): void;
  endTextEdit(commit: boolean): void;

  /** Clipboard (internal JSON; system clipboard handled by UI). */
  copy(): Obj[];
  paste(objs: Obj[], offset?: number): void;

  /** Render any page off-screen (export, thumbnails, template QA). */
  renderPage(pageId: string, o: RenderOptions): Promise<HTMLCanvasElement>;

  on(ev: EngineEvent, fn: (...args: any[]) => void): () => void;
}

/** Factory signature exported by @art/engine as `createEngine`. */
export type CreateEngine = (opts: {
  /** Resolves a font family id -> loaded (engine awaits it before text layout).
   *  Faces are registered as FontFace(<family id>, …); ZWJ/ZWNJ come from the bengali subset. */
  loadFont: (familyId: string, weight: number, italic: boolean, sampleText: string) => Promise<void>;
  /** Resolves "set:name" -> SVG data for an icon. */
  loadIcon: (ref: string) => Promise<IconData>;
  /** Resolves an asset to something drawable. */
  loadAsset: (asset: import('./doc').Asset) => Promise<ImageBitmap | HTMLImageElement>;
}) => Engine;

export interface IconData {
  /** Inner SVG markup (paths etc.) in a viewBox of 0 0 w h. */
  body: string;
  w: number;
  h: number;
  /** 'fill' sets colour fill, 'stroke' sets colour stroke (lucide/tabler style). */
  mode: 'fill' | 'stroke';
}
