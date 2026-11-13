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
import { W5A_PACKS } from './w5a.ts'; // W5-A
import { W5H_PACKS } from './w5h.ts'; // W5-H
import { W5C_PACKS } from './w5c.ts'; // W5-C
import { W5F_PACKS } from './w5f.ts'; // W5-F
import { W5J_PACKS } from './w5j.ts'; // W5-J
import { W5G_PACKS } from './w5g.ts'; // W5-G
import { W5I_PACKS } from './w5i.ts'; // W5-I
import { W5L_PACKS } from './w5l.ts'; // W5-L
import { W5M_PACKS } from './w5m.ts'; // W5-M
import { W5R_PACKS } from './w5r.ts'; // W5-R
import { W5S_PACKS } from './w5s.ts'; // W5-S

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
  ...W5A_PACKS, // W5-A
  ...W5H_PACKS, // W5-H
  ...W5C_PACKS, // W5-C
  ...W5F_PACKS, // W5-F
  ...W5J_PACKS, // W5-J
  ...W5G_PACKS, // W5-G
  ...W5I_PACKS, // W5-I
  ...W5L_PACKS, // W5-L
  ...W5M_PACKS, // W5-M
  ...W5R_PACKS, // W5-R
  ...W5S_PACKS, // W5-S
];
import { W5B_PACKS } from './w5b.ts'; PACKS.push(...W5B_PACKS); // W5-B
import { W5D_PACKS } from './w5d.ts'; PACKS.push(...W5D_PACKS); // W5-D
import { W5E_PACKS } from './w5e.ts'; PACKS.push(...W5E_PACKS); // W5-E
import { W5K_PACKS } from './w5k.ts'; PACKS.push(...W5K_PACKS); // W5-K
import { W5N_PACKS } from './w5n.ts'; PACKS.push(...W5N_PACKS); // W5-N
import { W5O_PACKS } from './w5o.ts'; PACKS.push(...W5O_PACKS); // W5-O
import { W5P_PACKS } from './w5p.ts'; PACKS.push(...W5P_PACKS); // W5-P
import { W5Q_PACKS } from './w5q.ts'; PACKS.push(...W5Q_PACKS); // W5-Q
import { W5T_PACKS } from './w5t.ts'; PACKS.push(...W5T_PACKS); // W5-T
import { W6B_PACKS } from './w6b.ts'; PACKS.push(...W6B_PACKS); // W6-B
import { W6A_PACKS } from './w6a.ts'; PACKS.push(...W6A_PACKS); // W6-A
import { W6C_PACKS } from './w6c.ts'; PACKS.push(...W6C_PACKS); // W6-C
import { W6D_PACKS } from './w6d.ts'; PACKS.push(...W6D_PACKS); // W6-D
import { W6E_PACKS } from './w6e.ts'; PACKS.push(...W6E_PACKS); // W6-E
import { W6F_PACKS } from './w6f.ts'; PACKS.push(...W6F_PACKS); // W6-F
import { W6G_PACKS } from './w6g.ts'; PACKS.push(...W6G_PACKS); // W6-G
import { W6H_PACKS } from './w6h.ts'; PACKS.push(...W6H_PACKS); // W6-H
import { W6I_PACKS } from './w6i.ts'; PACKS.push(...W6I_PACKS); // W6-I
import { W6J_PACKS } from './w6j.ts'; PACKS.push(...W6J_PACKS); // W6-J
import { W6K_PACKS } from './w6k.ts'; PACKS.push(...W6K_PACKS); // W6-K
import { W6L_PACKS } from './w6l.ts'; PACKS.push(...W6L_PACKS); // W6-L
