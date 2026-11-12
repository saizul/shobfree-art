/** W4-M (wave 4 top-up: everyday personal posts, WhatsApp greetings, drop-in photo collages, printable daily documents) pack index. */
import type { Entry } from '../catalog.ts';
import { W4M_COLLAGE } from './w4m-collage.ts';
import { W4M_GREET } from './w4m-greet.ts';
import { W4M_DOCS } from './w4m-docs.ts';

export const W4M_PACKS: Entry[][] = [W4M_COLLAGE, W4M_GREET, W4M_DOCS];
