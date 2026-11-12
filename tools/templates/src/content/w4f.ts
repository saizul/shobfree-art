/** W4-F (wave 4 top-up: health, education, kids, music, gaming, sports clubs, nonprofit, faith, nature + style sets) pack index. */
import type { Entry } from '../catalog.ts';
import { W4F_HEALTH_SOCIAL } from './w4f-health.ts';
import { W4F_EDU_SOCIAL } from './w4f-edu.ts';
import { W4F_MUSIC_SOCIAL } from './w4f-music.ts';
import { W4F_CLUB_SOCIAL } from './w4f-club.ts';
import { W4F_FAITH_SOCIAL } from './w4f-faith.ts';
import { W4F_STYLE_SOCIAL } from './w4f-style.ts';
import { W4F_FLYERS, W4F_POSTERS, W4F_DOCS } from './w4f-printpack.ts';
import { W4F_CARDS, W4F_SCREENS } from './w4f-cardpack.ts';
import { W4F_EXTRA } from './w4f-extra.ts';

export const W4F_PACKS: Entry[][] = [
  W4F_HEALTH_SOCIAL, W4F_EDU_SOCIAL, W4F_MUSIC_SOCIAL, W4F_CLUB_SOCIAL, W4F_FAITH_SOCIAL, W4F_STYLE_SOCIAL,
  W4F_FLYERS, W4F_POSTERS, W4F_DOCS, W4F_CARDS, W4F_SCREENS, W4F_EXTRA,
];
