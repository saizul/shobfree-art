import type { DesignDoc } from './doc';

/* ---------------- Fonts: /data/fonts.json ---------------- */
export type Script = 'latin' | 'bn';
export type FontCategory = 'sans' | 'serif' | 'display' | 'handwriting' | 'mono';

export interface FontFile {
  /** subset name -> site-relative URL of a woff2, e.g. { latin: '/fonts/inter/400-latin.woff2' } */
  [subset: string]: string;
}

export interface FontFamily {
  id: string; // kebab-case, stable forever (documents reference it)
  name: string; // display name
  script: Script; // primary script ('bn' fonts usually also contain latin)
  category: FontCategory;
  license: 'OFL-1.1' | 'Apache-2.0' | 'UFL-1.0';
  source: string; // e.g. '@fontsource/inter@5.2.5' or 'google/fonts@<sha>'
  author?: string;
  weights: number[];
  italic: boolean;
  /** key = `${weight}` or `${weight}i` */
  files: Record<string, FontFile>;
  bytes: Record<string, number>; // same keys; total bytes of all subsets
  /** Family id used for glyphs this font lacks (e.g. Latin inside a Bangla font). */
  fallback?: string;
  sample?: string;
  /** Preview image (sprite cell) for the picker, optional. */
  preview?: { sprite: string; y: number; h: number };
  popular?: number; // sort hint
}

export interface FontsManifest {
  v: 1;
  generated: string; // ISO date
  families: FontFamily[];
}

/* ---------------- Icons: /icons/index.json + shards ---------------- */
export interface IconSetInfo {
  id: string; // 'lucide', 'tabler', ...
  name: string;
  license: string; // SPDX
  author: string;
  url: string;
  count: number;
  mode: 'fill' | 'stroke';
  /** Full-colour set (noto emoji, flags): never recolour. Added v1.1 (optional). */
  colored?: boolean;
  /** Shard file names under /icons/<set>/ */
  shards: string[];
  /** Credit must be shown visibly (CC-BY sets). */
  creditRequired?: boolean;
}

export interface IconsIndex {
  v: 1;
  generated: string;
  total: number;
  sets: IconSetInfo[];
  categories: { id: string; name: { en: string; bn: string }; count: number }[];
  /** Search index chunk URLs (loaded by the search worker). */
  search: string[];
}

/** One shard file: /icons/<set>/<shard>.json */
export interface IconShard {
  set: string;
  w: number; // default viewBox w for the set
  h: number;
  icons: Record<string, { body: string; w?: number; h?: number }>;
}

/** Search chunk entry: [ref "set:name", shard file, keywords string, category id] */
export type IconSearchEntry = [string, string, string, string];

/* ---------------- Templates ---------------- */
export interface TemplateMeta {
  id: string;
  title: { en: string; bn?: string };
  category: string; // TemplateCategory.id
  size: { w: number; h: number; presetId?: string };
  tags: string[];
  locale: 'en' | 'bn' | 'both';
  thumb: string; // /templates/thumbs/<id>.webp
  /** URL of the full template JSON (TemplateFile). */
  src: string;
  fonts: string[];
  pages: number;
}

export interface TemplateFile extends Omit<TemplateMeta, 'thumb' | 'src'> {
  palette: string[];
  doc: DesignDoc;
}

export interface TemplateCategory {
  id: string; // 'facebook-post', 'youtube-thumbnail', ...
  name: { en: string; bn: string };
  presetId: string; // default size
  /** Per-category index chunk URL: TemplateMeta[] */
  index: string;
  count: number;
}

export interface TemplatesIndex {
  v: 1;
  generated: string;
  total: number;
  categories: TemplateCategory[];
}

/* ---------------- Local storage records (IndexedDB 'shobfree-art') ---------------- */
export interface DesignRecord {
  id: string;
  name: string;
  updatedAt: number;
  createdAt: number;
  size: { w: number; h: number };
  pages: number;
  thumbKey?: string; // key in 'assets' store (webp blob)
  doc: DesignDoc;
}

export interface VersionRecord {
  designId: string;
  ts: number;
  doc: DesignDoc;
}

/** Project file written by "Save to device" (.shobfree.json). */
export interface ProjectFile {
  format: 'shobfree-art';
  v: 1;
  savedAt: string;
  doc: DesignDoc; // every asset has dataUrl filled
}
