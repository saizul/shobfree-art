/** W4-C letterheads (with a sample letter) and invoices / quotes / receipts (English). All parties are fictional. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { mk } from './w4c-tags.ts';

const lh = mk('letterhead', ['letterhead', 'letter', 'stationery', 'a4', 'company-letter']);
const inv = mk('invoice', ['invoice', 'billing', 'a4', 'business-document', 'payment']);

const firm = (brand: string, sub: string, slug: string, phone: string, place: string, extra: Partial<Copy> = {}): Copy => ({
  brand, sub, phone, email: `hello@${slug}.example`, web: `${slug}.example`, place, ...extra,
});

export const W4C_LETTERHEADS: Entry[] = [
  /* ---- band ---- */
  lh('lh4c-band-consult', 'w4cLhBand', 'midnight', 'poppins-dmsans', 'Consulting firm letterhead', ['business'], ['consulting', 'corporate', 'professional', 'navy'], firm('Whitford Advisory', 'Tax · Payroll · Planning', 'whitford', '+1 555 0181', 'Suite 4, 210 Harbor Street, Riverton', {
    icon: 'lucide:landmark', date: '12 March 2027', labels: { to: 'Ms Clara Bennett\nPetal Post\n18 Mill Street, Riverton' }, head: 'Your quarterly tax plan',
    body: 'Dear Ms Bennett,\n\nThank you for meeting us last week. As promised, we have reviewed your first-quarter accounts and prepared a short plan for the rest of the year. The good news is that your cash flow is healthy and your tax payments are on track.\n\nWe suggest setting aside 22% of monthly profit for tax, moving your van lease into the business, and claiming the new cold room as equipment. Each step is explained in the attached one-page summary.\n\nIf you have any questions, please call me directly. We will check in again at the end of June.',
    name: 'Daniel Whitford', role: 'Founder & Consultant, CPA',
  })),
  lh('lh4c-band-school', 'w4cLhBand', 'sky', 'jakarta-jakarta', 'School letterhead', ['education'], ['school', 'parents-letter', 'academy', 'principal'], firm('Riverside Academy', 'Learning together since 1972', 'riversideacademy', '+1 555 0110', '40 Elm Road, Riverton', {
    icon: 'lucide:graduation-cap', date: '2 September 2027', labels: { to: 'Dear parents and carers' }, head: 'Welcome back to the new school year',
    body: 'We hope you all had a restful summer. This term we welcome 140 new students and four new teachers, and we are delighted that the new science labs are finally open.\n\nPlease note that the school day now starts at 8:40 AM. Breakfast club runs from 7:45 AM in the dining hall and is free for every student.\n\nOur first parents’ evening is on Thursday 26 September. Booking opens next week through the school app. As always, our door is open if you would like to talk.',
    name: 'Mrs Helen Carter', role: 'Principal',
  })),
  lh('lh4c-band-clinic', 'w4cLhBand', 'mint', 'poppins-dmsans', 'Medical clinic letterhead', ['health'], ['clinic', 'medical', 'doctor', 'healthcare'], firm('Lakeview Family Clinic', 'General practice · Children · Vaccinations', 'lakeviewclinic', '+1 555 0120', '5 Orchard Lane, Lakeview County', {
    icon: 'lucide:stethoscope', date: '8 October 2027', labels: { to: 'Mr Robert Ashby\n3 Market Square\nLakeview County' }, head: 'Your flu vaccination appointment',
    body: 'Dear Mr Ashby,\n\nOur records show that you are eligible for a free flu vaccination this autumn. We have reserved an appointment for you on Saturday 19 October at 10:20 AM at the clinic.\n\nIf this time does not suit you, please call reception or reply through the patient portal and we will offer another slot. Please bring a list of any medicines you take.\n\nWe look forward to seeing you.',
    name: 'Dr. Maya Lindqvist', role: 'Clinical Lead',
  })),
  lh('lh4c-band-charity', 'w4cLhBand', 'coral', 'fredoka-nunito', 'Charity letterhead with donor thank-you letter', ['nonprofit'], ['charity', 'donor-letter', 'thank-you', 'fundraising'], firm('Open Table Trust', 'Feeding children so they can learn', 'opentable-trust', '+1 555 0138', '12 Bridge Street, Riverton · Registered charity 000000', {
    icon: 'lucide:heart-handshake', date: '15 January 2027', labels: { to: 'Mr and Mrs Okafor\n22 Linden Row\nRiverton' }, head: 'Thank you for your gift',
    body: 'Dear Mr and Mrs Okafor,\n\nThank you so much for your gift of $250 in December. It paid for more than 800 school breakfasts at Riverside Primary this term.\n\nHead teacher Ms Lopez tells us that attendance rose the same month our breakfast club opened. Children arrive early, eat together and start the day ready to learn.\n\nWe will send you a short update in the summer. Thank you for being part of our table.',
    name: 'Ruth Adeyemi', role: 'Director',
  })),
  lh('lh4c-band-tech', 'w4cLhBand', 'lime', 'grotesk-plex', 'Tech startup letterhead', ['technology', 'business'], ['startup', 'offer-letter', 'tech-company', 'hiring'], firm('Lumen Analytics', 'Data you can act on', 'lumen', '+1 555 0100', 'Riverton Innovation Hub, 1 Dock Road', {
    icon: 'lucide:chart-line', labels: { mark: 'hex', to: 'Ana Duarte\n9 Willow Court\nRiverton' }, date: '3 May 2027', head: 'Offer of employment: Senior UX Designer',
    body: 'Dear Ana,\n\nWe are delighted to offer you the role of Senior UX Designer at Lumen Analytics, starting on Monday 7 June 2027. You will report to our Head of Product and work with two engineering squads.\n\nYour starting salary will be $112,000 a year, with 25 days of paid leave, a learning budget of $2,000 and flexible remote days. Full terms are in the enclosed contract.\n\nPlease sign and return the contract by 17 May. Everyone who met you is excited to work with you.',
    name: 'Zara Holt', role: 'Co-founder & CEO',
  })),
  lh('lh4c-band-property', 'w4cLhBand', 'royal', 'jakarta-jakarta', 'Real estate agency letterhead', ['real-estate'], ['real-estate', 'property-letter', 'realtor', 'tenant'], firm('Keystone Homes', 'Buying · Selling · Renting', 'keystonehomes', '+1 555 0147', '27 High Street, Riverton', {
    icon: 'lucide:house', date: '20 August 2027', labels: { to: 'Mr Lucas Wren\nFlat 3, 8 Canal Walk\nRiverton' }, head: 'Your tenancy renewal',
    body: 'Dear Mr Wren,\n\nYour current tenancy at Flat 3, 8 Canal Walk ends on 30 September 2027. Your landlord is happy to offer a new twelve-month tenancy at the same monthly rent of $1,450.\n\nIf you would like to stay, simply sign the enclosed renewal form and return it to our office by 10 September. If your plans have changed, please let us know so we can arrange a check-out inspection.\n\nThank you for being such a careful tenant.',
    name: 'Natalie Brooks', role: 'Lettings Manager',
  })),

  /* ---- rail ---- */
  lh('lh4c-rail-law', 'w4cLhRail', 'ivory', 'cinzel-garamond', 'Law firm letterhead', ['business', 'elegant'], ['law-firm', 'legal-letter', 'attorney', 'formal'], firm('Vance & Holloway', 'Attorneys at law', 'vanceholloway', '+1 555 0142', '14 Linden Row, Riverton', {
    icon: 'lucide:scale', date: '6 April 2027', labels: { to: 'Mr Henrik Dahl\nDahl Studio\n2 Quay Lane, Riverton' }, head: 'Re: Purchase of 7 Quay Lane',
    body: 'Dear Mr Dahl,\n\nWe are pleased to confirm that we have received the signed contract from the seller’s lawyers. The searches came back clear, and the mortgage offer has been accepted.\n\nWe propose exchanging contracts on Friday 16 April with completion on Friday 30 April. Before exchange we will need the deposit of $48,500 in our client account, and your signature on the transfer deed.\n\nPlease call me if you have any questions. We will keep you updated at each step.',
    name: 'Eleanor Vance', role: 'Senior Partner',
  })),
  lh('lh4c-rail-studio', 'w4cLhRail', 'candy', 'montserrat-opensans', 'Design studio letterhead', ['marketing'], ['design-studio', 'creative', 'proposal-letter', 'agency'], firm('Nora Ellis Design', 'Brand identity & packaging', 'noraellis', '+1 555 0111', '5 Tannery Yard, Riverton', {
    labels: { mark: 'square', to: 'Mia Hoffman\nRise & Crumb\n11 Baker Street, Riverton' }, date: '14 February 2027', head: 'Proposal: new packaging range',
    body: 'Dear Mia,\n\nThank you for inviting us to pitch for your new packaging. We loved tasting the range and hearing how the bakery started in your kitchen.\n\nWe propose a two-stage project: first a set of three design routes, then full artwork for boxes, bags and labels. The total fee is $6,800, and we can deliver print-ready files within six weeks.\n\nThe full proposal and timeline are attached. We would be very happy to talk it through over coffee.',
    name: 'Nora Ellis', role: 'Founder & Designer',
  })),
  lh('lh4c-rail-builder', 'w4cLhRail', 'sunshine', 'oswald-sourcesans', 'Construction company letterhead', ['real-estate', 'business'], ['construction', 'contractor', 'quote-letter', 'builder'], firm('Delgado Build', 'Renovations and extensions', 'delgadobuild', '+1 555 0195', 'Unit 6, Mill Road Yard, Lakeview County', {
    icon: 'lucide:hammer', labels: { mark: 'hex', to: 'Mr and Mrs Park\n31 Elm Road\nLakeview County' }, date: '9 June 2027', head: 'Kitchen extension: start date',
    body: 'Dear Mr and Mrs Park,\n\nThank you for accepting our quote for the rear kitchen extension. We are pleased to confirm a start date of Monday 5 July. The work will take about ten weeks.\n\nOur site manager, Luis, will visit on 28 June to agree where the skip and materials will go. We will work from 8 AM to 5 PM, Monday to Friday, and keep the site tidy each evening.\n\nPlease call me any time if something worries you.',
    name: 'Frank Delgado', role: 'General Contractor',
  })),
  lh('lh4c-rail-ngo', 'w4cLhRail', 'forest', 'dmserif-dmsans', 'Environmental nonprofit letterhead', ['nonprofit', 'nature'], ['environment', 'nonprofit', 'volunteer-letter', 'green'], firm('Coastal Wildlife Trust', 'Protecting shores and the life on them', 'coastalwildlife', '+1 555 0150', 'The Boathouse, Port Ellery', {
    icon: 'lucide:bird', labels: { mark: 'leaf', to: 'Dear volunteer' }, date: '1 March 2027', head: 'Spring beach clean dates',
    body: 'Thank you for joining our volunteer team last year. Together you removed 2.4 tonnes of litter from the coast and helped 30 nesting birds raise their young.\n\nOur spring beach cleans will run on the first Saturday of every month from April to September, starting at 9 AM at the boathouse. Gloves, bags and tea are provided.\n\nPlease bring a friend if you can. Every pair of hands makes a difference.',
    name: 'Tom Becker', role: 'Volunteer Coordinator',
  })),
  lh('lh4c-rail-hotel', 'w4cLhRail', 'terracotta', 'playfair-lato', 'Hotel letterhead', ['travel', 'elegant'], ['hotel', 'hospitality', 'booking-confirmation', 'guest-letter'], firm('The Linden House', 'Twelve rooms by the river', 'lindenhouse', '+1 555 0137', '1 River Walk, Port Ellery', {
    icon: 'lucide:key-round', labels: { to: 'Ms Isabelle Moreau\n14 Linden Row\nRiverton' }, date: '22 May 2027', head: 'Your stay with us',
    body: 'Dear Ms Moreau,\n\nWe are delighted to confirm your stay from Friday 18 to Sunday 20 June in the River Room, with breakfast each morning and dinner on Saturday evening.\n\nCheck-in is from 3 PM. If you are arriving by train, let us know your time and we will meet you at Port Ellery station.\n\nWe look forward to welcoming you.',
    name: 'Oliver Grant', role: 'Guest Relations Manager',
  })),
  lh('lh4c-rail-fitness', 'w4cLhRail', 'lime', 'anton-roboto', 'Gym membership letterhead', ['fitness'], ['gym', 'fitness-club', 'membership-letter', 'welcome-letter'], firm('Iron Hour Gym', 'Strength coaching, 6 AM to 9 PM', 'ironhour', '+1 555 0190', '44 Foundry Lane, Northgate', {
    icon: 'lucide:dumbbell', labels: { mark: 'hex', to: 'Dana Morales\n6 Station Road\nNorthgate' }, date: '10 January 2027', head: 'Welcome to Iron Hour',
    body: 'Hi Dana,\n\nWelcome to the gym! Your membership starts today and your first two personal training sessions are booked for Monday and Thursday at 6:30 PM with Coach Marcus.\n\nBring water, comfortable shoes and a notebook to log your sets. Lockers are free; just bring a padlock.\n\nWe are looking forward to training with you.',
    name: 'Marcus Hale', role: 'Head Coach',
  })),

  /* ---- corner ---- */
  lh('lh4c-corner-it', 'w4cLhCorner', 'sky', 'grotesk-plex', 'IT services company letterhead', ['technology'], ['it-services', 'service-letter', 'tech-support', 'company-letter'], firm('Bytefix IT', 'Support for small offices', 'bytefix', '+1 555 0102', '17 Station Road, Riverton', {
    icon: 'lucide:wrench', labels: { mark: 'square', to: 'Office Manager\nGreenleaf Studio\n3 Tannery Yard, Riverton' }, date: '18 November 2027', head: 'Planned server maintenance',
    body: 'Dear Office Manager,\n\nWe will update your file server and firewall on Saturday 27 November between 8 AM and 12 noon. During this time shared folders and the office Wi-Fi will be unavailable.\n\nPlease ask your team to save and close any shared files by Friday evening. Email and cloud documents will keep working as normal.\n\nOur engineer will send you a short report when the work is done.',
    name: 'Kevin Nakamura', role: 'IT Support Specialist',
  })),
  lh('lh4c-corner-agency', 'w4cLhCorner', 'coral', 'poppins-dmsans', 'Marketing agency letterhead', ['marketing'], ['agency', 'marketing', 'client-letter', 'creative'], firm('Loudhouse Agency', 'Campaigns people remember', 'loudhouse', '+1 555 0151', '9 Print Works, Northgate', {
    icon: 'lucide:megaphone', labels: { to: 'Hannah Pierce\nCopper Kettle Coffee\n2 Market Lane, Riverton' }, date: '4 April 2027', head: 'Spring campaign results',
    body: 'Dear Hannah,\n\nThe cold brew launch campaign finished last week and the results are in. The launch reels reached 184,000 people, and 2,900 new members joined the loyalty app during the campaign.\n\nTasting days were the clear winner: cafés that hosted them sold three times more cold brew in the first week. We recommend repeating them in July.\n\nThe full report is attached. Shall we meet next Tuesday to plan the summer?',
    name: 'Sofia Marquez', role: 'Account Director',
  })),
  lh('lh4c-corner-logistics', 'w4cLhCorner', 'ocean', 'montserrat-opensans', 'Logistics company letterhead', ['business'], ['logistics', 'shipping', 'supplier-letter', 'transport'], firm('Bluefin Freight', 'Freight · Storage · Same-day delivery', 'bluefinfreight', '+1 555 0193', 'Dock 4, Harbour Road, Port Ellery', {
    icon: 'lucide:truck', labels: { mark: 'square', to: 'Purchasing Team\nHarbor Supply Co.\n90 Quay Street, Riverton' }, date: '28 September 2027', head: 'Holiday season delivery schedule',
    body: 'Dear Purchasing Team,\n\nAs the holiday season approaches, we want to share our delivery schedule early so that you can plan your stock.\n\nFrom 1 December we will add an extra evening collection at 6 PM. The last day for next-day delivery before the holidays is Thursday 23 December. Our depots will close on 25 and 26 December and on 1 January.\n\nThank you for your continued trust in Bluefin Freight.',
    name: 'Samuel Ortiz', role: 'Operations Manager',
  })),
  lh('lh4c-corner-dental', 'w4cLhCorner', 'blush', 'jakarta-jakarta', 'Dental practice letterhead', ['health'], ['dentist', 'dental-clinic', 'patient-letter', 'reminder'], firm('Brightside Dental', 'Gentle care for the whole family', 'brightside', '+1 555 0118', '23 Park Avenue, Riverton', {
    icon: 'lucide:toothbrush-sparkles', labels: { to: 'Master Leo Park\nc/o Mr and Mrs Park\n31 Elm Road, Lakeview County' }, date: '7 July 2027', head: 'Time for your check-up',
    body: 'Dear Leo,\n\nIt has been six months since your last visit, so it is time for your check-up! We have kept a slot for you on Wednesday 4 August at 3:30 PM, after school.\n\nThe check-up takes about 20 minutes. You will get to see your teeth on our big screen and choose a sticker at the end.\n\nIf you need a different time, ask a grown-up to call us.',
    name: 'Dr. Maya Lindqvist', role: 'Dental Surgeon',
  })),
  lh('lh4c-corner-events', 'w4cLhCorner', 'dusk', 'montserrat-opensans', 'Event company letterhead', ['music', 'celebration'], ['events', 'festival', 'sponsor-letter', 'partnership'], firm('Riverlight Festival', '22–24 August · Riverton waterfront', 'riverlight', '+1 555 0158', 'Festival Office, 3 Wharf Street, Riverton', {
    icon: 'lucide:mic-vocal', labels: { to: 'Marketing Director\nPaylane\n50 Dock Road, Riverton' }, date: '15 February 2027', head: 'Invitation to partner with Riverlight',
    body: 'Dear Marketing Director,\n\nLast summer 38,000 people came to Riverlight for three nights of music, food and art by the river. This year we would love Paylane to be part of it.\n\nAs a stage partner you would have your name on the side stage, a payment-friendly food court, and VIP passes for your team. Our full sponsorship pack is enclosed.\n\nWe would be glad to show you the site. Please reply by 15 March to secure your package.',
    name: 'Chloe Martin', role: 'Partnerships Lead',
  })),
  lh('lh4c-corner-farm', 'w4cLhCorner', 'emerald', 'dmserif-dmsans', 'Farm shop letterhead', ['food', 'nature'], ['farm', 'farm-shop', 'organic', 'customer-letter'], firm('Willow Brook Farm', 'Vegetables, eggs and honey since 1961', 'willowbrook', '+1 555 0167', 'Willow Brook Lane, Lakeview County', {
    icon: 'lucide:wheat', labels: { mark: 'leaf', to: 'Dear veg box customer' }, date: '1 May 2027', head: 'What is coming in your box this summer',
    body: 'Thank you for another year of veg boxes. Spring has been kind to us, and the first new potatoes, radishes and spinach go into your boxes next week.\n\nFrom June you can add a dozen free-range eggs or a jar of wildflower honey to any delivery. Just reply to our weekly email by Sunday evening.\n\nAs always, our farm gate is open on Saturdays. Come and say hello to the hens.',
    name: 'Peter & Joan Ellwood', role: 'Farmers',
  })),

  /* ---- classic ---- */
  lh('lh4c-classic-jewel', 'w4cLhClassic', 'ivory', 'cormorant-vibes', 'Luxury boutique letterhead', ['elegant', 'fashion'], ['luxury', 'boutique', 'jewellery', 'formal-letter'], firm('Maison Aurel', 'Fine jewellery · Made to order', 'maisonaurel', '+1 555 0103', '14 Linden Row, Riverton', {
    icon: 'lucide:gem', labels: { to: 'Ms Natalie Brooks\n2 Orchard Close\nRiverton' }, date: '30 November 2027', head: 'Your commission is ready',
    body: 'Dear Ms Brooks,\n\nWe are happy to let you know that your engagement ring is finished. The sapphire has been set in recycled gold exactly as we sketched together in September.\n\nYou are welcome to collect it from the studio any day this week between 10 AM and 6 PM. We will have a glass of something ready.\n\nIt has been a pleasure to make this piece for you.',
    name: 'Isabelle Moreau', role: 'Creative Director',
  })),
  lh('lh4c-classic-winery', 'w4cLhClassic', 'crimson', 'cinzel-garamond', 'Winery letterhead', ['food', 'elegant'], ['winery', 'vineyard', 'members-letter', 'classic'], firm('Calder Hill Estate', 'Small-batch wines since 1987', 'calderhill', '+1 555 0170', 'Calder Valley Road', {
    icon: 'lucide:wine', labels: { to: 'Dear wine club member' }, date: '1 September 2027', head: 'Harvest news and your autumn case',
    body: 'Harvest began this week, a little earlier than usual after a warm, dry summer. The grapes are small and full of flavour, and we expect a vintage to remember.\n\nYour autumn case will be delivered in mid-October. It includes our first sparkling wine and two bottles of the 2025 reserve.\n\nWe hope to see you at the harvest dinner on 20 September.',
    name: 'Giulia Romano', role: 'Head Winemaker',
  })),
  lh('lh4c-classic-university', 'w4cLhClassic', 'royal', 'notoserif-playfair', 'University department letterhead', ['education', 'science'], ['university', 'academic', 'recommendation-letter', 'reference'], firm('Northgate University', 'Department of Biology', 'northgate-uni', '+1 555 0170', 'Science Building, University Road, Northgate', {
    icon: 'lucide:book-open', labels: { to: 'Admissions Committee\nHarbour Institute of Ecology' }, date: '12 January 2027', head: 'Reference for Ms Mia Chen',
    body: 'Dear Members of the Committee,\n\nI am pleased to recommend Ms Mia Chen for your graduate research programme. I taught Mia for three years and supervised her final-year project on pollinators in city gardens.\n\nMia is careful, curious and well organised. She designed her own field survey, managed four thousand records without error and presented her results clearly to our whole department.\n\nI recommend her without reservation.',
    name: 'Prof. Alan Whitmore', role: 'Professor of Ecology',
  })),
  lh('lh4c-classic-church', 'w4cLhClassic', 'stone', 'cinzel-garamond', 'Community church letterhead', ['religion', 'nonprofit'], ['church', 'community', 'parish-letter', 'faith'], firm('St Brendan’s Community Church', 'All are welcome', 'stbrendans', '+1 555 0135', '1 Church Lane, Riverton', {
    icon: 'lucide:church', labels: { to: 'Dear friends' }, date: '1 December 2027', head: 'Christmas services and the winter food drive',
    body: 'As the year draws to a close, thank you for everything you have given to our community, from Sunday tea to the youth club and the warm space on Tuesdays.\n\nOur carol service will be on Sunday 19 December at 6 PM, followed by mince pies in the hall. The Christmas morning service starts at 10 AM.\n\nThe winter food drive runs until 20 December. Tins, rice and toiletries can be left in the porch every day.',
    name: 'Rev. Sarah Hollis', role: 'Minister',
  })),
  lh('lh4c-classic-accountant', 'w4cLhClassic', 'slate', 'playfair-lato', 'Accounting firm letterhead', ['finance'], ['accounting', 'finance', 'tax-letter', 'professional'], firm('Calder & Price', 'Chartered Accountants', 'calderprice', '+1 555 0182', '6 Exchange Place, Riverton', {
    icon: 'lucide:calculator', labels: { to: 'Mr Victor Hayes\nHayes Auto Works\nUnit 2, Forge Road, Northgate' }, date: '14 March 2027', head: 'Year-end accounts and tax return',
    body: 'Dear Mr Hayes,\n\nWe have now finished your year-end accounts. Profit for the year was $142,600, up 12% on last year, mainly thanks to the new hybrid servicing work.\n\nYour tax return is ready to sign. The tax due is $31,200, payable by 31 July. We recommend paying in two instalments to protect your cash flow.\n\nPlease sign the enclosed forms and return them by 30 March.',
    name: 'Margaret Price', role: 'Partner',
  })),
  lh('lh4c-classic-architect', 'w4cLhClassic', 'mono', 'grotesk-plex', 'Architecture studio letterhead', ['real-estate', 'minimal'], ['architecture', 'studio', 'minimal-letter', 'design'], firm('Dahl Studio', 'Architecture & interiors', 'dahlstudio', '+1 555 0109', '2 Quay Lane, Riverton', {
    icon: 'lucide:drafting-compass', labels: { to: 'The Governors\nRiverbank Primary School\nRiver Road, Riverton' }, date: '25 June 2027', head: 'New classroom wing: design stage complete',
    body: 'Dear Governors,\n\nWe are pleased to share the completed design for the new classroom wing. The four classrooms face north for soft daylight, and the roof will carry enough solar panels to power the wing over a year.\n\nThe planning application will be submitted on 5 July. If approved, building could start in the spring half-term with completion before September.\n\nWe would welcome the chance to present the design to staff and parents.',
    name: 'Henrik Dahl', role: 'Principal Architect',
  })),
];

export const W4C_INVOICES: Entry[] = [
  /* ---- bold ---- */
  inv('in4c-bold-design', 'w4cInvBold', 'candy', 'montserrat-opensans', 'Freelance designer invoice', ['business', 'marketing'], ['freelancer', 'designer', 'creative', 'invoice-template'], firm('Nora Ellis Design', 'Brand identity & packaging', 'noraellis', '+1 555 0111', '5 Tannery Yard, Riverton', {
    labels: { mark: 'square', no: 'NE-2027-014', due: '28 March 2027', tax: '0', to: 'Rise & Crumb\nAttn: Mia Hoffman\n11 Baker Street, Riverton', pay: 'Bank transfer: Riverton Savings\nAccount name: Nora Ellis Design\nReference: NE-2027-014' },
    date: '14 March 2027', note: 'Print files delivered on 12 March. Thank you for a lovely project!',
    items: ['Packaging design routes (3)|1|1800', 'Final artwork: boxes and bags|1|3200', 'Label system|8|150', 'Print supervision|4|95'],
  })),
  inv('in4c-bold-photo', 'w4cInvBold', 'sunshine', 'bebas-inter', 'Photographer invoice', ['lifestyle'], ['photographer', 'photography', 'freelancer', 'bold'], firm('Fontaine Frames', 'Architecture & product photography', 'fontaineframes', '+1 555 0166', '8 Studio Lane, Riverton', {
    labels: { no: 'FF-0927', due: '15 October 2027', tax: '8', to: 'Dahl Studio\nAttn: Henrik Dahl\n2 Quay Lane, Riverton', pay: 'Card or bank transfer\nPay online: fontaineframes.example/pay' },
    date: '1 October 2027', note: '30 edited images delivered by download link.',
    items: ['Architecture shoot, full day|1|1450', 'Drone aerial images|1|380', 'Image editing|30|18', 'Travel|1|60'],
  })),
  inv('in4c-bold-cleaning', 'w4cInvBold', 'mint', 'fredoka-nunito', 'Cleaning service invoice', ['business', 'lifestyle'], ['cleaning-service', 'home-service', 'small-business', 'monthly-invoice'], firm('Sparkle & Co.', 'Homes and offices, spotless weekly', 'sparkleco', '+1 555 0129', '4 Mill Court, Riverton', {
    icon: 'lucide:sparkles', labels: { no: 'SC-1182', due: '10 June 2027', tax: '6', to: 'Greenleaf Studio\n3 Tannery Yard\nRiverton', pay: 'Bank transfer or card\nReference: SC-1182' },
    date: '31 May 2027', note: 'Thank you! Next deep clean booked for 21 June.',
    items: ['Weekly office clean|4|180', 'Window cleaning|1|120', 'Carpet deep clean|1|260', 'Supplies|1|35'],
  })),
  inv('in4c-bold-web', 'w4cInvBold', 'midnight', 'grotesk-plex', 'Web developer invoice', ['technology'], ['web-developer', 'software', 'freelancer', 'it-invoice'], firm('Northwind Labs', 'Web apps that stay fast', 'northwindlabs', '+1 555 0177', 'Riverton Innovation Hub', {
    icon: 'lucide:code-xml', labels: { mark: 'square', no: 'NWL-2027-031', due: '30 April 2027', tax: '10', to: 'Copper Kettle Coffee\nAttn: Hannah Pierce\n2 Market Lane, Riverton', pay: 'Bank transfer\nRiverton Savings · Northwind Labs\nReference: NWL-2027-031' },
    date: '16 April 2027', note: 'Includes 30 days of free bug fixes after launch.',
    items: ['Loyalty web app: design|1|2400', 'Loyalty web app: development|62|85', 'Hosting setup (12 months)|1|360', 'Staff training session|2|120'],
  })),
  inv('in4c-bold-quote', 'w4cInvBold', 'crimson', 'oswald-sourcesans', 'Contractor quote / estimate', ['real-estate', 'business'], ['quote', 'estimate', 'contractor', 'construction'], firm('Delgado Build', 'Renovations and extensions', 'delgadobuild', '+1 555 0195', 'Unit 6, Mill Road Yard', {
    head: 'Quote', icon: 'lucide:hammer', labels: { mark: 'hex', no: 'Q-2027-088', due: '30 June 2027', tax: '7', to: 'Mr and Mrs Park\n31 Elm Road\nLakeview County', pay: '30% deposit to book a start date\nBalance in two stages' },
    date: '1 June 2027', note: 'Price fixed for 30 days. Excludes kitchen units and appliances.',
    items: ['Foundations and groundworks|1|6800', 'Walls, roof and windows|1|14500', 'Electrics and plumbing|1|4200', 'Plastering and decorating|1|2900', 'Skip hire|3|240'],
  })),
  inv('in4c-bold-tutor', 'w4cInvBold', 'lavender', 'jakarta-jakarta', 'Tutoring invoice', ['education'], ['tutor', 'lessons', 'school', 'monthly-invoice'], firm('Clear Steps Tutoring', 'Maths & physics, grades 6–12', 'clearsteps', '+1 555 0125', '12 Elm Court, Northgate', {
    icon: 'lucide:graduation-cap', labels: { no: 'CS-0412', due: '7 May 2027', tax: '0', to: 'Mrs Rachel Stone\n(for Ben Stone, Grade 9)\n8 Hill Road, Northgate', pay: 'Bank transfer or cash at the next lesson' },
    date: '30 April 2027', note: 'Ben has improved a lot in algebra this month.',
    items: ['Maths lesson, 1 hour|4|45', 'Physics lesson, 1 hour|2|45', 'Exam practice pack|1|25'],
  })),

  /* ---- stripe ---- */
  inv('in4c-stripe-agency', 'w4cInvStripe', 'coral', 'poppins-dmsans', 'Marketing agency invoice', ['marketing'], ['agency', 'marketing', 'retainer', 'invoice-template'], firm('Loudhouse Agency', 'Campaigns people remember', 'loudhouse', '+1 555 0151', '9 Print Works, Northgate', {
    icon: 'lucide:megaphone', labels: { no: 'LH-27-0318', due: '15 April 2027', tax: '8', to: 'Copper Kettle Coffee\nAttn: Hannah Pierce\n2 Market Lane, Riverton', pay: 'Bank transfer within 15 days\nReference LH-27-0318' },
    date: '31 March 2027', note: 'Payment is due within 15 days. Late payments may incur a 2% monthly fee.',
    items: ['Monthly retainer, March|1|3500', 'Reel production|6|220', 'Paid social budget (pass-through)|1|1800', 'Tasting day staffing|3|160'],
  })),
  inv('in4c-stripe-it', 'w4cInvStripe', 'sky', 'grotesk-plex', 'IT services invoice', ['technology', 'business'], ['it-services', 'tech-support', 'monthly-invoice', 'managed-services'], firm('Bytefix IT', 'Support for small offices', 'bytefix', '+1 555 0102', '17 Station Road, Riverton', {
    icon: 'lucide:wrench', labels: { mark: 'square', no: 'BF-11-2027', due: '15 December 2027', tax: '10', to: 'Greenleaf Studio\nAccounts Payable\n3 Tannery Yard, Riverton', pay: 'Direct debit on the due date' },
    date: '30 November 2027',
    items: ['Managed support (35 users)|35|22', 'Server maintenance|1|240', 'New laptop setup|3|90', 'Backup storage, 2 TB|1|48'],
  })),
  inv('in4c-stripe-catering', 'w4cInvStripe', 'terracotta', 'dmserif-dmsans', 'Catering invoice', ['food', 'celebration'], ['catering', 'event-catering', 'food-service', 'chef'], firm('Table for Twelve', 'Dinners cooked in your home', 'table12', '+1 555 0123', 'Port Ellery', {
    icon: 'lucide:chef-hat', labels: { no: 'T12-0611', due: '21 June 2027', tax: '7', discount: '80', to: 'Chloe Martin\nConfetti Lane Events\nPort Ellery', pay: 'Bank transfer, card or cheque' },
    date: '11 June 2027', note: 'Thank you for having us at the garden party! Discount for a returning client.',
    items: ['Garden party menu, per guest|40|38', 'Canapés, per dozen|10|24', 'Service staff, per hour|12|30', 'Equipment hire|1|150'],
  })),
  inv('in4c-stripe-print', 'w4cInvStripe', 'sunshine', 'alfa-worksans', 'Print shop invoice', ['business', 'retro'], ['print-shop', 'printing', 'small-business', 'order-invoice'], firm('Inkwell Print Co.', 'Cards, signs and banners in 24 h', 'inkwellprint', '+1 555 0179', '22 Mill Street, Riverton', {
    icon: 'lucide:printer', labels: { mark: 'square', no: 'IPC-5521', due: '20 August 2027', tax: '8', to: 'Riverlight Festival\nFestival Office\n3 Wharf Street, Riverton', pay: 'Card, bank transfer or account' },
    date: '6 August 2027',
    items: ['A2 posters|500|1.2', 'Stage banners 3 × 1 m|6|85', 'Wristbands|8000|0.08', 'Volunteer badges|120|1.5'],
  })),
  inv('in4c-stripe-receipt', 'w4cInvStripe', 'emerald', 'playfair-lato', 'Payment receipt', ['business', 'food'], ['receipt', 'payment-receipt', 'paid', 'shop'], firm('Willow Brook Farm', 'Vegetables, eggs and honey', 'willowbrook', '+1 555 0167', 'Willow Brook Lane, Lakeview County', {
    head: 'Receipt', icon: 'lucide:wheat', labels: { mark: 'leaf', no: 'R-20714', tax: '0', to: 'Morning Ritual Café\n4 Riverside Street\nRiverton', totalLabel: 'Paid in full', pay: 'Paid by card on 14 July 2027' },
    date: '14 July 2027', note: 'Thank you for buying local. This receipt confirms payment in full.',
    items: ['Free-range eggs, tray of 30|6|11', 'Wildflower honey, 340 g|12|7.5', 'Seasonal veg box, café size|2|36'],
  })),
  inv('in4c-stripe-salon', 'w4cInvStripe', 'blush', 'tiro-cormorant', 'Beauty salon invoice', ['beauty'], ['salon', 'beauty', 'bridal', 'services-invoice'], firm('Studio Bella', 'Hair, colour and bridal styling', 'studiobella', '+1 555 0127', '7 Arcade Row, Riverton', {
    labels: { no: 'SB-2027-207', due: '1 September 2027', tax: '5', to: 'Ms Clara Bennett\n(Wedding party, 21 August)', pay: 'Deposit paid: $150\nBalance by bank transfer' },
    date: '22 August 2027', note: 'It was a joy to be part of your wedding day.',
    items: ['Bridal hair and trial|1|320', 'Bridesmaid styling|4|85', 'Make-up artist|1|260', 'Travel to venue|1|40'],
  })),

  /* ---- minimal ---- */
  inv('in4c-min-consult', 'w4cInvMinimal', 'mono', 'grotesk-plex', 'Consultant invoice, minimal', ['business', 'minimal'], ['consultant', 'hourly-invoice', 'professional', 'black-and-white'], firm('Kapoor Cloud', 'Cloud architecture consulting', 'kapoorcloud', '+1 555 0139', 'Riverton', {
    labels: { no: '2027-019', due: '30 May 2027', tax: '0', to: 'Harbor Insurance Group\nInnovation Team\n1 Harbour Plaza, Riverton', pay: 'Bank transfer\nKapoor Cloud · Riverton Savings' },
    date: '15 May 2027',
    items: ['Architecture review|16|140', 'Security workshop|1|900', 'Written recommendations|1|600'],
  })),
  inv('in4c-min-writer', 'w4cInvMinimal', 'paper', 'playfair-lato', 'Writer and editor invoice', ['education'], ['writer', 'editor', 'copywriting', 'freelancer'], firm('Corwin Editorial', 'Editing & ghost-writing', 'corwin', '+1 555 0184', 'Riverton', {
    labels: { no: 'CE-044', due: '31 July 2027', tax: '0', to: 'Harbourside Books\nAttn: Editorial Director\n12 Quay Street, Port Ellery', pay: 'Bank transfer within 30 days' },
    date: '1 July 2027',
    items: ['Structural edit, 82,000 words|1|2900', 'Line edit, chapters 1–6|1|1400', 'Author call|3|60'],
  })),
  inv('in4c-min-studio', 'w4cInvMinimal', 'sky', 'dmserif-dmsans', 'Music studio invoice', ['music'], ['recording-studio', 'music', 'session', 'artist'], firm('Clarke Music', 'Lessons, sessions & recording', 'clarkemusic', '+1 555 0105', 'Lakeview County', {
    labels: { no: 'CM-118', due: '12 March 2027', tax: '0', to: 'The Rivermen (band)\nc/o Jamie Wells', pay: 'Bank transfer or cash' },
    date: '26 February 2027',
    items: ['Studio recording, per hour|10|55', 'Mixing, per song|4|120', 'Session piano|2|80'],
  })),
  inv('in4c-min-quote', 'w4cInvMinimal', 'stone', 'notoserif-playfair', 'Interior design quote, minimal', ['real-estate', 'minimal'], ['quote', 'interior-design', 'estimate', 'home'], firm('Laurent Interiors', 'Living spaces · Kitchens · Styling', 'laurentinteriors', '+1 555 0156', 'Riverton', {
    head: 'Quote', labels: { no: 'LI-Q-2027-12', due: '30 April 2027', tax: '7', to: 'Ms Natalie Brooks\n12 Linden Row, Riverton', pay: '40% deposit on acceptance\nBalance on completion' },
    date: '31 March 2027',
    items: ['Design concept, living and dining|1|1800', 'Furniture sourcing|1|900', 'Curtains and blinds (fitted)|5|340', 'Styling day|1|450'],
  })),
  inv('in4c-min-tour', 'w4cInvMinimal', 'ocean', 'jakarta-jakarta', 'Travel booking invoice', ['travel'], ['travel-agency', 'tour-booking', 'holiday', 'booking-invoice'], firm('Bluewave Journeys', 'Small-group island trips', 'bluewave', '+1 555 0188', 'Harbour Road, Port Ellery', {
    labels: { no: 'BW-7731', due: '15 April 2027', tax: '0', discount: '100', to: 'Jo Lambert & Sam Reid\n4 Cliff Road, Northgate', pay: 'Deposit $400 received\nBalance by bank transfer' },
    date: '1 March 2027', note: 'Early-booking discount applied.',
    items: ['Island Escape, 8 days, twin share|2|1290', 'Single snorkel tour upgrade|2|45', 'Travel insurance|2|62'],
  })),
  inv('in4c-min-vet', 'w4cInvMinimal', 'mint', 'poppins-dmsans', 'Veterinary clinic invoice', ['health', 'kids'], ['vet', 'veterinary', 'pets', 'clinic-invoice'], firm('Happy Paws Clinic', 'Care for cats, dogs and small pets', 'happypaws', '+1 555 0121', '9 Meadow Road, Lakeview County', {
    labels: { no: 'HP-32019', due: '22 May 2027', tax: '5', to: 'Mr Ethan Clarke\n(Pet: Biscuit, beagle)', pay: 'Paid at reception or online' },
    date: '8 May 2027', note: 'Biscuit’s next vaccination is due in May 2028.',
    items: ['Consultation|1|55', 'Annual vaccination|1|68', 'Flea and worm treatment|1|32', 'Nail clip|1|12'],
  })),

  /* ---- side ---- */
  inv('in4c-side-law', 'w4cInvSide', 'ivory', 'cinzel-garamond', 'Law firm invoice', ['business', 'elegant'], ['law-firm', 'legal-fees', 'attorney', 'professional'], firm('Vance & Holloway', 'Attorneys at law', 'vanceholloway', '+1 555 0142', '14 Linden Row, Riverton', {
    icon: 'lucide:scale', labels: { no: 'VH-2027-0412', due: '6 May 2027', tax: '8', to: 'Mr Henrik Dahl\n2 Quay Lane\nRiverton', project: 'Purchase of 7 Quay Lane', pay: 'Client account: Riverton Savings\nReference VH-2027-0412' },
    date: '22 April 2027', note: 'Payable within 14 days of the invoice date.',
    items: ['Conveyancing fee|1|1650', 'Local authority searches|1|240', 'Land registry fee|1|190', 'Bank transfer fee|1|35'],
  })),
  inv('in4c-side-gym', 'w4cInvSide', 'lime', 'anton-roboto', 'Personal training invoice', ['fitness'], ['personal-trainer', 'gym', 'coaching', 'fitness-invoice'], firm('Iron Hour Gym', 'Strength coaching', 'ironhour', '+1 555 0190', '44 Foundry Lane, Northgate', {
    icon: 'lucide:dumbbell', labels: { mark: 'hex', no: 'IH-0309', due: '10 March 2027', tax: '0', to: 'Dana Morales\n6 Station Road, Northgate', project: '12-week beginner programme', pay: 'Card at the front desk', thanks: 'Keep lifting!' },
    date: '1 March 2027',
    items: ['Personal training session|8|45', 'Nutrition plan|1|60', 'Monthly membership|1|49'],
  })),
  inv('in4c-side-dev', 'w4cInvSide', 'royal', 'jakarta-jakarta', 'Software project invoice', ['technology'], ['software', 'app-development', 'project-invoice', 'tech'], firm('Lumen Analytics', 'Data you can act on', 'lumen', '+1 555 0100', 'Riverton Innovation Hub', {
    icon: 'lucide:chart-line', labels: { mark: 'hex', no: 'LA-INV-2241', due: '30 September 2027', tax: '10', to: 'Harbor Supply Co.\nFinance Department\n90 Quay Street, Riverton', project: 'Warehouse dashboard', pay: 'Bank transfer, 30 days' },
    date: '31 August 2027', note: 'Annual plan renews on 1 September 2028.',
    items: ['Team plan, annual|1|4800', 'Custom dashboard build|1|2600', 'Data connection setup|3|250'],
  })),
  inv('in4c-side-florist', 'w4cInvSide', 'blush', 'cormorant-vibes', 'Florist invoice for weddings', ['love', 'celebration'], ['florist', 'wedding-flowers', 'flowers', 'event-invoice'], firm('Bloom Theory', 'Weddings · Events · Weekly flowers', 'bloomtheory', '+1 555 0131', '3 Garden Row, Riverton', {
    icon: 'lucide:flower-2', labels: { no: 'BT-0821', due: '10 August 2027', tax: '6', to: 'Ms Clara Bennett\n18 Mill Street, Riverton', project: 'Wedding, 21 August 2027', pay: 'Deposit $300 received\nBalance by bank transfer' },
    date: '20 July 2027', note: 'Flowers delivered and set up on the morning of the wedding.',
    items: ['Bridal bouquet|1|180', 'Bridesmaid posies|4|60', 'Buttonholes|8|14', 'Table centrepieces|10|55', 'Arch installation|1|420'],
  })),
  inv('in4c-side-auto', 'w4cInvSide', 'slate', 'oswald-sourcesans', 'Auto repair invoice', ['business'], ['auto-repair', 'mechanic', 'garage', 'car-service'], firm('Hayes Auto Works', 'Servicing, repairs and hybrids', 'hayesauto', '+1 555 0174', 'Unit 2, Forge Road, Northgate', {
    icon: 'lucide:car', labels: { mark: 'hex', no: 'HAW-6630', due: '18 October 2027', tax: '8', to: 'Mrs Rachel Stone\n8 Hill Road, Northgate', project: 'Vehicle: blue hatchback, reg. SAMPLE1', pay: 'Paid on collection by card' },
    date: '18 October 2027', note: '12-month warranty on parts and labour.',
    items: ['Full service|1|189', 'Front brake pads|1|96', 'Labour, per hour|2|72', 'Wiper blades|2|14'],
  })),
  inv('in4c-side-bakery', 'w4cInvSide', 'coral', 'fredoka-nunito', 'Bakery wholesale invoice', ['food'], ['bakery', 'wholesale', 'cafe-supply', 'order-invoice'], firm('Rise & Crumb', 'Sourdough · Cakes · Wholesale', 'riseandcrumb', '+1 555 0172', '11 Baker Street, Riverton', {
    icon: 'lucide:croissant', labels: { no: 'RC-W-0915', due: '30 September 2027', tax: '0', to: 'Morning Ritual Café\n4 Riverside Street\nRiverton', project: 'Weekly wholesale, September', pay: 'Monthly account, bank transfer', thanks: 'Thank you, neighbour!' },
    date: '15 September 2027',
    items: ['Sourdough loaves|48|4.2', 'Croissants|160|1.1', 'Cinnamon buns|80|1.4', 'Celebration cake, 10 in|1|42'],
  })),
];
