/** W5-H proposals: 3-page proposals and one-pagers (A4 + US Letter). Fictional firms; prices are samples. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { mk, F_PROPOSAL } from './w5h-tags.ts';

const a4 = mk('proposal', F_PROPOSAL, 'a4', ['proposal template', 'client proposal']);
const us = mk('proposal', F_PROPOSAL, 'letter', ['proposal template', 'client proposal']);

interface D {
  brand: string; head: string; sub?: string; kicker?: string; client: string; date: string; body: string;
  items: string[]; stats?: string; steps: string; price: string; total: string; terms?: string;
  name: string; role: string; phone: string; email: string; web?: string; photo?: string; cta?: string; l?: Record<string, string>;
}
const P = (f: typeof a4, id: string, layout: string, pal: string, fonts: string, title: string, topics: string[], extra: string[], d: D): Entry => {
  const k: Copy = {
    brand: d.brand, head: d.head, ...(d.sub ? { sub: d.sub } : {}), ...(d.kicker ? { kicker: d.kicker } : {}), date: d.date, body: d.body, items: d.items,
    name: d.name, role: d.role, phone: d.phone, email: d.email, ...(d.web ? { web: d.web } : {}), ...(d.cta ? { cta: d.cta } : {}),
    labels: { client: d.client, steps: d.steps, price: d.price, total: d.total, ...(d.stats ? { stats: d.stats } : {}), ...(d.terms ? { terms: d.terms } : {}), ...(d.photo ? { photo: d.photo } : {}), ...(d.l ?? {}) },
  };
  return f(`pp5h-${id}`, layout, pal, fonts, title, topics, extra, k);
};

export const W5H_PROP: Entry[] = [
  // ======== 3-page: block cover
  P(a4, 'web-redesign', 'h5PrBlock', 'sky', 'jakarta-jakarta', 'Website Redesign Proposal', ['business', 'technology'], ['web design proposal', 'agency', 'website project', 'multi-page'], {
    brand: 'Fieldnote Digital', head: 'A faster, friendlier website for Lumen Bikes', sub: 'Redesign, rebuild and launch in fourteen weeks.', client: 'Lumen Bikes', date: 'March 2027',
    body: 'Lumen Bikes has grown fast, but the website hasn’t kept up. Pages are slow on phones, the shop is hard to browse and the repair booking form loses customers halfway.\nWe propose a full redesign built around three goals: make bikes easy to compare, make booking a repair take under a minute, and tell the Lumen story with real photography.',
    items: ['Research|Interviews with 12 riders and a review of your analytics.', 'Design|A clear visual system, key page designs and a clickable prototype.', 'Build|A fast, accessible site with an easy content editor.', 'Launch & care|Testing, training for your team and three months of support.'],
    stats: '14 wks|From kick-off to launch;2× faster|Target page speed on mobile;+25%|Goal for online repair bookings', steps: 'Discover|Weeks 1–2;Design|Weeks 3–7;Build|Weeks 8–12;Launch|Weeks 13–14', price: 'Research & strategy|$6,500;Design system & pages|$14,000;Development|$22,000;Launch & 3 months care|$4,500', total: '$47,000',
    name: 'Rachel Kim', role: 'Project Lead', phone: '+1 555 0133', email: 'hello@fieldnote.example', web: 'fieldnote.example', photo: 'workspace', l: { style: 'band' } }),
  // ======== 3-page: split cover
  P(us, 'catering', 'h5PrSplit', 'terracotta', 'dmserif-dmsans', 'Catering Proposal', ['food', 'business'], ['catering proposal', 'event catering', 'wedding catering', 'multi-page'], {
    brand: 'Olive & Thyme Catering', head: 'Seasonal menus for the Harbour Lights gala', sub: 'Dinner for 220 guests, with a local, low-waste kitchen.', client: 'Harbour Lights Festival', date: 'April 2027',
    body: 'Thank you for inviting us to cater your gala evening. We have planned a relaxed three-course dinner that celebrates local farms and the coast.\nEvery dish can be made vegetarian or gluten-free, and we will compost or donate everything we can.',
    items: ['Welcome drinks|Sparkling elderflower, local cider and two canapés per guest.', 'Three-course dinner|Sharing starters, a choice of mains and a seasonal dessert.', 'Service team|Fourteen staff, from setup to the last coffee.', 'Low-waste kitchen|Reusable serviceware and food donated to a local shelter.'],
    stats: '220|Guests served;12|Local suppliers;0|Single-use plastic', steps: 'Tasting|6 weeks before;Final menu|4 weeks before;Event day|Setup from 2 pm;Wrap-up|Next morning', price: 'Canapés & drinks reception|$3,300;Three-course dinner|$15,400;Service team & equipment|$4,800;Venue setup & clean-up|$1,200', total: '$24,700',
    name: 'Marco Bellini', role: 'Head Chef & Owner', phone: '+1 555 0172', email: 'events@oliveandthyme.example', photo: 'food', l: { style: 'rail' } }),
  // ======== 3-page: minimal cover
  P(a4, 'brand-identity', 'h5PrMinimal', 'mono', 'grotesk-plex', 'Brand Identity Proposal', ['marketing', 'business'], ['branding proposal', 'logo design', 'design studio', 'minimal', 'multi-page'], {
    brand: 'Studio Nine', head: 'A new brand identity for Fernwood Furniture', sub: 'Strategy, logo, type, colour and launch toolkit.', client: 'Fernwood Furniture', date: 'May 2027',
    body: 'Fernwood makes beautiful pieces by hand, but the brand still looks like the small workshop it was ten years ago.\nWe will build an identity that feels as calm and well-made as the furniture, and that works just as well on a showroom sign as on a phone screen.',
    items: ['Brand strategy|Workshop with your team, positioning and tone of voice.', 'Logo & mark|Two routes explored, one refined into a full logo suite.', 'Visual system|Colours, typography, photo style and patterns.', 'Launch toolkit|Templates for social, packaging, signage and the website.'],
    stats: '8 wks|Total project time;2|Creative routes;40+|Ready-to-use files', steps: 'Strategy|Weeks 1–2;Concepts|Weeks 3–4;Refine|Weeks 5–6;Toolkit|Weeks 7–8', price: 'Strategy workshop|$4,000;Logo design|$7,500;Visual system & guidelines|$6,000;Launch toolkit|$3,500', total: '$21,000',
    name: 'Hannah Cole', role: 'Creative Director', phone: '+1 555 0161', email: 'studio@nine.example', web: 'studionine.example', l: { style: 'minimal', big: 'Proposal' } }),
  // ======== 3-page: arch cover
  P(a4, 'wedding-photo', 'h5PrArch', 'blush', 'cormorant-vibes', 'Wedding Photography Proposal', ['love', 'celebration'], ['photography proposal', 'wedding photographer', 'elegant', 'multi-page'], {
    brand: 'Juniper Lane Photography', head: 'Your wedding day, beautifully told', sub: 'A full-day photography collection for Ava & Leo.', kicker: 'A proposal for', client: 'Ava Morgan & Leo Hart', date: 'June 2027',
    body: 'Thank you for sharing your plans for a June garden wedding. We would love to capture the day in a natural, relaxed way — the quiet moments as much as the big ones.\nThis proposal covers everything from an engagement shoot to your finished album.',
    items: ['Engagement session|A relaxed one-hour shoot at a place you love.', 'Full-day coverage|From getting ready to the first dance, two photographers.', 'Online gallery|500+ edited photos to download and share.', 'Heirloom album|A 30-page linen album, designed with you.'],
    stats: '10 hrs|Wedding-day coverage;2|Photographers;6 wks|Gallery delivery', steps: 'Book|Deposit & contract;Engagement|Spring session;Wedding|14 June;Album|August', price: 'Engagement session|$450;Full-day coverage|$3,200;Online gallery|Included;Linen album|$650', total: '$4,300',
    name: 'Juniper Lane', role: 'Photographer', phone: '+1 555 0178', email: 'hello@juniperlane.example', photo: 'wedding', l: { style: 'card' } }),
  // ======== 3-page: geometric cover
  P(us, 'marketing-plan', 'h5PrGeo', 'coral', 'poppins-dmsans', 'Marketing Proposal', ['marketing'], ['marketing proposal', 'digital marketing', 'campaign proposal', 'bold', 'multi-page'], {
    brand: 'Brightside Marketing', head: 'Twelve months of growth for Crumb & Co.', sub: 'Social, email and local partnerships for a neighbourhood bakery.', client: 'Crumb & Co. Bakery', date: 'February 2027',
    body: 'Crumb & Co. already has loyal morning regulars. Our plan helps more people find you — and gives them a reason to come back after lunch, too.\nWe will focus on what bakeries do best: mouth-watering photos, simple offers and real community moments.',
    items: ['Social media|Three posts and daily stories a week, with a monthly photo shoot.', 'Email club|A weekly “fresh from the oven” email with loyalty rewards.', 'Local partners|Office catering and pop-ups at weekend markets.', 'Reporting|A simple monthly report with clear next steps.'],
    stats: '+30%|Target afternoon sales;5k|Email subscribers goal;12|Market pop-ups', steps: 'Set up|Month 1;Grow|Months 2–6;Partner|Months 4–9;Review|Month 12', price: 'Setup & photo shoot|$2,400;Social media (monthly)|$1,500;Email club (monthly)|$600;Market pop-ups|$1,800', total: '$2,100 / month',
    name: 'Ben Adler', role: 'Account Director', phone: '+1 555 0145', email: 'team@brightside.example', l: { style: 'band' } }),
  // ======== 3-page: band cover
  P(a4, 'solar', 'h5PrBand', 'forest', 'poppins-dmsans', 'Solar Installation Proposal', ['nature', 'real-estate'], ['solar proposal', 'renewable energy', 'home improvement', 'quote', 'multi-page'], {
    brand: 'Brightspark Energy', head: 'Rooftop solar for the Hillcrest community hall', sub: 'Lower bills and cleaner power from next spring.', client: 'Hillcrest Community Trust', date: 'January 2027',
    body: 'Your hall has a large, south-facing roof that is perfect for solar. We propose a 24-panel system with a battery so evening events can run on sunshine collected during the day.\nThe system should pay for itself in around eight years and comes with a 25-year panel warranty.',
    items: ['Site survey|Roof check, shading study and a full energy review.', 'Panels & battery|24 high-efficiency panels and a 10 kWh battery.', 'Installation|Scaffolding, wiring and safe fitting in three days.', 'Monitoring|An app that shows what you make and save.'],
    stats: '9.6 kW|System size;~8 yrs|Expected payback;25 yrs|Panel warranty', steps: 'Survey|Week 1;Permits|Weeks 2–5;Install|Week 6;Switch on|Week 7', price: 'Survey & design|$600;Panels & inverter|$11,200;Battery|$5,400;Installation & scaffolding|$3,100', total: '$20,300',
    name: 'Ryan Doyle', role: 'Project Engineer', phone: '+1 555 0184', email: 'quotes@brightspark.example', photo: 'nature', l: { style: 'minimal', mark: '2' }, terms: 'Prices include installation and certification. A 20% deposit confirms your installation date; the balance is due on switch-on. Sample figures for illustration.' }),
  // ======== one-pagers
  P(a4, 'one-cols-consult', 'h5OneColumns', 'slate', 'jakarta-jakarta', 'Consulting One-Page Proposal', ['business'], ['one page proposal', 'consulting', 'business proposal', 'single page'], {
    brand: 'Clearwater Partners', head: 'Cutting delivery delays at Fernway Goods', sub: 'A six-week operations review.', client: 'Fernway Goods', date: 'March 2027',
    body: 'Late deliveries rose to 9% last quarter. We will find the root causes in your warehouse, routes and suppliers, and agree a practical plan your team can run without us.',
    items: ['Diagnose|Two weeks on site with pickers, drivers and planners, plus a data review.', 'Design|Test three quick fixes and design a new routing and picking plan.', 'Deliver|Train team leads, set up a simple dashboard and hand over.'],
    steps: '', price: 'Diagnose (2 weeks)|$9,000;Design (2 weeks)|$8,000;Deliver (2 weeks)|$7,000', total: '$24,000', cta: 'Reply to approve and we can start on 1 April.',
    name: 'Michael Grey', role: 'Partner', phone: '+1 555 0105', email: 'mgrey@clearwater.example', web: 'clearwater.example', l: { mark: '4' } }),
  P(us, 'one-side-fitness', 'h5OneSidebar', 'lime', 'grotesk-plex', 'Corporate Wellness Proposal', ['fitness', 'health', 'business'], ['wellness program', 'one page proposal', 'corporate wellness', 'single page'], {
    brand: 'Pulse Fitness', head: 'A healthier team in 12 weeks', sub: 'On-site classes and coaching for Northwind staff.', client: 'Northwind Logistics', date: 'May 2027',
    body: 'Warehouse and office teams work long shifts. Our programme brings short, friendly sessions to your site, so getting active fits around work rather than after it.',
    items: ['Kick-off health check|Optional, private check-ins for every staff member.', 'Weekly classes|Two 30-minute sessions on site: stretch, strength and balance.', 'Coaching app|Daily tips and team challenges.', 'Results review|Anonymous survey and summary at week 12.'],
    stats: '12 wks|Programme length;24|On-site classes;150|Staff included', steps: '', price: 'Health checks|$1,800;On-site classes|$5,760;App licences|$1,200', total: '$8,760',
    name: 'Jake Morrison', role: 'Corporate Programmes', phone: '+1 555 0182', email: 'teams@pulse.example' }),
  P(a4, 'one-hero-travel', 'h5OneHero', 'ocean', 'poppins-dmsans', 'Team Retreat Proposal', ['travel', 'business'], ['retreat proposal', 'travel proposal', 'company offsite', 'single page'], {
    brand: 'Wayfarer Trips', head: 'A three-day coastal retreat for Studio Nine', client: 'Studio Nine', date: 'August 2027',
    body: 'Two nights in a seaside lodge with space to think, work and reconnect. Mornings for strategy sessions, afternoons for kayaking and cliff walks, evenings around a long table.',
    items: ['Lodge stay|Private rooms for 18 guests', 'Workshop space|Sea-view room, screens and supplies', 'Activities|Guided kayaking and a cliff walk', 'Food|All meals, with a beach barbecue', 'Travel|Coach from the studio and back'],
    steps: '', price: 'Lodge (2 nights)|$7,600;Meals & drinks|$3,400;Activities|$1,500;Coach travel|$900', total: '$13,400',
    name: 'Nadia Shore', role: 'Retreat Planner', phone: '+1 555 0168', email: 'retreats@wayfarer.example', photo: 'beach' }),
  P(us, 'one-grid-app', 'h5OneGrid', 'lavender', 'poppins-dmsans', 'App Development Proposal', ['technology'], ['app proposal', 'software proposal', 'mvp', 'single page'], {
    brand: 'Copperline Apps', head: 'Building the first version of Tidy', client: 'Tidy Inc.', date: 'September 2027',
    body: '', items: ['Discovery|Workshops to agree the core features and who they’re for.', 'Design|Wireframes, a clickable prototype and testing with five families.', 'Build|iOS and Android apps from one codebase, plus a simple admin.', 'Launch|App store setup, analytics and two weeks of fixes.'],
    steps: 'Discover|2 wks;Design|4 wks;Build|8 wks;Launch|2 wks', price: 'Discovery|$5,000;Design|$12,000;Build|$38,000;Launch support|$4,000', total: '$59,000',
    name: 'Leo Brandt', role: 'Technical Lead', phone: '+1 555 0167', email: 'build@copperline.example' }),
  P(a4, 'one-quote-print', 'h5OneQuote', 'paper', 'grotesk-plex', 'Project Quote One-Pager', ['business'], ['quote', 'estimate', 'price quote', 'single page'], {
    brand: 'Ink & Ledger Print Co.', head: 'Festival print package', client: 'Harbour Lights Festival', date: '12 April 2027',
    body: 'Printing and delivery of posters, programmes and wristbands for the June festival. Prices include proofs and delivery to the quay office.',
    items: [], steps: '', price: 'A2 posters, matt|200|$2.40|$480;A5 programmes, 24 pages|3,000|$1.10|$3,300;Event wristbands|14,000|$0.12|$1,680;Delivery & setup|1|$150|$150', total: '$6,288',
    name: 'Ivy Chen', role: 'Account Manager', phone: '+1 555 0136', email: 'print@inkledger.example', web: 'inkledger.example',
    l: { totals: 'Subtotal|$5,610;Sales tax 12%|$678', clientAddr: 'Quay House, Bayport BP1 2QH', terms: '50% deposit on approval, balance on delivery. Artwork deadline: 10 May. Prices are samples for this template.' } }),
  // ---- block covers
  P(a4, 'event-sponsor', 'h5PrBlock', 'dusk', 'poppins-dmsans', 'Event Sponsorship Proposal', ['music', 'marketing'], ['sponsorship proposal', 'event sponsor', 'festival', 'multi-page'], {
    brand: 'Harbour Lights Festival', head: 'Become a headline partner in 2027', sub: 'Three days of music and food on the quay, 14,000 guests.', client: 'Northwind Logistics', date: 'January 2027',
    body: 'Harbour Lights brings the whole town to the waterfront each June. As headline partner, your brand will sit at the heart of the weekend — on stage, on site and online.\nWe will also create a staff day out so your team can enjoy the festival together.',
    items: ['Main stage naming|“The Northwind Stage” on all signs, tickets and maps.', 'Digital reach|Logo on the website, app and six sponsored posts.', 'Hospitality|40 VIP passes and a private riverside lounge.', 'Community day|A free family session your staff help to host.'],
    stats: '14k|Festival guests;60k|Social followers;3|Days on the quay', steps: 'Agree|February;Design|March–April;Promote|May;Festival|June 12–14', price: 'Main stage naming|$18,000;Digital package|$4,000;Hospitality lounge|$6,000;Community day|$2,000', total: '$30,000',
    name: 'Owen Price', role: 'Partnerships Lead', phone: '+1 555 0186', email: 'partners@harbourlights.example', photo: 'festival', l: { style: 'card' } }),
  P(us, 'landscape', 'h5PrBlock', 'forest', 'dmserif-dmsans', 'Landscaping Proposal', ['nature', 'real-estate'], ['landscaping proposal', 'garden design', 'contractor', 'multi-page'], {
    brand: 'Fern & Stone Gardens', head: 'A calm courtyard garden for Maple Court', sub: 'Design, planting and paving for the residents’ shared garden.', client: 'Maple Court Residents’ Association', date: 'March 2027',
    body: 'The courtyard is a sunny space that is hardly used. We will turn it into a garden residents want to sit in: shaded seating, pollinator planting and easy-care paths.\nWe chose tough, water-wise plants so the garden looks good with very little upkeep.',
    items: ['Design|A planting plan and 3D sketch, agreed with residents.', 'Groundwork|Clear, level and lay permeable stone paths.', 'Planting|Two small trees, 300 perennials and bulbs.', 'Seating & care|Benches, a pergola and a first-year care plan.'],
    stats: '220 m²|Garden area;300+|New plants;1 hr/wk|Upkeep needed', steps: 'Design|2 weeks;Groundwork|3 weeks;Planting|2 weeks;Handover|1 day', price: 'Garden design|$1,800;Groundwork & paving|$9,600;Plants & trees|$4,200;Benches & pergola|$3,400', total: '$19,000',
    name: 'Tom Ashby', role: 'Garden Designer', phone: '+1 555 0121', email: 'hello@fernandstone.example', photo: 'plants', l: { style: 'rail', mark: '1' } }),
  P(a4, 'training', 'h5PrBlock', 'royal', 'jakarta-jakarta', 'Training Program Proposal', ['education', 'business'], ['training proposal', 'staff training', 'workshop', 'multi-page'], {
    brand: 'Lighthouse Learning', head: 'Leadership training for new managers', sub: 'A six-month programme for 16 first-time team leads.', client: 'Merrow Group', date: 'April 2027',
    body: 'New managers are often promoted for being great at their job, then left to work out leadership alone. Our programme gives them the tools, the practice and a peer group for support.\nSessions are short, practical and built around real situations from your teams.',
    items: ['Kick-off day|Strengths, styles and goals for every participant.', 'Monthly workshops|Feedback, delegation, difficult talks and wellbeing.', 'Coaching|Three one-to-one sessions for each manager.', 'Showcase|Participants share a team project with senior leaders.'],
    stats: '16|New managers;6|Monthly workshops;48|Coaching sessions', steps: 'Kick-off|May;Workshops|June–Oct;Coaching|Ongoing;Showcase|November', price: 'Kick-off day|$4,800;Six workshops|$14,400;One-to-one coaching|$9,600;Materials & showcase|$1,200', total: '$30,000',
    name: 'Grace Owen', role: 'Lead Facilitator', phone: '+1 555 0123', email: 'learn@lighthouse.example', photo: 'workspace', l: { style: 'minimal' } }),
  P(us, 'interior', 'h5PrBlock', 'terracotta', 'playfair-lato', 'Interior Design Proposal', ['real-estate', 'lifestyle'], ['interior design proposal', 'home renovation', 'designer', 'multi-page'], {
    brand: 'Atelier Rowan Interiors', head: 'A warm, light-filled living space', sub: 'Living room and kitchen refresh for the Patel family home.', client: 'Sam & Priya Patel', date: 'May 2027',
    body: 'You asked for a home that feels calm, welcoming and easy to live in with two young children. We propose soft earthy colours, durable natural materials and clever storage.\nWe will manage every trade so you only need to make the fun decisions.',
    items: ['Concept|Mood board, colour palette and layout options.', 'Design pack|Detailed drawings, lighting plan and shopping list.', 'Project management|We book and oversee every trade.', 'Styling day|Art, cushions and finishing touches on install day.'],
    stats: '2|Rooms;10 wks|Start to finish;1|Point of contact', steps: 'Concept|Weeks 1–2;Design|Weeks 3–5;Build|Weeks 6–9;Styling|Week 10', price: 'Concept & design|$4,500;Project management|$3,000;Styling day|$900;Furniture budget (est.)|$12,000', total: '$20,400',
    name: 'Rowan Hale', role: 'Interior Designer', phone: '+1 555 0151', email: 'studio@atelierrowan.example', photo: 'interior', l: { style: 'card', mark: '3' } }),
  // ---- split covers
  P(a4, 'grant', 'h5PrSplit', 'mint', 'jakarta-jakarta', 'Grant Proposal', ['nonprofit', 'nature'], ['grant proposal', 'funding application', 'charity', 'multi-page'], {
    brand: 'Green Streets Trust', head: 'Planting 1,000 street trees in Riverton', sub: 'A funding proposal to the Riverbank Community Fund.', client: 'Riverbank Community Fund', date: 'February 2027',
    body: 'Some Riverton streets have almost no shade, and summers are getting hotter. With your support we will plant 1,000 trees where they are needed most, chosen and cared for with residents.\nEvery tree has a named “tree friend” who helps water it for its first two summers.',
    items: ['Street survey|Map heat spots with residents and the council.', 'Planting days|Twelve community planting days across six wards.', 'Tree friends|Train 300 volunteers to water and report.', 'Impact report|Count, photograph and share results each year.'],
    stats: '1,000|Trees planted;6|Neighbourhoods;300|Volunteer tree friends', steps: 'Survey|Spring;Plant|Autumn;Care|Two summers;Report|Each year', price: 'Trees & stakes|$38,000;Planting days|$12,000;Volunteer training|$6,000;Monitoring & report|$4,000', total: '$60,000',
    name: 'Laura Mendez', role: 'Fundraising Manager', phone: '+1 555 0124', email: 'grants@greenstreets.example', photo: 'nature', l: { style: 'band', totalLbl: 'Total request' } }),
  P(us, 'video', 'h5PrSplit', 'midnight', 'grotesk-plex', 'Video Production Proposal', ['marketing', 'technology'], ['video proposal', 'production company', 'brand film', 'multi-page'], {
    brand: 'Reel North Films', head: 'A brand film for Kiteworks', sub: 'One hero film and six short social cut-downs.', client: 'Kiteworks', date: 'March 2027',
    body: 'Kiteworks is about the joy of being outside. We will capture that in a two-minute film shot over one bright, windy day on the coast, with real families flying your kites.\nThe film will be edited into short clips ready for every social channel.',
    items: ['Pre-production|Script, storyboard, casting and location scouting.', 'Shoot day|Crew of five, drone shots and natural sound.', 'Edit & grade|Music licensing, colour grade and two rounds of changes.', 'Cut-downs|Six 15–30 second clips in vertical and square formats.'],
    stats: '2 min|Hero film;6|Social clips;1 day|Coastal shoot', steps: 'Plan|Weeks 1–2;Shoot|Week 3;Edit|Weeks 4–5;Deliver|Week 6', price: 'Pre-production|$3,500;Shoot day & crew|$9,000;Edit, grade & music|$5,500;Social cut-downs|$2,000', total: '$20,000',
    name: 'Mila Novak', role: 'Producer', phone: '+1 555 0175', email: 'hello@reelnorth.example', photo: 'beach', l: { style: 'minimal' } }),
  P(a4, 'cleaning', 'h5PrSplit', 'sky', 'poppins-dmsans', 'Cleaning Services Proposal', ['business'], ['cleaning proposal', 'commercial cleaning', 'office cleaning', 'multi-page'], {
    brand: 'Sparkle & Co. Cleaning', head: 'Office cleaning for Greenway Architects', sub: 'Evening cleaning five days a week, with eco-friendly products.', client: 'Greenway Architects', date: 'June 2027',
    body: 'A clean studio helps your team focus and impresses clients. Our trained, vetted team will clean after hours so your work is never disturbed.\nWe use refillable, plant-based products and recycle everything we can.',
    items: ['Daily clean|Desks, kitchen, bathrooms, bins and floors.', 'Weekly deep clean|Glass, skirting, appliances and meeting rooms.', 'Monthly extras|Carpet spot cleaning and high-level dusting.', 'Quality checks|Monthly walk-round and a simple feedback form.'],
    stats: '5×|Cleans a week;100%|Vetted staff;Eco|Refillable products', steps: 'Walk-round|Week 1;Trial|Weeks 2–3;Start|Week 4;Review|Monthly', price: 'Daily evening clean|$1,900 / month;Weekly deep clean|$480 / month;Monthly extras|$220 / month;Supplies|Included', total: '$2,600 / month',
    name: 'Rosa Bell', role: 'Operations Manager', phone: '+1 555 0177', email: 'quotes@sparkle.example', photo: 'interior', l: { style: 'rail', mark: '4' } }),
  P(us, 'research-study', 'h5PrSplit', 'ivory', 'cinzel-garamond', 'Research Project Proposal', ['science', 'education'], ['research proposal', 'academic proposal', 'study plan', 'multi-page'], {
    brand: 'Northgate University', head: 'Urban pollinators and small green spaces', sub: 'A two-year field study proposal.', kicker: 'Research proposal', client: 'Riverton City Council', date: 'September 2027',
    body: 'Cities are losing wild bees and butterflies, yet small green spaces may help them more than we think. This study will measure which rooftops, verges and pocket parks support the most pollinators.\nResults will guide planting choices across Riverton’s parks programme.',
    items: ['Site selection|30 sites across rooftops, verges and parks.', 'Fieldwork|Fortnightly counts from April to September.', 'Analysis|Plant and habitat data linked to visitor counts.', 'Sharing|Public report, planting guide and a community talk.'],
    stats: '30|Study sites;2 yrs|Field seasons;12|Student researchers', steps: 'Setup|Winter;Season 1|Apr–Sep;Season 2|Apr–Sep;Report|Winter', price: 'Research staff|$42,000;Field equipment|$6,500;Student stipends|$9,000;Publication & outreach|$2,500', total: '$60,000',
    name: 'Dr. Alan Pryce', role: 'Principal Investigator', phone: '+1 555 0112', email: 'a.pryce@northgate.example', photo: 'flowers', l: { style: 'minimal' } }),
  // ---- minimal covers
  P(us, 'it-services', 'h5PrMinimal', 'slate', 'grotesk-plex', 'IT Services Proposal', ['technology', 'business'], ['it proposal', 'managed services', 'tech support', 'multi-page'], {
    brand: 'Helpwise IT', head: 'Managed IT support for Riverside Family Clinic', sub: 'Secure, reliable systems so staff can focus on patients.', client: 'Riverside Family Clinic', date: 'February 2027',
    body: 'Your team told us that slow computers and login problems cost them time every day. We will take care of devices, backups and security, with a friendly help desk staff can call any time.\nWe know healthcare, so privacy and uptime come first.',
    items: ['Help desk|Phone, chat and email support, 7 am to 8 pm.', 'Device care|Updates, antivirus and repairs for 30 devices.', 'Backups & security|Daily backups, multi-factor login and staff training.', 'Quarterly review|A clear report and plan for the next quarter.'],
    stats: '15 min|Response target;30|Devices covered;99.9%|Uptime goal', steps: 'Audit|Week 1;Fix|Weeks 2–3;Train|Week 4;Support|Ongoing', price: 'Onboarding & audit|$1,500;Help desk (monthly)|$1,200;Security & backups (monthly)|$450;Quarterly review|Included', total: '$1,650 / month',
    name: 'Ethan Brooks', role: 'IT Support Lead', phone: '+1 555 0166', email: 'support@helpwise.example', web: 'helpwise.example', l: { style: 'band', big: 'Proposal' } }),
  P(a4, 'content', 'h5PrMinimal', 'paper', 'dmserif-dmsans', 'Content Writing Proposal', ['marketing'], ['copywriting proposal', 'content proposal', 'freelance writer', 'multi-page'], {
    brand: 'Isabel Torres Writing', head: 'A blog that brings in customers', sub: 'Twelve in-depth articles for Oakhaus Home.', client: 'Oakhaus Home', date: 'March 2027',
    body: 'People research furniture for weeks before they buy. Helpful, well-written guides can meet them at every step — and point them back to Oakhaus.\nEach article will be researched, written in your voice and planned around what your customers are already searching for.',
    items: ['Topic plan|Twelve topics based on search and customer questions.', 'Articles|1,500-word guides with photos and clear calls to action.', 'Editing|Two rounds of edits on every piece.', 'Results|Monthly traffic and enquiry report.'],
    stats: '12|Articles;1,500|Words each;3 mo|Project length', steps: 'Plan|Week 1;Write|Weeks 2–10;Edit|Ongoing;Report|Monthly', price: 'Topic plan & keyword research|$800;Twelve articles|$6,000;Image sourcing|$400;Reporting|$300', total: '$7,500',
    name: 'Isabel Torres', role: 'Content Writer', phone: '+1 555 0161', email: 'isabel@torres.example', l: { style: 'minimal', big: 'Content' } }),
  P(us, 'accounting', 'h5PrMinimal', 'stone', 'jakarta-jakarta', 'Accounting Services Proposal', ['finance', 'business'], ['accounting proposal', 'bookkeeping', 'financial services', 'multi-page'], {
    brand: 'Hartwell & Rowe', head: 'Bookkeeping and tax support for Little Fern Café', sub: 'Monthly books, payroll and year-end accounts.', client: 'Little Fern Café', date: 'January 2027',
    body: 'Running a café leaves little time for paperwork. We will keep your books up to date, run payroll for your team and prepare your year-end accounts and tax return.\nYou will get a short monthly summary showing exactly how the business is doing.',
    items: ['Monthly bookkeeping|Bank feeds, receipts and supplier bills reconciled.', 'Payroll|Pay slips and filings for up to ten staff.', 'Year-end|Accounts and tax return, filed on time.', 'Monthly check-in|A 20-minute call to review the numbers.'],
    stats: '10|Staff on payroll;12|Monthly reports;1|Year-end filing', steps: 'Set up|Month 1;Books|Monthly;Payroll|Monthly;Year-end|Month 12', price: 'Setup & software|$350;Bookkeeping (monthly)|$420;Payroll (monthly)|$120;Year-end accounts|$1,400', total: '$540 / month',
    name: 'Henry Castell', role: 'Partner', phone: '+1 555 0150', email: 'hello@hartwellrowe.example', l: { style: 'card', big: 'Proposal' } }),
  P(a4, 'seo', 'h5PrMinimal', 'lime', 'grotesk-plex', 'SEO Proposal', ['marketing', 'technology'], ['seo proposal', 'search engine optimization', 'digital marketing', 'multi-page'], {
    brand: 'Rankwise', head: 'Getting Velvet Hair Studio found on search', sub: 'Six months of local SEO and review growth.', client: 'Velvet Hair Studio', date: 'April 2027',
    body: 'Most new salon clients search “hair salon near me”. Right now, Velvet appears on page two. We will fix the technical basics, strengthen your local listing and grow honest reviews.\nOur goal: top three for your key local searches within six months.',
    items: ['Technical fixes|Speed, mobile layout and structured data.', 'Local listing|Profile, photos, services and weekly posts.', 'Content|Six service pages and a bridal hair guide.', 'Reviews|A simple system to ask happy clients for reviews.'],
    stats: 'Top 3|Local search goal;+60|New reviews target;6 mo|Programme', steps: 'Audit|Month 1;Fix|Months 1–2;Grow|Months 3–6;Report|Monthly', price: 'Audit & fixes|$1,600;Local listing (monthly)|$350;Content pages|$1,800;Reviews system|$400', total: '$6,900',
    name: 'Tariq Hussain', role: 'SEO Lead', phone: '+1 555 0174', email: 'grow@rankwise.example', l: { style: 'rail', big: 'SEO plan' } }),
  // ---- arch covers
  P(us, 'wedding-plan', 'h5PrArch', 'ivory', 'cormorant-vibes', 'Wedding Planning Proposal', ['love', 'celebration'], ['wedding planner', 'event proposal', 'elegant', 'multi-page'], {
    brand: 'Ever After Events', head: 'Planning your orchard wedding', sub: 'Full planning and on-the-day coordination.', kicker: 'A proposal for', client: 'Mia Chen & James Ward', date: 'February 2027',
    body: 'Thank you for telling us about your dream: a relaxed orchard wedding with long tables, fairy lights and all your favourite people.\nWe will take care of suppliers, timelines and every tiny detail, so you can enjoy the year ahead.',
    items: ['Planning|Budget, guest list tools and a planning timeline.', 'Suppliers|Shortlists and bookings for venue, food, flowers and music.', 'Design|Styling, signage and table plan.', 'On the day|Two coordinators from setup to send-off.'],
    stats: '12 mo|Planning support;120|Guests;2|Day coordinators', steps: 'Plan|Months 1–3;Book|Months 3–6;Design|Months 6–10;Celebrate|The big day', price: 'Full planning|$3,800;Design & styling|$1,600;On-the-day team|$1,400;Rehearsal|$300', total: '$7,100',
    name: 'Clara Bloom', role: 'Lead Planner', phone: '+1 555 0176', email: 'hello@everafter.example', photo: 'wedding', l: { style: 'card' } }),
  P(a4, 'spa', 'h5PrArch', 'blush', 'playfair-lato', 'Spa Partnership Proposal', ['beauty', 'health'], ['spa proposal', 'wellness partnership', 'hotel spa', 'multi-page'], {
    brand: 'Stillwater Spa', head: 'A wellness partnership with The Linden Hotel', sub: 'Treatments, rituals and packages for hotel guests.', kicker: 'A proposal for', client: 'The Linden Hotel', date: 'May 2027',
    body: 'Your guests come to slow down. We propose running your spa as a calm, premium space with treatments designed around rest and natural ingredients.\nWe will train staff, design the menu and share revenue fairly.',
    items: ['Treatment menu|Twelve signature treatments and two couples’ rituals.', 'Staffing|Four qualified therapists and a spa host.', 'Guest packages|Stay & spa offers for weekends and holidays.', 'Retail|A small shelf of our natural skincare.'],
    stats: '12|Signature treatments;4|Therapists;7 days|Open every week', steps: 'Design|Month 1;Hire|Month 2;Soft open|Month 3;Launch|Month 4', price: 'Menu & brand design|$3,000;Staff training|$4,500;Fit-out & products|$8,500;Launch event|$1,500', total: '$17,500',
    name: 'Amara Lowe', role: 'Spa Director', phone: '+1 555 0157', email: 'partners@stillwater.example', photo: 'beauty', l: { style: 'minimal' } }),
  P(us, 'florist', 'h5PrArch', 'lavender', 'dmserif-dmsans', 'Event Florals Proposal', ['celebration', 'nature'], ['florist proposal', 'wedding flowers', 'event flowers', 'multi-page'], {
    brand: 'Wild Bloom Florals', head: 'Flowers for a garden gala', sub: 'Seasonal arrangements for 30 tables and a floral arch.', kicker: 'A proposal for', client: 'Hillcrest Arts Society', date: 'June 2027',
    body: 'We will fill your gala with loose, garden-style flowers grown on local farms: sweet peas, roses, cosmos and soft greenery.\nAfter the event, we will turn the arrangements into posies for a local care home.',
    items: ['Floral arch|A full arch for the entrance and photos.', 'Table flowers|30 low centrepieces in vintage vessels.', 'Stage & bar|Two large urns and bar garlands.', 'After-event posies|Flowers re-made and donated.'],
    stats: '30|Table designs;90%|Locally grown;0|Floral foam used', steps: 'Consult|8 weeks before;Proposal|6 weeks before;Design|Event week;Install|Event day', price: 'Floral arch|$1,800;Table centrepieces|$2,400;Stage & bar|$900;Setup & removal|$500', total: '$5,600',
    name: 'Ivy Rose', role: 'Florist', phone: '+1 555 0159', email: 'hello@wildbloom.example', photo: 'flowers', l: { style: 'card' } }),
  P(a4, 'gallery', 'h5PrArch', 'stone', 'cinzel-garamond', 'Art Exhibition Proposal', ['music', 'lifestyle'], ['exhibition proposal', 'art gallery', 'artist proposal', 'multi-page'], {
    brand: 'Mara Quinn Studio', head: 'Tides — an exhibition of coastal paintings', sub: 'A six-week show for the Harbour Gallery.', kicker: 'Exhibition proposal', client: 'Harbour Gallery', date: 'August 2027',
    body: 'Tides is a series of 24 large paintings made on the coast over one year, each one painted at a different high tide.\nThe show would include a talk, a family workshop and a small printed catalogue.',
    items: ['Artworks|24 paintings plus 12 small studies.', 'Hanging plan|Layout, labels and lighting notes.', 'Events|Opening night, artist talk and family workshop.', 'Catalogue|A 40-page catalogue with essays.'],
    stats: '24|Paintings;6 wks|Exhibition;3|Public events', steps: 'Plan|Spring;Install|Early Sept;Exhibit|Sept–Oct;Close|Late Oct', price: 'Transport & insurance|$2,200;Framing|$3,600;Events|$1,200;Catalogue printing|$2,000', total: '$9,000',
    name: 'Mara Quinn', role: 'Artist', phone: '+1 555 0111', email: 'studio@maraquinn.example', photo: 'beach', l: { style: 'minimal' } }),
  // ---- geometric covers
  P(a4, 'app-dev', 'h5PrGeo', 'lavender', 'poppins-dmsans', 'Mobile App Proposal', ['technology'], ['app development proposal', 'software proposal', 'startup', 'multi-page'], {
    brand: 'Copperline Apps', head: 'A booking app for Pulse Fitness', sub: 'Class booking, memberships and progress in one app.', client: 'Pulse Fitness', date: 'March 2027',
    body: 'Members currently book classes by phone or a slow web form. A simple app will let them book in seconds, join waiting lists and track progress.\nWe will design with your members from day one.',
    items: ['Discovery|Workshops with staff and five members.', 'Design|Wireframes, visual design and a tested prototype.', 'Build|iOS and Android apps connected to your booking system.', 'Launch|Store listings, staff training and support.'],
    stats: '16 wks|To launch;2|Platforms;1,800|Members ready', steps: 'Discover|2 weeks;Design|4 weeks;Build|8 weeks;Launch|2 weeks', price: 'Discovery|$5,000;Design|$12,000;Development|$36,000;Launch support|$3,000', total: '$56,000',
    name: 'Leo Brandt', role: 'Technical Lead', phone: '+1 555 0167', email: 'build@copperline.example', l: { style: 'card', mark: '0' } }),
  P(us, 'social-media', 'h5PrGeo', 'candy', 'fredoka-nunito', 'Social Media Management Proposal', ['marketing'], ['social media proposal', 'content plan', 'agency', 'multi-page'], {
    brand: 'Pop Social', head: 'A scroll-stopping year for Glow Theory', sub: 'Content, community and creators for a skincare brand.', client: 'Glow Theory', date: 'January 2027',
    body: 'Glow Theory has great products and a loyal fan base. We will turn that love into a lively community with tutorials, honest reviews and playful series.\nEvery month you will see what worked and what we will try next.',
    items: ['Content|Four reels, six posts and daily stories a week.', 'Community|Replies within the hour, plus a monthly live Q&A.', 'Creators|Two creator collaborations each month.', 'Reporting|Monthly results and a creative plan for the next month.'],
    stats: '+80%|Engagement goal;24|Creator collabs;12|Monthly reports', steps: 'Audit|Month 1;Launch|Month 2;Grow|Months 3–11;Review|Month 12', price: 'Content production|$3,200 / month;Community management|$900 / month;Creator fees|$1,200 / month;Reporting|Included', total: '$5,300 / month',
    name: 'Zoe Patel', role: 'Social Lead', phone: '+1 555 0181', email: 'hi@popsocial.example', l: { style: 'band', mark: '2' } }),
  P(a4, 'school-trip', 'h5PrGeo', 'sunshine', 'montserrat-opensans', 'School Trip Proposal', ['education', 'kids', 'travel'], ['school trip', 'field trip proposal', 'education', 'multi-page'], {
    brand: 'Explorer Trips', head: 'A science trip to the Coastal Discovery Centre', sub: 'Two days of hands-on learning for Year 6.', client: 'Maple Grove Academy', date: 'February 2027',
    body: 'Pupils will explore rock pools, test water quality and meet marine scientists. Every activity links to the science curriculum and is fully risk-assessed.\nWe handle coaches, meals, rooms and safety, so teachers can focus on learning.',
    items: ['Rock pool safari|Guided beach session with field guides.', 'Lab workshop|Water testing and microscopes.', 'Evening activity|Night walk and stargazing.', 'Safety & care|Qualified first-aiders and 1:8 staff ratio.'],
    stats: '60|Pupils;2 days|Residential;1:8|Staff ratio', steps: 'Book|February;Parent info|March;Trip|May 14–15;Follow-up|May', price: 'Accommodation & meals|$5,400;Activities & guides|$2,700;Coach travel|$1,500;Insurance|$300', total: '$9,900',
    name: 'Nadia Shore', role: 'Trips Coordinator', phone: '+1 555 0168', email: 'schools@explorer.example', l: { style: 'minimal', mark: '1' } }),
  P(us, 'construction', 'h5PrGeo', 'slate', 'oswald-sourcesans', 'Construction Proposal', ['real-estate', 'business'], ['construction proposal', 'renovation', 'contractor bid', 'multi-page'], {
    brand: 'Keystone Builders', head: 'Kitchen extension for 14 Orchard Lane', sub: 'Single-storey rear extension with roof lights.', client: 'The Ward Family', date: 'April 2027',
    body: 'We propose a 24 m² rear extension to create an open kitchen and dining space, with bi-fold doors to the garden and two large roof lights.\nOur team will keep the site tidy and safe, and you will have one project manager from start to finish.',
    items: ['Groundwork|Foundations, drainage and slab.', 'Structure|Walls, steel beam and insulated roof.', 'Openings|Bi-fold doors and two roof lights.', 'Finishes|Plastering, electrics, heating and flooring.'],
    stats: '24 m²|New space;12 wks|Build time;10 yr|Structural guarantee', steps: 'Permits|Weeks 1–4;Groundwork|Weeks 5–7;Build|Weeks 8–14;Finish|Weeks 15–16', price: 'Groundwork & foundations|$14,000;Structure & roof|$26,000;Doors & roof lights|$11,000;Finishes|$15,000', total: '$66,000',
    name: 'Owen Marsh', role: 'Project Manager', phone: '+1 555 0158', email: 'build@keystone.example', l: { style: 'rail', mark: '3' } }),
  // ---- band covers
  P(us, 'real-estate', 'h5PrBand', 'ocean', 'jakarta-jakarta', 'Real Estate Listing Proposal', ['real-estate'], ['listing proposal', 'realtor', 'home selling', 'multi-page'], {
    brand: 'Keystone Homes', head: 'Selling 22 Birch Avenue', sub: 'Our plan to find the right buyer at the best price.', client: 'Ellen & Mark Ford', date: 'March 2027',
    body: 'Your home has light, space and a beautiful garden — exactly what young families in Riverton are looking for. We will show it at its best and reach serious buyers quickly.\nYou will get a clear update every week until the keys are handed over.',
    items: ['Pricing|A detailed market review of nearby sales.', 'Presentation|Professional photos, floor plan and video tour.', 'Marketing|Online listings, social ads and our buyer list.', 'Viewings & offers|Accompanied viewings and expert negotiation.'],
    stats: '21 days|Our average time to offer;98%|Of asking price, on average;4.9★|Client rating', steps: 'Prepare|Week 1;Launch|Week 2;Viewings|Weeks 2–4;Sale|Weeks 4–10', price: 'Photography & video|Included;Online listings|Included;Social media ads|Included;Agency fee|1.5% of sale price', total: '1.5% + tax',
    name: 'Grace Holloway', role: 'Senior Sales Agent', phone: '+1 555 0158', email: 'grace@keystonehomes.example', photo: 'interior', l: { style: 'band', mark: '0' } }),
  P(a4, 'restaurant', 'h5PrBand', 'crimson', 'alfa-worksans', 'Restaurant Partnership Proposal', ['food', 'business'], ['partnership proposal', 'restaurant', 'collaboration', 'multi-page'], {
    brand: 'The Copper Pot', head: 'A supper club with Rolling Bean Coffee', sub: 'Monthly dinners pairing coffee and food.', client: 'Rolling Bean Coffee', date: 'May 2027',
    body: 'Our guests love trying something new, and your coffee has a loyal following. Together we can host a monthly supper club where each course is paired with a coffee or coffee cocktail.\nWe share costs, promotion and ticket income equally.',
    items: ['Menu design|A four-course menu created together each month.', 'Events|Twelve evenings for 40 guests each.', 'Promotion|Shared social posts, emails and posters.', 'Retail|Coffee bags sold on the night.'],
    stats: '12|Supper clubs;40|Guests each night;50/50|Shared income', steps: 'Plan|June;Launch|July;Monthly|Aug–June;Review|Quarterly', price: 'Food costs (per event)|$1,200;Coffee & drinks|$400;Staff|$700;Promotion|$200', total: '$2,500 per event',
    name: 'Rafael Moreno', role: 'Head Chef', phone: '+1 555 0172', email: 'events@copperpot.example', photo: 'food', l: { style: 'rail', mark: '4', h4: 'Shared costs', totalLbl: 'Cost per event' } }),
  P(us, 'photography', 'h5PrBand', 'paper', 'grotesk-plex', 'Product Photography Proposal', ['ecommerce', 'marketing'], ['photography proposal', 'product shoot', 'ecommerce photos', 'multi-page'], {
    brand: 'Kai Anders Studio', head: 'New season photos for Oakhaus Home', sub: 'Product and lifestyle photography for 60 pieces.', client: 'Oakhaus Home', date: 'June 2027',
    body: 'Great photos sell furniture online. We will shoot every new piece on a clean background for your shop, plus warm lifestyle scenes for social and email.\nAll images will be colour-matched, retouched and delivered in every size you need.',
    items: ['Planning|Shot list and styling plan agreed with your team.', 'Studio shots|60 products, three angles each, clean background.', 'Lifestyle scenes|Eight styled room sets.', 'Retouching|Colour matching and web-ready exports.'],
    stats: '180|Product images;8|Lifestyle scenes;5 days|Shoot time', steps: 'Plan|Week 1;Shoot|Week 2;Edit|Weeks 3–4;Deliver|Week 4', price: 'Planning & styling|$1,200;Studio days|$4,800;Lifestyle days|$3,600;Retouching|$1,400', total: '$11,000',
    name: 'Kai Anders', role: 'Photographer', phone: '+1 555 0171', email: 'studio@kaianders.example', photo: 'interior', l: { style: 'minimal', mark: '1' } }),
  P(a4, 'coaching', 'h5PrBand', 'lavender', 'poppins-dmsans', 'Business Coaching Proposal', ['business', 'motivation'], ['coaching proposal', 'executive coaching', 'consultant', 'multi-page'], {
    brand: 'Northstar Coaching', head: 'Coaching for a confident first year as CEO', sub: 'A six-month one-to-one coaching programme.', client: 'Elena Voss, Quanta Robotics', date: 'February 2027',
    body: 'Stepping into the CEO role is exciting and lonely at the same time. This programme gives you a thinking partner to set priorities, build your leadership team and look after your energy.\nEverything we discuss stays confidential.',
    items: ['Discovery|360 interviews with eight colleagues.', 'Coaching|Twelve 90-minute sessions, in person or online.', 'Team session|One facilitated leadership team day.', 'Support|Short calls between sessions when you need them.'],
    stats: '12|Coaching sessions;8|360 interviews;6 mo|Programme', steps: 'Discover|Month 1;Coach|Months 2–6;Team day|Month 3;Review|Month 6', price: 'Discovery & 360|$3,000;Twelve sessions|$9,000;Leadership team day|$3,500;Between-session support|Included', total: '$15,500',
    name: 'Dana Wells', role: 'Executive Coach', phone: '+1 555 0148', email: 'dana@northstar.example', photo: 'workspace', l: { style: 'card', mark: '2' } }),
  // ---- one-pagers: columns
  P(us, 'one-cols-podcast', 'h5OneColumns', 'dusk', 'grotesk-plex', 'Podcast Sponsorship One-Pager', ['music', 'marketing'], ['sponsorship', 'podcast', 'one page proposal', 'single page'], {
    brand: 'The Curious Hour Podcast', head: 'Sponsor season four', sub: '20 episodes, 45,000 listeners each week.', client: 'Brightpath Labs', date: 'June 2027',
    body: 'The Curious Hour explores big ideas in science and tech with warm, funny guests. Our listeners are curious, loyal and love trying new tools — a perfect match for Brightpath.',
    items: ['Host-read ads|A 60-second ad read by the hosts in every episode.', 'Show notes|Your link and offer code on every episode page.', 'Bonus episode|One sponsored deep-dive about learning with technology.'],
    steps: '', price: 'Host-read ads (20)|$16,000;Show notes & links|Included;Bonus episode|$3,000', total: '$19,000', cta: 'Confirm by 15 July to lock in season four.',
    name: 'Sam Rivers', role: 'Producer', phone: '+1 555 0169', email: 'sponsor@curioushour.example', l: { mark: '2' } }),
  P(a4, 'one-cols-garden', 'h5OneColumns', 'mint', 'fredoka-nunito', 'School Garden One-Page Proposal', ['education', 'nature'], ['school project', 'one page proposal', 'garden project', 'single page'], {
    brand: 'Hillcrest Primary Eco Club', head: 'A growing garden for every class', sub: 'Proposal to the Parents’ Association.', client: 'Hillcrest Parents’ Association', date: 'March 2027',
    body: 'Our eco club would like to turn the empty corner behind the hall into a vegetable and wildlife garden, so every class can grow food and learn outdoors.',
    items: ['Raised beds|Six wheelchair-friendly beds, one per year group.', 'Wildlife corner|A pond, bug hotel and wildflower patch.', 'Garden days|Monthly family gardening mornings.'],
    steps: '', price: 'Raised beds & soil|$1,400;Pond & wildlife corner|$700;Tools & seeds|$400', total: '$2,500', cta: 'Vote at the April meeting.',
    name: 'Grace Whitmore', role: 'Eco Club Lead', phone: '+1 555 0123', email: 'ecoclub@hillcrest.example', l: { mark: '1' } }),
  P(us, 'one-cols-sustain', 'h5OneColumns', 'forest', 'dmserif-dmsans', 'Sustainability One-Page Proposal', ['nature', 'business'], ['sustainability plan', 'green office', 'one page proposal', 'single page'], {
    brand: 'Greenleaf Advisory', head: 'A greener office in one year', sub: 'Practical steps for Merrow Group’s head office.', client: 'Merrow Group', date: 'April 2027',
    body: 'Small changes add up. Our plan cuts energy use, waste and travel emissions at your head office, with clear targets and a team of staff champions to keep things moving.',
    items: ['Energy|LED lighting, smart heating and a renewable tariff.', 'Waste|Remove single-use cups and set up proper recycling.', 'Travel|Bike storage, transit passes and a video-first meeting policy.'],
    steps: '', price: 'Energy review & plan|$3,500;Waste programme|$2,000;Travel programme|$2,500', total: '$8,000',
    name: 'Mina Park', role: 'Sustainability Lead', phone: '+1 555 0137', email: 'hello@greenleaf.example', l: { mark: '0' } }),
  // ---- sidebar
  P(a4, 'one-side-cafe', 'h5OneSidebar', 'coral', 'poppins-dmsans', 'Café Catering One-Pager', ['food', 'business'], ['catering', 'office lunch', 'one page proposal', 'single page'], {
    brand: 'Little Fern Café', head: 'Fresh office lunches, every Friday', sub: 'A weekly lunch delivery for Studio Nine.', client: 'Studio Nine', date: 'May 2027',
    body: 'Your team of 25 deserves a proper lunch at the end of the week. We will deliver a seasonal spread every Friday, with options for every diet and zero plastic.',
    items: ['Seasonal menu|A new sharing menu each month.', 'Every diet|Vegan, gluten-free and nut-free labelled.', 'Delivery|Set up by 12:30 and cleared by 2 pm.'],
    stats: '25|People served;4|Dishes a week;0|Plastic packaging', steps: '', price: 'Lunch for 25 (weekly)|$450;Delivery & setup|Included;Reusable serviceware|Included', total: '$1,800 / month',
    name: 'Rosa Bell', role: 'Owner', phone: '+1 555 0177', email: 'eat@littlefern.example', l: { mark: '3' } }),
  P(us, 'one-side-security', 'h5OneSidebar', 'midnight', 'grotesk-plex', 'Cybersecurity One-Page Proposal', ['technology', 'business'], ['security audit', 'cybersecurity', 'one page proposal', 'single page'], {
    brand: 'Shieldline Security', head: 'A security check-up for Pocketbank', sub: 'Penetration test, staff training and a clear action plan.', client: 'Pocketbank', date: 'August 2027',
    body: 'Customers trust Pocketbank with their savings. A yearly independent test shows that trust is earned and finds weak spots before anyone else does.',
    items: ['Penetration test|Web, app and cloud testing by certified testers.', 'Phishing drill|A safe practice campaign for all staff.', 'Action plan|Prioritised fixes and a follow-up retest.'],
    stats: '10 days|Testing window;200|Staff trained;1|Free retest', steps: '', price: 'Penetration test|$18,000;Phishing drill & training|$4,000;Retest|Included', total: '$22,000',
    name: 'Ava Chen', role: 'Security Lead', phone: '+1 555 0141', email: 'test@shieldline.example', l: { mark: '4' } }),
  P(a4, 'one-side-charity', 'h5OneSidebar', 'emerald', 'cinzel-garamond', 'Charity Partnership One-Pager', ['nonprofit'], ['charity partnership', 'corporate giving', 'one page proposal', 'single page'], {
    brand: 'Riverton Food Bank', head: 'Partner with us to end hunger locally', sub: 'A one-year corporate partnership.', client: 'Harbor Trust Bank', date: 'September 2027',
    body: 'One in eight local families struggled to afford food last winter. A partnership with Harbor Trust would fund food parcels, staff volunteering and a new community kitchen.',
    items: ['Food parcels|Fund 5,000 emergency parcels.', 'Volunteer days|Ten team days in our warehouse.', 'Community kitchen|Help open a weekly free supper.'],
    stats: '5,000|Parcels funded;10|Team volunteer days;52|Community suppers', steps: '', price: 'Food parcels|$25,000;Volunteer programme|$3,000;Community kitchen|$12,000', total: '$40,000',
    name: 'Joy Mensah', role: 'Partnerships Manager', phone: '+1 555 0127', email: 'partners@rivertonfood.example', l: { mark: '1' } }),
  // ---- hero
  P(us, 'one-hero-wedding', 'h5OneHero', 'blush', 'cormorant-vibes', 'Wedding Venue Proposal', ['love', 'celebration'], ['wedding venue', 'venue proposal', 'single page'], {
    brand: 'Orchard House Weddings', head: 'Your wedding at Orchard House', client: 'Mia Chen & James Ward', date: 'February 2027',
    body: 'A walled orchard, a candlelit barn and a team that has hosted over 300 weddings. We will look after you from your first visit to the last dance, with one dedicated coordinator.',
    items: ['Exclusive use|The house, orchard and barn for the day', 'Ceremony|Under the old apple trees', 'Dinner|Long tables for up to 140 guests', 'Evening|Barn dance floor until midnight'],
    steps: '', price: 'Venue hire (Saturday)|$9,500;Guest rooms|$2,400;Coordinator|Included;Furniture & lighting|Included', total: '$11,900',
    name: 'Clara Bloom', role: 'Wedding Coordinator', phone: '+1 555 0176', email: 'weddings@orchardhouse.example', photo: 'wedding' }),
  P(a4, 'one-hero-city', 'h5OneHero', 'slate', 'jakarta-jakarta', 'Office Relocation Proposal', ['business', 'real-estate'], ['relocation proposal', 'office move', 'single page'], {
    brand: 'Moveright Commercial', head: 'Moving Brightpath Labs to the city centre', client: 'Brightpath Labs', date: 'October 2027',
    body: 'A smooth weekend move for 60 staff, with desks, IT and kitchens ready by Monday morning. One project manager, one plan, no surprises.',
    items: ['Planning|Floor plans, labels and a move-day timeline', 'IT move|Servers and screens packed and reconnected', 'Furniture|Dismantle, move and rebuild', 'Clean-up|Old office cleared and cleaned', 'Monday support|Two crew on site to help'],
    steps: '', price: 'Planning & project manager|$2,400;Weekend crew & trucks|$7,800;IT packing & setup|$3,200;Cleaning & disposal|$1,100', total: '$14,500',
    name: 'Carlos Mendes', role: 'Move Manager', phone: '+1 555 0187', email: 'moves@moveright.example', photo: 'city' }),
  P(us, 'one-hero-tour', 'h5OneHero', 'emerald', 'playfair-lato', 'Group Tour Proposal', ['travel'], ['tour proposal', 'group travel', 'single page'], {
    brand: 'Wayfarer Trips', head: 'Five days in the mountains for the walking club', client: 'Riverside Walking Club', date: 'November 2027',
    body: 'Gentle mountain walks, cosy lodges and hearty dinners for 16 walkers. A local guide leads every day, and a support van carries your bags between lodges.',
    items: ['Guided walks|Four days, 10–15 km each', 'Lodges|Twin rooms with breakfast', 'Dinners|Three-course local dinners', 'Luggage|Bags moved daily', 'Travel|Train tickets and transfers'],
    steps: '', price: 'Lodges (4 nights)|$6,400;Guide & support van|$2,800;Dinners|$1,900;Train & transfers|$1,700', total: '$12,800',
    name: 'Nadia Shore', role: 'Trip Planner', phone: '+1 555 0168', email: 'groups@wayfarer.example', photo: 'mountain' }),
  // ---- grid
  P(a4, 'one-grid-brand', 'h5OneGrid', 'sky', 'jakarta-jakarta', 'Brand Refresh One-Pager', ['marketing'], ['brand refresh', 'rebrand proposal', 'single page'], {
    brand: 'Studio Nine', head: 'A fresh look for Harbor Outfitters', client: 'Harbor Outfitters', date: 'March 2027',
    body: '', items: ['Listen|Interviews with customers and staff about what the brand means.', 'Refine|An updated logo, colours and type that keep what people love.', 'Apply|Store signs, tags, website and social templates.', 'Guide|A simple brand guide so every team stays on-brand.'],
    steps: 'Listen|2 wks;Refine|3 wks;Apply|3 wks;Guide|1 wk', price: 'Research|$3,000;Identity refresh|$8,000;Applications|$6,000;Brand guide|$2,000', total: '$19,000',
    name: 'Hannah Cole', role: 'Creative Director', phone: '+1 555 0161', email: 'studio@nine.example' }),
  P(us, 'one-grid-event', 'h5OneGrid', 'coral', 'poppins-dmsans', 'Event Planning One-Pager', ['celebration', 'business'], ['event proposal', 'company party', 'single page'], {
    brand: 'Ever After Events', head: 'A summer party for the Northwind team', client: 'Northwind Logistics', date: 'April 2027',
    body: '', items: ['Venue|A riverside garden with a covered terrace for 200.', 'Food & drink|Street-food stalls, mocktails and a dessert bar.', 'Entertainment|Live band, lawn games and a photo booth.', 'Logistics|Coaches, accessibility and a wet-weather plan.'],
    steps: 'Plan|Apr;Book|May;Promote|Jun;Party|Jul 18', price: 'Venue hire|$4,500;Food & drink|$9,000;Entertainment|$3,200;Coaches & staffing|$2,300', total: '$19,000',
    name: 'Clara Bloom', role: 'Event Lead', phone: '+1 555 0176', email: 'hello@everafter.example' }),
  P(a4, 'one-grid-course', 'h5OneGrid', 'royal', 'poppins-dmsans', 'Workshop Proposal One-Pager', ['education', 'business'], ['workshop proposal', 'training', 'single page'], {
    brand: 'Lighthouse Learning', head: 'A one-day presentation skills workshop', client: 'Fieldnote Digital', date: 'May 2027',
    body: '', items: ['Before|A short survey so we know each person’s goals.', 'Morning|Story structure, slides that help and calm nerves.', 'Afternoon|Practice talks with friendly, specific feedback.', 'After|Video of each talk and a one-page action plan.'],
    steps: 'Survey|Week 1;Workshop|Day 1;Video|Week 2;Check-in|Week 6', price: 'Workshop day (12 people)|$3,600;Video & feedback|$900;Follow-up call|$300;Materials|Included', total: '$4,800',
    name: 'Grace Owen', role: 'Facilitator', phone: '+1 555 0123', email: 'learn@lighthouse.example' }),
  // ---- quotes
  P(us, 'one-quote-web', 'h5OneQuote', 'sky', 'jakarta-jakarta', 'Web Design Quote', ['technology', 'business'], ['quote', 'estimate', 'web design quote', 'single page'], {
    brand: 'Fieldnote Digital', head: 'Five-page website for Little Fern Café', client: 'Little Fern Café', date: 'March 4, 2027',
    body: 'Design and build of a five-page website with menu, events and contact pages, an easy content editor and one hour of training.',
    items: [], steps: '', price: 'Design (5 pages)|1|$2,400|$2,400;Development & CMS|1|$3,200|$3,200;Menu & events setup|1|$600|$600;Training session|1|$150|$150', total: '$6,985',
    name: 'Rachel Kim', role: 'Project Lead', phone: '+1 555 0133', email: 'hello@fieldnote.example', web: 'fieldnote.example',
    l: { totals: 'Subtotal|$6,350;Tax 10%|$635', clientAddr: '15 Mill Road, Riverton', ref: 'Ref. FD-0312', terms: '40% deposit to start, 60% on launch. Includes one round of changes per page. Valid for 30 days.' } }),
  P(a4, 'one-quote-paint', 'h5OneQuote', 'terracotta', 'oswald-sourcesans', 'Painting & Decorating Estimate', ['real-estate'], ['estimate', 'quote', 'painter', 'contractor', 'single page'], {
    brand: 'Brushwork Decorators', head: 'Interior repaint — 3-bed house', client: 'Ellen Ford', date: '18 May 2027',
    body: 'Prepare and repaint walls and ceilings in the living room, hallway, stairs and three bedrooms in low-odour paint. All furniture covered and rooms left clean.',
    items: [], steps: '', price: 'Living room|1|$680|$680;Hallway & stairs|1|$920|$920;Bedrooms|3|$540|$1,620;Paint & materials|1|$480|$480', total: '$3,700',
    name: 'Gary Holt', role: 'Owner', phone: '+1 555 0185', email: 'quotes@brushwork.example',
    l: { big: 'Estimate', totals: 'Subtotal|$3,700;Tax|Included', clientAddr: '22 Birch Avenue, Riverton', ref: 'Est. BW-118', terms: 'Work takes about 6 days. 20% deposit to book; balance on completion. Estimate valid for 60 days.' } }),
  P(us, 'one-quote-dj', 'h5OneQuote', 'dusk', 'grotesk-plex', 'DJ & Sound Quote', ['music', 'celebration'], ['quote', 'dj booking', 'event quote', 'single page'], {
    brand: 'Night Owl Sound', head: 'Wedding DJ & sound package', client: 'Mia Chen & James Ward', date: 'June 2, 2027',
    body: 'DJ from 7 pm to midnight, ceremony sound system with two microphones, dance-floor lighting and a custom playlist meeting.',
    items: [], steps: '', price: 'Evening DJ set (5 hrs)|1|$950|$950;Ceremony PA & mics|1|$250|$250;Dance-floor lighting|1|$300|$300;Travel|1|$80|$80', total: '$1,580',
    name: 'Max Brandt', role: 'DJ & Owner', phone: '+1 555 0183', email: 'book@nightowl.example',
    l: { totals: 'Subtotal|$1,580;Tax|$0', clientAddr: 'Orchard House, Riverton', ref: 'Ref. NO-2214', terms: '$300 deposit secures your date. Balance due 14 days before the event.' } }),
];
