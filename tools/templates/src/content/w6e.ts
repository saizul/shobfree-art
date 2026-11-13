/** W6-E packs: logos, letterheads, invoices, email headers (premium / professional / modern). */
import type { Entry } from '../catalog.ts';
import { W6E_LOGO } from './w6e-logo.ts';
import { W6E_MAIL } from './w6e-mail.ts';
import { W6E_LH, W6E_INV } from './w6e-docs.ts';

export const W6E_PACKS: Entry[][] = [W6E_LOGO, W6E_MAIL, W6E_LH, W6E_INV];
