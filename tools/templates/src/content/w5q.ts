/** W5-Q (wave 5: marketing print — flyers, posters, brochures, roll-up banners, web banners, menus) pack index. */
import type { Entry } from '../catalog.ts';
import { W5Q_FLY } from './w5q-flyer.ts';
import { W5Q_POS } from './w5q-poster.ts';
import { W5Q_BRO } from './w5q-broch.ts';
import { W5Q_RU } from './w5q-roll.ts';
import { W5Q_BN } from './w5q-banner.ts';
import { W5Q_MN } from './w5q-menu.ts';

export const W5Q_PACKS: Entry[][] = [W5Q_FLY, W5Q_POS, W5Q_BRO, W5Q_RU, W5Q_BN, W5Q_MN];
