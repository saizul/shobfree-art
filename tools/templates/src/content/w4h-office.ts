/** W4-H letterheads, invoices, multi-page reports & proposals, tri-fold brochures. Fictional organisations. */
import type { Entry } from '../catalog.ts';
import { hh, S } from './w4h-def.ts';

const lh = hh('letterhead');
const iv = hh('invoice');
const rc = hh('report-cover');
const br = hh('brochure');

const LETTER = 'Thank you for meeting with our team last week. As discussed, we are pleased to confirm the next steps for the project and the timeline we agreed together.\nOur team will begin on Monday 3 May, starting with a short discovery workshop at your offices. We will share a written summary within five working days, followed by the first draft of the recommendations by the end of the month.\nIf anything changes on your side, or if you have questions in the meantime, please contact me directly. We look forward to working with you.';
const LETTER2 = 'We are delighted to welcome your child to our school community for the new academic year. This letter includes important dates and information to help your family prepare.\nThe first day of term is Wednesday 1 September. Gates open at 8:15 am and lessons begin at 8:40 am. Please make sure uniform, PE kit and water bottles are clearly labelled.\nOur class teachers will hold short welcome meetings during the first week. We look forward to a happy and successful year together.';

export const W4H_LETTERS: Entry[] = [
  lh('lh4h-edge-consult', 'h4LetterEdge', 'forest', 'poppins-dmsans', 'Consulting company letterhead (green edge)', ['topic:business', 'letterhead', 'business letter', 'consulting', 'corporate stationery', 'company letter'], {
    brand: 'Greenleaf Consulting', kicker: 'Strategy · Sustainability · Growth', icon: 'lucide:leaf', place: '200 Harbour Street, Suite 4, Portview', phone: '+1 555 0120', email: 'hello@greenleaf.example', web: 'greenleaf.example',
    date: '22 April 2027', labels: { to: 'Ms. Laura Bennett|Operations Director|Northwind Analytics|18 Market Square, Portview', legal: 'Greenleaf Consulting Ltd · Registered in Portview No. 0123456' }, head: 'Re: Sustainability review — next steps', body: LETTER, name: 'Daniel Okafor', role: 'Managing Partner',
  }),
  lh('lh4h-edge-school', 'h4LetterEdge', 'royal', 'playfair-lato', 'School letterhead (navy)', ['topic:education', 'school letterhead', 'school letter', 'parents letter', 'academy stationery', 'official letter'], {
    brand: 'Riverside Academy', kicker: 'Learning · Character · Community', icon: 'lucide:graduation-cap', place: '14 Meadow Lane, Riverside', phone: '+1 555 0101', email: 'office@riverside.example', web: 'riverside.example',
    date: '20 August 2027', labels: { to: 'Parents and Guardians|Year 3 families', close: 'With warm wishes,' }, head: 'Welcome to the new school year', body: LETTER2, name: 'Dr. Anita Shah', role: 'Principal',
  }),
  lh('lh4h-edge-clinic', 'h4LetterEdge', 'ocean', 'jakarta-jakarta', 'Medical clinic letterhead', ['topic:health', 'clinic letterhead', 'medical letter', 'doctor letterhead', 'healthcare stationery', 'referral letter'], {
    brand: 'Oak Avenue Family Clinic', kicker: 'General practice · Family health', icon: 'lucide:stethoscope', place: '22 Oak Avenue, Lakeside', phone: '+1 555 0105', email: 'reception@oakclinic.example', web: 'oakclinic.example',
    date: '5 March 2027', labels: { to: 'Mr. Thomas Reid|42 Willow Close|Lakeside' }, head: 'Your annual health check appointment', body: 'This is a friendly reminder that your annual health check is due. Regular check-ups help us spot small problems early and keep you well.\nPlease call reception or book online to choose a time that suits you. The appointment takes about twenty minutes and includes a blood pressure check and a short review of any medicines.\nIf you have already booked, please ignore this letter. We look forward to seeing you.', name: 'Dr. Priya Raman', role: 'General Practitioner',
  }),
  lh('lh4h-corner-agency', 'h4LetterCorner', 'coral', 'montserrat-opensans', 'Creative agency letterhead (geometric corner)', ['topic:marketing', 'agency letterhead', 'creative studio', 'business letter', 'modern stationery', 'design agency'], {
    brand: 'Brightside Studio', kicker: 'Brand & digital design agency', place: '9 Canal Yard, Eastbank', phone: '+1 555 0147', email: 'studio@brightside.example', web: 'brightside.example',
    date: '12 May 2027', labels: { to: 'Mr. Sam Patel|Founder, Mossy Mug Ceramics|3 Kiln Lane, Eastbank' }, head: 'Proposal: brand refresh and online shop', body: LETTER, name: 'Maya Lindqvist', role: 'Creative Director',
  }),
  lh('lh4h-corner-build', 'h4LetterCorner', 'sunshine', 'oswald-sourcesans', 'Construction company letterhead', ['topic:real-estate', 'construction letterhead', 'builder', 'contractor letter', 'company stationery', 'quote letter'], {
    brand: 'BuildRight Contractors', kicker: 'Renovations · Extensions · New builds', place: 'Unit 6, Forge Park, Northfield', phone: '+1 555 0137', email: 'quotes@buildright.example', web: 'buildright.example',
    date: '30 June 2027', labels: { to: 'Mrs. Helen Moore|7 Orchard Road|Northfield' }, head: 'Quotation for kitchen extension', body: 'Thank you for inviting us to quote for your kitchen extension. Following our site visit, please find our detailed quotation enclosed.\nThe price includes foundations, structural work, roofing, glazing, electrics and plastering. Kitchen units and appliances are excluded as agreed. We estimate eight to ten weeks on site, starting in September.\nThis quotation is valid for 60 days. We would be glad to answer any questions.', name: 'Mark Ellis', role: 'Project Manager',
  }),
  lh('lh4h-corner-charity', 'h4LetterCorner', 'lavender', 'poppins-dmsans', 'Charity letterhead (thank-you letter)', ['topic:nonprofit', 'charity letterhead', 'donation thank you', 'nonprofit stationery', 'fundraising letter', 'letter'], {
    brand: 'Open Pages Literacy Trust', kicker: 'Every child a reader', place: '55 Library Row, Southgate', phone: '+1 555 0160', email: 'hello@openpages.example', web: 'openpages.example',
    date: '2 December 2027', labels: { to: 'Ms. Grace Kim|11 Elm Terrace|Southgate', close: 'With heartfelt thanks,' }, head: 'Thank you for your generous gift', body: 'Thank you so much for your donation to our winter book appeal. Your gift will put a bag of brand-new books into the hands of twelve children this season.\nThis year our volunteers have run reading clubs in nine primary schools, and more than 400 children have joined. Supporters like you make that possible.\nWe will send you a short update in the spring so you can see the difference you have made.', name: 'Rebecca Owusu', role: 'Director',
  }),
  lh('lh4h-mono-law', 'h4LetterMono', 'ivory', 'cinzel-garamond', 'Law firm letterhead (classic monogram)', ['topic:business', 'law firm letterhead', 'legal letter', 'solicitor', 'classic stationery', 'formal letter'], {
    brand: 'Hartwell & Grey', kicker: 'Solicitors · Est. 1987', place: '1 Chancery Court, Oldtown', phone: '+1 555 0102', email: 'enquiries@hartwellgrey.example', web: 'hartwellgrey.example',
    date: '17 February 2027', labels: { to: 'Mr. Oliver Grant|28 Crescent Gardens|Oldtown', close: 'Yours sincerely,', hf: 'cinzel' }, head: 'Your property purchase: 14 Linden Square', body: 'Thank you for instructing us in connection with your purchase. We have now received the draft contract and title documents from the seller’s solicitors.\nWe will review these carefully and raise any enquiries. In the meantime, please complete the enclosed questionnaire and return it with proof of identity at your earliest convenience.\nWe will keep you informed at each stage. Please do not hesitate to contact me with any questions.', name: 'Catherine Grey', role: 'Partner',
  }),
  lh('lh4h-mono-wedding', 'h4LetterMono', 'blush', 'cormorant-vibes', 'Wedding planner letterhead', ['topic:love', 'wedding planner', 'letterhead', 'elegant stationery', 'event planner', 'client letter'], {
    brand: 'Rose & Ribbon Events', kicker: 'Weddings & celebrations', place: '6 Mews Lane, Ashcombe', phone: '+1 555 0156', email: 'hello@roseandribbon.example', web: 'roseandribbon.example',
    date: '9 January 2027', labels: { to: 'Clara Hughes & James Carter', close: 'With love,' }, head: 'Your wedding day timeline', body: 'It was a joy to meet you both last week. Please find enclosed the first draft of your wedding day timeline, from hair and make-up at 9 am to the last dance at midnight.\nNext month we will finalise the floral design and table plan. If you have any changes or ideas, simply note them on the timeline and send it back.\nWe cannot wait to bring your day to life.', name: 'Isabella Rose', role: 'Lead Planner',
  }),
  lh('lh4h-mono-architect', 'h4LetterMono', 'mono', 'grotesk-plex', 'Architecture studio letterhead (minimal)', ['topic:minimal', 'architect letterhead', 'minimal stationery', 'studio letter', 'black and white', 'design studio'], {
    brand: 'Atelier Norde', kicker: 'Architecture & interiors', place: '40 Quarry Lane, Westmoor', phone: '+1 555 0118', email: 'office@norde.example', web: 'norde.example',
    date: '3 October 2027', labels: { to: 'Lakeside Library Trust|Attn. Board of Trustees', hf: 'space-grotesk' }, head: 'Concept design submission — Lakeside Library', body: LETTER, name: 'Jonas Nordström', role: 'Founding Architect',
  }),
];

export const W4H_INVOICES: Entry[] = [
  iv('iv4h-bold-design', 'h4InvoiceBold', 'coral', 'montserrat-opensans', 'Design studio invoice (bold, computed totals)', ['topic:business', 'invoice', 'freelance invoice', 'design invoice', 'billing', 'amount due'], {
    brand: 'Brightside Studio', place: '9 Canal Yard, Eastbank', email: 'studio@brightside.example', date: '1 June 2027',
    labels: { no: 'INV-2027-061', due: '15 June 2027', to: 'Mossy Mug Ceramics|Sam Patel|3 Kiln Lane, Eastbank', tax: '10', taxName: 'Tax', cur: '$', bank: 'Bank: Harbour Bank|Account: Brightside Studio Ltd|Account no.: 0001 2345 6789|Reference: INV-2027-061' },
    items: ['Brand identity design|1|2400', 'Packaging labels (set of 6)|6|180', 'Website design (5 pages)|5|320', 'Photography art direction|1|450'], note: 'Payment due within 14 days. Late payments may incur a 2% monthly charge.',
  }),
  iv('iv4h-bold-cleaning', 'h4InvoiceBold', 'ocean', 'poppins-dmsans', 'Cleaning service invoice', ['topic:business', 'invoice', 'cleaning invoice', 'service invoice', 'small business', 'billing'], {
    brand: 'Fresh Nest Cleaning', place: 'Northfield', email: 'accounts@freshnest.example', date: '31 March 2027',
    labels: { no: 'FN-0342', due: '14 April 2027', to: 'Harper Dental Practice|Accounts Payable|14 High Street', tax: '8', cur: '$', bank: 'Pay online: pay.freshnest.example|Or transfer to account 4455 0099' },
    items: ['Office cleaning (weekly)|4|180', 'Window cleaning|1|120', 'Carpet deep clean|2|95', 'Consumables and supplies|1|42'], note: 'Thank you for choosing Fresh Nest. Payment terms: 14 days.',
  }),
  iv('iv4h-bold-photo', 'h4InvoiceBold', 'dusk', 'dmserif-dmsans', 'Photographer invoice', ['topic:business', 'invoice', 'photography invoice', 'freelancer', 'creative billing', 'wedding photographer'], {
    brand: 'Golden Frame Photography', place: 'Ashcombe', email: 'hello@goldenframe.example', date: '20 June 2027',
    labels: { no: 'GF-118', due: '4 July 2027', to: 'Clara Hughes & James Carter|7 Orchard Road, Ashcombe', tax: '0', cur: '$', bank: 'Deposit received: $500|Balance by bank transfer|Sort code 00-11-22 · Account 33445566', thanks: 'Congratulations again!' },
    items: ['Wedding day coverage (8 hours)|1|1800', 'Second photographer|1|400', 'Engagement session|1|250', 'Fine-art album (30 pages)|1|380'], note: 'Final gallery delivered within 6 weeks of full payment.',
  }),
  iv('iv4h-side-freelance', 'h4InvoiceSide', 'lavender', 'jakarta-jakarta', 'Freelancer invoice (side column)', ['topic:business', 'invoice', 'freelance invoice', 'consultant invoice', 'hourly billing', 'modern invoice'], {
    brand: 'Nadia Kerr — Copywriting', icon: 'lucide:pen-tool', place: 'Westmoor', email: 'nadia@kerrwrites.example', web: 'kerrwrites.example', date: '30 April 2027', head: 'Website copy and blog articles — April',
    labels: { no: '2027-014', due: '14 May 2027', to: 'Northwind Analytics|Marketing team|18 Market Square', tax: '0', cur: '$', bank: 'Bank transfer to N. Kerr|Account 7788 1122|Or PayPal: nadia@kerrwrites.example' },
    items: ['Homepage and about page copy|1|650', 'Blog articles (1,000 words)|4|220', 'Email newsletter template|1|180', 'Editing hours|3|60'], note: 'Thank you! Payment within 14 days, please.',
  }),
  iv('iv4h-side-repair', 'h4InvoiceSide', 'sunshine', 'oswald-sourcesans', 'Repair shop invoice', ['topic:technology', 'invoice', 'repair invoice', 'service bill', 'parts and labour', 'receipt'], {
    brand: 'FixIt Phone & Tablet Repair', icon: 'lucide:wrench', place: '5 Station Arcade', phone: '+1 555 0109', email: 'help@fixit.example', date: '14 May 2027', head: 'Repair job #5521',
    labels: { no: 'FX-5521', due: 'Paid on collection', to: 'Ms. Jordan Lee|+1 555 0177', tax: '8', cur: '$', bank: 'Paid by card|Warranty: 90 days on parts and labour' },
    items: ['Screen replacement (phone)|1|119', 'Tempered glass protector|1|15', 'Diagnostic and cleaning|1|0'], note: 'Keep this invoice as proof of warranty.',
  }),
  iv('iv4h-side-tutor', 'h4InvoiceSide', 'mint', 'poppins-dmsans', 'Tutoring invoice (monthly lessons)', ['topic:education', 'invoice', 'tutoring invoice', 'lesson fees', 'monthly billing', 'parents'], {
    brand: 'BrightPath Tutoring', icon: 'lucide:graduation-cap', place: '12 Hill Street', phone: '+1 555 0142', email: 'fees@brightpath.example', date: '1 October 2027', head: 'Lessons for Ethan Moore — September',
    labels: { no: 'BP-2027-0930', due: '10 October 2027', to: 'Mrs. Helen Moore|7 Orchard Road, Northfield', tax: '0', cur: '$', bank: 'Bank transfer: BrightPath Tutoring|Account 5566 7788|Reference: student name' },
    items: ['Maths 1:1 lessons (1 hour)|4|40', 'English small group|4|22', 'Practice exam pack|1|15'], note: 'A sibling discount of 10% applies from the second child.',
  }),
  iv('iv4h-line-consult', 'h4InvoiceLine', 'slate', 'grotesk-plex', 'Consulting invoice (minimal)', ['topic:business', 'invoice', 'minimal invoice', 'consulting', 'professional services', 'clean design'], {
    brand: 'Greenleaf Consulting', place: '200 Harbour Street, Portview', email: 'accounts@greenleaf.example', web: 'greenleaf.example', date: '31 May 2027', name: 'Daniel Okafor',
    labels: { no: 'GL-2027-044', due: '30 June 2027', to: 'Northwind Analytics|Laura Bennett|18 Market Square, Portview', tax: '10', disc: '5', cur: '$', bank: 'Harbour Bank · Account 0099 1122 3344' },
    items: ['Sustainability review workshop|1|3200', 'Carbon baseline analysis|1|2800', 'Recommendations report|1|1900', 'Follow-up advisory (hours)|6|180'], note: 'Net 30. Please quote the invoice number with your payment.',
  }),
  iv('iv4h-line-bakery', 'h4InvoiceLine', 'terracotta', 'dmserif-dmsans', 'Bakery catering invoice', ['topic:food', 'invoice', 'catering invoice', 'bakery', 'event order', 'small business'], {
    brand: 'Rosewood Bakery', place: '62 Rosewood Lane', phone: '+1 555 0161', email: 'orders@rosewoodbakery.example', date: '18 August 2027', name: 'Ana Rossi',
    labels: { no: 'RB-0815', due: '25 August 2027', to: 'Riverside Academy PTA|Summer fair order', tax: '5', cur: '$', bank: 'Cash, card or transfer to account 1212 3434' },
    items: ['Cupcakes (dozen)|8|28', 'Celebration cake (12-inch)|1|85', 'Sourdough loaves|10|7', 'Delivery and set-up|1|25'], note: 'Thank you for supporting a local bakery!',
  }),
  iv('iv4h-line-gardening', 'h4InvoiceLine', 'forest', 'montserrat-opensans', 'Gardening service invoice', ['topic:nature', 'invoice', 'gardening invoice', 'landscaping', 'service invoice', 'lawn care'], {
    brand: 'Green Thumb Gardens', place: 'Serving Lakeside', phone: '+1 555 0163', email: 'hello@greenthumb.example', date: '30 September 2027', name: 'Ravi Shah',
    labels: { no: 'GT-219', due: '14 October 2027', to: 'Mr. Thomas Reid|42 Willow Close, Lakeside', tax: '0', cur: '$', bank: 'Transfer to Green Thumb Gardens · 6655 4433' },
    items: ['Lawn mowing (fortnightly)|2|35', 'Hedge trimming|1|90', 'Autumn bulb planting|1|120', 'Green waste removal|1|30'], note: 'Book your winter tidy now and save 10%.',
  }),
];

export const W4H_REPORTS: Entry[] = [
  rc('rc4h-annual-charity', 'h4ReportAnnual', 'lavender', 'poppins-dmsans', 'Nonprofit annual report (multi-page)', ['topic:nonprofit', 'annual report', 'charity report', 'impact report', 'multi-page document', 'report template'], {
    kicker: 'Annual impact report', head: 'A Year of Reading', sub: 'How 400 children discovered the joy of books in 2026', brand: 'Open Pages Literacy Trust', date: 'Published March 2027', labels: { photo: 'books' },
    quote: 'Every book we hand over is a door opened. Thank you to every volunteer, school and donor who made this year possible.', author: 'Rebecca Owusu, Director',
    slides: [
      S('bullets', 'Our year at a glance', 'In 2026 we expanded from five to nine partner schools and trained 64 new reading volunteers. Children in our clubs read an average of 22 books each over the year.', ['9 partner primary schools', '412 children in weekly reading clubs', '3,100 new books gifted', '64 trained volunteers']),
      S('stats', 'Reading progress', 'Average reading age gain after one year in a club, by school year group.', undefined, [{ v: '0.8', l: 'Year 2 (years)' }, { v: '1.1', l: 'Year 3' }, { v: '1.3', l: 'Year 4' }, { v: '1.6', l: 'Year 5' }]),
      S('table', 'Finances', 'Every pound and dollar is accounted for. Full audited accounts are available on our website.', ['Item|2025|2026', 'Donations|$84,200|$112,600', 'Grants|$40,000|$55,000', 'Programme costs|$98,300|$131,900', 'Running costs|$18,100|$21,400']),
      S('steps', 'Looking ahead', 'Our plans for 2027.', ['Reach 12 schools|Three new partners in the east of the city', 'Family reading nights|Monthly events for parents and carers', 'Book bus pilot|A mobile library for summer holidays']),
    ],
  }),
  rc('rc4h-annual-company', 'h4ReportAnnual', 'midnight', 'grotesk-plex', 'Company annual report (corporate)', ['topic:business', 'annual report', 'company report', 'corporate report', 'financial results', 'multi-page'], {
    kicker: 'Annual report 2026', head: 'Building Smarter Data', sub: 'Results, highlights and the road ahead', brand: 'Northwind Analytics', date: 'April 2027', labels: { photo: 'city' },
    quote: 'We grew revenue by 28% while keeping our promise: clear data, honest advice, happy clients.', author: 'Elena Marsh, CEO',
    slides: [
      S('bullets', 'Highlights', 'A record year for growth, hiring and client satisfaction.', ['Revenue up 28% to $24.6 million', '42 new team members across 4 cities', 'Client satisfaction score of 9.1 / 10', 'Launched two new analytics products']),
      S('stats', 'Revenue growth', 'Annual revenue in millions of dollars.', undefined, [{ v: '11.2', l: '2022' }, { v: '14.8', l: '2023' }, { v: '19.2', l: '2024' }, { v: '24.6', l: '2026' }]),
      S('table', 'Key figures', 'Selected results compared with the previous year.', ['Measure|2025|2026', 'Revenue|$19.2m|$24.6m', 'Operating margin|14%|17%', 'Clients|960|1,210', 'Employees|138|180']),
      S('steps', 'Strategy for 2027', undefined, ['Expand to Europe|Open our first office in Lisbon', 'AI-assisted insights|Faster reports for every client', 'Carbon neutral|Offices on renewable power by year end']),
    ],
  }),
  rc('rc4h-annual-school', 'h4ReportAnnual', 'emerald', 'playfair-lato', 'School annual review report', ['topic:education', 'school report', 'annual review', 'school year review', 'prospectus', 'multi-page'], {
    kicker: 'Annual review', head: 'Our Year at Riverside', sub: 'Achievements, events and thanks — 2026/27', brand: 'Riverside Academy', date: 'July 2027', labels: { photo: 'school' },
    quote: 'Our students have shown curiosity, kindness and resilience all year. I could not be prouder of our community.', author: 'Dr. Anita Shah, Principal',
    slides: [
      S('bullets', 'Year highlights', undefined, ['New science lab opened in October', 'Choir reached the regional final', '97% attendance across the school', 'Eco club planted 300 trees']),
      S('stats', 'Reading for pleasure', 'Books borrowed from the library per term.', undefined, [{ v: '2,140', l: 'Autumn' }, { v: '2,680', l: 'Spring' }, { v: '3,050', l: 'Summer' }]),
      S('steps', 'Next year', undefined, ['Outdoor classroom|Built with PTA funds', 'Coding club for all ages|Lunchtime and after school', 'Wellbeing week|Every term']),
    ],
  }),
  rc('rc4h-proposal-web', 'h4Proposal', 'coral', 'montserrat-opensans', 'Website design proposal (multi-page)', ['topic:business', 'business proposal', 'project proposal', 'web design proposal', 'quote', 'multi-page document'], {
    kicker: 'Project proposal', head: 'New Online Shop for Mossy Mug Ceramics', sub: 'Brand refresh, e-commerce website and launch plan', brand: 'Brightside Studio', name: 'Maya Lindqvist', date: '12 May 2027', icon: 'lucide:pen-tool', labels: { client: 'Mossy Mug Ceramics', ref: 'BS-P-2027-19' },
    slides: [
      S('bullets', 'Your goals', 'Mossy Mug wants to sell its handmade ceramics online and reach customers beyond the local market, while keeping the warm, handmade feel of the brand.', ['A shop customers can browse on mobile', 'Easy product updates for the team', 'Gift cards and wholesale enquiries', 'Launch before the holiday season']),
      S('steps', 'Our approach', undefined, ['Discover|Workshop, customer interviews, competitor review', 'Design|Brand refresh, page designs, product photography direction', 'Build|Shop set-up, payments, shipping rules', 'Launch|Testing, training and a launch campaign']),
      S('table', 'Investment', 'Fixed price for the agreed scope. Payment in three stages.', ['Phase|Weeks|Fee', 'Discovery|2|$1,800', 'Brand refresh|3|$3,200', 'Website & shop|5|$6,400', 'Launch campaign|2|$1,600']),
      S('bullets', 'Next steps', 'We are ready to begin on 1 June.', ['Sign and return this proposal', 'Pay the 30% deposit', 'Book the discovery workshop', 'Share access to your product list']),
    ],
  }),
  rc('rc4h-proposal-event', 'h4Proposal', 'dusk', 'dmserif-dmsans', 'Event sponsorship proposal', ['topic:music', 'topic:marketing', 'sponsorship proposal', 'event proposal', 'festival', 'multi-page'], {
    kicker: 'Sponsorship proposal', head: 'Riverside Summer Music Festival 2027', sub: 'Partner with the city’s favourite free weekend festival', brand: 'Riverside Arts Collective', name: 'Jordan Blake', date: 'February 2027', icon: 'noto:musical-notes', labels: { client: 'Harbour Bank', ref: 'RAC-S-07' },
    slides: [
      S('stats', 'The audience', 'Visitors over the festival weekend.', undefined, [{ v: '18k', l: '2024' }, { v: '24k', l: '2025' }, { v: '31k', l: '2026' }, { v: '38k', l: '2027 goal' }]),
      S('table', 'Sponsorship packages', 'All packages include logo placement and social media thanks.', ['Package|Benefits|Price', 'Headline|Stage naming, VIP area|$25,000', 'Gold|Big-screen ads, 20 passes|$12,000', 'Community|Logo on map and site|$4,000']),
      S('bullets', 'Why partner with us', undefined, ['Family audience from across the region', 'Strong local press and radio coverage', 'Green festival: zero single-use plastic', 'Free event that gives back to the city']),
    ],
  }),
  rc('rc4h-proposal-grant', 'h4Proposal', 'forest', 'poppins-dmsans', 'Community grant proposal', ['topic:nonprofit', 'grant proposal', 'funding application', 'community project', 'nonprofit', 'multi-page'], {
    kicker: 'Grant application', head: 'Lakeside Community Garden', sub: 'Growing food, skills and friendships on unused land', brand: 'Friends of Lakeside Park', name: 'Ravi Shah, Project Lead', date: 'March 2027', icon: 'lucide:sprout', labels: { client: 'City Community Fund', ref: 'CCF-2027-112' },
    slides: [
      S('bullets', 'The project', 'We will turn an unused corner of Lakeside Park into a shared garden with raised beds, a tool shed and an accessible path.', ['24 raised beds for local families', 'Weekly gardening sessions for schools', 'Free workshops on growing food', 'Surplus produce donated to the food bank']),
      S('steps', 'Timeline', undefined, ['April|Clear site and build paths', 'May|Raised beds and shed', 'June|Open day and first plantings', 'All year|Weekly sessions and workshops']),
      S('table', 'Budget', 'Total requested: $14,500.', ['Item|Qty|Cost', 'Raised beds (timber)|24|$4,800', 'Tool shed and tools|1|$3,200', 'Accessible path|1|$4,500', 'Workshop materials|12|$2,000']),
    ],
  }),
  rc('rc4h-school-science', 'h4ReportSchool', 'sky', 'jakarta-jakarta', 'Science project report (school)', ['topic:education', 'topic:science', 'science report', 'school project', 'lab report', 'student report'], {
    kicker: 'Science fair project', head: 'Do Plants Grow Faster with Music?', sub: 'Research question: does playing music change how fast bean plants grow?', brand: 'Westbrook Middle School', name: 'Ava Thompson', date: 'March 2027', icon: 'noto:seedling', labels: { cls: 'Grade 7B', teacher: 'Mr. Kim', fill: 'lines' },
    slides: [
      S('bullets', 'Introduction', 'Some people believe plants respond to sound. I wanted to test this with a fair experiment using bean seeds.', ['Hypothesis: plants with music will grow taller', 'Independent variable: music or silence', 'Dependent variable: plant height after 21 days']),
      S('steps', 'Method', undefined, ['Plant 10 seeds|Same soil, pot size and water', 'Two groups|5 with music, 5 in silence', 'Measure|Height every 3 days with a ruler', 'Record|Results in a table and chart']),
      S('stats', 'Results', 'Average height after 21 days (cm).', undefined, [{ v: '12.4', l: 'Silence' }, { v: '13.1', l: 'Classical' }, { v: '12.9', l: 'Pop music' }]),
      S('bullets', 'Conclusion', 'Plants with classical music grew a little taller, but the difference was small. More plants and repeats would make the result more reliable.', ['Hypothesis partly supported', 'Next time: 30 plants per group', 'Control temperature more carefully']),
    ],
  }),
  rc('rc4h-school-history', 'h4ReportSchool', 'paper', 'playfair-lato', 'History research report (school)', ['topic:education', 'history report', 'research project', 'school assignment', 'essay', 'student report'], {
    kicker: 'History coursework', head: 'Life in a Victorian Town', sub: 'How did daily life change for working families between 1840 and 1900?', brand: 'Hillcrest Grammar School', name: 'Leo Fischer', date: 'May 2027', icon: 'noto:books', labels: { cls: 'Year 9', teacher: 'Ms. Ward', fill: 'lines', notesHead: 'Sources and notes' },
    slides: [
      S('bullets', 'Introduction', 'The Victorian era brought railways, factories and new laws. This report looks at work, homes, school and health for ordinary families.', ['Sources: census records, photographs, museum visit', 'Focus: one mill town in the north', 'Period: 1840 – 1900']),
      S('steps', 'Key changes', undefined, ['Work|Factory hours were slowly reduced by law', 'School|Education became compulsory for young children', 'Health|Clean water and sewers cut disease']),
      S('stats', 'Children in school', 'Percentage of children aged 5–10 attending school.', undefined, [{ v: '40%', l: '1850' }, { v: '58%', l: '1870' }, { v: '82%', l: '1890' }]),
      S('bullets', 'Conclusion', 'Life improved for many families by 1900, but poverty and hard work remained common.', ['Laws made the biggest difference', 'Change was slow and uneven', 'Further research: women’s work']),
    ],
  }),
  rc('rc4h-school-geo', 'h4ReportSchool', 'mint', 'poppins-dmsans', 'Geography field study report', ['topic:education', 'topic:nature', 'geography report', 'field study', 'river study', 'school project'], {
    kicker: 'Geography fieldwork', head: 'River Study: Changes Downstream', sub: 'How do width, depth and speed change along the River Wend?', brand: 'Pinecrest Middle School', name: 'Maya Chen', date: 'June 2027', icon: 'noto:water-wave', labels: { cls: 'Grade 8', teacher: 'Mr. Okafor', photo: 'nature' },
    slides: [
      S('bullets', 'Aims', 'We measured the river at three sites to test the idea that rivers get wider, deeper and faster downstream.', ['Site 1: near the source', 'Site 2: middle course', 'Site 3: near the town bridge']),
      S('stats', 'River width (m)', 'Average of three measurements at each site.', undefined, [{ v: '1.8', l: 'Site 1' }, { v: '4.6', l: 'Site 2' }, { v: '7.9', l: 'Site 3' }]),
      S('bullets', 'Conclusion', 'The river became wider and deeper downstream, matching the theory. Speed results were mixed because of a weir at site 2.', ['Width and depth increased', 'Speed affected by human features', 'Improve: more sites, repeat in winter']),
    ],
  }),
];

export const W4H_BROCHURES: Entry[] = [
  br('br4h-service-cleaning', 'h4BroService', 'ocean', 'poppins-dmsans', 'Cleaning company tri-fold brochure', ['topic:business', 'tri-fold brochure', 'cleaning company', 'service brochure', 'home cleaning', 'two-sided'], {
    kicker: 'Home & office cleaning', head: 'A cleaner space, a calmer you', sub: 'Trusted, insured cleaning teams since 2015.', brand: 'Fresh Nest Cleaning', place: 'Northfield & surrounding areas', phone: '+1 555 0126', email: 'hello@freshnest.example', web: 'freshnest.example', cta: 'Book your first clean and save 15%', labels: { photos: 'interior|rooms|homes', about: 'Fresh Nest started with one van and a simple promise: leave every home better than we found it. Today our 40 cleaners look after more than 600 homes and offices, using eco-friendly products and the same friendly faces every visit.', hours: 'Mon – Fri|7 am – 7 pm;Saturday|8 am – 4 pm' },
    quote: 'Reliable, friendly and thorough. Coming home on Fridays is the best part of my week.', author: 'Laura B., customer since 2021',
    items: ['lucide:house|Regular home cleaning|Weekly or fortnightly visits', 'lucide:building|Office cleaning|Early morning or evening', 'lucide:sparkles|Deep cleans|Kitchens, bathrooms, ovens', 'lucide:key|End of tenancy|Deposit-ready checklist', 'lucide:square|Windows|Inside and out'], skills: ['Fully insured and vetted staff', 'Eco-friendly products', 'Same cleaner every visit', 'Satisfaction guarantee'], stats: [{ v: '600+', l: 'homes and offices cared for' }, { v: '4.9★', l: 'average customer rating' }, { v: '10 yrs', l: 'of happy customers' }],
  }),
  br('br4h-service-gym', 'h4BroService', 'lime', 'bebas-inter', 'Gym tri-fold brochure', ['topic:fitness', 'tri-fold brochure', 'gym brochure', 'fitness center', 'membership', 'two-sided'], {
    kicker: 'Pulse Fitness Studio', head: 'Train stronger. Live better.', sub: '24/7 gym, 60+ weekly classes, expert coaches.', brand: 'Pulse Fitness', place: 'Unit 2, Dockside', phone: '+1 555 0146', email: 'join@pulsefit.example', web: 'pulsefit.example', cta: 'Get 2 weeks free', labels: { photos: 'fitness|fitness|sports', about: 'Pulse is a community gym built for real people. Whether you are lifting your first weight or training for a marathon, our coaches will help you set goals and reach them.', hours: 'Gym|24/7;Staffed|6 am – 10 pm' },
    quote: 'The coaches here actually remember your name and your goals.', author: 'Marcus L., member',
    items: ['lucide:dumbbell|Strength floor|Racks, platforms, free weights', 'lucide:bike|Spin studio|Rhythm and endurance rides', 'lucide:heart-pulse|HIIT & cardio|Fast, fun, effective', 'lucide:users|Personal training|Plans built for you'], skills: ['No joining fee', 'Free induction', 'Cancel any time', 'App booking'], stats: [{ v: '60+', l: 'classes every week' }, { v: '24/7', l: 'gym access' }, { v: '12', l: 'qualified coaches' }],
  }),
  br('br4h-service-salon', 'h4BroService', 'blush', 'cormorant-vibes', 'Beauty salon tri-fold brochure', ['topic:beauty', 'tri-fold brochure', 'salon brochure', 'beauty services', 'spa', 'two-sided'], {
    kicker: 'Hair · Beauty · Spa', head: 'Your time to shine', sub: 'A calm studio for hair, nails and skin.', brand: 'Lumière Studio', place: '3 Market Lane', phone: '+1 555 0131', email: 'hello@lumiere.example', web: 'lumiere.example', cta: '20% off your first visit', labels: { photos: 'beauty|cosmetics|flowers', about: 'Lumière is an independent studio where every appointment begins with a consultation and a cup of tea. Our stylists and therapists keep learning so you always get the latest techniques.', hours: 'Tue – Fri|9 am – 8 pm;Saturday|8 am – 5 pm' },
    quote: 'I always leave feeling ten years younger and completely relaxed.', author: 'Sofia M.',
    items: ['lucide:scissors|Cut & colour|Precision cuts, balayage', 'lucide:sparkles|Facials|Glow and hydration rituals', 'lucide:hand|Nails|Gel, art and spa pedicures', 'lucide:eye|Lashes & brows|Lifts, tints and shaping'], skills: ['Vegan-friendly products', 'Senior stylists only', 'Free fringe trims', 'Gift cards available'], stats: [{ v: '12', l: 'years in the town' }, { v: '5,000+', l: 'happy clients' }, { v: '98%', l: 'would recommend us' }],
  }),
  br('br4h-service-movers', 'h4BroService', 'royal', 'montserrat-opensans', 'Moving company tri-fold brochure', ['topic:business', 'tri-fold brochure', 'movers', 'removals', 'service brochure', 'two-sided'], {
    kicker: 'Home & office removals', head: 'Moving made easy', sub: 'Careful packers, padded vans, fixed prices.', brand: 'EasyMove Removals', place: 'Northfield depot', phone: '+1 555 0119', email: 'quotes@easymove.example', web: 'easymove.example', cta: 'Free survey and quote', labels: { photos: 'homes|interior|city', about: 'Family-run since 2009, EasyMove has helped more than 8,000 households move without stress. Every job has a dedicated coordinator from survey to the last box.', hours: 'Mon – Sat|7 am – 7 pm' },
    quote: 'They packed our whole house in a day and nothing was broken. Brilliant team.', author: 'The Nguyen family',
    items: ['lucide:package|Packing service|Boxes and materials included', 'lucide:truck|House moves|Local and long distance', 'lucide:building|Office relocations|Weekend moves, no downtime', 'lucide:warehouse|Storage|Secure, short or long term'], skills: ['Fixed price promise', 'Fully insured', 'Free boxes', 'Weekend moves'], stats: [{ v: '8,000+', l: 'moves completed' }, { v: '15', l: 'vans in our fleet' }, { v: '0', l: 'hidden fees' }],
  }),
  br('br4h-school-primary', 'h4BroSchool', 'sky', 'fredoka-nunito', 'Primary school tri-fold brochure', ['topic:education', 'tri-fold brochure', 'school brochure', 'primary school', 'admissions', 'prospectus'], {
    kicker: 'Admissions 2027', head: 'Where curious minds grow', brand: 'Maple Grove Elementary', place: '8 Maple Grove, Lakeside', phone: '+1 555 0110', email: 'admissions@maplegrove.example', web: 'maplegrove.example', cta: 'Book a school tour',
    labels: { photos: 'school|books', about: 'Maple Grove is a friendly community school for children aged 4 to 11. Small classes, a big outdoor space and caring teachers help every child feel known, safe and excited to learn.', steps: 'Visit us|Join an open morning or private tour|Apply|Complete the online form by 15 January|Welcome|Stay-and-play sessions in June', hours: 'School day|8:40 am – 3:15 pm;Office|8 am – 4 pm' },
    quote: 'Our daughter runs into school every morning. The teachers are wonderful.', author: 'Parent of a Year 2 pupil',
    items: ['noto:books|Literacy|Daily reading and phonics', 'noto:abacus|Maths|Hands-on, confident learners', 'noto:microscope|Science|Garden lab and experiments', 'noto:artist-palette|Arts|Music, drama and art every week'], skills: ['Breakfast and after-school club', 'Forest school', 'Free school meals for infants'], stats: [{ v: '22', l: 'pupils per class' }, { v: '4', l: 'acre grounds' }, { v: '30+', l: 'after-school clubs' }, { v: '98%', l: 'parents happy' }],
  }),
  br('br4h-school-tutoring', 'h4BroSchool', 'lavender', 'poppins-dmsans', 'Tutoring centre tri-fold brochure', ['topic:education', 'tri-fold brochure', 'tutoring centre', 'tuition', 'after school', 'brochure'], {
    kicker: 'After-school learning', head: 'Confidence that shows in every subject', brand: 'BrightPath Tutoring Centre', place: '12 Hill Street', phone: '+1 555 0142', email: 'hello@brightpath.example', web: 'brightpath.example', cta: 'First class free',
    labels: { photos: 'workspace|books', about: 'BrightPath offers small-group classes and 1:1 tutoring for ages 7 to 18. Our qualified teachers find the gaps, build skills step by step and send parents a progress report every month.', steps: 'Free assessment|A friendly 30-minute check|Personal plan|Lessons that fit your timetable|Track progress|Monthly reports and goals', hours: 'Mon – Thu|3:30 – 8 pm;Saturday|9 am – 2 pm' },
    quote: 'Ethan went from dreading maths to asking for extra homework.', author: 'Helen M., parent',
    items: ['lucide:calculator|Maths|From times tables to calculus', 'lucide:book-open|English|Reading, writing and grammar', 'lucide:flask-conical|Science|Biology, chemistry, physics', 'lucide:code|Coding|Scratch and Python'], skills: ['Qualified teachers', 'Groups of 3–5', 'Exam preparation'], stats: [{ v: '1:4', l: 'teacher ratio' }, { v: '92%', l: 'improve a grade' }, { v: '600', l: 'students a year' }, { v: '9', l: 'years open' }],
  }),
  br('br4h-school-preschool', 'h4BroSchool', 'candy', 'baloo-fredoka', 'Preschool / nursery tri-fold brochure', ['topic:kids', 'topic:education', 'tri-fold brochure', 'preschool', 'nursery', 'daycare'], {
    kicker: 'Nursery & preschool · ages 2–5', head: 'Play, learn and grow together', brand: 'Little Oaks Nursery', place: '21 Acorn Way', phone: '+1 555 0113', email: 'hello@littleoaks.example', web: 'littleoaks.example', cta: 'Visit us this week',
    labels: { photos: 'kids|flowers', about: 'Little Oaks is a warm, home-from-home nursery with a big garden, healthy home-cooked meals and a play-based curriculum that helps little ones grow in confidence.', steps: 'Come and play|Visit with your child|Settle in|Free settling sessions|Grow|Daily photos and updates', hours: 'Mon – Fri|7:30 am – 6 pm' },
    quote: 'The staff treat our son like family. He has blossomed here.', author: 'Priya, mum of Arjun',
    items: ['noto:artist-palette|Messy play|Paint, sand and water', 'noto:seedling|Garden time|Growing and exploring outside', 'noto:musical-notes|Music & movement|Songs, dance and rhythm', 'noto:books|Story time|Every day, many languages'], skills: ['Funded hours available', 'Home-cooked meals', 'Qualified early-years staff'], stats: [{ v: '1:4', l: 'staff ratio' }, { v: '½ acre', l: 'garden' }, { v: '7:30', l: 'early start' }, { v: '5★', l: 'parent reviews' }],
  }),
  br('br4h-school-college', 'h4BroSchool', 'crimson', 'dmserif-dmsans', 'College course tri-fold brochure', ['topic:education', 'tri-fold brochure', 'college courses', 'adult education', 'evening classes', 'brochure'], {
    kicker: 'Evening & weekend courses', head: 'Learn something new this autumn', brand: 'Kingsbridge Community College', place: 'Kingsbridge campus, Mill Road', phone: '+1 555 0104', email: 'courses@kingsbridge.example', web: 'kingsbridge.example', cta: 'Enrol online today',
    labels: { photos: 'books|workspace', about: 'From languages to coding and pottery, our part-time courses fit around work and family. Small groups, expert tutors and friendly classmates — it is never too late to learn.', steps: 'Choose a course|Browse online or call us|Enrol|Pay in full or in instalments|Start learning|Classes begin 13 September', hours: 'Office|Mon – Fri 9 am – 7 pm' },
    quote: 'I finally learned to code at 52. The tutor was patient and inspiring.', author: 'Gary T., student',
    items: ['lucide:languages|Languages|Spanish, French, Japanese', 'lucide:code|Digital skills|Coding, spreadsheets, design', 'lucide:palette|Creative arts|Pottery, painting, photography', 'lucide:briefcase|Business|Bookkeeping and marketing'], skills: ['Pay in instalments', 'Discounts for over-60s', 'Certificates on completion'], stats: [{ v: '120+', l: 'courses' }, { v: '10', l: 'weeks per term' }, { v: '4,000', l: 'learners a year' }, { v: '£0', l: 'enrolment fee' }],
  }),
  br('br4h-clinic-family', 'h4BroClinic', 'mint', 'poppins-dmsans', 'Family clinic tri-fold brochure', ['topic:health', 'tri-fold brochure', 'medical clinic', 'family doctor', 'healthcare brochure', 'two-sided'], {
    brand: 'Oak Avenue Family Clinic', head: 'Caring for every generation', sub: 'GP care, vaccinations and health checks under one roof.', place: '22 Oak Avenue, Lakeside', phone: '+1 555 0105', email: 'reception@oakclinic.example', web: 'oakclinic.example', cta: 'Book an appointment today', icon: 'lucide:stethoscope',
    labels: { photos: 'plants|interior', about: 'Our team of five doctors, three nurses and a pharmacist look after more than 9,000 patients. We offer same-day appointments for urgent needs and longer appointments for complex care.', flap: 'Bring photo ID and your medicine list|Arrive 10 minutes early to register|Ask about interpreters if needed|Free parking behind the clinic', hours: 'Mon – Thu|8 am – 7 pm;Friday|8 am – 5 pm;Saturday|9 am – 1 pm' },
    quote: 'Friendly, efficient and they really listen.', author: 'Patient review',
    items: ['lucide:stethoscope|GP appointments|Same-day and routine', 'lucide:syringe|Vaccinations|Children, flu and travel', 'lucide:baby|Child health|Checks and advice', 'lucide:heart-pulse|Long-term care|Diabetes, asthma, heart', 'lucide:test-tube|Blood tests|On site, results online', 'lucide:pill|Prescriptions|Repeat orders via app'],
  }),
  br('br4h-clinic-dental', 'h4BroClinic', 'sky', 'jakarta-jakarta', 'Dental practice tri-fold brochure', ['topic:health', 'tri-fold brochure', 'dentist', 'dental clinic', 'smile', 'two-sided'], {
    brand: 'BrightSmile Dental', head: 'Healthy smiles for life', sub: 'Gentle dentistry for the whole family.', place: '14 High Street', phone: '+1 555 0161', email: 'smile@brightsmile.example', web: 'brightsmile.example', cta: 'New patients welcome', icon: 'noto:tooth',
    labels: { photos: 'interior|plants', about: 'BrightSmile combines modern technology with a calm, friendly atmosphere. Nervous patients are always welcome — we explain every step and never rush.', flap: 'Free consultation for new patients|Bring a list of any medicines|Children under 18 seen free with a parent|Payment plans available', hours: 'Mon – Thu|8 am – 8 pm;Friday|8 am – 5 pm;Saturday|9 am – 2 pm' },
    quote: 'I used to be terrified of the dentist. Not any more!', author: 'Tom R.',
    items: ['lucide:sparkles|Hygiene|Cleaning and polish', 'lucide:shield-check|Check-ups|Exams and X-rays', 'lucide:sun|Whitening|Safe, lasting results', 'lucide:sparkles|Aligners|Clear and discreet', 'lucide:baby|Children|Fun, gentle visits', 'lucide:siren|Emergencies|Same-day help'],
  }),
  br('br4h-clinic-physio', 'h4BroClinic', 'emerald', 'montserrat-opensans', 'Physiotherapy clinic brochure', ['topic:health', 'topic:fitness', 'tri-fold brochure', 'physiotherapy', 'sports injury', 'rehab'], {
    brand: 'MoveWell Physio', head: 'Move better, feel better', sub: 'Expert treatment for pain, injury and recovery.', place: '9 Riverside Walk', phone: '+1 555 0171', email: 'book@movewell.example', web: 'movewell.example', cta: 'Book an assessment', icon: 'lucide:activity',
    labels: { photos: 'fitness|sports', about: 'Our chartered physiotherapists treat back and neck pain, sports injuries and post-surgery recovery. Every plan includes hands-on treatment and simple exercises you can do at home.', flap: 'Wear comfortable clothes|Bring any scans or letters|Sessions last 45 minutes|Insurance accepted', hours: 'Mon – Fri|7 am – 8 pm;Saturday|8 am – 1 pm' },
    quote: 'Back to running in six weeks after my knee injury. Thank you, team!', author: 'Elise P., runner',
    items: ['lucide:activity|Sports injuries|Assessment and rehab', 'lucide:bone|Back & neck pain|Hands-on treatment', 'lucide:hand|Massage|Sports and deep tissue', 'lucide:dumbbell|Rehab classes|Small group sessions', 'lucide:footprints|Gait analysis|For runners', 'lucide:heart|Post-surgery|Recovery plans'],
  }),
  br('br4h-clinic-vet', 'h4BroClinic', 'forest', 'fredoka-nunito', 'Veterinary clinic tri-fold brochure', ['topic:health', 'tri-fold brochure', 'vet clinic', 'pets', 'animal care', 'two-sided'], {
    brand: 'Meadowbrook Vets', head: 'Caring for the pets you love', sub: 'Friendly vets for dogs, cats and small pets.', place: '40 Meadow Road', phone: '+1 555 0187', email: 'care@meadowbrookvets.example', web: 'meadowbrookvets.example', cta: 'Register your pet today', icon: 'lucide:paw-print',
    labels: { photos: 'nature|plants', about: 'Meadowbrook is an independent practice with four vets and a team of nurses who love animals. We offer a pet health plan that spreads the cost of routine care.', flap: 'Bring your pet’s vaccination card|Dogs on leads, cats in carriers|Ask about our health plan|24/7 emergency line', hours: 'Mon – Fri|8 am – 7 pm;Saturday|9 am – 4 pm' },
    quote: 'They took such good care of our old cat, Biscuit.', author: 'The Fischer family',
    items: ['lucide:syringe|Vaccinations|Puppies, kittens, boosters', 'lucide:heart-pulse|Health checks|Nose to tail', 'lucide:scissors|Neutering|Safe and caring', 'lucide:shield-check|Microchipping|Quick and permanent', 'lucide:sparkles|Dental care|Cleaning and advice', 'lucide:siren|Emergencies|24/7 phone line'],
  }),
];
