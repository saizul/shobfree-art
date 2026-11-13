/** W6-L packs: animated posts, video invitations, logo animations, GIF stickers (all animated). */
import type { Entry } from '../catalog.ts';
import { W6L_POST1 } from './w6l-post1.ts';
import { W6L_POST2 } from './w6l-post2.ts';
import { W6L_INV } from './w6l-inv.ts';
import { W6L_LOGO } from './w6l-logo.ts';
import { W6L_STICK } from './w6l-stick.ts';

export const W6L_PACKS: Entry[][] = [W6L_POST1, W6L_POST2, W6L_INV, W6L_LOGO, W6L_STICK];
