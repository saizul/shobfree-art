/** W6-J packs: LinkedIn posts, X posts, quote cards, hiring posts, Facebook covers. */
import type { Entry } from '../catalog.ts';
import { W6J_LI1 } from './w6j-li1.ts';
import { W6J_LI2 } from './w6j-li2.ts';
import { W6J_X } from './w6j-x.ts';
import { W6J_QUOTE } from './w6j-quote.ts';
import { W6J_HIRE } from './w6j-hire.ts';
import { W6J_COVER } from './w6j-cover.ts';

export const W6J_PACKS: Entry[][] = [W6J_LI1, W6J_LI2, W6J_X, W6J_QUOTE, W6J_HIRE, W6J_COVER];
