/** W5-H (wave 5: business docs — proposals, media kits, cover letters, diagrams, mood boards, storyboards) pack index. */
import type { Entry } from '../catalog.ts';
import { W5H_DIAGRAM } from './w5h-diagram.ts';
import { W5H_LETTER } from './w5h-letter.ts';
import { W5H_PROP } from './w5h-prop.ts';
import { W5H_MEDIA } from './w5h-media.ts';
import { W5H_BOARD } from './w5h-board.ts';

export const W5H_PACKS: Entry[][] = [W5H_DIAGRAM, W5H_LETTER, W5H_PROP, W5H_MEDIA, W5H_BOARD];
