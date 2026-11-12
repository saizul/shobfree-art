import { signal } from '@preact/signals';
import en from './en.json';

/**
 * The editor UI is English-only (WP14, owner 2026-11-13). Bangla text inside designs stays fully supported;
 * `Locale` is kept so older call sites (`locale.value === 'bn'`) keep compiling — it is always 'en'.
 */
export type Locale = 'en' | 'bn';
export type Key = keyof typeof en;
const dicts: Record<'en', Record<Key, string>> = { en };

export const locale = signal<Locale>('en');

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
/** Locale-aware digits (kept for compatibility; the UI is English so this returns plain digits). */
export const num = (n: number | string, l: Locale = locale.value) => (l === 'bn' ? String(n).replace(/[0-9]/g, (d) => BN_DIGITS[+d]!) : String(n));

/** Typed translation: t('top.undo'), t('pages.page', { n: 2 }). */
export function t(key: Key, vars?: Record<string, string | number>): string {
  let s = dicts.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

export const dictionaries = dicts;
