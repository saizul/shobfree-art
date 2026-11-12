/** W4-E (wave 4, logos & brand) pack index. */
import type { Entry } from '../catalog.ts';
import { W4E_LOGOS_A, W4E_LOGOS_B, W4E_LOGOS_C } from './w4e-logo.ts';
import { W4E_EMAIL, W4E_YTB, W4E_YTT, W4E_POD } from './w4e-media.ts';
import { W4E_TEES, W4E_KITS } from './w4e-print.ts';

export const W4E_PACKS: Entry[][] = [W4E_LOGOS_A, W4E_LOGOS_B, W4E_LOGOS_C, W4E_EMAIL, W4E_YTB, W4E_YTT, W4E_POD, W4E_TEES, W4E_KITS];
