/** W5-F (wave 5: ads & commerce — display ads in five sizes, blog graphics, product images, hiring posts) pack index. */
import type { Entry } from '../catalog.ts';
import { W5F_ADS1 } from './w5f-ads1.ts';
import { W5F_ADS2 } from './w5f-ads2.ts';
import { W5F_BLOG } from './w5f-blog.ts';
import { W5F_PRODUCT } from './w5f-product.ts';
import { W5F_HIRE } from './w5f-hire.ts';

export const W5F_PACKS: Entry[][] = [W5F_ADS1, W5F_ADS2, W5F_BLOG, W5F_PRODUCT, W5F_HIRE];
