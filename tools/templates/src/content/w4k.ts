/** W4-K (wave 4: local businesses & hospitality) pack index. */
import type { Entry } from '../catalog.ts';
import { W4K_MENU } from './w4k-menu.ts';
import { W4K_PRICE } from './w4k-price.ts';
import { W4K_PRINT } from './w4k-print.ts';
import { W4K_CARDS } from './w4k-cards.ts';
import { W4K_SIGNS } from './w4k-signs.ts';
import { W4K_SOCIAL } from './w4k-social.ts';

export const W4K_PACKS: Entry[][] = [W4K_MENU, W4K_PRICE, W4K_PRINT, W4K_CARDS, W4K_SIGNS, W4K_SOCIAL];
