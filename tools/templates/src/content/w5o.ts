/** W5-O (wave 5): Instagram posts, Facebook posts and stories for thin topics (gaming, humor, news, civic politics, fashion, faith, nonprofit, memorial, science, retro). */
import type { Entry } from '../catalog.ts';
import { W5O_GAME } from './w5o-game.ts';
import { W5O_FUN } from './w5o-fun.ts';
import { W5O_NEWS, W5O_CIVIC } from './w5o-civic.ts';
import { W5O_FASHION, W5O_FAITH } from './w5o-style.ts';
import { W5O_NONPROFIT, W5O_MEMORIAL } from './w5o-care.ts';
import { W5O_SCIENCE, W5O_RETRO } from './w5o-lab.ts';

export const W5O_PACKS: Entry[][] = [W5O_GAME, W5O_FUN, W5O_NEWS, W5O_CIVIC, W5O_FASHION, W5O_FAITH, W5O_NONPROFIT, W5O_MEMORIAL, W5O_SCIENCE, W5O_RETRO];
