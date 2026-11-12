import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as social from './social.ts';
import * as occasion from './occasion.ts';
import * as story from './story.ts';
import * as wide from './wide.ts';
import * as print from './print.ts';
import * as docs from './docs.ts';
import * as social2 from './social2.ts';
import * as social2wide from './social2wide.ts';
import * as print2 from './print2.ts';
import * as print2cards from './print2-cards.ts';
import * as print2docs from './print2-docs.ts';
import * as occasions2 from './occasions2.ts';
import * as social3 from './social3.ts'; // WP13-A
import * as social3tall from './social3tall.ts'; // WP13-A
import * as social3wide from './social3wide.ts'; // WP13-A
import * as occasions3 from './occasions3.ts'; // WP13-A
import * as marketing3menu from './marketing3menu.ts'; // WP13-B
import * as marketing3brand from './marketing3brand.ts'; // WP13-B
import * as marketing3print from './marketing3print.ts'; // WP13-B
import * as marketing3promo from './marketing3promo.ts'; // WP13-B
import * as marketing3docs from './marketing3docs.ts'; // WP13-B
import * as marketing3wide from './marketing3wide.ts'; // WP13-B
import * as print3cards from './print3-cards.ts'; // WP13-C
import * as print3small from './print3-small.ts'; // WP13-C
import * as docs3 from './docs3.ts'; // WP13-C
import * as docs3edu from './docs3-edu.ts'; // WP13-C
// helper modules (social2kit, print2-kit, print2-art, social3kit, print3-kit) are NOT layouts and must not be spread here

/** A layout draws one design (one or more pages) into the context from the copy. */
export type Layout = (c: Ctx, k: Copy) => void;

export const LAYOUTS: Record<string, Layout> = { ...social, ...occasion, ...story, ...wide, ...print, ...docs, ...social2, ...social2wide, ...print2, ...print2cards, ...print2docs, ...occasions2, ...social3, ...social3tall, ...social3wide, ...occasions3, ...marketing3menu, ...marketing3docs, ...marketing3wide, ...marketing3promo, ...marketing3print, ...marketing3brand, ...print3cards, ...print3small, ...docs3, ...docs3edu };
