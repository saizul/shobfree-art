import { migrate, uid, validateDoc, type DesignDoc, type ProjectFile } from '@art/schema';
import { getAsset, internAssets } from './assets';
import { blobToDataUrl, canGzip, gunzip, gzip } from './blob';
import { guard } from './db';
import { saveDesign } from './designs';
import { StorageError } from './errors';

export const PROJECT_EXT = '.shobfree.json';
export const PROJECT_MIME = 'application/json';

export interface ExportOptions {
  /** gzip the file (`.shobfree.json.gz`) when CompressionStream exists. Default false (plain JSON). */
  gzip?: boolean;
}

/**
 * Builds a `.shobfree.json` project file: the doc with every stored asset embedded as a data URL
 * (`blobKey` dropped; template `url` assets kept as-is). Throws StorageError('not-found') if an
 * asset blob is missing from this browser.
 */
export async function exportProject(doc: DesignDoc, o: ExportOptions = {}): Promise<Blob> {
  const assets: DesignDoc['assets'] = {};
  for (const [id, a] of Object.entries(doc.assets ?? {})) {
    if (a.dataUrl || !a.blobKey) {
      const { blobKey: _k, ...rest } = a;
      assets[id] = rest;
      continue;
    }
    const blob = await getAsset(a.blobKey);
    if (!blob) throw new StorageError('not-found', `asset ${id}`);
    const { blobKey: _k, ...rest } = a;
    assets[id] = { ...rest, dataUrl: await blobToDataUrl(blob.type ? blob : new Blob([blob], { type: a.mime })) };
  }
  const file: ProjectFile = { format: 'shobfree-art', v: 1, savedAt: new Date().toISOString(), doc: { ...doc, assets } };
  const json = new Blob([JSON.stringify(file)], { type: PROJECT_MIME });
  return o.gzip && canGzip() ? gzip(json) : json;
}

/** Suggested download name: "<slug>.shobfree.json" (or ".gz"). Keeps Bangla letters. */
export function projectFileName(doc: Pick<DesignDoc, 'name'>, gz = false): string {
  const base =
    (doc.name || 'design')
      .normalize('NFC')
      .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 80) || 'design';
  return `${base}${PROJECT_EXT}${gz ? '.gz' : ''}`;
}

export interface ImportOptions {
  /** Also save the design into the store (shows in the dashboard). Default true. */
  save?: boolean;
}

/**
 * Reads a `.shobfree.json` (or `.gz`) file, migrates + validates it, moves embedded images into
 * the asset store (`blobKey` = content hash, so it is the same in every browser) and gives it a new id if a design with the same id already exists.
 * Throws StorageError('invalid') with `details` listing problems.
 */
export async function importProject(file: Blob, o: ImportOptions = {}): Promise<DesignDoc> {
  let blob = file;
  const head = new Uint8Array(await file.slice(0, 2).arrayBuffer());
  if (head[0] === 0x1f && head[1] === 0x8b) {
    if (!canGzip()) throw new StorageError('invalid', 'gzip not supported by this browser');
    try {
      blob = await gunzip(file);
    } catch (e) {
      throw new StorageError('invalid', 'corrupt gzip', [], { cause: e });
    }
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(await blob.text());
  } catch (e) {
    throw new StorageError('invalid', 'not JSON', [], { cause: e });
  }
  const p = parsed as Partial<ProjectFile> & { v?: unknown };
  // Accept a ProjectFile, or a bare DesignDoc (e.g. a template JSON).
  const rawDoc = p && typeof p === 'object' && p.format === 'shobfree-art' ? p.doc : parsed;
  if (p && typeof p === 'object' && p.format === 'shobfree-art' && p.v !== 1)
    throw new StorageError('invalid', `project file version ${String(p.v)}`);
  let doc: DesignDoc;
  try {
    doc = migrate(structuredClone(rawDoc));
  } catch (e) {
    throw new StorageError('invalid', e instanceof Error ? e.message : String(e), [], { cause: e });
  }
  const errs = validateDoc(doc);
  if (errs.length) throw new StorageError('invalid', errs.slice(0, 3).join('; '), errs);
  doc = await internAssets(doc);
  const exists = await guard(async (db) => (await db.getKey('designs', doc.id)) !== undefined);
  if (exists) doc = { ...doc, id: uid() };
  if (o.save ?? true) doc = { ...doc, updatedAt: (await saveDesign(doc, undefined, { snapshot: true })).updatedAt };
  return doc;
}
