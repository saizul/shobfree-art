/** W6-D (wave 6): resumes, matching cover letters, business cards — pack index. */
import type { Entry } from '../catalog.ts';
import { W6D_CV, W6D_CL } from './w6d-cv.ts';
import { W6D_CARDS } from './w6d-card.ts';

export const W6D_PACKS: Entry[][] = [W6D_CV, W6D_CL, W6D_CARDS];
