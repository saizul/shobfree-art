/** W5-L (wave 5: occasion top-up — Halloween, Thanksgiving, Eid, Ramadan, Valentine's, Christmas, New Year, anniversary, Mother's/Father's Day) pack index. */
import type { Entry } from '../catalog.ts';
import { W5L_HALLOWEEN, W5L_THANKS } from './w5l-fall.ts';
import { W5L_EID, W5L_RAMADAN } from './w5l-faith.ts';
import { W5L_VALENTINE, W5L_ANNIV, W5L_MOTHERS } from './w5l-love.ts';
import { W5L_XMAS, W5L_NEWYEAR } from './w5l-winter.ts';

export const W5L_PACKS: Entry[][] = [W5L_HALLOWEEN, W5L_THANKS, W5L_EID, W5L_RAMADAN, W5L_VALENTINE, W5L_ANNIV, W5L_MOTHERS, W5L_XMAS, W5L_NEWYEAR];
