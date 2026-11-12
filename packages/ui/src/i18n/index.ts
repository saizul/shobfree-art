import { signal } from '@preact/signals';
import en from './en.json';
import bn from './bn.json';

export type Locale = 'en' | 'bn';
export type Key = keyof typeof en;
const dicts: Record<Locale, Record<Key, string>> = { en, bn };

export const locale = signal<Locale>('en');

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
/** Locale-aware digits (Bangla UI shows Bangla numerals in labels). */
export const num = (n: number | string, l: Locale = locale.value) => (l === 'bn' ? String(n).replace(/[0-9]/g, (d) => BN_DIGITS[+d]!) : String(n));

/** Typed translation: t('top.undo'), t('pages.page', { n: 2 }). Reading locale.value subscribes components. */
export function t(key: Key, vars?: Record<string, string | number>): string {
  const l = locale.value;
  let s = dicts[l][key] ?? dicts.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, typeof v === 'number' ? num(v, l) : v);
  return s;
}

export const dictionaries = dicts;
