/** Pure helpers for the font pipeline (unit tested). */
import type { FontCategory } from '@art/schema';

export const ALLOWED_FONT_LICENSES = ['OFL-1.1', 'Apache-2.0'] as const;
export type FontLicense = (typeof ALLOWED_FONT_LICENSES)[number];

export function assertFontLicense(id: string, ...spdx: (string | undefined)[]): FontLicense {
  const norm = spdx.map((s) => (s === 'OFL' ? 'OFL-1.1' : s));
  const first = norm[0];
  if (!first || !norm.every((s) => s === first) || !(ALLOWED_FONT_LICENSES as readonly string[]).includes(first)) {
    throw new Error(`Licence gate: font "${id}" has licence ${JSON.stringify(spdx)} (allowed: ${ALLOWED_FONT_LICENSES.join(', ')})`);
  }
  return first as FontLicense;
}

export function mapCategory(c: string): FontCategory {
  switch (c) {
    case 'sans-serif':
      return 'sans';
    case 'serif':
      return 'serif';
    case 'display':
      return 'display';
    case 'handwriting':
      return 'handwriting';
    case 'monospace':
      return 'mono';
    default:
      throw new Error(`unknown font category ${c}`);
  }
}

/**
 * Pick at most 4 weights: nearest to 400, then 700, 500, 900 (with fallbacks 600 / 800).
 * Result is sorted ascending.
 */
export function pickWeights(available: number[]): number[] {
  const av = [...new Set(available)].sort((a, b) => a - b);
  const out: number[] = [];
  const take = (prefs: number[], nearest?: number) => {
    for (const p of prefs) {
      if (av.includes(p) && !out.includes(p)) {
        out.push(p);
        return;
      }
    }
    if (nearest !== undefined) {
      const rest = av.filter((w) => !out.includes(w));
      if (!rest.length) return;
      rest.sort((a, b) => Math.abs(a - nearest) - Math.abs(b - nearest) || a - b);
      out.push(rest[0]!);
    }
  };
  take([400], 400);
  take([700, 800, 600], undefined);
  take([500, 600], undefined);
  take([900, 800], undefined);
  return out.slice(0, 4).sort((a, b) => a - b);
}

/** Nearest available weight (CSS-like: ties go to the heavier weight above 400, lighter below). */
export function nearestWeight(available: number[], want: number): number {
  let best = available[0]!;
  for (const w of available) {
    const d = Math.abs(w - want);
    const bd = Math.abs(best - want);
    if (d < bd || (d === bd && (want >= 400 ? w > best : w < best))) best = w;
  }
  return best;
}

/** "Copyright (c) 2015 Indian Type Foundry (info@x.com) Foo.ttf: ..." -> "Indian Type Foundry" (no e-mails/URLs). */
export function authorFromAttribution(attr: string | undefined): string | undefined {
  if (!attr) return undefined;
  const m = attr.match(/Copyright\s*(?:\(c\)|©)?\s*(?:\d{4}(?:\s*[-–,]\s*\d{4})*,?\s*)?(?:by\s+)?(.*)/i);
  let raw = (m?.[1] ?? '').split(/\(|;|\n|<|,?\s*with Reserved|Reserved Font|\S+\.(?:ttf|otf)\b|All rights|\s+DBA\s|https?:\/\//i)[0] ?? '';
  raw = raw.replace(/\S+@\S+/g, '').trim();
  const cleaned = raw.replace(/[.,\s]+$/, '').replace(/\s+/g, ' ');
  if (!cleaned) return undefined;
  return cleaned.length > 80 ? cleaned.slice(0, 77) + '...' : cleaned;
}

/** Parse "U+0000-00FF,U+0131" into [start, end] pairs. */
export function parseRanges(s: string): [number, number][] {
  return s.split(',').map((part) => {
    const [a, b] = part.trim().replace(/^U\+/i, '').split('-');
    const lo = parseInt(a!, 16);
    return [lo, b ? parseInt(b, 16) : lo];
  });
}

/**
 * WP25: `{ tag: [familyId…] }` -> `familyId -> tags[]` (sorted, unique). Throws on ids not in `known`
 * or tags that are not lower-case kebab words, so a typo never reaches the manifest.
 */
export function invertTagGroups(groups: Record<string, string[]>, known: string[]): Map<string, string[]> {
  const ids = new Set(known);
  const out = new Map<string, Set<string>>();
  for (const [tag, list] of Object.entries(groups)) {
    if (!/^[a-z][a-z-]*$/.test(tag)) throw new Error(`font tag "${tag}" must be lower-case kebab`);
    for (const id of list) {
      if (!ids.has(id)) throw new Error(`font tag "${tag}": unknown family ${id}`);
      (out.get(id) ?? out.set(id, new Set()).get(id)!).add(tag);
    }
  }
  return new Map([...out].map(([id, s]) => [id, [...s].sort()]));
}
