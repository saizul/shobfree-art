/** W5-M (wave 5): presentations, resumes, report covers, newsletters. */
import type { Entry } from '../catalog.ts';
import { W5M_DECKS } from './w5m-decks.ts';
import { W5M_CV } from './w5m-cv.ts';
import { W5M_REPORT } from './w5m-report.ts';
import { W5M_NEWS } from './w5m-news.ts';

export const W5M_PACKS: Entry[][] = [W5M_DECKS, W5M_CV, W5M_REPORT, W5M_NEWS];
