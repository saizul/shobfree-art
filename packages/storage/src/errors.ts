export type StorageErrorCode = 'quota' | 'unavailable' | 'not-found' | 'invalid' | 'blocked' | 'unknown';

const MSG: Record<StorageErrorCode, { en: string; bn: string }> = {
  quota: {
    en: 'Your browser has run out of storage space for this site. Save the design to your device as a project file (.shobfree.json), then delete old designs or empty the trash.',
    bn: 'এই সাইটের জন্য আপনার ব্রাউজারের জায়গা শেষ হয়ে গেছে। ডিজাইনটি প্রজেক্ট ফাইল (.shobfree.json) হিসেবে ডিভাইসে সেভ করুন, তারপর পুরোনো ডিজাইন মুছুন বা ট্র্যাশ খালি করুন।',
  },
  unavailable: {
    en: 'This browser does not allow saving designs here (storage is blocked or you are in a private window). Save your work to your device as a project file.',
    bn: 'এই ব্রাউজারে এখানে ডিজাইন সেভ করা যাচ্ছে না (স্টোরেজ বন্ধ, অথবা প্রাইভেট উইন্ডো)। কাজটি প্রজেক্ট ফাইল হিসেবে ডিভাইসে সেভ করুন।',
  },
  'not-found': { en: 'Design not found.', bn: 'ডিজাইনটি পাওয়া যায়নি।' },
  invalid: { en: 'This file is not a valid ShobFree Art project.', bn: 'এটি সঠিক ShobFree Art প্রজেক্ট ফাইল নয়।' },
  blocked: {
    en: 'Another tab is upgrading the design storage. Close other ShobFree Art tabs and try again.',
    bn: 'অন্য একটি ট্যাব স্টোরেজ আপডেট করছে। ShobFree Art-এর অন্য ট্যাবগুলো বন্ধ করে আবার চেষ্টা করুন।',
  },
  unknown: { en: 'Could not save to browser storage. Save your work to your device as a project file.', bn: 'ব্রাউজারে সেভ করা যায়নি। কাজটি প্রজেক্ট ফাইল হিসেবে ডিভাইসে সেভ করুন।' },
};

/** Every error thrown by @art/storage. `message` is English; use `text(locale)` for the UI. */
export class StorageError extends Error {
  readonly code: StorageErrorCode;
  /** Extra details (e.g. validation problems of an imported file). */
  readonly details: string[];
  constructor(code: StorageErrorCode, detail?: string, details: string[] = [], options?: { cause?: unknown }) {
    super(detail ? `${MSG[code].en} (${detail})` : MSG[code].en, options);
    this.name = 'StorageError';
    this.code = code;
    this.details = details;
  }
  text(locale: 'en' | 'bn' = 'en'): string {
    return MSG[this.code][locale];
  }
}

export function isQuotaError(e: unknown): boolean {
  if (!e || typeof e !== 'object') return false;
  const n = (e as { name?: string }).name;
  const c = (e as { code?: number }).code;
  return n === 'QuotaExceededError' || n === 'NS_ERROR_DOM_QUOTA_REACHED' || c === 22 || c === 1014;
}

/** Normalise any thrown value into a StorageError. */
export function toStorageError(e: unknown): StorageError {
  if (e instanceof StorageError) return e;
  if (isQuotaError(e)) return new StorageError('quota', undefined, [], { cause: e });
  const msg = e instanceof Error ? e.message : String(e);
  if (e && typeof e === 'object' && (e as { name?: string }).name === 'InvalidStateError')
    return new StorageError('unavailable', msg, [], { cause: e });
  return new StorageError('unknown', msg, [], { cause: e });
}
