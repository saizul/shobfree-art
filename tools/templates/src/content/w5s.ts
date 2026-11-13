/** W5-S (wave 5: print misc — certificates, event tickets, ID cards, postcards, bookmarks, envelopes, book covers) pack index. */
import type { Entry } from '../catalog.ts';
import { W5S_CERT } from './w5s-cert.ts';
import { W5S_TK } from './w5s-ticket.ts';
import { W5S_ID } from './w5s-id.ts';
import { W5S_PC, W5S_ENV } from './w5s-mail.ts';
import { W5S_BM, W5S_BK } from './w5s-book.ts';

export const W5S_PACKS: Entry[][] = [W5S_CERT, W5S_TK, W5S_ID, W5S_PC, W5S_ENV, W5S_BM, W5S_BK];
