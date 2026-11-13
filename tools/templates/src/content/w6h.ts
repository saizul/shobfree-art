/** W6-H packs: invitations, wedding stationery, save the dates, greeting cards (premium / professional / modern). */
import type { Entry } from '../catalog.ts';
import { W6H_WED } from './w6h-wed.ts';
import { W6H_INV } from './w6h-inv.ts';
import { W6H_STD } from './w6h-std.ts';
import { W6H_GREET } from './w6h-greet.ts';

export const W6H_PACKS: Entry[][] = [W6H_WED, W6H_INV, W6H_STD, W6H_GREET];
