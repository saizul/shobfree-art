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
import { W4A_PACKS } from './w4a.ts'; // W4-A
import { W4B_PACKS } from './w4b.ts'; // W4-B
import { W4F_PACKS } from './w4f.ts'; // W4-F
import { VIDEO } from './video.ts'; // WP17
import { W4E_PACKS } from './w4e.ts'; // W4-E
import { W4D_PACKS } from './w4d.ts'; // W4-D
import { W4C_PACKS } from './w4c.ts'; // W4-C
import { W4I_PACKS } from './w4i.ts'; // W4-I
import { W4G_PACKS } from './w4g.ts'; // W4-G
import { W4H_PACKS } from './w4h.ts'; // W4-H
import { W4K_PACKS } from './w4k.ts'; // W4-K
import { W4J_PACKS } from './w4j.ts'; // W4-J
import { W4L_PACKS } from './w4l.ts'; // W4-L
import { W4M_PACKS } from './w4m.ts'; // W4-M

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
  ...W4A_PACKS, // W4-A
  ...W4B_PACKS, // W4-B
  ...W4F_PACKS, // W4-F
  VIDEO, // WP17
  ...W4E_PACKS, // W4-E
  ...W4D_PACKS, // W4-D
  ...W4C_PACKS, // W4-C
  ...W4I_PACKS, // W4-I
  ...W4G_PACKS, // W4-G
  ...W4H_PACKS, // W4-H
  ...W4K_PACKS, // W4-K
  ...W4J_PACKS, // W4-J
  ...W4L_PACKS, // W4-L
  ...W4M_PACKS, // W4-M
];
