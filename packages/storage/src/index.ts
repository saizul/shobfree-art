/**
 * @art/storage — everything a user makes stays in their browser (IndexedDB `shobfree-art` v1).
 * See docs/art/notes/WP8.md for the API contract.
 */
export { openStore, closeStore, DB_NAME, DB_VERSION } from './db';
export type { DesignSummary } from './db';
export { StorageError, isQuotaError } from './errors';
export type { StorageErrorCode } from './errors';
export {
  saveDesign,
  getDesign,
  listDesigns,
  countDesigns,
  deleteDesign,
  restoreDesign,
  emptyTrash,
  purgeExpiredTrash,
  duplicateDesign,
  renameDesign,
  listVersions,
  getVersion,
  restoreVersion,
  VERSION_INTERVAL_MS,
  MAX_VERSIONS,
  TRASH_TTL_MS,
} from './designs';
export type { StoredDesign, VersionSummary, SaveOptions, ListOptions } from './designs';
export { putAsset, getAsset, hasAsset, gc, internAssets, assetKeysOf, GC_GRACE_MS } from './assets';
export type { AssetInfo, GcResult } from './assets';
export { createAutosaver } from './autosave';
export type { Autosaver, AutosaverOptions, SaveStatus } from './autosave';
export { requestPersist, storageEstimate, isPrivateModeLikely, isSafari, storageNotice } from './persist';
export type { StorageEstimateResult, StorageNotice, StorageNoticeContext } from './persist';
export { exportProject, importProject, projectFileName, PROJECT_EXT } from './project';
export type { ExportOptions, ImportOptions } from './project';
export { getPrefs, setPrefs, pushRecent, getRecents, clearRecents, DEFAULT_PREFS, MAX_RECENTS } from './prefs';
export type { Prefs, RecentKind } from './prefs';
export { blobToDataUrl, dataUrlToBlob } from './blob';
export {
  encodeShare,
  decodeShare,
  packDoc,
  shareHash,
  parseShareHash,
  toBase64Url,
  fromBase64Url,
  SHARE_MAX_BYTES,
  SHARE_IMAGE_STEPS,
} from './share';
export type { EncodeShareOptions, EncodedShare, ShareMode } from './share';
