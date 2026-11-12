/** W4-C report covers and newsletters (English). Organisations, people and figures are fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4c-tags.ts';

const rc = mk('report-cover', ['report-cover', 'report', 'cover-page', 'a4', 'document']);
const nl = mk('newsletter', ['newsletter', 'bulletin', 'a4', 'print-newsletter', 'update']);

export const W4C_REPORTS: Entry[] = [
  /* ---- year ---- */
  rc('rc4c-year-annual', 'w4cRcYear', 'sky', 'montserrat-opensans', 'Annual report cover with big year', ['business', 'finance'], ['annual-report', 'corporate', 'year-in-review'], { kicker: 'Annual report', head: 'Building steady growth', sub: 'Results, people and plans of Harbor Supply Co.', brand: 'Harbor Supply Co.', date: 'March 2027', labels: { year: '2026', by: 'Finance & Strategy Team' } }),
  rc('rc4c-year-impact', 'w4cRcYear', 'mint', 'poppins-dmsans', 'Impact report cover', ['nonprofit'], ['impact-report', 'charity', 'nonprofit-report'], { kicker: 'Impact report', head: 'Every meal, every morning', sub: 'How 62,000 breakfasts changed school days', brand: 'Open Table Trust', date: 'January 2027', labels: { year: '2026', by: 'Open Table Trust' } }),
  rc('rc4c-year-sustain', 'w4cRcYear', 'forest', 'dmserif-dmsans', 'Sustainability report cover', ['nature', 'business'], ['sustainability-report', 'esg', 'environment'], { kicker: 'Sustainability report', head: 'Lighter footprint, stronger roots', sub: 'Energy, water and waste at Calder Hill Estate', brand: 'Calder Hill Estate', date: 'April 2027', labels: { year: '2027', by: 'Estate Management' } }),
  rc('rc4c-year-strategy', 'w4cRcYear', 'crimson', 'oswald-sourcesans', 'Strategy plan cover', ['business'], ['strategic-plan', 'strategy', 'five-year-plan'], { kicker: 'Strategic plan', head: 'Five years, five priorities', sub: 'Our plan for 2027–2031', brand: 'Bluefin Freight', date: 'February 2027', labels: { year: '2031', by: 'Leadership Team' } }),
  rc('rc4c-year-school', 'w4cRcYear', 'sunshine', 'fredoka-nunito', 'School yearbook report cover', ['education', 'kids'], ['school-report', 'yearbook', 'school-year'], { kicker: 'School year in review', head: 'A year of big little steps', sub: 'Clubs, trips and achievements at Riverside Academy', brand: 'Riverside Academy', date: 'July 2027', labels: { year: '2027', by: 'Student Council' } }),

  /* ---- window ---- */
  rc('rc4c-win-travel', 'w4cRcWindow', 'ocean', 'jakarta-jakarta', 'Tourism market report cover', ['travel'], ['tourism-report', 'market-report', 'travel-industry'], { kicker: 'Market report', head: 'Coastal tourism outlook', sub: 'Visitor trends and opportunities for small operators', brand: 'Port Ellery Tourism Board', date: 'May 2027', icon: 'lucide:plane', labels: { photo: 'beach', by: 'Research Unit' } }),
  rc('rc4c-win-urban', 'w4cRcWindow', 'slate', 'grotesk-plex', 'Urban planning report cover', ['real-estate'], ['urban-planning', 'city-report', 'policy-report'], { kicker: 'Policy paper', head: 'Streets for people', sub: 'Making Riverton’s centre easier to walk and cycle', brand: 'Riverton City Council', date: 'June 2027', icon: 'lucide:building', labels: { photo: 'city', by: 'Planning Department' } }),
  rc('rc4c-win-food', 'w4cRcWindow', 'terracotta', 'playfair-lato', 'Food industry report cover', ['food'], ['food-report', 'industry-report', 'restaurants'], { kicker: 'Industry review', head: 'The neighbourhood restaurant comeback', sub: 'Small kitchens, local suppliers and loyal guests', brand: 'Hospitality Council', date: 'September 2027', icon: 'lucide:utensils', labels: { photo: 'food', by: 'Hospitality Council' } }),
  rc('rc4c-win-nature', 'w4cRcWindow', 'emerald', 'dmserif-dmsans', 'Environmental study cover', ['nature', 'science'], ['environmental-study', 'research-report', 'conservation'], { kicker: 'Field study', head: 'Rivers of the northern hills', sub: 'Water quality and wildlife, 2024–2026', brand: 'Coastal Wildlife Trust', date: 'March 2027', icon: 'lucide:leaf', labels: { photo: 'mountain', by: 'Dr. Amara Leclerc' } }),
  rc('rc4c-win-books', 'w4cRcWindow', 'paper', 'cormorant-vibes', 'Library annual review cover', ['education'], ['library-report', 'annual-review', 'books'], { kicker: 'Annual review', head: 'A library for everyone', sub: 'Loans, events and the renewal project', brand: 'Riverton City Library', date: 'February 2027', icon: 'lucide:book-open', labels: { photo: 'books', by: 'Library Board' } }),

  /* ---- stripes ---- */
  rc('rc4c-str-business', 'w4cRcStripes', 'royal', 'montserrat-opensans', 'Business plan cover', ['business'], ['business-plan', 'startup', 'investor-report'], { kicker: 'Business plan', head: 'Table & Ember', sub: 'A wood-fired neighbourhood restaurant', brand: 'Table & Ember', date: 'January 2028', icon: 'lucide:flame', items: ['Executive summary|3', 'The market|5', 'Menu and pricing|9', 'Operations|14', 'Financial forecast|18'], labels: { by: 'Marco Bellini & Ines Romero' } }),
  rc('rc4c-str-marketing', 'w4cRcStripes', 'coral', 'poppins-dmsans', 'Marketing plan document cover', ['marketing'], ['marketing-plan', 'campaign-plan', 'brand-strategy'], { kicker: 'Marketing plan 2027', head: 'Make every morning a little better', brand: 'Copper Kettle Coffee', date: 'December 2026', icon: 'lucide:coffee', items: ['Goals|2', 'Audience|4', 'Channels|6', 'Calendar|10', 'Budget|12'], labels: { by: 'Loudhouse Agency' } }),
  rc('rc4c-str-tech', 'w4cRcStripes', 'midnight', 'grotesk-plex', 'Technical whitepaper cover', ['technology'], ['whitepaper', 'technical-report', 'software'], { kicker: 'Whitepaper', head: 'Offline-first apps in practice', sub: 'Lessons from moving 210,000 users to local-first sync', brand: 'Notewell', date: 'October 2027', icon: 'lucide:wifi-off', items: ['Why offline first|2', 'Architecture|5', 'Conflict handling|11', 'Results|16'], labels: { by: 'Notewell Engineering' } }),
  rc('rc4c-str-hr', 'w4cRcStripes', 'lavender', 'jakarta-jakarta', 'Employee handbook cover', ['business'], ['employee-handbook', 'hr-policy', 'company-handbook'], { kicker: 'Employee handbook', head: 'How we work at Greenleaf', sub: 'Values, policies and everyday practicalities', brand: 'Greenleaf Studio', date: 'Version 3 · 2027', icon: 'lucide:sprout', items: ['Our values|2', 'Working hours|6', 'Leave and benefits|9', 'Tools and security|14', 'Who to ask|20'], labels: { by: 'People Team', byLabel: 'Owner' } }),
  rc('rc4c-str-proposal', 'w4cRcStripes', 'sunshine', 'alfa-worksans', 'Project proposal cover', ['business', 'real-estate'], ['project-proposal', 'tender', 'bid-document'], { kicker: 'Project proposal', head: 'Riverbank School: new classroom wing', brand: 'Dahl Studio', date: 'June 2027', icon: 'lucide:drafting-compass', items: ['Brief|2', 'Design approach|4', 'Programme|10', 'Fees|13'], labels: { by: 'Dahl Studio for the Governors' } }),

  /* ---- grid ---- */
  rc('rc4c-grid-research', 'w4cRcGrid', 'ivory', 'dmserif-dmsans', 'Research report cover', ['science', 'education'], ['research-report', 'study', 'university'], { kicker: 'Research report', head: 'Do city gardens help wild bees?', sub: 'A two-year study of 30 urban gardens', brand: 'Harbour Institute of Ecology', date: 'November 2027', icons: ['lucide:flower-2', 'lucide:bug'], labels: { photo: 'flowers', by: 'Dr. Amara Leclerc et al.' } }),
  rc('rc4c-grid-health', 'w4cRcGrid', 'mint', 'poppins-dmsans', 'Health survey report cover', ['health'], ['health-report', 'survey', 'community-health'], { kicker: 'Community health survey', head: 'How Lakeview feels', sub: 'Sleep, activity and wellbeing in 2,000 households', brand: 'Lakeview Family Clinic', date: 'August 2027', icons: ['lucide:heart-pulse', 'lucide:activity'], labels: { photo: 'fitness', by: 'Public Health Team' } }),
  rc('rc4c-grid-sports', 'w4cRcGrid', 'lime', 'anton-roboto', 'Sports club season report', ['fitness'], ['sports-report', 'season-review', 'club'], { kicker: 'Season review', head: 'Northgate Rovers 2026–27', sub: 'Results, players and community work', brand: 'Northgate Rovers FC', date: 'May 2027', icons: ['lucide:trophy', 'lucide:medal'], labels: { photo: 'sports', by: 'Club Committee' } }),
  rc('rc4c-grid-tech', 'w4cRcGrid', 'sky', 'grotesk-plex', 'Technology trends report', ['technology'], ['tech-report', 'trends', 'industry-analysis'], { kicker: 'Trends report', head: 'Small business tech in 2027', sub: 'What 1,200 owners are buying, using and dropping', brand: 'Lumen Analytics', date: 'January 2027', icons: ['lucide:cpu', 'lucide:cloud'], labels: { photo: 'tech', by: 'Lumen Research' } }),
  rc('rc4c-grid-music', 'w4cRcGrid', 'dusk', 'montserrat-opensans', 'Festival event report cover', ['music'], ['event-report', 'festival-review', 'post-event'], { kicker: 'Post-event report', head: 'Riverlight Festival 2027', sub: 'Audience, partners and what we learned', brand: 'Riverlight Festival', date: 'October 2027', icons: ['lucide:mic-vocal', 'lucide:ticket'], labels: { photo: 'music', by: 'Festival Office' } }),

  /* ---- minimal ---- */
  rc('rc4c-min-finance', 'w4cRcMinimal', 'mono', 'playfair-lato', 'Financial statements cover, minimal', ['finance', 'minimal'], ['financial-report', 'statements', 'audit'], { kicker: 'Financial statements', head: 'Year ended 31 December 2026', sub: 'Audited accounts and notes', brand: 'Calder Hill Estate Ltd', date: 'April 2027', labels: { by: 'Calder & Price, Chartered Accountants', byLabel: 'Auditors', code: 'FS-2026' } }),
  rc('rc4c-min-thesis', 'w4cRcMinimal', 'paper', 'notoserif-playfair', 'Thesis cover page', ['education', 'science'], ['thesis', 'dissertation', 'university', 'academic'], { kicker: 'Doctoral thesis', head: 'Bee diversity at the edges of farmland', sub: 'Submitted for the degree of Doctor of Philosophy', brand: 'Northgate University · Department of Biology', date: 'September 2026', labels: { by: 'Amara Leclerc', byLabel: 'Author', code: 'PhD · Ecology' } }),
  rc('rc4c-min-audit', 'w4cRcMinimal', 'slate', 'grotesk-plex', 'IT security audit report cover', ['technology', 'business'], ['security-audit', 'it-report', 'assessment'], { kicker: 'Security assessment', head: 'Network and account security review', sub: 'Findings and recommendations', brand: 'Bytefix IT', date: 'November 2027', labels: { by: 'Bytefix IT for Greenleaf Studio', code: 'CONFIDENTIAL' } }),
  rc('rc4c-min-quarterly', 'w4cRcMinimal', 'ocean', 'jakarta-jakarta', 'Quarterly report cover', ['business'], ['quarterly-report', 'kpi', 'business-review'], { kicker: 'Quarterly report', head: 'Q3 2027 performance', sub: 'Revenue, operations and customers', brand: 'Harbor Supply Co.', date: 'October 2027', labels: { by: 'Operations & Finance', code: 'Q3 · 2027' } }),
  rc('rc4c-min-lab', 'w4cRcMinimal', 'lavender', 'dmserif-dmsans', 'Lab report cover page', ['science', 'education'], ['lab-report', 'school-science', 'experiment'], { kicker: 'Chemistry lab report', head: 'Rates of reaction with temperature', sub: 'Experiment 4 · Grade 11 Chemistry', brand: 'Northgate High School', date: '14 March 2027', labels: { by: 'Ben Stone, Group B', byLabel: 'Student', code: 'Lab 4' } }),

  /* ---- split ---- */
  rc('rc4c-split-property', 'w4cRcSplit', 'ivory', 'playfair-lato', 'Property brochure report cover', ['real-estate'], ['property-report', 'real-estate', 'valuation'], { kicker: 'Property report', head: '12 Linden Row', sub: 'Valuation and condition survey', brand: 'Keystone Homes', date: 'May 2027', icon: 'lucide:house', labels: { photo: 'interior', by: 'Natalie Brooks, Keystone Homes' } }),
  rc('rc4c-split-coffee', 'w4cRcSplit', 'terracotta', 'dmserif-dmsans', 'Café franchise proposal cover', ['food', 'business'], ['franchise', 'proposal', 'cafe'], { kicker: 'Franchise proposal', head: 'Copper Kettle in your town', sub: 'Everything you need to open a café with us', brand: 'Copper Kettle Coffee', date: '2027', icon: 'lucide:coffee', labels: { photo: 'coffee', by: 'Franchise Team' } }),
  rc('rc4c-split-travel', 'w4cRcSplit', 'ocean', 'jakarta-jakarta', 'Travel guide report cover', ['travel'], ['travel-guide', 'destination-guide', 'tourism'], { kicker: 'Destination guide', head: 'The Southern Islands', sub: 'Where to stay, eat and swim', brand: 'Bluewave Journeys', date: 'Summer 2027', icon: 'lucide:tree-palm', labels: { photo: 'beach', by: 'Bluewave Journeys' } }),
  rc('rc4c-split-wedding', 'w4cRcSplit', 'blush', 'cormorant-vibes', 'Wedding planning guide cover', ['love', 'celebration'], ['wedding-planner', 'planning-guide', 'wedding'], { kicker: 'Planning guide', head: 'Your wedding, step by step', sub: 'Twelve months of calm planning', brand: 'Confetti Lane', date: '2027 edition', icon: 'lucide:heart', labels: { photo: 'wedding', by: 'Chloe Martin' } }),
  rc('rc4c-split-garden', 'w4cRcSplit', 'forest', 'dmserif-dmsans', 'Garden design proposal cover', ['nature'], ['garden-design', 'landscape', 'proposal'], { kicker: 'Design proposal', head: 'A garden for every season', sub: 'Low-water planting for the Park family', brand: 'Fern & Stone', date: 'April 2027', icon: 'lucide:leaf', labels: { photo: 'plants', by: 'Tomas Reyes' } }),
  /* ---- extra mix ---- */
  rc('rc4c-year-health', 'w4cRcYear', 'lavender', 'jakarta-jakarta', 'Hospital annual report cover', ['health'], ['hospital-report', 'healthcare', 'annual-review'], { kicker: 'Annual review', head: 'Care close to home', sub: 'Lakeview General Hospital and community clinics', brand: 'Lakeview Health', date: 'May 2027', labels: { year: '2026', by: 'Board of Trustees' } }),
  rc('rc4c-year-arts', 'w4cRcYear', 'dusk', 'montserrat-opensans', 'Arts centre season report cover', ['music'], ['arts-report', 'season-review', 'culture'], { kicker: 'Season report', head: 'A year on stage', sub: 'Shows, workshops and audiences at Port Ellery Arts', brand: 'Port Ellery Arts Centre', date: 'August 2027', labels: { year: '2027', by: 'Programme Team' } }),
  rc('rc4c-win-coffee', 'w4cRcWindow', 'coral', 'poppins-dmsans', 'Café brand guide cover', ['food', 'marketing'], ['brand-guide', 'cafe', 'style-guide'], { kicker: 'Brand guide', head: 'How Copper Kettle looks and sounds', brand: 'Copper Kettle Coffee', date: 'Version 2 · 2027', icon: 'lucide:coffee', labels: { photo: 'coffee', by: 'Loudhouse Agency' } }),
  rc('rc4c-win-school', 'w4cRcWindow', 'sky', 'fredoka-nunito', 'School prospectus cover', ['education', 'kids'], ['prospectus', 'school-brochure', 'admissions'], { kicker: 'Prospectus 2028', head: 'Welcome to Riverside Primary', sub: 'A friendly school by the river', brand: 'Riverside Primary School', date: 'Admissions open', icon: 'lucide:school', labels: { photo: 'school', by: 'Admissions Office' } }),
  rc('rc4c-str-safety', 'w4cRcStripes', 'crimson', 'oswald-sourcesans', 'Health and safety manual cover', ['business'], ['safety-manual', 'policy', 'compliance'], { kicker: 'Health & safety manual', head: 'Safe work, every shift', brand: 'Bluefin Freight', date: 'Edition 4 · 2027', icon: 'lucide:shield-check', items: ['Our approach|2', 'Warehouse rules|5', 'Driving|11', 'First aid|16', 'Reporting|19'], labels: { by: 'Safety Committee', byLabel: 'Owner' } }),
  rc('rc4c-str-course', 'w4cRcStripes', 'ocean', 'jakarta-jakarta', 'Training course workbook cover', ['education', 'technology'], ['workbook', 'training-manual', 'course'], { kicker: 'Course workbook', head: 'Data skills for busy teams', sub: 'Six short sessions with exercises', brand: 'Open Skills Institute', date: 'Spring 2027', icon: 'lucide:chart-bar', items: ['Spreadsheets|3', 'Clean data|9', 'Charts|15', 'Telling the story|21'], labels: { by: 'Ken Ito', byLabel: 'Trainer' } }),
  rc('rc4c-grid-city', 'w4cRcGrid', 'slate', 'grotesk-plex', 'City transport study cover', ['news', 'technology'], ['transport-study', 'city-report', 'mobility'], { kicker: 'Transport study', head: 'Moving around Riverton', sub: 'Buses, bikes and walking routes in 2030', brand: 'Riverton City Council', date: 'July 2027', icons: ['lucide:bus', 'lucide:bike'], labels: { photo: 'city', by: 'Planning Department' } }),
  rc('rc4c-grid-travel', 'w4cRcGrid', 'sunshine', 'alfa-worksans', 'Travel brochure report cover', ['travel'], ['travel-brochure', 'tour-catalogue', 'holidays'], { kicker: 'Holiday catalogue', head: 'Small group trips 2028', sub: 'Islands, mountains and old towns', brand: 'Bluewave Journeys', date: 'Brochure 2028', icons: ['lucide:plane', 'lucide:map'], labels: { photo: 'travel', by: 'Bluewave Journeys' } }),
  rc('rc4c-min-policy', 'w4cRcMinimal', 'ivory', 'playfair-lato', 'Policy white paper cover', ['politics', 'news'], ['policy-paper', 'white-paper', 'public-policy'], { kicker: 'Policy paper', head: 'Affordable homes for young workers', sub: 'Options for Lakeview County, 2027–2035', brand: 'Lakeview Policy Forum', date: 'September 2027', labels: { by: 'Housing Working Group', code: 'LPF-07' } }),
  rc('rc4c-min-manual', 'w4cRcMinimal', 'mint', 'poppins-dmsans', 'User manual cover', ['technology'], ['user-manual', 'instructions', 'product-guide'], { kicker: 'User guide', head: 'Getting started with Notewell', sub: 'Set up, sync and share in ten minutes', brand: 'Notewell', date: 'Version 5.0', labels: { by: 'Notewell Support', byLabel: 'Written by', code: 'EN · v5.0' } }),
  rc('rc4c-split-fitness', 'w4cRcSplit', 'lime', 'anton-roboto', 'Fitness programme guide cover', ['fitness'], ['training-plan', 'workout-guide', 'gym'], { kicker: 'Programme guide', head: 'Stronger in twelve weeks', sub: 'Workouts, food and rest for beginners', brand: 'Iron Hour Gym', date: '2027', icon: 'lucide:dumbbell', labels: { photo: 'fitness', by: 'Coach Marcus Hale' } }),
  rc('rc4c-split-books', 'w4cRcSplit', 'royal', 'cormorant-vibes', 'Book club reading guide cover', ['education', 'lifestyle'], ['reading-guide', 'book-club', 'literature'], { kicker: 'Reading guide', head: 'Twelve books for twelve months', sub: 'Questions and notes for book groups', brand: 'The Quiet Shelf', date: '2027', icon: 'lucide:book-open', labels: { photo: 'books', by: 'Arthur Bell' } }),
];

export const W4C_NEWSLETTERS: Entry[] = [
  /* ---- corporate ---- */
  nl('nl4c-corp-staff', 'w4cNlCorporate', 'sky', 'montserrat-opensans', 'Company staff newsletter', ['business'], ['staff-newsletter', 'internal-communication', 'company-news'], {
    brand: 'Harbor Hub', kicker: 'Staff newsletter · Issue 23 · October 2027', web: 'intranet.harborsupply.example', labels: { photo: 'workspace', dates: '14 Oct|Lakeview hub open day;22 Oct|Town hall, 4 PM;5 Nov|Health checks;12 Dec|Winter party' },
    head: 'The Lakeview hub opens its doors', sub: 'Our third warehouse is ready, and delivery to the central region drops to one day.',
    body: 'After eight months of building, the Lakeview hub opened on Monday with 22 new colleagues. The site runs on solar power for most of the day and has space for 4,000 pallets. Thank you to everyone who helped with the move, especially the night shift who moved stock over two weekends.',
    items: ['Welcome to our new starters|Eleven people joined us this month across warehouse, finance and customer service. Say hello in the canteen!', 'Electric vans on the road|Five electric vans now cover city routes. Drivers report quieter shifts and fewer fuel stops.', 'Safety first|Zero lost-time incidents for 180 days. Keep reporting near-misses; every report helps.', 'Charity run raises $4,200|Thirty colleagues ran 10 km for Open Table Trust. Photos are on the intranet.'],
    quote: 'Customers notice when we are on time. This quarter, we were on time 97% of the time.', author: 'Samuel Ortiz, Operations',
  }),
  nl('nl4c-corp-client', 'w4cNlCorporate', 'midnight', 'poppins-dmsans', 'Client newsletter for an accounting firm', ['finance', 'business'], ['client-newsletter', 'accounting', 'tax-tips'], {
    brand: 'The Ledger', kicker: 'Whitford Advisory · Spring 2027', web: 'whitford.example', labels: { photo: 'workspace', dates: '31 Mar|Quarter-end payroll;15 Apr|Tax filing deadline;30 Apr|Free cash-flow clinic' },
    head: 'Five ways to improve your cash flow this spring', sub: 'Small changes that keep more money in your account.',
    body: 'Most small businesses we work with are profitable on paper but short of cash at the wrong moments. Invoicing the same day you finish a job, offering a small discount for early payment and reviewing subscriptions every quarter can make a real difference within weeks.',
    items: ['New rules for vehicle expenses|What changes for vans and company cars this year, and what stays the same.', 'Meet our new payroll team|Two new colleagues now handle payroll for 60 local businesses.', 'Client story: Petal Post|How a florist cut late payments by half with one simple change.', 'Ask the accountant|Your questions about home-office costs, answered.'],
    quote: 'Send the invoice before you leave the client’s building.', author: 'Daniel Whitford',
  }),
  nl('nl4c-corp-health', 'w4cNlCorporate', 'mint', 'jakarta-jakarta', 'Clinic patient newsletter', ['health'], ['patient-newsletter', 'clinic-news', 'health-tips'], {
    brand: 'Healthy Lakeview', kicker: 'Lakeview Family Clinic · Autumn 2027', web: 'lakeviewclinic.example', labels: { photo: 'nature', dates: 'Sat 19 Oct|Flu vaccination day;5 Nov|Diabetes check clinic;Every Wed|Walking group, 9 AM' },
    head: 'Flu season: protect yourself and others', sub: 'Free vaccinations for adults over 65, children and carers.',
    body: 'This year our flu clinics run on Saturdays in October and November. Appointments take five minutes and you can book online or at reception. If you care for someone, you are eligible too. Bring a list of your medicines and wear a short-sleeved top.',
    items: ['Meet Dr. Lindqvist|Our new clinical lead joins us from Lakeview General Hospital.', 'Walking group turns one|Forty people now walk with us every Wednesday morning.', 'Online repeat prescriptions|Order in two minutes through the patient portal.', 'Sleep better tonight|Three habits our nurses recommend most.'],
    quote: 'A ten-minute walk after dinner is one of the best things you can do for your health.', author: 'Laura Simmons, Nurse',
  }),
  nl('nl4c-corp-property', 'w4cNlCorporate', 'royal', 'playfair-lato', 'Real estate market newsletter', ['real-estate'], ['real-estate-newsletter', 'property-market', 'homeowners'], {
    brand: 'Keystone Quarterly', kicker: 'Property news for Riverton · Summer 2027', web: 'keystonehomes.example', labels: { photo: 'interior', dates: 'Every Sat|Open houses 11–2;18 Jul|First-time buyer evening;2 Aug|Free valuations week' },
    head: 'Riverton prices rise gently as new homes arrive', sub: 'Family homes near parks and stations sell fastest.',
    body: 'Average asking prices in Riverton rose 2.4% this quarter, slower than last year. Homes with gardens and good energy ratings sold in under four weeks, while larger flats took longer. With new homes coming to Mill Street, buyers have more choice than at any time in five years.',
    items: ['Selling? Fix these first|Small repairs that buyers notice in the first minute.', 'Renting: new deposit rules|What tenants and landlords need to know.', 'Street of the season: Linden Row|Quiet, leafy and five minutes from the park.', 'Meet the team|Natalie, Paul and Joy answer your questions.'],
    quote: 'Good light and a tidy hallway sell more homes than new kitchens.', author: 'Natalie Brooks',
  }),
  nl('nl4c-corp-charity', 'w4cNlCorporate', 'coral', 'fredoka-nunito', 'Charity supporter newsletter', ['nonprofit'], ['charity-newsletter', 'supporters', 'fundraising-news'], {
    brand: 'Full Plates', kicker: 'Open Table Trust · Supporter news · Winter 2027', web: 'opentable-trust.example', labels: { photo: 'food', dates: '6 Dec|Bake sale at Riverside Primary;14 Dec|Carol singing collection;20 Jan|Volunteer training' },
    head: 'Six new breakfast clubs this winter', sub: 'Thanks to you, 2,000 more children start the day with a meal.',
    body: 'This term we opened breakfast clubs in six more schools across Lakeview County. Each club serves porridge, fruit and toast from 7:45 AM, run by volunteers and school staff. Teachers tell us children arrive calmer and ready to learn.',
    items: ['A day at a breakfast club|What happens between 7:45 and 8:40 AM.', 'Local farms join in|Willow Brook Farm now supplies eggs and apples.', 'Fundraising heroes|Thirty runners raised $4,200 in the city 10 km.', 'Leave a gift in your will|A simple way to help for years to come.'],
    quote: 'My son used to skip breakfast. Now he is the first one out of the door.', author: 'A parent at Riverside Primary',
  }),
  nl('nl4c-corp-hotel', 'w4cNlCorporate', 'terracotta', 'dmserif-dmsans', 'Hotel guest newsletter', ['travel'], ['hotel-newsletter', 'guest-news', 'hospitality'], {
    brand: 'River Notes', kicker: 'The Linden House · Spring 2027', web: 'lindenhouse.example', labels: { photo: 'interior', dates: '12 Apr|Spring menu launch;3 May|Garden open day;Every Fri|Live jazz in the bar' },
    head: 'Spring at The Linden House', sub: 'A new menu, two new rooms and longer evenings by the river.',
    body: 'We spent the quiet winter months refreshing the River Room and the Garden Suite with local oak, linen and wool. Our chef has written a spring menu built around asparagus, wild garlic and fish landed at Port Ellery each morning.',
    items: ['Two new rooms|The Orchard Room and the Attic Suite open in April.', 'Walk from the door|Three riverside walks of one to three hours.', 'Weddings at Linden|Small weddings for up to 40 guests.', 'Gift a stay|Vouchers for one night or a weekend.'],
    quote: 'Breakfast by the window, with the river going by, is the best start to a day.', author: 'A guest in March',
  }),

  /* ---- school ---- */
  nl('nl4c-school-primary', 'w4cNlSchool', 'sunshine', 'fredoka-nunito', 'Primary school newsletter', ['education', 'kids'], ['school-newsletter', 'parents', 'primary-school'], {
    brand: 'Riverside Ripples', kicker: 'Riverside Primary · Term 1 · Week 6', icon: 'lucide:school', labels: { photo: 'school', dates: '18 Oct|Harvest assembly;22 Oct|School photos;25 Oct|Half term starts;4 Nov|Back to school' },
    head: 'A message from Mrs Carter', author: 'Mrs Helen Carter, Principal',
    body: 'What a busy six weeks! Our new reception children have settled in beautifully, Year 4 visited the city farm and the whole school raised $640 for the breakfast club with a toy sale. Thank you for your support at home, especially with daily reading. Please remember that the gates open at 8:40 AM each morning.',
    items: ['Reading challenge|Read 20 books by Christmas and earn a golden bookmark.', 'Lost property|Please label coats and lunch boxes with your child’s name.', 'Clubs this term|Football, choir, coding and gardening. Sign up at the office.', 'Stars of the week|Well done to Aisha, Leo, Mateo and Grace for kindness.'],
  }),
  nl('nl4c-school-high', 'w4cNlSchool', 'sky', 'jakarta-jakarta', 'High school newsletter', ['education'], ['high-school-newsletter', 'students', 'school-events'], {
    brand: 'The Northgate Bulletin', kicker: 'Northgate High School · November 2027', icon: 'lucide:graduation-cap', labels: { photo: 'school', dates: '7 Nov|Science fair;14 Nov|Careers evening;21 Nov|Winter concert;28 Nov|Mock exams begin' },
    head: 'Science fair: 60 projects, one big day', author: 'Ms Grace Okafor, Head of Science',
    body: 'On 7 November the sports hall will fill with volcanoes, robots, plant experiments and a bridge built from 400 lolly sticks. Every Year 9 student has prepared a project, and families are warmly invited from 3:30 PM. Judges from the university will award prizes for the best ideas and the best presentations.',
    items: ['Careers evening|Meet 30 local employers and ask about apprenticeships.', 'Girls in STEM club|New members welcome every Thursday after school.', 'Exam timetable|Mock exam dates are now on the school website.', 'Sports results|Under-16 football team reaches the county semi-final!'],
  }),
  nl('nl4c-school-kinder', 'w4cNlSchool', 'candy', 'baloo-fredoka', 'Kindergarten newsletter', ['kids', 'education'], ['kindergarten', 'preschool', 'nursery-newsletter'], {
    brand: 'Little Acorns News', kicker: 'Little Acorns Nursery · Spring', icon: 'lucide:baby', labels: { photo: 'flowers', dates: 'Mon|Messy play;Wed|Library visit;Fri|Music and dance;28 Mar|Easter egg hunt' },
    head: 'Hello spring!', author: 'Miss Jenny and the Acorns team',
    body: 'This month our little acorns are planting seeds, watching tadpoles in the garden pond and learning songs about the weather. Please send a spare set of clothes in a named bag, as messy play is very messy indeed! Our new outdoor kitchen is a big hit.',
    items: ['Sun hats please|As days warm up, a named sun hat helps us play outside.', 'Snack rota|Thank you for the fruit! The new rota is on the door.', 'Welcome Rosie and Sam|Two new friends joined the Butterfly room.', 'Parents’ coffee morning|Friday 21 March at 9 AM. Come and see our garden.'],
  }),
  nl('nl4c-school-uni', 'w4cNlSchool', 'lavender', 'poppins-dmsans', 'University department newsletter', ['education', 'science'], ['university-newsletter', 'department-news', 'students'], {
    brand: 'Biology Buzz', kicker: 'Northgate University · Department of Biology · Term 2', icon: 'lucide:microscope', labels: { photo: 'nature', dates: '10 Feb|Research seminar;24 Feb|Field trip sign-up;8 Mar|Open lab evening;20 Mar|Poster day' },
    head: 'Welcome back, biologists', author: 'Prof. Alan Whitmore, Head of Department',
    body: 'This term brings our new teaching greenhouse, a seminar series on urban ecology and the return of the spring field trip to the northern hills. Our second-year students will also present research posters in March. Please check your timetable for the new lab sessions on Thursday mornings.',
    items: ['New greenhouse|Open for teaching and student projects from February.', 'Student prize|Mia Chen wins the Dean’s prize for her pollinator survey.', 'Volunteer at the museum|Help catalogue 3,000 insect specimens.', 'Wellbeing|Drop-in support every Tuesday, 12–2 PM.'],
  }),
  nl('nl4c-school-sports', 'w4cNlSchool', 'lime', 'anton-roboto', 'Youth sports club newsletter', ['fitness', 'kids'], ['sports-club', 'youth-sports', 'club-newsletter'], {
    brand: 'Rovers Juniors', kicker: 'Northgate Rovers FC · Youth section · April', icon: 'lucide:trophy', labels: { photo: 'sports', dates: 'Sat 5 Apr|Under-10 tournament;12 Apr|Kit swap;19 Apr|Parents vs coaches;26 Apr|Awards night' },
    head: 'A record season for our juniors', author: 'Coach Danny Reid',
    body: 'Our juniors played 140 matches this season across seven age groups, and every team finished with more friends than they started with. Thank you to the volunteer coaches, the parents who drive to away games and the families who wash the kit every week.',
    items: ['Awards night|Trophies for every player on 26 April, 6 PM.', 'Summer camp|Five mornings of football in July. Places are limited.', 'Kit swap|Bring outgrown boots and shirts on 12 April.', 'Coaches wanted|Free training for new volunteer coaches.'],
  }),
  nl('nl4c-school-library', 'w4cNlSchool', 'coral', 'fredoka-nunito', 'Library kids newsletter', ['education', 'kids'], ['library-newsletter', 'reading', 'children-events'], {
    brand: 'Story Time Times', kicker: 'Riverton City Library · Children’s corner · Summer', icon: 'lucide:book-open', labels: { photo: 'books', dates: 'Every Tue|Story time 10 AM;Thu|Lego club;12 Jul|Summer reading starts;30 Aug|Medal party' },
    head: 'The summer reading challenge is here!', author: 'The Children’s Library team',
    body: 'Read six library books over the summer holidays and collect stickers, a certificate and a medal. The challenge is free and open to all children aged four to eleven. Sign up at the children’s desk from 12 July and pick up your reading map.',
    items: ['New books|Over 300 new picture books and comics on the shelves.', 'Quiet hour|Calm, low-light hour every Saturday at 9 AM.', 'Author visit|Meet a children’s author on 9 August.', 'Join for free|Every child can have a library card.'],
  }),

  /* ---- tech ---- */
  nl('nl4c-tech-product', 'w4cNlTech', 'midnight', 'grotesk-plex', 'Product update newsletter', ['technology'], ['product-newsletter', 'saas', 'release-notes'], {
    brand: 'Notewell', kicker: 'Product update · October 2027', head: 'Offline mode is here for everyone', sub: 'Write anywhere: on a plane, in a tunnel or in a field.',
    stats: [{ v: '210k', l: 'people write with Notewell every month' }, { v: '1.2 s', l: 'average app start time, down from 3 s' }, { v: '38', l: 'bugs fixed this month' }],
    items: ['Offline mode|Every note is saved on your device first and syncs when you are back online.|New', 'Smart folders|Folders now suggest themselves as you write.|Improved', 'Faster search|Search across 10,000 notes in under half a second.|Faster', 'Fixed: lost formatting|Pasted tables now keep their formatting.|Fixed'],
    quote: 'Press / in any note to open the quick command menu.', author: 'Tip of the month',
  }),
  nl('nl4c-tech-security', 'w4cNlTech', 'lime', 'grotesk-plex', 'IT security newsletter for staff', ['technology', 'business'], ['security-newsletter', 'it-news', 'staff-awareness'], {
    brand: 'Bytefix IT', kicker: 'Security bulletin · November 2027', head: 'Fake invoice emails are back', sub: 'How to spot them in five seconds and what to do next.',
    stats: [{ v: '41', l: 'phishing emails reported by staff this month' }, { v: '100%', l: 'of staff now use two-step sign-in' }, { v: '0', l: 'accounts compromised' }],
    items: ['Fake invoices|Check the sender address and never open unexpected zip files.|Alert', 'Password manager rollout|Everyone gets a company password manager next week.|New', 'Laptop updates|Restart your laptop on Fridays so updates can install.|Reminder', 'Thank you, reporters|Every report helps protect the whole team.|Thanks'],
    quote: 'If an email makes you feel rushed, slow down. That is exactly what attackers want.', author: 'Security tip',
  }),
  nl('nl4c-tech-startup', 'w4cNlTech', 'royal', 'jakarta-jakarta', 'Startup investor update', ['business', 'technology'], ['investor-update', 'startup-news', 'monthly-update'], {
    brand: 'Lumen Analytics', kicker: 'Investor update · Month 14', head: 'Our best month yet: 640 paying teams', sub: 'Revenue up 36% month on month, runway of 16 months.',
    stats: [{ v: '$58k', l: 'monthly recurring revenue' }, { v: '640', l: 'paying teams' }, { v: '4%', l: 'monthly churn' }],
    items: ['Product|Weekly briefing emails launched; 71% open rate.|Product', 'Team|Hired a second designer and a support lead.|Team', 'Sales|Three accounting firms now resell Lumen.|Growth', 'Ask|Introductions to retail chains with 20+ shops.|Help'],
    quote: 'Thank you for the introductions last month. Two have already turned into pilots.', author: 'Zara Holt, CEO',
  }),
  nl('nl4c-tech-dev', 'w4cNlTech', 'dusk', 'grotesk-plex', 'Developer community newsletter', ['technology', 'education'], ['developer-newsletter', 'coding', 'community'], {
    brand: 'Riverton Devs', kicker: 'Community newsletter · Issue 31', head: 'Meetup recap: building fast web apps', sub: 'Slides, code and three lessons from 90 developers.',
    stats: [{ v: '90', l: 'people at the last meetup' }, { v: '12', l: 'talks submitted for next month' }, { v: '1,400', l: 'members in the community' }],
    items: ['Talk: speed on cheap phones|Measure on the slowest phone your users own.|Talk', 'Workshop: testing basics|Free beginner workshop on 18 November.|Workshop', 'Jobs board|Eight local teams are hiring junior developers.|Jobs', 'Call for speakers|Five-minute lightning talks welcome.|Speak'],
    quote: 'Delete code you do not need. It is the fastest code there is.', author: 'Lightning talk of the month',
  }),
  nl('nl4c-tech-science', 'w4cNlTech', 'ocean', 'poppins-dmsans', 'Science centre newsletter', ['science', 'education'], ['science-newsletter', 'museum', 'stem'], {
    brand: 'Discovery Dock', kicker: 'Science centre news · Winter', head: 'New planetarium show: Journey to the Moons', sub: 'Fly past the icy moons of Jupiter and Saturn.',
    stats: [{ v: '25 min', l: 'new full-dome show' }, { v: '8', l: 'hands-on labs this winter' }, { v: '3–99', l: 'ages welcome' }],
    items: ['Planetarium|Shows every hour from 10 AM.|New show', 'Weekend labs|Build a circuit, grow crystals, launch rockets.|Labs', 'Teachers|Free curriculum-linked school visits.|Schools', 'Late night|Adults-only science evening, 15 February.|Event'],
    quote: 'Light from the Sun takes about eight minutes to reach Earth.', author: 'Science fact',
  }),
  nl('nl4c-tech-ecom', 'w4cNlTech', 'candy', 'poppins-dmsans', 'Online shop customer newsletter', ['ecommerce', 'beauty'], ['shop-newsletter', 'ecommerce', 'customer-news'], {
    brand: 'Glow Theory', kicker: 'Glow Notes · March', head: 'Dewdrop is back in stock', sub: 'Our three-step routine sold out in nine days. It is back today.',
    stats: [{ v: '5,000', l: 'sets sold in the first month' }, { v: '4.7★', l: 'average review' }, { v: '0', l: 'added fragrance' }],
    items: ['Back in stock|Dewdrop set, with free delivery this week.|Restock', 'Refill pouches|Save 20% and 70% less plastic.|New', 'Ask our chemist|Is vitamin C safe for sensitive skin?|Advice', 'Members’ day|Early access to the summer range on 1 April.|Members'],
    quote: 'Apply sunscreen last, after serum and moisturiser.', author: 'Skincare tip',
  }),

  /* ---- community ---- */
  nl('nl4c-comm-town', 'w4cNlCommunity', 'paper', 'playfair-lato', 'Town community newsletter', ['news', 'lifestyle'], ['community-newsletter', 'local-news', 'neighbourhood'], {
    brand: 'The Riverton Courier', kicker: 'Community newsletter · Issue 112 · Autumn 2027', web: 'riverton-courier.example', labels: { photo: 'city', dates: '12 Oct|Market day;19 Oct|Litter pick;26 Oct|Lantern walk;2 Nov|Repair café;9 Nov|Quiz night;16 Nov|Craft fair' },
    head: 'Riverside path reopens after flood repairs',
    body: 'The riverside path between Mill Bridge and the old boathouse reopened on Saturday after six months of repairs. The new surface is wider, step-free and lit at night, making it easier for wheelchairs, buggies and cyclists.\n\nVolunteers planted 300 bulbs along the banks, and the council has added four new benches. A small opening walk will take place on 19 October, starting at 10 AM from Mill Bridge.\n\nThe path is now part of a five-mile loop that links the town centre with Linden Park and the allotments.',
    items: ['Repair café returns|Bring broken lamps, toasters and bikes to the church hall on 2 November.', 'New bus timetable|Route 4 now runs every 20 minutes on weekdays.', 'Allotments available|Three half plots are free at Willow Lane.'],
    quote: 'It feels like the river has been given back to us.', email: 'news@riverton-courier.example',
  }),
  nl('nl4c-comm-church', 'w4cNlCommunity', 'stone', 'cinzel-garamond', 'Church parish newsletter', ['religion', 'nonprofit'], ['parish-newsletter', 'church-news', 'faith-community'], {
    brand: 'St Brendan’s News', kicker: 'Parish newsletter · Advent 2027', web: 'stbrendans.example', labels: { photo: 'festival', dates: '1 Dec|Advent wreath service;8 Dec|Christmas fair;15 Dec|Nativity play;19 Dec|Carol service;24 Dec|Midnight service;25 Dec|Christmas morning' },
    head: 'A warm welcome this Advent',
    body: 'As the nights draw in, our church hall becomes a warm space every Tuesday and Thursday afternoon. Tea, soup and good company are free for everyone, no questions asked.\n\nThank you to the forty volunteers who make it possible, and to all who give to the winter food drive. Last year your gifts filled 220 food boxes for local families.\n\nWe look forward to celebrating Christmas together.',
    items: ['Christmas fair|Crafts, cakes and a tombola on 8 December.', 'Choir rehearsals|Everyone welcome, Wednesdays at 7 PM.', 'Food drive|Tins, rice and toiletries in the porch until 20 December.'],
    quote: 'All are welcome at our table.', email: 'office@stbrendans.example',
  }),
  nl('nl4c-comm-garden', 'w4cNlCommunity', 'forest', 'dmserif-dmsans', 'Garden club newsletter', ['nature', 'lifestyle'], ['garden-club', 'gardening', 'club-newsletter'], {
    brand: 'The Potting Shed', kicker: 'Willow Lane Garden Club · Spring 2027', web: 'willowlane-gardens.example', labels: { photo: 'plants', dates: '6 Apr|Seed swap;20 Apr|Pruning workshop;4 May|Plant sale;18 May|Open gardens' },
    head: 'Seed swap brings 200 varieties to Willow Lane',
    body: 'Our spring seed swap was the busiest yet, with members sharing more than 200 varieties of vegetables, herbs and flowers. Heritage tomatoes were the most popular, followed by sweet peas and dwarf beans.\n\nThis month is the time to sow broad beans and early potatoes outside, while tender plants stay on the windowsill until the frosts are over. Remember to label everything!\n\nOur plant sale on 4 May raises money for the community orchard.',
    items: ['Job of the month|Mulch beds with compost before the weeds wake up.', 'Pest watch|Slugs are out; try beer traps and copper rings.', 'Member’s garden|Joan’s cottage garden opens on 18 May.'],
    quote: 'A garden is a slow conversation with the seasons.', email: 'club@willowlane-gardens.example',
  }),
  nl('nl4c-comm-hoa', 'w4cNlCommunity', 'ivory', 'notoserif-playfair', 'Neighbourhood association newsletter', ['real-estate', 'news'], ['residents-association', 'hoa-newsletter', 'neighbourhood-news'], {
    brand: 'Linden Row Residents', kicker: 'Residents’ association · Summer 2027', web: 'lindenrow-residents.example', labels: { photo: 'interior', dates: '3 Jun|Committee meeting;14 Jun|Street party;28 Jun|Bulk waste day;12 Jul|Annual meeting' },
    head: 'Street party returns on 14 June',
    body: 'After a two-year break, the Linden Row street party is back. The road will be closed from noon to 8 PM, with music, a bring-and-share picnic and games for children.\n\nWe are looking for volunteers to help set up tables, run the cake stall and tidy up afterwards. Please sign up on the website or speak to any committee member.\n\nThe annual meeting on 12 July will discuss parking, trees and the new bike shelter.',
    items: ['New bike shelter|Twelve covered spaces at the north end of the row.', 'Bulk waste day|Large items can be left out on 28 June.', 'Welcome neighbours|Five new families moved in this spring.'],
    quote: 'Good neighbours make a good street.', email: 'committee@lindenrow-residents.example',
  }),
  nl('nl4c-comm-arts', 'w4cNlCommunity', 'crimson', 'playfair-lato', 'Arts centre newsletter', ['music', 'lifestyle'], ['arts-newsletter', 'theatre', 'events-programme'], {
    brand: 'Stage & Studio', kicker: 'Port Ellery Arts Centre · Autumn season', web: 'portellery-arts.example', labels: { photo: 'music', dates: '4 Oct|Jazz trio;11 Oct|Open studios;18 Oct|Community choir;25 Oct|Film club;1 Nov|Poetry night;8 Nov|Kids theatre' },
    head: 'A season of music, theatre and open studios',
    body: 'Our autumn season opens on 4 October with a jazz trio in the main hall, followed by a month of theatre, film and live music. Tickets start at $8, and under-16s go free to every matinee.\n\nOn 11 October, twenty local artists open their studios to the public. Meet painters, potters and printmakers and see how their work is made.\n\nThe café is open before every show.',
    items: ['Join the choir|No auditions; everyone welcome on Mondays.', 'Workshops|Printmaking and pottery for beginners.', 'Volunteer ushers|Free shows for our volunteers.'],
    quote: 'Art is better when it happens in your own town.', email: 'box@portellery-arts.example',
  }),
  nl('nl4c-comm-alumni', 'w4cNlCommunity', 'royal', 'cinzel-garamond', 'Alumni newsletter', ['education'], ['alumni-newsletter', 'university', 'reunion'], {
    brand: 'The Northgate Review', kicker: 'Alumni newsletter · 2027', web: 'alumni.northgate-uni.example', labels: { photo: 'books', dates: '14 Jun|Class of 2007 reunion;21 Jun|Alumni lecture;5 Jul|Mentoring launch;30 Sep|Homecoming' },
    head: 'Twenty years on: the class of 2007 returns',
    body: 'More than 200 graduates from the class of 2007 will return to campus in June for a weekend of tours, talks and a dinner in the great hall. Many have not been back since graduation.\n\nThe new library, the science building and the student garden will all be open for tours, led by current students.\n\nWe also launch a mentoring programme that pairs alumni with final-year students.',
    items: ['Alumni lecture|Henrik Dahl on designing schools that use less energy.', 'Mentoring|Give one hour a month to a student.', 'Scholarship fund|Your gifts funded 18 scholarships this year.'],
    quote: 'The friends I made here are still the people I call first.', email: 'alumni@northgate-uni.example',
  }),
];
