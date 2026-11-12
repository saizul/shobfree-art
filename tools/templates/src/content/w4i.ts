/** W4-I (wave 4: seasonal & retail campaigns + creator content) pack index. */
import type { Entry } from '../catalog.ts';
import { W4I_SALE_A } from './w4i-sale.ts';
import { W4I_SALE_B } from './w4i-sale2.ts';
import { W4I_YT } from './w4i-yt.ts';
import { W4I_REEL } from './w4i-reel.ts';
import { W4I_CAROUSEL } from './w4i-carousel.ts';
import { W4I_LIVE } from './w4i-live.ts';
import { W4I_WIDE } from './w4i-wide.ts';
import { W4I_EXTRA } from './w4i-extra.ts';

export const W4I_PACKS: Entry[][] = [W4I_SALE_A, W4I_SALE_B, W4I_YT, W4I_REEL, W4I_CAROUSEL, W4I_LIVE, W4I_WIDE, W4I_EXTRA];
