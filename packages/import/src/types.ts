import type { DesignDoc } from '@art/schema';

export type ImportKind = 'svg' | 'pdf' | 'pptx';
/** editable = objects you can edit (best effort); exact = each page as a locked picture + editable text on top (PDF). */
export type ImportMode = 'editable' | 'exact';

/** The part of a fonts-manifest family the importers need. */
export interface FontInfo {
  id: string;
  name: string;
  category?: string;
  weights?: number[];
  italic?: boolean;
  script?: string;
}

export interface ImportProgress {
  done: number;
  total: number;
  /** Short plain-English status, e.g. "Page 3 of 12". */
  label: string;
}

export interface ImportOptions {
  mode?: ImportMode;
  /** Fonts manifest families (for font mapping). Empty = keep 'inter'. */
  fonts?: FontInfo[];
  onProgress?: (p: ImportProgress) => void;
  signal?: AbortSignal;
  /** PDF: maximum pages imported (default 50). */
  maxPages?: number;
  /** PDF password, if the user typed one. */
  password?: string;
  /** Run SVG/PPTX parsing in a Web Worker when available (default true in browsers). */
  worker?: boolean;
}

export interface ImportResult {
  doc: DesignDoc;
  /** Image bytes for `doc.assets[id]` (the caller stores them and sets `blobKey`). */
  blobs: Record<string, Blob>;
  /** Fonts that were not available and what replaced them. */
  fonts: { from: string; to: string }[];
  /** Plain-English notes about things that were simplified or left out. */
  notes: string[];
  kind: ImportKind;
  /** Pages in the source file (may be more than imported, see notes). */
  sourcePages: number;
}

export type ImportErrorCode = 'too-big' | 'unsupported' | 'password' | 'bad-password' | 'locked' | 'corrupt' | 'empty' | 'cancelled';

const MESSAGES: Record<ImportErrorCode, string> = {
  'too-big': 'This file is larger than 50 MB. Please use a smaller file.',
  unsupported: 'This file type cannot be imported. Use a PDF, SVG or PowerPoint (.pptx) file. Old .ppt files: save them as .pptx first.',
  password: 'This PDF is protected with a password. Type the password to open it.',
  'bad-password': 'That password is not right. Please try again.',
  locked: 'This PowerPoint file is protected with a password. Open it in PowerPoint, save a copy without the password, and import that copy.',
  corrupt: 'This file looks damaged or is not a valid file of its type, so it could not be opened.',
  empty: 'This file has nothing we can show (no pages or slides were found).',
  cancelled: 'Import cancelled.',
};

export class ImportError extends Error {
  constructor(readonly code: ImportErrorCode, detail?: string) {
    super(detail ? `${MESSAGES[code]} (${detail})` : MESSAGES[code]);
    this.name = 'ImportError';
  }
  /** Message for people (no technical detail). */
  get plain(): string {
    return MESSAGES[this.code];
  }
}

export const MAX_BYTES = 50 * 1024 * 1024;
export const MAX_PAGES = 50;
