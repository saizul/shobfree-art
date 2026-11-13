/** W5-J (wave 5: small print — thank-you cards, save the dates, door hangers, table/place cards, name tags, loyalty cards, recipe cards, storyboards) pack index. */
import type { Entry } from '../catalog.ts';
import { W5J_TY } from './w5j-ty.ts';
import { W5J_SD } from './w5j-sd.ts';
import { W5J_DH, W5J_TB, W5J_NT } from './w5j-hang.ts';
import { W5J_LC, W5J_RC, W5J_SB } from './w5j-shop.ts';

export const W5J_PACKS: Entry[][] = [W5J_TY, W5J_SD, W5J_DH, W5J_TB, W5J_NT, W5J_LC, W5J_RC, W5J_SB];
