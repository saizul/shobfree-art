/** W4-L (wave 4: thinnest categories + topics, editorial style sets) pack index. */
import type { Entry } from '../catalog.ts';
import { W4L_ENVELOPE } from './w4l-mail.ts';
import { W4L_WIDE } from './w4l-wide.ts';
import { W4L_OCC } from './w4l-occ.ts';
import { W4L_PRINT } from './w4l-print.ts';
import { W4L_SOCIAL } from './w4l-social.ts'; // uses styles registered by w4l-occ

export const W4L_PACKS: Entry[][] = [W4L_ENVELOPE, W4L_WIDE, W4L_OCC, W4L_PRINT, W4L_SOCIAL];
