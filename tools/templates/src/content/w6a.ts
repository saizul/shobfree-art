/** W6-A packs: Instagram posts, Facebook posts, carousels (premium / professional / modern). */
import type { Entry } from '../catalog.ts';
import { W6A_LUX } from './w6a-lux.ts';
import { W6A_PRO } from './w6a-pro.ts';
import { W6A_MOD } from './w6a-mod.ts';
import { W6A_LIFE } from './w6a-life.ts';
import { W6A_CAR } from './w6a-car.ts';

export const W6A_PACKS: Entry[][] = [W6A_LUX, W6A_PRO, W6A_MOD, W6A_LIFE, W6A_CAR];
