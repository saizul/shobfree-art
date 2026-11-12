/** W4-H (wave 4, education, documents & print) pack index. */
import type { Entry } from '../catalog.ts';
import { W4H_DECKS } from './w4h-decks.ts';
import { W4H_DECKS2 } from './w4h-decks2.ts';
import { W4H_KIDS } from './w4h-kids.ts';
import { W4H_PLANNERS, W4H_NOTICES, W4H_CALENDARS } from './w4h-plan.ts';
import { W4H_MENUS, W4H_PRICES, W4H_FLYERS, W4H_POSTERS } from './w4h-shop.ts';
import { W4H_LETTERS, W4H_INVOICES, W4H_REPORTS, W4H_BROCHURES } from './w4h-office.ts';
import { W4H_CERTS, W4H_IDS, W4H_LABELS, W4H_BOOKMARKS } from './w4h-small.ts';
import { W4H_EXTRA } from './w4h-extra.ts';

export const W4H_PACKS: Entry[][] = [W4H_DECKS, W4H_DECKS2, W4H_KIDS, W4H_PLANNERS, W4H_NOTICES, W4H_CALENDARS, W4H_MENUS, W4H_PRICES, W4H_FLYERS, W4H_POSTERS, W4H_LETTERS, W4H_INVOICES, W4H_REPORTS, W4H_BROCHURES, W4H_CERTS, W4H_IDS, W4H_LABELS, W4H_BOOKMARKS, W4H_EXTRA];
