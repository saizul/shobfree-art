/**
 * @art/schema — document model (FROZEN v1, 2026-11-12).
 * Changes only through the lead (docs/art/requests/). Additive optional fields are allowed
 * in minor bumps; anything else needs a migration in migrate.ts.
 *
 * Conventions: units = page px at 1x; angles in degrees (clockwise); colours = CSS strings
 * ('#rrggbb', '#rrggbbaa' or 'rgba(...)'); ids = uid() strings; text = Unicode NFC, never transformed.
 */

export const SCHEMA_VERSION = 1 as const;

export interface DesignDoc {
  v: typeof SCHEMA_VERSION;
  id: string;
  name: string;
  createdAt: number; // epoch ms
  updatedAt: number;
  size: DocSize;
  pages: Page[];
  /** Images used by the doc, keyed by Asset.id. */
  assets: Record<string, Asset>;
  meta?: DocMeta;
}

export interface DocSize {
  w: number; // design px at 1x
  h: number;
  /** Unit the user picked; w/h are always px. For mm/in, px = value / 25.4 * dpi (mm) or value * dpi (in). */
  unit: 'px' | 'mm' | 'in';
  dpi?: number; // default 96 for screen, 300 for print presets
  /** Print bleed in px (only used by PDF print export). */
  bleed?: number;
  presetId?: string; // id from presets.ts
}

export interface DocMeta {
  templateId?: string;
  locale?: 'en' | 'bn';
  brand?: string;
  /** Free-form tags the user or template set. */
  tags?: string[];
}

export interface Page {
  id: string;
  name?: string;
  bg: Fill;
  objects: Obj[]; // painter's order: index 0 is at the bottom
  /** Phase 2 */
  durationMs?: number;
  transition?: { type: string; ms: number };
  /** v1.4: private page notes (never rendered or exported). */
  notes?: string;
}

export interface Stop {
  o: number; // 0..1
  c: string;
}

export type Fill =
  | { t: 'solid'; c: string }
  | { t: 'linear'; angle: number; stops: Stop[] }
  | { t: 'radial'; cx: number; cy: number; r: number; stops: Stop[] } // cx,cy,r relative 0..1 of the box
  | { t: 'pattern'; id: string; c1?: string; c2?: string; scale: number } // built-in pattern id (engine owns the list)
  | { t: 'image'; asset: string; fit: 'cover' | 'contain' | 'tile' }
  | { t: 'none' };

export type BlendMode =
  | 'normal' | 'multiply' | 'screen' | 'overlay' | 'darken' | 'lighten'
  | 'color-dodge' | 'color-burn' | 'hard-light' | 'soft-light' | 'difference'
  | 'exclusion' | 'hue' | 'saturation' | 'color' | 'luminosity';

export interface Shadow {
  c: string;
  x: number;
  y: number;
  blur: number;
}

export interface Stroke {
  c: string;
  w: number;
  dash?: number[];
  cap?: 'butt' | 'round' | 'square';
  join?: 'miter' | 'round' | 'bevel';
}

/** Phase 2 animation spec — reserved now so docs stay forward compatible. */
export interface AnimSpec {
  enter?: { type: string; ms: number; delayMs?: number; easing?: string };
  exit?: { type: string; ms: number; delayMs?: number; easing?: string };
  emphasis?: { type: string; ms: number; loop?: boolean };
}

export interface Filters {
  brightness?: number; // -1..1
  contrast?: number; // -1..1
  saturation?: number; // -1..1
  hue?: number; // degrees -180..180
  blur?: number; // 0..1
  sharpen?: number; // 0..1
  vibrance?: number; // -1..1
  noise?: number; // 0..1
  pixelate?: number; // 0..1
  grayscale?: boolean;
  sepia?: boolean;
  invert?: boolean;
  vignette?: number; // 0..1
  /** Named preset applied before the sliders (engine owns the list, e.g. 'vintage'). */
  preset?: string;
  presetAmount?: number; // 0..1
}

export interface ObjBase {
  id: string;
  name?: string;
  /** Top-left of the UNROTATED box, page px. Rotation is around the box centre. */
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  flipX?: boolean;
  flipY?: boolean;
  opacity: number; // 0..1
  blend?: BlendMode;
  locked?: boolean;
  hidden?: boolean;
  shadow?: Shadow;
  /** Clip this object to a shape: built-in frame id ('circle', 'heart', ...) or an SVG path in the box's 0..1 space. */
  mask?: { frame?: string; d?: string };
  /** Hyperlink (PDF export only). */
  link?: string;
  anim?: AnimSpec;
  /** v1.4: editable smart-element model (table, chart, frame, connector, sticky note, mockup). Renderers ignore it. */
  app?: { kind: string; [k: string]: unknown };
}

export interface TextRun {
  text: string;
  /** Per-run overrides; absent = inherit from the TextObj. */
  font?: string;
  size?: number;
  weight?: number;
  italic?: boolean;
  underline?: boolean;
  strike?: boolean;
  fill?: string; // solid colour only per run
  letterSp?: number;
}

export interface TextObj extends ObjBase {
  type: 'text';
  /** Rich text. '\n' inside run text = paragraph break. Plain text = a single run. */
  runs: TextRun[];
  font: string; // family id from the fonts manifest
  size: number; // px
  weight: number; // 100..900
  italic?: boolean;
  underline?: boolean;
  strike?: boolean;
  align: 'left' | 'center' | 'right' | 'justify';
  vAlign?: 'top' | 'middle' | 'bottom';
  lineH: number; // multiple of size, e.g. 1.2
  letterSp: number; // em multiple, e.g. 0.05
  transform?: 'none' | 'upper' | 'lower' | 'title'; // Latin only; Bangla unaffected
  fill: Fill;
  stroke?: Stroke;
  hollow?: boolean; // outline only (stroke shown, fill transparent)
  glow?: { c: string; blur: number };
  bgBox?: { c: string; pad: number; radius: number }; // highlight box behind text
  list?: 'bullet' | 'number';
  /** Curved text: -100..100 (0 = straight; positive = arc upwards). */
  curve?: number;
  /** Height follows the text (true by default for text created in the editor). */
  autoH?: boolean;
}

export type ShapeKind =
  | 'rect' | 'ellipse' | 'tri' | 'line' | 'arrow' | 'star' | 'poly'
  | 'heart' | 'speech' | 'path';

export interface ShapeObj extends ObjBase {
  type: 'shape';
  shape: ShapeKind;
  /** SVG path data in the box's own 0..w / 0..h coordinate space (for 'path' and custom shapes). */
  d?: string;
  radius?: number; // corner radius (rect, poly)
  points?: number; // star/poly points
  innerRatio?: number; // star inner radius 0..1
  fill: Fill;
  stroke?: Stroke;
  /** For line/arrow: arrow heads. */
  heads?: { start?: 'none' | 'arrow' | 'circle' | 'bar'; end?: 'none' | 'arrow' | 'circle' | 'bar' };
}

export interface ImageObj extends ObjBase {
  type: 'image';
  asset: string; // Asset.id
  /** Crop rectangle in SOURCE image px. Absent = full image. */
  crop?: { x: number; y: number; w: number; h: number };
  radius?: number;
  stroke?: Stroke;
  filters?: Filters;
}

export interface IconObj extends ObjBase {
  type: 'icon';
  icon: string; // "set:name", resolved through the icon shards
  fill: Fill;
  stroke?: Stroke; // for stroke-style sets (lucide/tabler) the stroke colour follows fill.c when absent
}

export interface GroupObj extends ObjBase {
  type: 'group';
  /** Children positions are in PAGE coordinates (not group-relative) for simplicity of export. */
  children: Obj[];
}

export interface QrObj extends ObjBase {
  type: 'qr';
  text: string;
  fg: string;
  bg: string; // 'transparent' allowed
  ecc?: 'L' | 'M' | 'Q' | 'H';
}

/** Phase 3 (vector pen tool). Reserved. */
export interface PathObj extends ObjBase {
  type: 'path';
  d: string; // box-space path data
  fill: Fill;
  stroke?: Stroke;
}

export type Obj = TextObj | ShapeObj | ImageObj | IconObj | GroupObj | QrObj | PathObj;
export type ObjType = Obj['type'];

export interface Asset {
  id: string;
  mime: string; // image/png, image/jpeg, image/webp, image/svg+xml
  w: number;
  h: number;
  /** Key in IndexedDB 'assets' store (normal case in the browser). */
  blobKey?: string;
  /** Only inside .shobfree.json project files and templates (templates use site-relative URLs instead). */
  dataUrl?: string;
  /** Site-relative URL for template assets, e.g. /templates/assets/xyz.webp */
  url?: string;
  name?: string;
}
