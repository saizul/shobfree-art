/** Content packs: every template = one entry (category, layout, palette, font pair, copy). Add new packs here. */
import type { Entry } from '../catalog.ts';
import { ANNOUNCEMENT, FACEBOOK, INSTAGRAM, SALE } from './facebook.ts';
import { BIRTHDAY, BOISHAKH, CONDOLENCE, EID, EKUSHEY, INDEPENDENCE, PUJA, VICTORY } from './occasions.ts';
import { BANNER, LINKEDIN, QUOTE, STORY, XHEADER, YOUTUBE } from './screen.ts';
import { CERTIFICATE, FLYER, INVITATION, POSTER, TICKET, WEDDING } from './print.ts';
import { BUSINESS_CARD, LOGO, PRESENTATION, RESUME } from './business.ts';
import { SOCIAL2 } from './social2.ts';
import { PRINT2_PACKS } from './print2.ts'; // WP10-C (also registers its layouts)
import { OCCASIONS2_PACKS } from './occasions2.ts'; // WP10-C (also registers its layouts)
import { SOCIAL3_PACKS } from './social3.ts'; // WP13-A
import { OCCASIONS3_PACKS } from './occasions3.ts'; // WP13-A
import { MARKETING3_PACKS } from './marketing3.ts'; // WP13-B
import { PRINT3_PACKS } from './print3.ts'; // WP13-C
import { DOCS3_PACKS } from './docs3.ts'; // WP13-C

export const PACKS: Entry[][] = [
  FACEBOOK, INSTAGRAM, ANNOUNCEMENT, SALE,
  EID, BOISHAKH, PUJA, EKUSHEY, VICTORY, INDEPENDENCE, BIRTHDAY, CONDOLENCE,
  STORY, QUOTE, YOUTUBE, BANNER, LINKEDIN, XHEADER,
  POSTER, FLYER, INVITATION, WEDDING, CERTIFICATE, TICKET,
  BUSINESS_CARD, LOGO, RESUME, PRESENTATION,
  SOCIAL2,
  ...PRINT2_PACKS, // WP10-C
  ...OCCASIONS2_PACKS, // WP10-C
  ...SOCIAL3_PACKS, // WP13-A
  ...OCCASIONS3_PACKS, // WP13-A
  ...MARKETING3_PACKS, // WP13-B
  ...PRINT3_PACKS, // WP13-C
  ...DOCS3_PACKS, // WP13-C
];
