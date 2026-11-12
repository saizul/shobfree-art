/** W4-G (wave 4, social mega-mix across all topics and style sets) pack index. */
import type { Entry } from '../catalog.ts';
import { W4G_MINIMAL } from './w4g-minimal.ts';
import { W4G_BOLD } from './w4g-bold.ts';
import { W4G_ELEGANT } from './w4g-elegant.ts';
import { W4G_RETRO } from './w4g-retro.ts';

export const W4G_PACKS: Entry[][] = [W4G_MINIMAL, W4G_BOLD, W4G_ELEGANT, W4G_RETRO];
