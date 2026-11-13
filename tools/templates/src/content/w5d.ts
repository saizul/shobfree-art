/** W5-D (wave 5: video 16:9, logo animation, stream) pack index. */
import type { Entry } from '../catalog.ts';
import { W5D_INTRO } from './w5d-intro.ts';
import { W5D_PROMO } from './w5d-promo.ts';
import { W5D_EXPLAIN } from './w5d-explain.ts';
import { W5D_LOGO } from './w5d-logo.ts';
import { W5D_STREAM } from './w5d-stream.ts';

export const W5D_PACKS: Entry[][] = [W5D_INTRO, W5D_PROMO, W5D_EXPLAIN, W5D_LOGO, W5D_STREAM];
