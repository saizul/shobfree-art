/** Persistence, quota and honest notices about browser storage. */

const nav = (): Navigator | undefined => (typeof navigator === 'undefined' ? undefined : navigator);

/** Asks the browser not to evict our data. Resolves to the browser's answer (false when unsupported). */
export async function requestPersist(): Promise<boolean> {
  try {
    const s = nav()?.storage;
    if (!s?.persist) return false;
    if (s.persisted && (await s.persisted())) return true;
    return await s.persist();
  } catch {
    return false;
  }
}

export interface StorageEstimateResult {
  /** Bytes used by this site (all storage types), when known. */
  usage?: number;
  /** Bytes the browser may let this site use, when known. */
  quota?: number;
  /** usage / quota (0..1), when both are known. */
  ratio?: number;
  persisted: boolean;
}

export async function storageEstimate(): Promise<StorageEstimateResult> {
  const s = nav()?.storage;
  let usage: number | undefined;
  let quota: number | undefined;
  let persisted = false;
  try {
    if (s?.estimate) ({ usage, quota } = await s.estimate());
  } catch {
    /* unsupported */
  }
  try {
    persisted = !!(s?.persisted && (await s.persisted()));
  } catch {
    /* unsupported */
  }
  const r: StorageEstimateResult = { persisted };
  if (usage !== undefined) r.usage = usage;
  if (quota !== undefined) r.quota = quota;
  if (usage !== undefined && quota) r.ratio = usage / quota;
  return r;
}

/**
 * Best-effort guess whether this is a private/incognito window (data is wiped when it closes).
 * Heuristics only — never block the user on it. Chromium incognito reports a small fixed quota
 * (well under 1 GB, while normal profiles get a share of the disk); Firefox/Safari private windows
 * may refuse IndexedDB or the Storage API.
 */
export async function isPrivateModeLikely(): Promise<boolean> {
  try {
    if (typeof indexedDB === 'undefined') return true;
    const s = nav()?.storage;
    if (!s?.estimate) return false;
    const { quota } = await s.estimate();
    // Chromium incognito: quota is a fixed in-memory cap (~100-200 MB on most builds, sometimes more on big-RAM machines).
    if (quota !== undefined && quota < 300 * 1024 * 1024) return true;
    // Safari private windows reject getDirectory() for OPFS.
    if (isSafari() && typeof s.getDirectory === 'function') {
      try {
        await s.getDirectory();
      } catch {
        return true;
      }
    }
    return false;
  } catch {
    return true;
  }
}

export function isSafari(): boolean {
  const ua = nav()?.userAgent ?? '';
  return /Safari\//.test(ua) && !/(Chrome|Chromium|CriOS|Edg|OPR|Android)/.test(ua);
}

export interface StorageNoticeContext {
  /** Result of requestPersist()/storageEstimate().persisted. */
  persisted?: boolean;
  /** Result of isPrivateModeLikely(). */
  privateLikely?: boolean;
  /** Override browser detection (default: isSafari()). */
  safari?: boolean;
  /** usage/quota ratio; >= 0.8 adds a "nearly full" line. */
  ratio?: number;
}

export interface StorageNotice {
  title: string;
  /** Short paragraphs, most important first. */
  lines: string[];
  /** 'info' normally, 'warn' when data is at real risk (private window, nearly full). */
  level: 'info' | 'warn';
}

const T = {
  en: {
    title: 'Your designs are saved only in this browser',
    base: 'Nothing is uploaded: designs, images and history stay on this device, in this browser. We cannot recover them for you.',
    clear: 'Clearing browsing data or site data for art.shobfree.com deletes them. Other browsers and devices do not see them.',
    safari: 'Safari and iPhone/iPad browsers may delete site data after about 7 days without a visit to this site.',
    notPersisted: 'Your browser may delete this data when the device is low on space.',
    persisted: 'Your browser has agreed to keep this data unless you clear it yourself.',
    private: 'This looks like a private window: everything is deleted when you close it.',
    full: 'Browser storage for this site is nearly full.',
    tip: 'Use "Save to device" to keep a project file (.shobfree.json) you can open again any time.',
  },
  bn: {
    title: 'আপনার ডিজাইন শুধু এই ব্রাউজারে সেভ থাকে',
    base: 'কিছুই আপলোড হয় না: ডিজাইন, ছবি ও হিস্টরি এই ডিভাইসের এই ব্রাউজারেই থাকে। আমরা এগুলো ফিরিয়ে দিতে পারি না।',
    clear: 'ব্রাউজিং ডেটা বা art.shobfree.com-এর সাইট ডেটা মুছলে ডিজাইনও মুছে যাবে। অন্য ব্রাউজার বা ডিভাইসে এগুলো দেখা যায় না।',
    safari: 'Safari এবং iPhone/iPad-এর ব্রাউজার প্রায় ৭ দিন এই সাইটে না এলে সাইটের ডেটা মুছে ফেলতে পারে।',
    notPersisted: 'ডিভাইসে জায়গা কমে গেলে ব্রাউজার এই ডেটা মুছে ফেলতে পারে।',
    persisted: 'আপনি নিজে না মুছলে ব্রাউজার এই ডেটা রেখে দেবে বলে সম্মতি দিয়েছে।',
    private: 'মনে হচ্ছে এটি প্রাইভেট উইন্ডো: উইন্ডো বন্ধ করলেই সব মুছে যাবে।',
    full: 'এই সাইটের জন্য ব্রাউজারের জায়গা প্রায় ভরে গেছে।',
    tip: '"ডিভাইসে সেভ করুন" দিয়ে একটি প্রজেক্ট ফাইল (.shobfree.json) রেখে দিন, যেটি যেকোনো সময় আবার খোলা যায়।',
  },
} as const;

/** Honest en/bn text about where designs live and how they can be lost. The UI shows it. */
export function storageNotice(locale: 'en' | 'bn' = 'en', ctx: StorageNoticeContext = {}): StorageNotice {
  const t = T[locale] ?? T.en;
  const lines: string[] = [];
  let level: StorageNotice['level'] = 'info';
  if (ctx.privateLikely) {
    lines.push(t.private);
    level = 'warn';
  }
  if (ctx.ratio !== undefined && ctx.ratio >= 0.8) {
    lines.push(t.full);
    level = 'warn';
  }
  lines.push(t.base, t.clear);
  if (ctx.safari ?? isSafari()) lines.push(t.safari);
  if (ctx.persisted === true) lines.push(t.persisted);
  else if (ctx.persisted === false) lines.push(t.notPersisted);
  lines.push(t.tip);
  return { title: t.title, lines, level };
}
