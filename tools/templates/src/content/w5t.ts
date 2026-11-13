/** W5-T (wave 5: infographics, calendars, planners, notices, newspapers & magazines, Pinterest pins) pack index. */
import type { Entry } from '../catalog.ts';
import { W5T_INFO } from './w5t-info.ts';
import { W5T_INFO2 } from './w5t-info2.ts';
import { W5T_CAL } from './w5t-cal.ts';
import { W5T_PLAN } from './w5t-plan.ts';
import { W5T_NOTICE } from './w5t-notice.ts';
import { W5T_NEWS } from './w5t-news.ts';
import { W5T_PIN } from './w5t-pin.ts';

export const W5T_PACKS: Entry[][] = [W5T_INFO, W5T_INFO2, W5T_CAL, W5T_PLAN, W5T_NOTICE, W5T_NEWS, W5T_PIN];
