/** W5-M report covers: 40 A4 covers (annual, research, proposal, policy, project, school, nonprofit…) across 10 layouts. Fictional organisations. */
import type { Entry } from '../catalog.ts';
import { entry } from './w5m-tags.ts';

// [slug, kicker, title, sub, org, by, date, topics, tags, photo, stats]
type R = [string, string, string, string, string, string, string, string[], string[], string, string];
const R: R[] = [
  ['annual-harbor', 'Annual report 2026', 'A year of steady growth', 'Results, people and plans at Harbor Supply Co.', 'Harbor Supply Co.', 'Finance & Strategy', 'March 2027', ['business', 'finance'], ['annual report', 'corporate'], 'city', '$48M|Revenue;+18%|Growth;320|People'],
  ['research-bees', 'Research paper', 'Pollinators in city parks', 'A two-year study of bees across twelve urban green spaces', 'Northgate University', 'Dept. of Ecology', 'May 2027', ['science', 'nature'], ['research', 'academic', 'study'], 'flowers', '12|Parks surveyed;46|Bee species;2|Years'],
  ['proposal-solar', 'Project proposal', 'Rooftop solar for Lakeview schools', 'Costs, savings and a three-phase plan', 'Lumora Solar', 'Lumora Projects Team', 'April 2027', ['business', 'nature'], ['proposal', 'project'], 'nature', '14|Schools;1.2 MW|Capacity;8 yrs|Payback'],
  ['strategy-five', 'Strategic plan', 'Five years, five priorities', 'Our plan for 2027 to 2031', 'Riverton Community Trust', 'Board of Trustees', 'January 2027', ['nonprofit', 'business'], ['strategy', 'strategic plan'], 'city', '5|Priorities;2031|Horizon;40k|People reached'],
  ['impact-meals', 'Impact report', 'Every meal, every morning', 'How free school breakfasts changed the school day', 'Open Table Trust', 'Impact & Evaluation', 'February 2027', ['nonprofit', 'food'], ['impact report', 'charity'], 'food', '82,000|Breakfasts;31|Schools;94%|Attendance'],
  ['marketing-plan', 'Marketing plan', 'Make every morning a little better', 'Fernway Coffee marketing plan for 2027', 'Fernway Coffee', 'Marketing Team', 'December 2026', ['marketing', 'food'], ['marketing plan', 'strategy'], 'coffee', '3|Campaigns;+25%|Target growth;4|Channels'],
  ['quarterly-q3', 'Quarterly report', 'Q3 2027 performance', 'Revenue, operations and customers', 'Atlas Freight', 'Operations & Finance', 'October 2027', ['business', 'finance'], ['quarterly report', 'performance'], 'city', '$12M|Revenue;99.2%|On time;+9%|Volume'],
  ['thesis-water', 'Master\'s thesis', 'Clean water at the edge of the grid', 'Low-cost filtration for rural households', 'Lakeview University', 'Sara Holm, MSc candidate', 'June 2027', ['science', 'education'], ['thesis', 'dissertation', 'academic'], 'nature', '3|Filter designs;120|Households;6 mo|Field trial'],
  ['guide-employee', 'Employee handbook', 'How we work at Greenleaf', 'Values, policies and everyday practicalities', 'Greenleaf Grocers', 'People Team', 'Spring 2027', ['business'], ['handbook', 'hr', 'employee guide'], 'plants', '42|Pages;6|Values;1|Team'],
  ['safety-manual', 'Health & safety manual', 'Safe work, every shift', 'Procedures for kitchens and front of house', 'Bluefin Kitchen', 'Operations', 'Edition 4 · 2027', ['food', 'business'], ['manual', 'safety', 'procedures'], 'food', '12|Procedures;3|Sites;0|Incidents goal'],
  ['policy-housing', 'Policy paper', 'Affordable homes for young workers', 'Options for Lakeview County, 2027–2031', 'Lakeview Policy Forum', 'Housing Working Group', 'September 2027', ['politics', 'real-estate'], ['policy', 'white paper', 'civic'], 'city', '4|Options;2,400|Homes;2031|Target'],
  ['whitepaper-offline', 'White paper', 'Offline-first apps in practice', 'Lessons from moving 200,000 users to local-first sync', 'Quillstack', 'Engineering', 'August 2027', ['technology'], ['white paper', 'tech report'], 'tech', '200k|Users;-60%|Sync errors;3|Case studies'],
  ['school-year', 'School year in review', 'A year of big little steps', 'Clubs, trips and achievements at Riverside Academy', 'Riverside Academy', 'Head\'s Office', 'July 2027', ['education', 'kids'], ['school report', 'yearbook'], 'school', '640|Pupils;28|Clubs;12|Trips'],
  ['festival-review', 'Post-event report', 'Riverlight Festival 2027', 'Audience, partners and what we learned', 'Riverlight Festival', 'Festival Office', 'October 2027', ['music', 'celebration'], ['event report', 'festival'], 'festival', '18k|Visitors;64|Artists;3|Days'],
  ['travel-guide', 'Destination guide', 'The Southern Islands', 'Where to stay, eat and swim', 'Tidepool Travel', 'Tidepool Guides', 'Summer 2027', ['travel'], ['guide', 'brochure'], 'beach', '9|Islands;40|Places;5|Day trips'],
  ['sustainability', 'Sustainability report', 'Lighter footprint, stronger roots', 'Energy, water and waste at Cedar Hill Estate', 'Cedar Hill Estate', 'Sustainability Office', 'May 2027', ['nature', 'business'], ['sustainability', 'esg', 'environment'], 'nature', '-32%|Emissions;-18%|Water;71%|Recycled'],
  ['audit-security', 'Security assessment', 'Network and account security review', 'Findings and recommendations', 'Orbitly Analytics', 'Security Team', 'November 2027', ['technology', 'business'], ['audit', 'security', 'assessment'], 'tech', '14|Findings;3|High risk;30 days|To fix'],
  ['financial-statements', 'Financial statements', 'Year ended 31 December 2026', 'Audited accounts and notes', 'Summit Advisory Ltd', 'Harlow & Finch LLP', 'April 2027', ['finance', 'business'], ['financial report', 'accounts'], 'workspace', '$9.4M|Turnover;$1.1M|Profit;22|Staff'],
  ['market-study', 'Market study', 'Coastal tourism outlook', 'Visitor trends and opportunities for small operators', 'Port Ellery Tourism Board', 'Research Unit', 'March 2027', ['travel', 'business'], ['market research', 'study'], 'beach', '1.3M|Visitors;+11%|Growth;46%|Repeat visits'],
  ['lab-report', 'Lab report', 'Rates of reaction with temperature', 'Experiment 4 · Grade 11 Chemistry', 'Northgate High School', 'Kai Nakamura, 11B', 'March 2027', ['science', 'education'], ['lab report', 'school', 'science'], 'none', '5|Trials;20–60 °C|Range;2x|Rate per 10 °C'],
  ['brand-guidelines', 'Brand guidelines', 'How Copper Kettle looks and sounds', 'Logo, colour, type and voice', 'Copper Kettle', 'Brand Studio', 'Version 2.0', ['marketing'], ['brand guide', 'style guide'], 'coffee', '6|Colours;2|Typefaces;1|Voice'],
  ['business-plan', 'Business plan', 'Table & Ember', 'A wood-fired neighbourhood restaurant', 'Table & Ember', 'Marco Bellini, founder', 'January 2027', ['food', 'business'], ['business plan', 'startup'], 'food', '60|Covers;$420k|Start-up cost;18 mo|Break-even'],
  ['course-workbook', 'Course workbook', 'Data skills for busy teams', 'Six short sessions with exercises', 'Bytecraft Academy', 'Learning Team', 'Spring 2027', ['education', 'technology'], ['workbook', 'course', 'training'], 'tech', '6|Sessions;24|Exercises;12 h|Total'],
  ['nonprofit-annual', 'Annual review', 'A library for everyone', 'Loans, events and the reading project', 'Lakeview Library Fund', 'Director\'s Office', 'February 2027', ['nonprofit', 'education'], ['annual review', 'charity'], 'books', '310k|Loans;900|Events;5,200|Young readers'],
  ['property-report', 'Property report', '12 Linden Row', 'Valuation and condition survey', 'Riverton Realty', 'Henrik Dahl, surveyor', 'May 2027', ['real-estate'], ['property', 'survey', 'valuation'], 'interior', '4|Bedrooms;186 m²|Floor area;1912|Built'],
  ['fitness-program', 'Programme guide', 'Stronger in twelve weeks', 'Workouts, food and rest for beginners', 'Pulsefit Studios', 'Coaching Team', 'January 2027', ['fitness', 'health'], ['program guide', 'fitness plan'], 'fitness', '12|Weeks;36|Workouts;3|Phases'],
  ['health-survey', 'Community health survey', 'How Lakeview feels', 'Sleep, activity and wellbeing in 3,000 households', 'Lakeview Family Clinic', 'Public Health Office', 'August 2027', ['health'], ['survey', 'health report'], 'nature', '3,000|Households;68%|Sleep 7 h+;1 in 4|Daily walkers'],
  ['transport-study', 'Transport study', 'Moving around Riverton', 'Buses, bikes and walking routes in 2027', 'Riverton City Council', 'Planning Department', 'July 2027', ['politics', 'travel'], ['transport', 'city report', 'civic'], 'city', '22|Bus routes;48 km|Bike lanes;+14%|Walking'],
  ['product-roadmap', 'Product roadmap', 'App 2.0', 'What we are building next, and why', 'Nova Money', 'Product Team', 'Q2 2027', ['technology', 'finance'], ['roadmap', 'product'], 'tech', '4|Themes;12|Features;2|Releases'],
  ['art-catalogue', 'Exhibition catalogue', 'Quiet rooms', 'New paintings and prints by twelve local artists', 'Port Ellery Arts Centre', 'Curatorial Team', 'Autumn 2027', ['lifestyle'], ['catalogue', 'exhibition', 'art'], 'interior', '12|Artists;48|Works;6 wks|Run'],
  ['menu-report', 'Seasonal menu report', 'Winter at the harbour', 'Suppliers, dishes and costing', 'Bluefin Kitchen', 'Kitchen Team', 'November 2027', ['food'], ['menu report', 'restaurant'], 'food', '18|Dishes;9|Suppliers;31%|Food cost'],
  ['onboarding-guide', 'Onboarding guide', 'Welcome to Quillstack', 'Your first 30 days', 'Quillstack', 'People Team', '2027 edition', ['business', 'technology'], ['onboarding', 'guide'], 'workspace', '30|Days;4|Milestones;1|Buddy'],
  ['wedding-planner', 'Planning guide', 'Your wedding, step by step', 'Twelve months of calm planning', 'Petal & Stem', 'Events Studio', '2027', ['love', 'celebration'], ['planner', 'wedding guide'], 'wedding', '12|Months;80|Tasks;1|Big day'],
  ['science-fair', 'Project report', 'Which paper towel absorbs most?', 'Science fair project · Grade 6', 'Riverbank Primary School', 'Mia Alvarez, 6C', 'March 2027', ['science', 'kids'], ['school project', 'science fair'], 'none', '5|Brands;3|Trials each;1|Winner'],
  ['investor-update', 'Investor update', 'Half-year letter to shareholders', 'Progress, numbers and what comes next', 'Greenway Charge', 'Office of the CEO', 'July 2027', ['finance', 'technology'], ['investor update', 'shareholder letter'], 'city', '410|Chargers;+64%|Sessions;99%|Uptime'],
  ['grant-proposal', 'Grant proposal', 'A garden for every school', 'Funding request to the Northgate Fund', 'Seedling Kids', 'Programmes Team', 'June 2027', ['nonprofit', 'kids'], ['grant', 'proposal', 'funding'], 'plants', '$85k|Request;10|Schools;1,200|Children'],
  ['case-study', 'Case study', 'How a bakery cut waste by a third', 'Kettle & Crumb and the day-old bread programme', 'Kettle & Crumb', 'Operations', 'September 2027', ['food', 'business'], ['case study'], 'bakery', '-34%|Waste;3|Shops;6 mo|Programme'],
  ['training-manual', 'Training manual', 'Great first conversations', 'Customer service basics for new staff', 'Meridian Stays', 'Learning & Development', 'Edition 3', ['business', 'travel'], ['training manual', 'customer service'], 'interior', '5|Modules;20|Scenarios;1 day|Course'],
  ['music-report', 'Season report', 'A year on stage', 'Shows, workshops and audiences at Velvet Note', 'Velvet Note Studio', 'Studio Director', 'August 2027', ['music', 'education'], ['season report', 'arts'], 'music', '24|Concerts;380|Students;6|Bands'],
  ['research-coffee', 'Industry report', 'Small roasters, big changes', 'Trends in speciality coffee 2027', 'Fernway Coffee', 'Insights Team', 'October 2027', ['food', 'business'], ['industry report', 'trends'], 'coffee', '+12%|Speciality share;38|Roasters surveyed;5|Trends'],
];
const LAYOUTS = ['m5RcBlocks', 'm5RcPhoto', 'm5RcType', 'm5RcCircle', 'm5RcLines', 'm5RcInset', 'm5RcBars', 'm5RcHalftone', 'm5RcSplit', 'm5RcBauhaus'];
const TH: Record<string, string[]> = {
  m5RcBlocks: ['paper-cobalt', 'cream-rust', 'mint-ink', 'violet'], m5RcPhoto: ['navy-coral', 'forest-gold', 'ocean-deep', 'plum-peach'], m5RcType: ['mono-red', 'lemon', 'stone-olive', 'ice-indigo'],
  m5RcCircle: ['sky-orange', 'blush-wine', 'sage', 'peach'], m5RcLines: ['ink-lime', 'ocean-deep', 'graphite-amber', 'teal-dark'], m5RcInset: ['ivory-navy', 'sand-teal', 'cream-rust', 'blush-wine'],
  m5RcBars: ['white-green', 'paper-cobalt', 'charcoal-pink', 'sky-orange'], m5RcHalftone: ['lemon', 'violet', 'mono-red', 'mint-ink'], m5RcSplit: ['ice-indigo', 'brick', 'sage', 'navy-coral'],
  m5RcBauhaus: ['cream-rust', 'paper-cobalt', 'peach', 'stone-olive'],
};
const ST: Record<string, string[]> = {
  m5RcBlocks: ['archivo', 'sora', 'manrope', 'redhat'], m5RcPhoto: ['playfair', 'anton', 'dmserif', 'sora'], m5RcType: ['anton', 'bebas', 'archivo', 'grotesk'],
  m5RcCircle: ['outfit', 'dmserif', 'lexend', 'josefin'], m5RcLines: ['grotesk', 'sora', 'urbanist', 'spectral'], m5RcInset: ['baskerville', 'prata', 'cormorant', 'playfair'],
  m5RcBars: ['vietnam', 'manrope', 'fira', 'redhat'], m5RcHalftone: ['archivo', 'bodoni', 'grotesk', 'outfit'], m5RcSplit: ['sora', 'slab', 'spectral', 'urbanist'],
  m5RcBauhaus: ['josefin', 'archivo', 'outfit', 'bebas'],
};
const WORDS: Record<string, string[]> = {
  m5RcBlocks: ['color blocks', 'geometric', 'modern'], m5RcPhoto: ['photo', 'full bleed', 'cinematic'], m5RcType: ['typographic', 'big type', 'minimal'], m5RcCircle: ['circle', 'photo', 'friendly'],
  m5RcLines: ['abstract lines', 'topographic', 'dark'], m5RcInset: ['photo', 'elegant', 'classic'], m5RcBars: ['data', 'chart', 'abstract'], m5RcHalftone: ['halftone', 'dots', 'graphic'],
  m5RcSplit: ['photo', 'key figures', 'corporate'], m5RcBauhaus: ['bauhaus', 'geometric', 'retro'],
};
export const W5M_REPORT: Entry[] = R.map((r, i) => {
  const L = LAYOUTS[i % 10]!, v = Math.floor(i / 10);
  const [slug, kicker, head, sub, brand, by, date, topics, tags, photo, stats] = r;
  return entry('report-cover', `rc5m-${slug}`, L, `${kicker.replace(/ \d{4}$/, '')} Cover — ${head.length > 34 ? brand : head}`, topics, [...tags, ...WORDS[L]!, 'cover design'], {
    kicker, head, sub, brand, date, labels: { by, stats, photo },
  }, { th: TH[L]![v]!, st: ST[L]![v]! });
});
