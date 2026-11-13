/** W5-R (wave 5: shop — sale posts, coupons, gift cards, price lists, labels, t-shirt prints, e-mail headers) pack index. */
import type { Entry } from '../catalog.ts';
import { W5R_SALE } from './w5r-sale.ts';
import { W5R_COUPON } from './w5r-coupon.ts';
import { W5R_GIFT } from './w5r-gift.ts';
import { W5R_PRICE } from './w5r-price.ts';
import { W5R_LABEL } from './w5r-label.ts';
import { W5R_TEE } from './w5r-tee.ts';
import { W5R_MAIL } from './w5r-mail.ts';

export const W5R_PACKS: Entry[][] = [W5R_SALE, W5R_COUPON, W5R_GIFT, W5R_PRICE, W5R_LABEL, W5R_TEE, W5R_MAIL];
