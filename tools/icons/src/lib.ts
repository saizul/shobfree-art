/** Pure helpers for the icon pipeline (unit tested in test/lib.test.ts). */
import { createHash } from 'node:crypto';

export const ALLOWED_LICENSES = ['MIT', 'ISC', 'Apache-2.0', 'CC0-1.0'] as const;

/** Licence gate: throws unless the SPDX id is on the allow list. */
export function assertLicense(set: string, spdx: string | undefined): string {
  if (!spdx || !(ALLOWED_LICENSES as readonly string[]).includes(spdx)) {
    throw new Error(`Licence gate: icon set "${set}" has licence "${spdx ?? 'unknown'}" (allowed: ${ALLOWED_LICENSES.join(', ')})`);
  }
  return spdx;
}

export interface BrandDeny {
  categories: string[];
  prefixes: string[];
  tokens: string[];
  refs: string[];
  allow: string[];
}

export function tokens(name: string): string[] {
  return name.toLowerCase().split(/[-_]+/).filter(Boolean);
}

/** True when the icon must be dropped as a brand/logo. */
export function isBrand(deny: BrandDeny, set: string, name: string, setCats: string[]): boolean {
  const ref = `${set}:${name}`;
  if (deny.allow.includes(ref)) return false;
  if (deny.refs.includes(ref)) return true;
  if (setCats.some((c) => deny.categories.includes(c))) return true;
  if (deny.prefixes.some((p) => name.startsWith(p))) return true;
  const padded = `-${tokens(name).join('-')}-`;
  return deny.tokens.some((t) => padded.includes(`-${t}-`));
}

/** Variant suffix of an iconify name, using the set's metadata.suffixes keys (longest match). */
export function variantOf(name: string, suffixes: string[]): string {
  let best = '';
  for (const s of suffixes) {
    if (s && name.endsWith(`-${s}`) && s.length > best.length) best = s;
  }
  return best;
}

/** Light SVG body minification: collapse whitespace, shorten numbers inside path data. Keeps semantics. */
export function minifyBody(body: string): string {
  let b = body.replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim();
  b = b.replace(/\sd="([^"]*)"/g, (_m, d: string) => {
    const nd = d
      .replace(/(^|[^\d.])0+\.(\d)/g, '$1.$2') // 0.5 -> .5
      .replace(/(\.\d*?)0+(?=[^\d]|$)/g, '$1') // 1.50 -> 1.5
      .replace(/\.(?=[^\d]|$)/g, '') // 1. -> 1
      .replace(/\s*,\s*/g, ' ')
      .replace(/\s*([a-zA-Z])\s*/g, '$1')
      .replace(/\s+-/g, '-')
      .trim();
    return ` d="${nd}"`;
  });
  return b;
}

/** Make element ids (gradients, masks, clipPaths) unique per icon so many icons can live in one SVG/canvas. */
export function prefixIds(body: string, prefix: string): string {
  const ids = new Set<string>();
  body.replace(/\sid="([^"]+)"/g, (_m, id: string) => {
    ids.add(id);
    return '';
  });
  if (!ids.size) return body;
  let out = body;
  for (const id of ids) {
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out
      .replace(new RegExp(`\\sid="${esc}"`, 'g'), ` id="${prefix}${id}"`)
      .replace(new RegExp(`url\\(#${esc}\\)`, 'g'), `url(#${prefix}${id})`)
      .replace(new RegExp(`href="#${esc}"`, 'g'), `href="#${prefix}${id}"`);
  }
  return out;
}

/** Hash for near-duplicate detection: ignores whitespace, attribute order inside d, and rounds numbers to 1 decimal. */
export function shapeHash(body: string, w: number, h: number): string {
  const norm = body
    .toLowerCase()
    .replace(/\sid="[^"]*"/g, '')
    .replace(/url\(#[^)]*\)/g, 'url()')
    .replace(/-?\d*\.?\d+(?:e-?\d+)?/g, (n) => {
      const v = Math.round(parseFloat(n) * 10) / 10;
      return Object.is(v, -0) ? '0' : String(v);
    })
    .replace(/[\s,]+/g, ' ')
    .replace(/ ?([a-z"=<>/]) ?/g, '$1');
  return createHash('sha1').update(`${w}x${h}|${norm}`).digest('hex').slice(0, 16);
}

export interface CategoryRule {
  id: string;
  en: string;
  bn: string;
  setCats: string[];
  words: string[];
}

/** Modifier tokens that should only decide a category when nothing else matches. */
export const WEAK = new Set([
  'circle', 'square', 'round', 'rounded', 'outline', 'outlined', 'fill', 'filled', 'solid', 'line', 'alt', 'off', 'on',
  'plus', 'minus', 'add', 'remove', 'check', 'x', 'up', 'down', 'left', 'right', 'small', 'large', 'sharp', 'duotone',
  'bold', 'thin', 'light', 'variant', 'box', 'multiple', 'one', 'two', 'half', 'dot', 'dots', 'star', 'heart', 'open',
  'closed', 'new', 'edit', 'settings', 'search', 'lock', 'time', 'arrow', 'cross', 'slash', 'mini', 'micro',
]);

export class Categorizer {
  private bySetCat = new Map<string, string>();
  private byWord = new Map<string, string>();
  constructor(rules: CategoryRule[]) {
    for (const r of rules) {
      for (const c of r.setCats) if (!this.bySetCat.has(c.toLowerCase())) this.bySetCat.set(c.toLowerCase(), r.id);
      for (const w of r.words) if (!this.byWord.has(w)) this.byWord.set(w, r.id);
    }
  }
  categorize(name: string, setCats: string[], fallback = 'misc'): string {
    const t = tokens(name).filter((x) => !/^\d+$/.test(x));
    // multi-word rule entries ("first-aid", "piggy-bank") first
    for (let i = 0; i < t.length - 1; i++) {
      const hit = this.byWord.get(`${t[i]}-${t[i + 1]}`);
      if (hit) return hit;
    }
    for (const tok of t) {
      if (WEAK.has(tok)) continue;
      const hit = this.byWord.get(tok);
      if (hit) return hit;
    }
    for (const c of setCats) {
      const hit = this.bySetCat.get(c.toLowerCase());
      if (hit) return hit;
    }
    for (const tok of t) {
      const hit = this.byWord.get(tok);
      if (hit) return hit;
    }
    return fallback;
  }
}

/** Bangla search words for a name, from the en->bn dictionary. */
export function bnWords(name: string, dict: Record<string, string>): string[] {
  const out = new Set<string>();
  for (const t of tokens(name)) {
    const bn = dict[t];
    if (bn) for (const w of bn.split(/\s+/)) if (w) out.add(w);
  }
  return [...out];
}

/** Greedy shard packing: consecutive items, at most maxCount items and maxBytes bytes per shard. */
export function packShards<T>(items: T[], size: (t: T) => number, maxCount: number, maxBytes: number): T[][] {
  const shards: T[][] = [];
  let cur: T[] = [];
  let bytes = 0;
  for (const it of items) {
    const s = size(it);
    if (cur.length && (cur.length >= maxCount || bytes + s > maxBytes)) {
      shards.push(cur);
      cur = [];
      bytes = 0;
    }
    cur.push(it);
    bytes += s;
  }
  if (cur.length) shards.push(cur);
  return shards;
}

export function contentHash(s: string | Uint8Array, n = 8): string {
  return createHash('sha256').update(s).digest('hex').slice(0, n);
}
