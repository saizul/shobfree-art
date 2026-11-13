/** W6-G packs: YouTube thumbnails, channel banners, podcast covers, animated 16:9 videos. */
import type { Entry } from '../catalog.ts';
import { W6G_THUMB1 } from './w6g-thumb1.ts';
import { W6G_THUMB2 } from './w6g-thumb2.ts';
import { W6G_CHANNEL } from './w6g-channel.ts';
import { W6G_VIDEO } from './w6g-video.ts';

export const W6G_PACKS: Entry[][] = [W6G_THUMB1, W6G_THUMB2, W6G_CHANNEL, W6G_VIDEO];
