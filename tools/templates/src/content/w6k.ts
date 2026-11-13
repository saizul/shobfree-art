/** W6-K packs: certificates, newsletters, planners, worksheets, notices (premium / professional / modern). */
import type { Entry } from '../catalog.ts';
import { W6K_CERT } from './w6k-cert.ts';
import { W6K_NEWS } from './w6k-news.ts';
import { W6K_PLAN } from './w6k-plan.ts';
import { W6K_WS } from './w6k-ws.ts';
import { W6K_NOTICE } from './w6k-notice.ts';

export const W6K_PACKS: Entry[][] = [W6K_CERT, W6K_NEWS, W6K_PLAN, W6K_WS, W6K_NOTICE];
