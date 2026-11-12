/**
 * Topics (themes) for templates. Templates may carry explicit `topic:<id>` tags (taxonomy v1.3); every template
 * without them gets topics inferred from its plain tags and its category with the maps below (build time only).
 * Topic ids/names come from `@art/schema` TOPICS (frozen).
 */
import { TOPICS, type TaxTopic, type TemplateMeta } from '@art/schema';

/** Plain tag -> topic ids. */
const TAG: Record<string, string[]> = {};
const add = (topic: string, tags: string) => {
  for (const t of tags.split(',').map((s) => s.trim()).filter(Boolean)) (TAG[t] ??= []).push(topic);
};
add('business', 'business, office, company, corporate, agency, startup, service, consultant, consulting, meeting, branch, sme, client, founder, organisation, trading, committee, chamber, printing, press, logistics, factory, industry, firm, legal, law, lawyer, project, business plan, pitch, strategy, proposal, quotation, tender, invoice, letterhead, executive, hr, accountant, accounting, team, employee, staff, career, hiring, jobs, job, job fair, job application, interview, portfolio, freelancer, freelance, freelancing, architect, engineer, designer, developer, banker, sales, product update, onboarding, process, steps, annual report, quarterly, report');
add('marketing', 'marketing, promo, offer, discount, flash sale, mega sale, flash, clearance, launch, campaign, new arrivals, bogo, loyalty, coupon, voucher, gift voucher, contest, review, testimonial, followers, poll, carousel, content, creator, brand, sale, opening, shop opening, countdown, comparison, compare');
add('ecommerce', 'shop, e-commerce, ecommerce, f-commerce, product, delivery, courier, shipping, order, store, retail, shopping, grocery, packaging, electronics, gadget, bag, shoes, sneakers, clothing, boutique, saree, tailor, handmade, craft, jewellery, furniture, market, honey, ghee, pickle, soap, spice, organic, collection');
add('technology', 'tech, software, saas, app, web, web design, developer, coding, computer, it, internet, isp, mobile, recharge, mobile banking, hackathon, digital, security');
add('science', 'science, research, lab report, thesis, math, statistics, stats, fact, infographic, olympiad');
add('news', 'news, media, magazine, newsletter, editorial, press, update, alert, notice, announcement, policy, blog, podcast, audio, vlog, channel art, youtube, live, talk, webinar');
add('politics', 'campaign, national, flag, election, public, awareness, community, society');
add('education', 'education, school, university, college, varsity, course, training, coaching, tutor, tuition, teacher, student, students, study, class, lesson, lessons, worksheet, admission, exam, result, assignment, textbook, reading, reading log, library, preschool, alphabet, bangla alphabet, english alphabet, tracing, colouring, matching, addition, subtraction, class 2, class routine, exam routine, timetable, graduation, graduate, fresher, alumni, seminar, workshop, certificate, merit, award, achievement, excellence, completion, participation, competition, internship, madrasa, books, book cover, book fair, book-fair, literature, poem, poetry, novel, tagore, folk tales, language, language day');
add('health', 'health, clinic, doctor, medical, hospital, pharmacy, dental, nurse, healthcare, checkup, health camp, dengue, blood donation, wellness, wellbeing, self care, skincare, skin, spa');
add('fitness', 'fitness, gym, sports, sport, sports day, running, run, cycling, trekking, yoga, cricket, football, tournament, league, match, champion, winner, walk, boat race');
add('beauty', 'beauty, salon, skincare, makeover, spa, mehndi, cosmetics');
add('fashion', 'fashion, clothing, boutique, saree, tailor, lookbook, shoes, sneakers, jewellery, tshirt, gamchha');
add('lifestyle', 'lifestyle, home, interior, plants, plant-shop, garden, flowers, florist, flower, candle, routine, habit tracker, productivity, planner, daily, weekly, monthly, checklist, desk, workspace, life, calm, weekend, good morning, photography, photo, photographer, memories, polaroid, collage, pets, cat, lost pet, moving, new home, housewarming, new address, cleaning, laundry, home service');
add('food', 'food, cafe, coffee, tea, bakery, cake, restaurant, menu, recipe, recipes, cooking, cook, home kitchen, biryani, pizza, burger, fast food, street-food, fuchka, juice, shake, drinks, dessert, sweets, breakfast, lunch, dinner, catering, bistro, chinese, thai, healthy, vegetables, fruits, fish, mezban, feast, iftar, sehri, dawat');
add('travel', 'travel, tour, trip, beach, mountain, resort, hotel, stay, boat, river, village, sundarbans, sylhet, sreemangal, dhaka, chattogram, city, picnic, camp, transport, bus');
add('real-estate', 'real estate, real-estate, property, apartment, rent, to-let, land, plot, building, construction, estate, agent, architecture, venue, hostel');
add('finance', 'finance, budget, saving, insurance, banker, accounting, accountant, mobile banking, invoice, price list, investment');
add('music', 'music, concert, jazz, festival, event, events, event cover, event pass, ticket, party, gala, cultural, evening, film, cinema, theatre, drama, screening, exhibition, expo, fair, mela, conference');
add('gaming', 'gaming, game, esports, play, tournament');
add('kids', 'kids, baby, baby shower, family, preschool, colouring, tracing, matching, school, annaprashan, aqiqah, khatna, mother, mothers day, fathers day, parents, sister');
add('nature', 'nature, environment, plants, garden, tree, water, energy, solar, recycling, farm, agriculture, organic, flowers, flower, rain, river, sundarbans, mountain, animals, lotus');
add('love', 'love, heart, wedding, engagement, rings, ring, save the date, biye, holud, haldi, walima, reception, nikah, boubhat, bouvat, couple, wife, anniversary, silver jubilee, valentine, proposal, mehndi, friendship, friend');
add('celebration', 'birthday, party, celebration, greeting, greeting card, congratulations, wish, wishes, balloons, fireworks, new year, 2027, holiday, christmas, festival, eid, eid ul fitr, eid al adha, adha, chand raat, salami, puja, durga, durga puja, bijoya, dhak, mandap, boishakh, pohela boishakh, halkhata, bongabdo, alpana, independence day, victory day, victory, 16 december, 26 march, independence, reunion, farewell, retirement, graduation, milestone, thank you, gratitude, appreciation, welcome, gift, surprise, lights');
add('memorial', 'condolence, memorial, tribute, mourning, obituary, sympathy, shok, shaheed minar, shaheed dibos, wreath, doa, mother language day, ekushey');
add('motivation', 'quote, motivation, inspiration, courage, patience, leadership, kindness, ideas, self-help, tips, how to, productivity, life, gratitude');
add('humor', 'meme, humor, funny, fun');
add('religion', 'eid, ramadan, iftar, sehri, jummah, friday, mosque, islamic, milad, doa, religious, moon, aqiqah, puja, durga, durga puja, christmas, nikah, eid al adha, adha, eid ul fitr, chand raat, madrasa');
add('nonprofit', 'ngo, charity, volunteer, community, fundraising, blood donation, impact, awareness, health camp, kindness, society');
add('minimal', 'minimal, calm, soft, two-column, serif');
add('bold', 'bold, flash sale, mega sale, flash, countdown, geometric, modern, sale');
add('elegant', 'elegant, gold, formal, classic, monogram, wedding, gala, luxury, navy, floral');
add('retro', 'retro, vintage, polaroid, traditional, alpana, paisley, folk tales');

/** Category -> topics every template of that category belongs to (used when tags say nothing). */
const CAT: Record<string, string[]> = {
  'facebook-post': [], 'instagram-post': [], story: [], 'youtube-thumbnail': ['news'], 'youtube-banner': ['news'],
  'facebook-cover': [], 'linkedin-banner': ['business'], 'linkedin-post': ['business'], 'x-header': [], 'x-post': ['news'],
  'pinterest-pin': ['lifestyle'], 'podcast-cover': ['news', 'music'], quote: ['motivation'], meme: ['humor'], video: [],
  sale: ['marketing', 'ecommerce'], announcement: ['business', 'news'], flyer: ['marketing'], poster: ['marketing'],
  banner: ['marketing'], 'rollup-banner': ['business', 'marketing'], brochure: ['business', 'marketing'], menu: ['food'],
  'price-list': ['business', 'ecommerce'], coupon: ['marketing', 'ecommerce'], logo: ['business'], 'business-card': ['business'],
  letterhead: ['business'], invoice: ['business', 'finance'], 'email-header': ['marketing'], infographic: ['science', 'education'],
  invitation: ['celebration'], wedding: ['love', 'celebration', 'elegant'], 'greeting-card': ['celebration'], postcard: ['travel'],
  certificate: ['education'], 'event-ticket': ['music'], 'id-card': ['business', 'education'], label: ['ecommerce'],
  bookmark: ['education'], envelope: ['business'], tshirt: ['fashion'], 'gift-card': ['celebration', 'ecommerce'],
  resume: ['business'], presentation: ['business'], 'report-cover': ['business'], newsletter: ['news'], worksheet: ['education', 'kids'],
  notice: ['news'], calendar: ['lifestyle'], planner: ['lifestyle'], 'book-cover': ['education'], newspaper: ['news'],
  eid: ['religion', 'celebration'], ramadan: ['religion'], 'pohela-boishakh': ['celebration'], 'ekushey-february': ['memorial'],
  'victory-day': ['celebration', 'politics'], 'independence-day': ['celebration', 'politics'], 'durga-puja': ['religion', 'celebration'],
  'new-year': ['celebration'], christmas: ['religion', 'celebration'], valentine: ['love'], halloween: ['celebration'],
  thanksgiving: ['celebration', 'food'], birthday: ['celebration'], anniversary: ['love', 'celebration'], 'mothers-day': ['kids', 'love'],
  condolence: ['memorial'],
};

const VALID = new Set(TOPICS.map((t) => t.id));

/** Topic ids of a template: explicit `topic:` tags win; otherwise tags + category inference (max 4, deterministic order). */
export function topicsOf(m: Pick<TemplateMeta, 'tags' | 'category'>): string[] {
  const explicit = m.tags.filter((t) => t.startsWith('topic:')).map((t) => t.slice(6)).filter((t) => VALID.has(t));
  if (explicit.length) return [...new Set(explicit)];
  const score = new Map<string, number>();
  const bump = (id: string, w: number) => VALID.has(id) && score.set(id, (score.get(id) ?? 0) + w);
  for (const tag of m.tags) for (const id of TAG[tag.toLowerCase()] ?? []) bump(id, 2);
  for (const id of CAT[m.category] ?? []) bump(id, 1);
  const order = TOPICS.map((t) => t.id);
  return [...score.entries()]
    .sort((a, b) => b[1] - a[1] || order.indexOf(a[0]) - order.indexOf(b[0]))
    .slice(0, 4)
    .map(([id]) => id);
}

export const topicById = (id: string): TaxTopic | undefined => TOPICS.find((t) => t.id === id);

/** Exposed for tests. */
export const _maps = { TAG, CAT };
