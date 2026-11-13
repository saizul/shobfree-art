/** W5-P (wave 5: channel art) pack index. */
import type { Entry } from '../catalog.ts';
import { W5P_THUMB1 } from './w5p-thumb1.ts';
import { W5P_THUMB2 } from './w5p-thumb2.ts';
import { W5P_BANNER } from './w5p-banner.ts';
import { W5P_HEADER } from './w5p-header.ts';

export const W5P_PACKS: Entry[][] = [W5P_THUMB1, W5P_THUMB2, W5P_BANNER, W5P_HEADER];
