import data from '../../../../data/models.json';
import { isAllowedLicence } from './licence';

export interface ModelInfo {
  id: string;
  name: string;
  purpose: string;
  licence: string;
  upstream: string;
  repo: string;
  revision: string;
  file: string;
  /** Public CDN URL at a pinned revision (Hugging Face resolve). */
  url: string;
  /** Model card at the same revision (licence re-checked before the first download). */
  card: string;
  bytes: number;
  sha256: string | null;
  input: { size: number; mean: number[]; std: number[] };
  output?: string;
  recommended?: boolean;
  verified: { at: string; cardLicence: string; hfTag: string };
}

/** Models offered to users: only permissive licences pass (defence in depth over the verify script). */
export const MODELS: ModelInfo[] = (data.models as ModelInfo[]).filter((m) => isAllowedLicence(m.licence));

export const modelById = (id: string) => MODELS.find((m) => m.id === id);
export const defaultModel = () => MODELS.find((m) => m.recommended) ?? MODELS[0]!;

/** "178.6 MB" style size label. */
export function formatBytes(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)} GB`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e8 ? 0 : 1)} MB`;
  if (n >= 1e3) return `${Math.round(n / 1e3)} KB`;
  return `${n} B`;
}
