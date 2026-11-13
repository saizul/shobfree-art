/** W5-G (wave 5): carousels, album covers, digital signage, video-call backgrounds, wallpapers. */
import type { Entry } from '../catalog.ts';
import { W5G_CAROUSEL } from './w5g-carousel.ts';
import { W5G_ALBUM } from './w5g-album.ts';
import { W5G_SIGN } from './w5g-sign.ts';
import { W5G_VBG } from './w5g-vbg.ts';
import { W5G_WALL } from './w5g-wall.ts';

export const W5G_PACKS: Entry[][] = [W5G_CAROUSEL, W5G_ALBUM, W5G_SIGN, W5G_VBG, W5G_WALL];
