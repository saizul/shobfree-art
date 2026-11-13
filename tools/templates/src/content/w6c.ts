/** W6-C (wave 6): premium presentations, report covers, infographics, proposals. */
import type { Entry } from '../catalog.ts';
import { W6C_DECKS } from './w6c-decks.ts';
import { W6C_REPORT } from './w6c-report.ts';
import { W6C_INFO } from './w6c-info.ts';
import { W6C_PROP } from './w6c-prop.ts';

export const W6C_PACKS: Entry[][] = [W6C_DECKS, W6C_REPORT, W6C_INFO, W6C_PROP];
