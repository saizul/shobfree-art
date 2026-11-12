/** The template catalogue: category x layout x palette x font pairing x copy. */
import type { Copy } from './copy.ts';
import { PACKS } from './content/index.ts';

export interface Entry {
  id: string;
  cat: string;
  preset?: string;
  layout: string;
  pal: string;
  fonts: string;
  title: { en: string; bn?: string };
  tags: string[];
  locale: 'en' | 'bn' | 'both';
  copy: Copy;
}

export const CATALOG: Entry[] = PACKS.flat();
