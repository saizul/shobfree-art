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
import * as w4anews from './w4a-news.ts'; // W4-A
import * as w4atech from './w4a-tech.ts'; // W4-A
import * as w4abiz from './w4a-biz.ts'; // W4-A
import * as w4ameme from './w4a-meme.ts'; // W4-A
import * as w4bsocial from './w4bsocial.ts'; // W4-B
import * as w4btall from './w4btall.ts'; // W4-B
import * as w4bpromo from './w4bpromo.ts'; // W4-B
import * as w4bprint from './w4bprint.ts'; // W4-B
import * as w4bcards from './w4bcards.ts'; // W4-B (w4bkit is a helper, not spread)
import * as w4fsocial from './w4f-social.ts'; // W4-F (w4f-kit / w4f-art are helpers, not spread)
import * as w4fsocial2 from './w4f-social2.ts'; // W4-F
import * as w4fprint from './w4f-print.ts'; // W4-F
import * as w4fcards from './w4f-cards.ts'; // W4-F
import * as w4fwide from './w4f-wide.ts'; // W4-F
import * as video from './video.ts'; // WP17
import * as w4elogo from './w4e-logo.ts'; // W4-E (w4e-kit is a helper, not spread)
import * as w4ewide from './w4e-wide.ts'; // W4-E
import * as w4ecover from './w4e-cover.ts'; // W4-E
import * as w4etee from './w4e-tee.ts'; // W4-E
import * as w4ebrand from './w4e-brand.ts'; // W4-E
import * as w4dinv from './w4d-inv.ts'; // W4-D (w4d-kit / w4d-fonts are helpers, not spread)
import * as w4dseason from './w4d-season.ts'; // W4-D
import * as w4dcards from './w4d-cards.ts'; // W4-D
import * as w4dprint from './w4d-print.ts'; // W4-D
import * as w4ccard from './w4c-card.ts'; // W4-C
import * as w4cinfo from './w4c-info.ts'; // W4-C
import * as w4cnews from './w4c-news.ts'; // W4-C
import * as w4creport from './w4c-report.ts'; // W4-C
import * as w4coffice from './w4c-office.ts'; // W4-C
import * as w4ccv from './w4c-cv.ts'; // W4-C
import * as w4cdeck from './w4c-deck.ts'; // W4-C
import * as w4isale from './w4i-sale.ts'; // W4-I (w4i-kit is a helper, not spread)
import * as w4isale2 from './w4i-sale2.ts'; // W4-I
import * as w4iyt from './w4i-yt.ts'; // W4-I
import * as w4ireel from './w4i-reel.ts'; // W4-I
import * as w4icarousel from './w4i-carousel.ts'; // W4-I
import * as w4ilive from './w4i-live.ts'; // W4-I
import * as w4iwide from './w4i-wide.ts'; // W4-I
import * as w4gminimal from './w4g-minimal.ts';
import * as w4gbold from './w4g-bold.ts';
import * as w4gelegant from './w4g-elegant.ts';
import * as w4gretro from './w4g-retro.ts'; // W4-G (w4g-kit / w4g-fonts are helpers, not spread)
import * as w4hdeck from './w4h-deck.ts'; // W4-H (w4h-kit is a helper, not spread)
import * as w4hkids from './w4h-kids.ts'; // W4-H
import * as w4hplan from './w4h-plan.ts'; // W4-H
import * as w4hshop from './w4h-shop.ts'; // W4-H
import * as w4hoffice from './w4h-office.ts'; // W4-H
import * as w4hsmall from './w4h-small.ts'; // W4-H
import * as w4kmenu from './w4k-menu.ts'; // W4-K (w4k-kit is a helper, not spread)
import * as w4kprice from './w4k-price.ts'; // W4-K
import * as w4kprint from './w4k-print.ts'; // W4-K
import * as w4kcards from './w4k-cards.ts'; // W4-K
import * as w4ksigns from './w4k-signs.ts'; // W4-K
import * as w4ksocial from './w4k-social.ts'; // W4-K
import * as w4jhire from './w4j-hire.ts'; // W4-J (w4j-kit is a helper, not spread)
import * as w4jhr from './w4j-hr.ts'; // W4-J
import * as w4jevent from './w4j-event.ts'; // W4-J
import * as w4jtech from './w4j-tech.ts'; // W4-J
import * as w4jcase from './w4j-case.ts'; // W4-J
import * as w4jestate from './w4j-estate.ts'; // W4-J
import * as w4jdeck from './w4j-deck.ts'; // W4-J
import * as w4jwide from './w4j-wide.ts'; // W4-J
import * as w4lmail from './w4l-mail.ts'; // W4-L (w4l-kit / w4l-fonts are helpers, not spread)
import * as w4lwide from './w4l-wide.ts'; // W4-L
import * as w4locc from './w4l-occ.ts'; // W4-L
import * as w4lprint from './w4l-print.ts'; // W4-L (w4l-help is a helper, not spread)
import * as w4mcollage from './w4m-collage.ts'; // W4-M (w4m-kit is a helper, not spread)
import * as w4mgreet from './w4m-greet.ts'; // W4-M
import * as w4mdocs from './w4m-docs.ts'; // W4-M
import * as w5a from './w5a.ts'; // W5-A (all w5a-* reel layouts; w5a-kit is a helper)
import * as w5h from './w5h.ts'; // W5-H (w5h-kit / w5h-dkit / w5h-dockit are helpers, not spread)
import * as w5c from './w5c.ts'; // W5-C (all w5c-* layouts; w5c-kit is a helper)
import * as w5j from './w5j.ts'; // W5-J (all w5j-* layouts; w5j-kit is a helper)
import * as w5i from './w5i.ts'; // W5-I (all w5i-* layouts; w5i-kit is a helper)
// helper modules (social2kit, print2-kit, print2-art, social3kit, print3-kit) are NOT layouts and must not be spread here

/** A layout draws one design (one or more pages) into the context from the copy. */
export type Layout = (c: Ctx, k: Copy) => void;

import * as w5b from './w5b.ts'; // W5-B
import * as w5g from './w5g.ts'; // W5-G (w5g-kit is a helper, not spread)
import * as w5f from './w5f.ts'; // W5-F (w5f-kit is a helper, not spread)
import * as w5d from './w5d.ts'; // W5-D
import * as w5e from './w5e.ts'; // W5-E
import * as w5m from './w5m.ts'; // W5-M (w5m-kit / w5m-deckkit / w5m-theme are helpers, not spread)
import * as w5l from './w5l.ts'; // W5-L (w5l-kit / w5l-fonts are helpers, not spread)
import * as w5p from './w5p.ts'; // W5-P (w5p-kit / w5p-fonts are helpers, not spread) // W5-K (w5k-kit / w5k-fonts are helpers, not spread)
import * as w5k from './w5k.ts'; // W5-K (w5k-kit / w5k-fonts are helpers, not spread)
import * as w5o from './w5o.ts'; // W5-O (w5o-kit is a helper, not spread)
import * as w5t from './w5t.ts'; // W5-T (w5t-kit is a helper, not spread)
import * as w5n from './w5n.ts'; // W5-N (w5n-kit is a helper, not spread)
import * as w5s from './w5s.ts'; // W5-S (w5s-kit is a helper, not spread)
import * as w5q from './w5q.ts'; // W5-Q (w5q-kit is a helper, not spread)
import * as w5r from './w5r.ts'; // W5-R (w5r-kit / w5r-fonts are helpers, not spread)
import * as w6c from './w6c.ts'; // W6-C (w6c-kit / w6c-deckkit / w6c-dockit are helpers, not spread)
import * as w6a from './w6a.ts'; // W6-A (w6a-kit is a helper, not spread)
import * as w6b from './w6b.ts'; // W6-B (w6b-kit is a helper, not spread)
import * as w6f from './w6f.ts'; // W6-F (w6f-kit is a helper, not spread)
import * as w6e from './w6e.ts'; // W6-E (w6e-kit is a helper, not spread)
import * as w6d from './w6d.ts'; // W6-D (w6d-kit is a helper, not spread)
import * as w6j from './w6j.ts'; // W6-J (w6j-kit is a helper, not spread)
import * as w6i from './w6i.ts'; // W6-I (w6i-kit is a helper, not spread)
import * as w6h from './w6h.ts'; // W6-H (w6h-kit is a helper, not spread)
import * as w6g from './w6g.ts'; // W6-G (w6g-kit is a helper, not spread)
import * as w6l from './w6l.ts'; // W6-L (w6l-kit is a helper, not spread)
import * as w6k from './w6k.ts'; // W6-K (w6k-kit is a helper, not spread)
export const LAYOUTS: Record<string, Layout> = { ...social, ...occasion, ...story, ...wide, ...print, ...docs, ...social2, ...social2wide, ...print2, ...print2cards, ...print2docs, ...occasions2, ...social3, ...social3tall, ...social3wide, ...occasions3, ...marketing3menu, ...marketing3docs, ...marketing3wide, ...marketing3promo, ...marketing3print, ...marketing3brand, ...print3cards, ...print3small, ...docs3, ...docs3edu, ...w4anews, ...w4atech, ...w4abiz, ...w4ameme, ...w4bsocial, ...w4btall, ...w4bpromo, ...w4bprint, ...w4bcards, ...video, ...w4elogo, ...w4ewide, ...w4ecover, ...w4etee, ...w4ebrand, ...w4dinv, ...w4dseason, ...w4dcards, ...w4dprint, ...w4ccard, ...w4cdeck, ...w4ccv, ...w4coffice, ...w4creport, ...w4cnews, ...w4cinfo, ...w4fsocial, ...w4fsocial2, ...w4fprint, ...w4fcards, ...w4fwide, ...w4isale, ...w4isale2, ...w4iyt, ...w4ireel, ...w4icarousel, ...w4ilive, ...w4iwide, ...w4gminimal, ...w4gbold, ...w4gelegant, ...w4gretro, ...w4hdeck, ...w4hkids, ...w4hplan, ...w4hshop, ...w4hoffice, ...w4hsmall, ...w4kmenu, ...w4kprice, ...w4kprint, ...w4kcards, ...w4ksigns, ...w4ksocial, ...w4jhire, ...w4jhr, ...w4jevent, ...w4jtech, ...w4jcase, ...w4jestate, ...w4jdeck, ...w4jwide, ...w4lmail, ...w4lwide, ...w4locc, ...w4lprint, ...w4mcollage, ...w4mgreet, ...w4mdocs, ...w5a, ...w5b, ...w5h, ...w5c, ...w5d, ...w5e, ...w5f, ...w5j, ...w5g, ...w5k, ...w5i, ...w5l, ...w5n, ...w5m, ...w5o, ...w5p, ...w5r, ...w5q, ...w5s, ...w5t, ...w6b, ...w6a, ...w6c, ...w6d, ...w6e, ...w6f, ...w6g, ...w6h, ...w6i, ...w6j, ...w6k, ...w6l };
