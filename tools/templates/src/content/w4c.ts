/** W4-C pack index: English documents & business templates (decks, resumes, cards, letterheads, invoices, reports, newsletters, newspapers, infographics). */
import type { Entry } from '../catalog.ts';
import { W4C_CARDS } from './w4c-card.ts';
import { W4C_DECKS } from './w4c-deck.ts';

import { W4C_RESUMES } from './w4c-cv.ts';

import { W4C_LETTERHEADS } from './w4c-office.ts';

import { W4C_INVOICES } from './w4c-office.ts';

import { W4C_REPORTS } from './w4c-report.ts';

import { W4C_NEWSLETTERS } from './w4c-report.ts';

import { W4C_NEWSPAPERS } from './w4c-news.ts';

import { W4C_MAGAZINES } from './w4c-news.ts';

import { W4C_INFOGRAPHICS } from './w4c-info.ts';

export const W4C_PACKS: Entry[][] = [W4C_CARDS, W4C_DECKS, W4C_RESUMES, W4C_LETTERHEADS, W4C_INVOICES, W4C_REPORTS, W4C_NEWSLETTERS, W4C_NEWSPAPERS, W4C_MAGAZINES, W4C_INFOGRAPHICS];
