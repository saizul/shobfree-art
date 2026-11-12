/** W4-B (wave 4, commerce & lifestyle) pack index. */
import type { Entry } from '../catalog.ts';
import { W4B_SHOP_POSTS, W4B_SHOP_MORE } from './w4bshop.ts';
import { W4B_BEAUTY } from './w4bbeauty.ts';
import { W4B_FASHION } from './w4bfashion.ts';
import { W4B_FOOD } from './w4bfood.ts';
import { W4B_FIT } from './w4bfit.ts';
import { W4B_TRAVEL } from './w4btravel.ts';
import { W4B_HOME } from './w4bhome.ts';
import { W4B_FINANCE } from './w4bfinance.ts';
import { W4B_GIFT } from './w4bgift.ts';
import { W4B_EXTRA } from './w4bextra.ts';

export const W4B_PACKS: Entry[][] = [W4B_SHOP_POSTS, W4B_SHOP_MORE, W4B_BEAUTY, W4B_FASHION, W4B_FOOD, W4B_FIT, W4B_TRAVEL, W4B_HOME, W4B_FINANCE, W4B_GIFT, W4B_EXTRA];
