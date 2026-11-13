/** W5-I (wave 5: education - worksheets, lesson plans & timetables, report cards, flashcards, comics, education decks) pack index. */
import type { Entry } from '../catalog.ts';
import { W5I_WS } from './w5i-ws.ts';
import { W5I_PLAN } from './w5i-plan.ts';
import { W5I_REPORT } from './w5i-report.ts';
import { W5I_DECK } from './w5i-deck.ts';
import { W5I_COMIC } from './w5i-comic.ts';
import { W5I_CARD } from './w5i-card.ts';

export const W5I_PACKS: Entry[][] = [W5I_WS, W5I_PLAN, W5I_REPORT, W5I_DECK, W5I_COMIC, W5I_CARD];
