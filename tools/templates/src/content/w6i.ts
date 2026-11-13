/** W6-I packs: sale posts, display ads, product images, coupons, price lists (premium / professional / modern). */
import type { Entry } from '../catalog.ts';
import { W6I_SALE } from './w6i-sale.ts';
import { W6I_ADS } from './w6i-ads.ts';
import { W6I_PRODUCT } from './w6i-product.ts';
import { W6I_COUPON } from './w6i-coupon.ts';
import { W6I_PRICE } from './w6i-price.ts';

export const W6I_PACKS: Entry[][] = [W6I_SALE, W6I_ADS, W6I_PRODUCT, W6I_COUPON, W6I_PRICE];
