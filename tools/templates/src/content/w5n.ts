/** W5-N (wave 5: brand — logos, business cards, letterheads, invoices) pack index. */
import type { Entry } from '../catalog.ts';
import { W5N_LOGO } from './w5n-logo.ts';
import { W5N_CARD } from './w5n-card.ts';
import { W5N_LH, W5N_INV } from './w5n-docs.ts';

export const W5N_PACKS: Entry[][] = [W5N_LOGO, W5N_CARD, W5N_LH, W5N_INV];
