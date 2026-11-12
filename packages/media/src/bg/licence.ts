/**
 * Model licence gate. Only permissive licences may be offered to users; anything non-commercial,
 * copyleft or unknown is refused — both by `scripts/verify-models.ts` (writes art/data/models.json)
 * and at run time before a download starts (the model card is re-read from the pinned revision).
 */

export const ALLOWED_LICENCES = ['apache-2.0', 'mit', 'bsd-2-clause', 'bsd-3-clause'] as const;

/** Phrases that disqualify a model card even when the front matter says something permissive. */
const BLOCK = [/non[-\s]?commercial/i, /\bcc[-\s]?by[-\s]?nc\b/i, /\bnc[-\s]?\d/i, /research (use|purposes) only/i, /\bagpl\b/i, /\bgpl-?3/i, /openrail/i];

export interface LicenceVerdict {
  ok: boolean;
  /** SPDX-ish id from the card's front matter (lower case), or '' if missing. */
  licence: string;
  reason?: string;
}

/** `license:` value from a Hugging Face model card's YAML front matter. */
export function cardLicence(card: string): string {
  const fm = /^---\s*\n([\s\S]*?)\n---/.exec(card.replace(/\r\n/g, '\n'));
  if (!fm) return '';
  const m = /^licen[cs]e:\s*["']?([A-Za-z0-9.+-]+)["']?\s*$/m.exec(fm[1]!);
  return m ? m[1]!.toLowerCase() : '';
}

export function isAllowedLicence(id: string): boolean {
  return (ALLOWED_LICENCES as readonly string[]).includes(id.toLowerCase());
}

/**
 * Check a model card against the licence we declare. Passes only when the card's front matter
 * licence equals the declared one, is on the allow list, and no blocking phrase appears.
 */
export function checkModelCard(card: string, declared: string): LicenceVerdict {
  const licence = cardLicence(card);
  if (!licence) return { ok: false, licence, reason: 'model card has no licence in its front matter' };
  if (!isAllowedLicence(licence)) return { ok: false, licence, reason: `licence ${licence} is not permissive` };
  if (licence !== declared.toLowerCase()) return { ok: false, licence, reason: `card says ${licence}, we declared ${declared}` };
  const hit = BLOCK.find((r) => r.test(card));
  if (hit) return { ok: false, licence, reason: `model card mentions a restriction (${hit.source})` };
  return { ok: true, licence };
}
