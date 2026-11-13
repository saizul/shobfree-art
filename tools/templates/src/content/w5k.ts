/** W5-K (wave 5: new occasions) pack index. */
import type { Entry } from '../catalog.ts';
import { W5K_GRAD } from './w5k-grad.ts';
import { W5K_BABY } from './w5k-baby.ts';
import { W5K_BF } from './w5k-bf.ts';
import { W5K_SCHOOL } from './w5k-school.ts';
import { W5K_EASTER, W5K_WOMENS } from './w5k-spring.ts';
import { W5K_LNY, W5K_DIWALI, W5K_HOLI } from './w5k-fest.ts';

export const W5K_PACKS: Entry[][] = [W5K_GRAD, W5K_BABY, W5K_BF, W5K_SCHOOL, W5K_EASTER, W5K_WOMENS, W5K_LNY, W5K_DIWALI, W5K_HOLI];
