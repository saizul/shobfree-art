/** W6-B (wave 6): stories, animated reels, Pinterest pins — pack index. */
import type { Entry } from '../catalog.ts';
import { W6B_STORY_A } from './w6b-story-a.ts';
import { W6B_STORY_B } from './w6b-story-b.ts';
import { W6B_STORY_C } from './w6b-story-c.ts';
import { W6B_REEL_A } from './w6b-reel-a.ts';
import { W6B_REEL_B } from './w6b-reel-b.ts';
import { W6B_PIN } from './w6b-pin.ts';

export const W6B_PACKS: Entry[][] = [W6B_STORY_A, W6B_STORY_B, W6B_STORY_C, W6B_REEL_A, W6B_REEL_B, W6B_PIN];
