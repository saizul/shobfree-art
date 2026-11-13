/** W5-B (wave 5: animated posts I — sale, launch, quote, announcement, tips, menu special, hiring, webinar, thank-you, testimonial) pack index. */
import type { Entry } from '../catalog.ts';
import { W5B_SALE, W5B_MENU } from './w5b-sale.ts';
import { W5B_LAUNCH, W5B_ANN } from './w5b-launch.ts';
import { W5B_QUOTE, W5B_REVIEW } from './w5b-words.ts';
import { W5B_TIPS, W5B_HIRE } from './w5b-info.ts';
import { W5B_WEBINAR, W5B_THANKS } from './w5b-event.ts';

export const W5B_PACKS: Entry[][] = [W5B_SALE, W5B_MENU, W5B_LAUNCH, W5B_ANN, W5B_QUOTE, W5B_REVIEW, W5B_TIPS, W5B_HIRE, W5B_WEBINAR, W5B_THANKS];
