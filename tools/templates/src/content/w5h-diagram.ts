/** W5-H diagrams (mind maps, flowcharts, org charts, timelines, SWOT, journey maps …). Fictional names; *.example sites. */
import type { Entry } from '../catalog.ts';
import { mk, F_DIAGRAM, F_MIND, F_FLOW, F_ORG, F_TIME, F_SWOT, F_JOURNEY } from './w5h-tags.ts';

const mind = mk('diagram', [...F_MIND, ...F_DIAGRAM], 'presentation');
const flow = mk('diagram', [...F_FLOW, ...F_DIAGRAM], 'presentation');
const org = mk('diagram', [...F_ORG, ...F_DIAGRAM], 'presentation');
const tree = mk('diagram', ['decision tree', 'decision diagram', 'yes no flowchart', ...F_DIAGRAM], 'presentation');
const time = mk('diagram', [...F_TIME, ...F_DIAGRAM], 'presentation');
const road = mk('diagram', ['roadmap', 'product roadmap', 'gantt chart', 'project plan', ...F_DIAGRAM], 'presentation');
const swot = mk('diagram', [...F_SWOT, ...F_DIAGRAM], 'presentation');
const jour = mk('diagram', [...F_JOURNEY, ...F_DIAGRAM], 'presentation');
const venn = mk('diagram', ['venn diagram', 'venn', 'overlap diagram', 'comparison', ...F_DIAGRAM], 'presentation');
const fish = mk('diagram', ['fishbone diagram', 'ishikawa', 'cause and effect', 'root cause analysis', ...F_DIAGRAM], 'presentation');
const cyc = mk('diagram', ['cycle diagram', 'process cycle', 'circular diagram', 'loop', ...F_DIAGRAM], 'presentation');
const mtx = mk('diagram', ['2x2 matrix', 'priority matrix', 'impact effort matrix', 'quadrant chart', ...F_DIAGRAM], 'presentation');
const fun = mk('diagram', ['funnel diagram', 'sales funnel', 'marketing funnel', 'conversion funnel', ...F_DIAGRAM], 'presentation');
const pyr = mk('diagram', ['pyramid diagram', 'hierarchy pyramid', 'layers', 'triangle chart', ...F_DIAGRAM], 'presentation');
const bmc = mk('diagram', ['business model canvas', 'lean canvas', 'business plan', 'strategy canvas', ...F_DIAGRAM], 'presentation');
const stair = mk('diagram', ['staircase diagram', 'steps diagram', 'growth steps', 'process steps', ...F_DIAGRAM], 'presentation');
const swim = mk('diagram', ['swimlane', 'swimlane diagram', 'cross-functional flowchart', ...F_FLOW], 'presentation');
const site = mk('diagram', ['sitemap', 'site map', 'website structure', 'information architecture', ...F_DIAGRAM], 'presentation');

export const W5H_DIAGRAM: Entry[] = [
  mind('dg5h-mind-launch', 'h5MindRadial', 'sky', 'jakarta-jakarta', 'Product Launch Mind Map', ['business', 'marketing'], ['product launch', 'planning', 'brainstorming', 'team workshop'], {
    kicker: 'Brainstorm', head: 'Launch plan for Nimbus Notes', sub: 'Everything the team needs before day one.', labels: { centre: 'Nimbus launch', bgp: 'dots' },
    items: ['Audience|Students|Remote teams|Writers', 'Channels|Newsletter|Podcasts|App stores', 'Pricing|Free tier|Pro monthly', 'Content|Demo video|Guides|FAQ', 'Support|Help centre|Live chat', 'Metrics|Sign-ups|Retention|Reviews'], brand: 'Nimbus Labs', note: 'Workshop · 14 March' }),
  mind('dg5h-tree-study', 'h5MindTree', 'paper', 'dmserif-dmsans', 'Study Plan Mind Map', ['education'], ['study plan', 'revision', 'exam prep', 'students'], {
    kicker: 'Exam season', head: 'Biology revision map', labels: { centre: 'Biology finals' },
    items: ['Cells|Organelles|Cell division|Membranes', 'Genetics|DNA structure|Inheritance|Mutations', 'Ecology|Food webs|Cycles|Habitats', 'Human body|Circulation|Digestion|Nerves'], note: 'Tick each topic once revised' }),
  flow('dg5h-flow-order', 'h5Flow', 'mint', 'poppins-dmsans', 'Order Fulfilment Flowchart', ['ecommerce', 'business'], ['order process', 'operations', 'shipping', 'warehouse'], {
    kicker: 'Process', head: 'How an online order ships', sub: 'From checkout to the customer’s door.',
    items: ['Order placed', 'Payment check|Card or wallet', 'Pick & pack|Warehouse team', 'In stock?', 'Ship order|Courier pickup', 'Delivered'], labels: { no: 'Notify customer and offer a back-order', bgp: 'grid' }, brand: 'Fernway Goods' }),
  org('dg5h-org-studio', 'h5Org', 'slate', 'grotesk-plex', 'Design Studio Org Chart', ['business'], ['company structure', 'team chart', 'small business', 'design agency'], {
    kicker: 'Team structure', head: 'Brightline Studio', sub: 'Who leads what, autumn term.',
    items: ['Mara Quinn|Founder & CEO|-1', 'Theo Park|Creative Director|0', 'Ana Ruiz|Operations Lead|0', 'Sam Okoro|Tech Lead|0', 'Lena Fox|Senior Designer|1', 'Jo Lim|Illustrator|1', 'Ravi Sen|Producer|2', 'Ivy Chen|Developer|3', 'Max Brandt|Developer|3'] }),
  tree('dg5h-tree-hire', 'h5Decision', 'ivory', 'playfair-lato', 'Hiring Decision Tree', ['business'], ['hiring', 'recruitment', 'hr', 'interview process'], {
    kicker: 'Decision guide', head: 'Should we make an offer?', sub: 'A simple guide for hiring managers.',
    items: ['Passed the skills task?', 'Strong team fit?', 'Worth a second task?', 'Make an offer|Within 48 hours', 'Second interview|With the team', 'Send a new task|Smaller scope', 'Decline kindly|Share feedback'], labels: { bgp: 'dots' } }),
  site('dg5h-site-cafe', 'h5Sitemap', 'coral', 'fredoka-nunito', 'Cafe Website Sitemap', ['food', 'business'], ['website planning', 'web design', 'restaurant website', 'ux'], {
    kicker: 'Website plan', head: 'Little Fern Café — sitemap',
    items: ['Menu|Breakfast;Lunch;Drinks;Cakes', 'Visit|Opening hours;Directions', 'Events|Live music;Workshops;Private hire', 'Shop|Coffee beans;Gift cards', 'About|Our story;Team;Contact'], labels: { home: 'Home' }, brand: 'littlefern.example' }),
  mk('diagram', ['swimlane', 'swimlane diagram', 'cross-functional flowchart', ...F_FLOW], 'presentation')('dg5h-swim-refund', 'h5Swim', 'ocean', 'jakarta-jakarta', 'Refund Process Swimlane', ['business', 'ecommerce'], ['customer service', 'refund', 'support process', 'operations'], {
    kicker: 'Swimlane', head: 'Refund request process', labels: { lanes: 'Customer|Support|Finance' },
    items: ['0|0|Requests refund', '1|1|Checks order', '1|2|Approves claim', '2|3|Issues refund', '0|4|Gets email receipt'], brand: 'Harbor Outfitters' }),
  time('dg5h-time-company', 'h5Timeline', 'sky', 'poppins-dmsans', 'Company History Timeline', ['business'], ['company history', 'milestones', 'about us', 'anniversary'], {
    kicker: 'Our story', head: 'Ten years of Lumen Bikes', items: ['2016|First workshop|Two founders, one garage', '2018|City bike launch|Sold out in a month', '2020|Online store|Delivery in 12 cities', '2022|E-bike range|Our best seller today', '2024|Repair cafés|Free fixes every Sunday', '2026|Going global|Shipping to 30 countries'], brand: 'Lumen Bikes', labels: { bgp: 'dots' } }),
  road('dg5h-road-app', 'h5Roadmap', 'midnight', 'grotesk-plex', 'Product Roadmap Gantt', ['technology', 'business'], ['product roadmap', 'app development', 'sprint planning', 'agile'], {
    kicker: 'Roadmap 2027', head: 'Pocketbank app plan', labels: { cols: 'Q1|Q2|Q3|Q4', today: '0.6' },
    items: ['Research|0|0.8|User interviews', 'Design|0.5|1.6|Prototype & tests', 'Build v2|1.4|3|Core features', 'Beta|2.6|3.4|500 testers', 'Launch|3.3|4|Public release'], note: 'Sample plan — dates are illustrative' }),
  swot('dg5h-swot-bakery', 'h5Swot', 'terracotta', 'dmserif-dmsans', 'Bakery SWOT Analysis', ['food', 'business'], ['small business', 'business plan', 'bakery', 'strategy'], {
    kicker: 'Strategy session', head: 'SWOT: Crumb & Co. bakery', items: ['Strengths|Loyal morning regulars;Recipes made in-house;Friendly team', 'Weaknesses|Small kitchen;No online orders;Short opening hours', 'Opportunities|Office catering;Weekend markets;Baking classes', 'Threats|New chain café nearby;Rising flour prices;Staff turnover'] }),
  jour('dg5h-journey-gym', 'h5Journey', 'mint', 'jakarta-jakarta', 'Gym Member Journey Map', ['fitness', 'business'], ['customer experience', 'membership', 'service design', 'ux research'], {
    kicker: 'Journey map', head: 'New member, first 30 days', items: ['Discover|Sees a friend’s post|Looks fun, but is it for me?|3|Beginner-friendly ads', 'Sign up|Joins online in 5 min|That was easy|4|Instant welcome pack', 'First visit|Gets lost finding kit|Feeling a bit awkward|2|Guided first tour', 'Routine|Books 3 classes a week|I’m getting stronger|5|Progress badges', 'Renew|Gets renewal email|Is it worth the price?|3|Loyalty discount'], brand: 'Pulse Fitness' }),
  venn('dg5h-venn-career', 'h5Venn', 'lavender', 'poppins-dmsans', 'Career Sweet Spot Venn Diagram', ['education', 'motivation'], ['career planning', 'purpose', 'coaching', 'self reflection'], {
    kicker: 'Career planning', head: 'Find your sweet spot', sub: 'Where skill, joy and demand meet.', items: ['What I’m good at|Writing, research, teaching', 'What I love|Nature, people, stories', 'What’s in demand|Content, training, data'], labels: { centre: 'Science communicator' } }),
  fish('dg5h-fish-late', 'h5Fishbone', 'paper', 'grotesk-plex', 'Late Deliveries Fishbone Diagram', ['business'], ['quality management', 'problem solving', 'operations', 'lean'], {
    kicker: 'Root cause', head: 'Why are deliveries late?', labels: { effect: 'Late deliveries' }, items: ['People|New drivers;Shift gaps;Training', 'Process|Manual routing;Late picking;Paper forms', 'Tools|Old scanners;Slow app;No GPS', 'Suppliers|Late stock;Wrong labels;Packaging', 'Place|Traffic;Small depot;Parking', 'Data|Bad addresses;No alerts;Duplicates'] }),
  cyc('dg5h-cycle-design', 'h5Cycle', 'coral', 'jakarta-jakarta', 'Design Thinking Cycle', ['business', 'education'], ['design thinking', 'innovation', 'workshop', 'product design'], {
    kicker: 'Method', head: 'Design thinking loop', sub: 'Repeat until the idea works for real people.', items: ['Empathise|Talk to users', 'Define|Frame the problem', 'Ideate|Many ideas, fast', 'Prototype|Make it rough', 'Test|Learn and refine'], labels: { centre: 'Human-centred design' } }),
  mtx('dg5h-matrix-priority', 'h5Matrix', 'slate', 'poppins-dmsans', 'Impact Effort Priority Matrix', ['business'], ['prioritization', 'project management', 'planning', 'team workshop'], {
    kicker: 'Prioritise', head: 'What should we do next?', sub: 'Plot each idea by effort and impact.', items: ['0.15|0.85|Fix checkout typos', '0.3|0.7|Add saved carts', '0.75|0.9|New mobile app', '0.62|0.62|Loyalty scheme', '0.2|0.25|Update footer', '0.85|0.2|Rebuild admin'] }),
  fun('dg5h-funnel-sales', 'h5Funnel', 'ocean', 'montserrat-opensans', 'Sales Funnel Diagram', ['marketing', 'business'], ['sales funnel', 'conversion', 'lead generation', 'marketing plan'], {
    kicker: 'Marketing funnel', head: 'From visitor to happy customer', items: ['Awareness|48,000|Ads, social posts and search', 'Interest|12,500|Blog readers and newsletter sign-ups', 'Consideration|3,200|Demo requests and pricing views', 'Purchase|860|Paid plans this quarter', 'Loyalty|410|Customers who referred a friend'], note: 'Sample data for illustration' }),
  pyr('dg5h-pyramid-needs', 'h5Pyramid', 'blush', 'playfair-lato', 'Learning Pyramid Diagram', ['education'], ['teaching', 'learning', 'classroom', 'training'], {
    kicker: 'For teachers', head: 'Building a strong lesson', items: ['Mastery|Students teach each other', 'Practice|Guided tasks with feedback', 'Understanding|Examples and discussion', 'Knowledge|Clear facts and key words', 'Safety|A calm, welcoming room'] }),
  bmc('dg5h-bmc-coffee', 'h5Canvas', 'paper', 'grotesk-plex', 'Business Model Canvas', ['business'], ['startup', 'business plan', 'strategy', 'coffee cart'], {
    kicker: 'Business model canvas', head: 'Rolling Bean coffee cart', items: ['Key partners|Local roaster;Market owners;Oat milk supplier', 'Key activities|Brewing;Events;Social media', 'Key resources|Cart & grinder;Barista skills', 'Value proposition|Great coffee where you are;Quick service;Reusable cups', 'Relationships|Loyalty stamps;First-name service', 'Channels|Markets;Office parks;Instagram', 'Customers|Commuters;Market shoppers;Event guests', 'Costs|Beans & milk;Pitch fees;Van fuel;Wages', 'Revenue|Coffee sales;Event bookings;Bean bags'] }),
  stair('dg5h-stairs-growth', 'h5Stairs', 'forest', 'poppins-dmsans', 'Business Growth Steps', ['business', 'motivation'], ['growth plan', 'strategy', 'goals', 'startup'], {
    kicker: 'Growth plan', head: 'Five steps to scale', items: ['Validate|Talk to 50 customers', 'Launch|Ship the first version', 'Grow|Find one channel that works', 'Systemise|Hire and document', 'Scale|Open new markets'] }),
  // ---- mind maps (radial)
  mind('dg5h-mind-wedding', 'h5MindRadial', 'blush', 'cormorant-vibes', 'Wedding Planning Mind Map', ['celebration', 'love'], ['wedding planning', 'event planning', 'checklist', 'bride'], {
    kicker: 'Wedding planner', head: 'Our big day, mapped out', labels: { centre: 'June wedding', v: '3' },
    items: ['Venue|Garden ceremony|Barn reception', 'Guests|120 invites|RSVP by May', 'Food|Tasting menu|Cake flavours', 'Style|Sage & ivory|Wildflowers', 'Music|String trio|Evening DJ', 'Budget|Deposits paid|Track extras'], note: 'Ava & Leo · 14 June 2027' }),
  mind('dg5h-mind-content', 'h5MindRadial', 'midnight', 'grotesk-plex', 'Content Strategy Mind Map', ['marketing', 'technology'], ['content strategy', 'social media plan', 'content calendar', 'brainstorming'], {
    kicker: 'Content strategy', head: 'One idea, ten posts', labels: { centre: 'Monthly theme', v: '2', bgp: 'grid' },
    items: ['Blog|Long guide|Case study', 'Video|Short tips|Live Q&A', 'Social|Carousels|Polls', 'Email|Weekly digest|Launch note', 'Podcast|Guest episode', 'Community|AMA thread|Challenges'], brand: 'Orbit Studio' }),
  mind('dg5h-mind-novel', 'h5MindRadial', 'paper', 'dmserif-dmsans', 'Story Planning Mind Map', ['education', 'lifestyle'], ['creative writing', 'novel plan', 'story ideas', 'writers'], {
    kicker: 'Writer’s notebook', head: 'The Lighthouse Keeper', labels: { centre: 'Novel outline', v: '1', hf: 'libre-baskerville' },
    items: ['Characters|Mira, 17|Old keeper Tom', 'Setting|Stormy island|1950s', 'Conflict|Missing ship|Family secret', 'Themes|Courage|Belonging', 'Structure|Three acts|28 chapters'], note: 'Draft one by spring' }, 'a4-landscape'),
  mind('dg5h-mind-health', 'h5MindRadial', 'mint', 'poppins-dmsans', 'Healthy Habits Mind Map', ['health', 'lifestyle'], ['wellness', 'self care', 'habit planning', 'healthy lifestyle'], {
    kicker: 'Wellbeing', head: 'My healthy year', labels: { centre: 'Feel better', v: '3', bgp: 'dots' },
    items: ['Move|Walk daily|Yoga Sundays', 'Eat|More greens|Cook at home', 'Sleep|Bed by 11|No phone in bed', 'Mind|Journal|10 min quiet', 'People|Call family|Join a club', 'Learn|Read monthly|New recipe'] }),
  // ---- mind maps (tree)
  mind('dg5h-tree-business', 'h5MindTree', 'slate', 'jakarta-jakarta', 'Business Plan Mind Map', ['business'], ['business plan', 'startup', 'planning', 'entrepreneur'], {
    kicker: 'Startup plan', head: 'Greenleaf meal kits', labels: { centre: 'Business plan', v: '2' },
    items: ['Market|Busy parents|Young professionals|Students', 'Product|Weekly boxes|Vegan range|Kids menu', 'Marketing|Instagram|Referral codes|Food fairs', 'Money|Subscriptions|Corporate lunches'], brand: 'Greenleaf' }),
  mind('dg5h-tree-trip', 'h5MindTree', 'ocean', 'fredoka-nunito', 'Travel Plan Mind Map', ['travel'], ['trip planning', 'vacation', 'itinerary', 'packing'], {
    kicker: 'Road trip', head: 'Coastal road trip plan', labels: { centre: '7 days on the coast', v: '3', bgp: 'dots' },
    items: ['Route|Bayport|Cliff Road|Sandy Point', 'Stays|Beach cabin|Campsite|Old inn', 'Do|Kayaking|Lighthouse|Seafood market', 'Pack|Wetsuit|Camera|Snacks'] }),
  mind('dg5h-tree-course', 'h5MindTree', 'royal', 'poppins-dmsans', 'Online Course Outline Mind Map', ['education', 'technology'], ['course outline', 'curriculum', 'e-learning', 'online course'], {
    kicker: 'Course outline', head: 'Photography for beginners', labels: { centre: 'Six-week course', v: '2' },
    items: ['Basics|Camera modes|Holding steady|Focus', 'Light|Golden hour|Window light|Flash', 'Composition|Rule of thirds|Leading lines|Framing', 'Editing|Crop & straighten|Colour|Export'] }, 'a4-landscape'),
  mind('dg5h-tree-research', 'h5MindTree', 'ivory', 'cinzel-garamond', 'Research Project Mind Map', ['science', 'education'], ['research plan', 'thesis', 'university', 'project planning'], {
    kicker: 'Research map', head: 'Urban bees study', labels: { centre: 'Pollinators in cities', v: '1', hf: 'source-serif-4' },
    items: ['Question|Which plants help most?|Rooftops vs parks', 'Method|Weekly counts|Plant survey|Photos', 'Data|Spreadsheet|Maps|Weather', 'Output|Thesis|Poster|Talk'] }),
  // ---- flowcharts
  flow('dg5h-flow-support', 'h5Flow', 'sky', 'jakarta-jakarta', 'Customer Support Flowchart', ['business', 'technology'], ['help desk', 'ticket process', 'customer service', 'it support'], {
    kicker: 'Support process', head: 'How we handle a ticket', items: ['New ticket', 'Triage|Tag & prioritise', 'First reply|Within 2 hours', 'Solved?', 'Close ticket|Send survey', 'Done'], labels: { no: 'Escalate to tier 2 specialist', v: '1' }, brand: 'Helpwise' }),
  flow('dg5h-flow-content', 'h5Flow', 'candy', 'poppins-dmsans', 'Content Approval Flowchart', ['marketing'], ['approval process', 'content workflow', 'social media team', 'editorial'], {
    kicker: 'Workflow', head: 'Post approval process', items: ['Idea', 'Draft|Writer', 'Design|Visuals', 'Approved?', 'Schedule|Planner', 'Live'], labels: { no: 'Edit with notes from the editor', v: '3', bgp: 'dots' } }),
  flow('dg5h-flow-recipe', 'h5Flow', 'terracotta', 'alfa-worksans', 'Bread Baking Flowchart', ['food'], ['recipe steps', 'baking', 'cooking process', 'kitchen'], {
    kicker: 'Kitchen process', head: 'Sourdough, step by step', items: ['Feed starter', 'Mix dough|Flour, water, salt', 'First rise|4–6 hours', 'Doubled?', 'Shape & bake|230 °C', 'Cool'], labels: { no: 'Wait another hour somewhere warm' } }, 'a4-landscape'),
  flow('dg5h-flow-onboard', 'h5Flow', 'forest', 'grotesk-plex', 'Employee Onboarding Flowchart', ['business'], ['onboarding', 'hr process', 'new hire', 'first week'], {
    kicker: 'HR process', head: 'New starter onboarding', items: ['Offer signed', 'IT setup|Laptop & accounts', 'Welcome day|Tour & lunch', 'Training done?', 'Team project|Buddy support', 'Settled in'], labels: { no: 'Book extra sessions with the buddy', v: '2' }, brand: 'Northwind People Team' }),
  // ---- swimlanes
  swim('dg5h-swim-hiring', 'h5Swim', 'lavender', 'poppins-dmsans', 'Hiring Process Swimlane', ['business'], ['recruitment', 'hiring process', 'hr', 'interview'], {
    kicker: 'Swimlane', head: 'From job post to first day', labels: { lanes: 'Candidate|Recruiter|Hiring manager', v: '2' },
    items: ['1|0|Posts the job', '0|1|Applies online', '1|2|Screens CVs', '2|3|Interviews', '1|4|Sends offer', '0|5|Accepts offer'] }),
  swim('dg5h-swim-restaurant', 'h5Swim', 'coral', 'fredoka-nunito', 'Restaurant Order Swimlane', ['food', 'business'], ['restaurant operations', 'order flow', 'kitchen process', 'service'], {
    kicker: 'Service flow', head: 'A table order, start to finish', labels: { lanes: 'Guest|Server|Kitchen|Bar', v: '3' },
    items: ['0|0|Orders food', '1|1|Sends ticket', '3|2|Pours drinks', '2|3|Cooks dishes', '1|4|Serves table', '0|5|Pays & tips'] }, 'a4-landscape'),
  swim('dg5h-swim-release', 'h5Swim', 'midnight', 'grotesk-plex', 'Software Release Swimlane', ['technology'], ['release process', 'devops', 'software team', 'deployment'], {
    kicker: 'Release flow', head: 'Shipping a new version', labels: { lanes: 'Developer|QA|Ops', v: '2' },
    items: ['0|0|Opens pull request', '1|1|Runs test plan', '0|2|Fixes bugs', '1|3|Signs off', '2|4|Deploys', '2|5|Monitors'] }),
  // ---- org charts
  org('dg5h-org-school', 'h5Org', 'sky', 'poppins-dmsans', 'School Staff Org Chart', ['education'], ['school structure', 'staff chart', 'teachers', 'leadership team'], {
    kicker: 'Staff structure', head: 'Hillcrest Primary School',
    items: ['Dr. Grace Owen|Head Teacher|-1', 'Paul Hart|Deputy Head|0', 'Nina Lowe|Bursar|0', 'Amy Shaw|Early Years Lead|1', 'Omar Rahim|Key Stage 2 Lead|1', 'Kate Moss|SEN Coordinator|1', 'Lee Grant|Office Manager|2', 'Rita Gomez|Site Manager|2'], labels: { v: '3' } }),
  org('dg5h-org-startup', 'h5Org', 'lime', 'grotesk-plex', 'Startup Team Org Chart', ['technology', 'business'], ['startup team', 'tech company', 'team chart', 'leadership'], {
    kicker: 'Team', head: 'Quanta Robotics', sub: 'Leadership and team leads, 2027.',
    items: ['Elena Voss|CEO|-1', 'Kai Moreno|CTO|0', 'Priya Das|COO|0', 'Ben Adler|Head of Growth|0', 'Yuki Tan|Hardware|1', 'Leo Brandt|Software|1', 'Sara Nkemelu|People|2', 'Dan Cole|Marketing|3'], labels: { v: '1' } }),
  org('dg5h-org-hospital', 'h5Org', 'ocean', 'jakarta-jakarta', 'Clinic Org Chart', ['health'], ['clinic structure', 'medical team', 'healthcare', 'staff chart'], {
    kicker: 'Our team', head: 'Riverside Family Clinic',
    items: ['Dr. Helen Ward|Medical Director|-1', 'Dr. Sam Patel|Lead GP|0', 'Joy Mensah|Head Nurse|0', 'Mark Liu|Practice Manager|0', 'Dr. Ana Costa|GP|1', 'Tom Reed|Nurse|2', 'Lily Ford|Nurse|2', 'Ian Kemp|Reception|3'], labels: { v: '2' } }, 'a4-landscape'),
  org('dg5h-org-club', 'h5Org', 'sunshine', 'montserrat-opensans', 'Club Committee Org Chart', ['nonprofit'], ['committee', 'volunteer team', 'club structure', 'community group'], {
    kicker: 'Committee 2027', head: 'Riverside Running Club',
    items: ['Jess Moore|Chair|-1', 'Alan Fry|Secretary|0', 'Mina Park|Treasurer|0', 'Raj Bose|Head Coach|0', 'Zoe Hall|Events|1', 'Chris Bell|Kit & Shop|2', 'Fay Ito|Juniors|3', 'Noah Webb|Trail Group|3'], labels: { v: '1' } }),
  // ---- decision trees
  tree('dg5h-tree-return', 'h5Decision', 'mint', 'poppins-dmsans', 'Product Return Decision Tree', ['ecommerce'], ['returns policy', 'customer service', 'refund guide', 'retail'], {
    kicker: 'Returns guide', head: 'Can this item be returned?',
    items: ['Within 30 days?', 'Unused with tags?', 'Faulty item?', 'Full refund|Original payment', 'Store credit|Minus 10%', 'Free repair|Or replacement', 'No return|Explain policy'], labels: { v: '3', bgp: 'grid' } }),
  tree('dg5h-tree-meeting', 'h5Decision', 'sunshine', 'anton-roboto', 'Do We Need a Meeting Decision Tree', ['business', 'humor'], ['meetings', 'productivity', 'team culture', 'office'], {
    kicker: 'Team guide', head: 'Do we need a meeting?',
    items: ['Can it be an email?', 'Needs a decision today?', 'More than 4 people?', 'Send an email|Keep it short', '15-min call|Decide fast', 'Use a doc|Async comments', 'Book it|With an agenda'], labels: { v: '2' } }),
  tree('dg5h-tree-plant', 'h5Decision', 'forest', 'fredoka-nunito', 'Plant Care Decision Tree', ['nature', 'lifestyle'], ['houseplants', 'plant care', 'gardening', 'watering guide'], {
    kicker: 'Plant care', head: 'Should I water my plant?',
    items: ['Top soil dry?', 'Leaves drooping?', 'Leaves yellow?', 'Water deeply|Until it drains', 'Water a little|Check tomorrow', 'Cut back water|Check drainage', 'Leave it|All good'], labels: { v: '1' } }, 'a4-landscape'),
  // ---- sitemaps
  site('dg5h-site-shop', 'h5Sitemap', 'mono', 'jakarta-jakarta', 'Online Store Sitemap', ['ecommerce', 'technology'], ['ecommerce website', 'site structure', 'web design', 'online shop'], {
    kicker: 'Information architecture', head: 'Oakhaus online store',
    items: ['Shop|New in;Living;Kitchen;Sale', 'Collections|Nordic;Workshop;Kids', 'Help|Delivery;Returns;FAQ', 'Account|Orders;Wishlist;Settings', 'Journal|Stories;Care guides'], labels: { v: '1' }, brand: 'oakhaus.example' }),
  site('dg5h-site-school', 'h5Sitemap', 'sky', 'poppins-dmsans', 'School Website Sitemap', ['education'], ['school website', 'site structure', 'web planning', 'ux'], {
    kicker: 'Website plan', head: 'Maple Grove Academy website',
    items: ['About|Welcome;Staff;Values', 'Admissions|How to apply;Open days;Fees', 'Learning|Curriculum;Clubs;Library', 'Parents|Calendar;Lunch menu;Letters', 'Contact|Find us;Vacancies'], labels: { v: '2' } }),
  site('dg5h-site-agency', 'h5Sitemap', 'dusk', 'grotesk-plex', 'Agency Website Sitemap', ['marketing', 'business'], ['agency website', 'portfolio site', 'site map', 'web design'], {
    kicker: 'Sitemap', head: 'Studio Nine — new website', labels: { v: '3' },
    items: ['Work|Case studies;Clients', 'Services|Branding;Web;Motion', 'Studio|Team;Careers;Culture', 'Insights|Articles;Talks', 'Contact|Start a project;Visit'] }, 'a4-landscape'),
  // ---- timelines
  time('dg5h-time-project', 'h5Timeline', 'slate', 'jakarta-jakarta', 'Project Timeline', ['business'], ['project plan', 'milestones', 'deadlines', 'project management'], {
    kicker: 'Project plan', head: 'Website redesign timeline', labels: { v: '3' },
    items: ['Week 1|Kick-off|Goals and scope', 'Week 3|Research|User interviews', 'Week 5|Wireframes|Key pages', 'Week 8|Design|Visual style', 'Week 11|Build|Develop & test', 'Week 14|Launch|Go live'], brand: 'Fieldnote Digital' }),
  time('dg5h-time-history', 'h5Timeline', 'paper', 'cinzel-garamond', 'History Timeline', ['education'], ['history lesson', 'school project', 'classroom', 'timeline of events'], {
    kicker: 'History class', head: 'The story of flight', labels: { v: '2', hf: 'libre-baskerville' },
    items: ['1783|Hot-air balloon|First crewed flight', '1903|Powered plane|12 seconds aloft', '1927|Solo Atlantic|33 hours non-stop', '1969|Moon landing|Humans walk on the Moon', '2004|Private spaceflight|First commercial suborbital'], note: 'Year 6 · Topic work' }, 'a4-landscape'),
  time('dg5h-time-wedding', 'h5Timeline', 'blush', 'cormorant-vibes', 'Wedding Day Timeline', ['celebration', 'love'], ['wedding schedule', 'order of the day', 'wedding planning', 'event timeline'], {
    kicker: 'Order of the day', head: 'Ava & Leo’s wedding day', labels: { v: '1' },
    items: ['1:00 pm|Ceremony|Rose garden', '2:00 pm|Photos|Lakeside', '3:30 pm|Drinks|Terrace', '5:00 pm|Dinner|Orchard barn', '7:30 pm|First dance|Live band', '11:00 pm|Send-off|Sparklers'] }),
  time('dg5h-time-career', 'h5Timeline', 'royal', 'poppins-dmsans', 'Career Path Timeline', ['business', 'motivation'], ['career timeline', 'professional journey', 'resume visual', 'personal brand'], {
    kicker: 'Career journey', head: 'From intern to design lead', labels: { v: '2' },
    items: ['2017|Design intern|Bright Agency', '2019|Junior designer|Pixel & Co.', '2021|Product designer|Wavelength', '2024|Senior designer|Harbor App', '2026|Design lead|Team of eight'] }),
  // ---- roadmaps
  road('dg5h-road-marketing', 'h5Roadmap', 'coral', 'poppins-dmsans', 'Marketing Campaign Roadmap', ['marketing'], ['campaign plan', 'marketing calendar', 'launch plan', 'gantt'], {
    kicker: 'Campaign plan', head: 'Summer launch campaign', labels: { cols: 'May|Jun|Jul|Aug', v: '2' },
    items: ['Teasers|0|0.8|Countdown', 'Influencers|0.5|2|Creator boxes', 'Launch event|1.8|2.2|Pop-up', 'Paid ads|2|3.6|Search & social', 'Review|3.5|4|Results'] }),
  road('dg5h-road-event', 'h5Roadmap', 'paper', 'dmserif-dmsans', 'Event Planning Gantt Chart', ['music', 'business'], ['event planning', 'festival plan', 'project schedule', 'gantt'], {
    kicker: 'Event plan', head: 'Harbour Lights festival', labels: { cols: 'Jan|Feb|Mar|Apr|May|Jun', v: '3', today: '2.4' },
    items: ['Venue & permits|0|1.5|Book the quay', 'Line-up|0.5|3|Artists & contracts', 'Tickets|2|5|Early bird, then general', 'Volunteers|3|5.5|Recruit & train', 'Festival week|5.3|6|Showtime'] }, 'a4-landscape'),
  road('dg5h-road-study', 'h5Roadmap', 'lavender', 'fredoka-nunito', 'Study Schedule Roadmap', ['education'], ['study plan', 'exam timetable', 'revision schedule', 'students'], {
    kicker: 'Revision plan', head: 'Six weeks to exams', labels: { cols: 'Wk 1|Wk 2|Wk 3|Wk 4|Wk 5|Wk 6', v: '2' },
    items: ['Maths|0|2|Algebra & graphs', 'English|1|3|Poetry & essays', 'Science|2|4.5|Topics 1–8', 'History|3.5|5.5|Source practice', 'Mock exams|5|6|Timed papers'] }),
  // ---- SWOT
  swot('dg5h-swot-personal', 'h5Swot', 'lavender', 'poppins-dmsans', 'Personal SWOT Analysis', ['motivation', 'education'], ['personal development', 'career planning', 'self assessment', 'coaching'], {
    kicker: 'Personal growth', head: 'My personal SWOT', items: ['Strengths|Clear writer;Calm under pressure;Good listener', 'Weaknesses|Says yes too often;Public speaking', 'Opportunities|Team lead role;Evening course;Mentor scheme', 'Threats|Burnout;Skills going out of date'], labels: { v: '3' } }),
  swot('dg5h-swot-app', 'h5Swot', 'midnight', 'grotesk-plex', 'App Startup SWOT Analysis', ['technology', 'business'], ['startup strategy', 'product strategy', 'competitor analysis', 'pitch'], {
    kicker: 'Strategy', head: 'SWOT for Tidy, the chore app', items: ['Strengths|Simple design;4.8 app rating;Family sharing', 'Weaknesses|Tiny team;No web version', 'Opportunities|Schools;Smart speakers;Gift plans', 'Threats|Big tech copies;Ad costs rising'], labels: { v: '2', side: '1' } }),
  swot('dg5h-swot-nonprofit', 'h5Swot', 'forest', 'dmserif-dmsans', 'Charity SWOT Analysis', ['nonprofit'], ['charity strategy', 'nonprofit planning', 'board meeting', 'fundraising'], {
    kicker: 'Board away day', head: 'Green Streets Trust SWOT', items: ['Strengths|200 active volunteers;Trusted locally', 'Weaknesses|One main funder;Old website', 'Opportunities|Corporate volunteering;Green grants', 'Threats|Funding cuts;Volunteer fatigue'], labels: { v: '1' } }, 'a4-landscape'),
  swot('dg5h-swot-salon', 'h5Swot', 'blush', 'playfair-lato', 'Salon SWOT Analysis', ['beauty', 'business'], ['beauty salon', 'small business plan', 'strategy', 'hair salon'], {
    kicker: 'Business review', head: 'Velvet Hair Studio SWOT', items: ['Strengths|Skilled stylists;Great reviews;Central spot', 'Weaknesses|No online booking;Small team', 'Opportunities|Bridal packages;Product sales;Loyalty app', 'Threats|New salons;Rent increase'], labels: { v: '2', side: '1' } }),
  // ---- journey maps
  jour('dg5h-journey-shop', 'h5Journey', 'sky', 'poppins-dmsans', 'Online Shopper Journey Map', ['ecommerce', 'marketing'], ['customer experience', 'ecommerce ux', 'buyer journey', 'service design'], {
    kicker: 'Journey map', head: 'Buying a sofa online', items: ['Browse|Scrolls ideas on social|So many options|3|Style quiz', 'Compare|Reads reviews|Will it fit my room?|2|Room planner', 'Buy|Checks out on phone|Smooth, nice|4|Pay in parts', 'Delivery|Waits 2 weeks|When will it come?|2|Live tracking', 'Enjoy|Shares a photo|Love it!|5|Thank-you gift'], labels: { v: '2' } }),
  jour('dg5h-journey-patient', 'h5Journey', 'ocean', 'jakarta-jakarta', 'Patient Journey Map', ['health'], ['patient experience', 'healthcare ux', 'clinic', 'service design'], {
    kicker: 'Patient experience', head: 'Booking a check-up', items: ['Need|Feels unwell|Should I see someone?|2|Symptom guide', 'Book|Calls at 8 am|Long queue again|1|Online booking', 'Visit|Waits 20 minutes|At least it’s calm|3|Live wait times', 'Care|Clear advice|I feel listened to|5|Printed summary', 'Follow-up|Gets a text|Nice reminder|4|Easy rebooking'], labels: { v: '1' } }, 'a4-landscape'),
  jour('dg5h-journey-student', 'h5Journey', 'candy', 'fredoka-nunito', 'Student Journey Map', ['education'], ['student experience', 'school ux', 'enrolment', 'service design'], {
    kicker: 'Student journey', head: 'Joining an evening class', items: ['Find|Sees a flyer|Could I do this?|3|Taster video', 'Enrol|Fills a long form|Too many questions|2|Shorter form', 'Start|Meets the group|Everyone is kind|4|Welcome pack', 'Learn|Weekly sessions|It’s clicking now|5|Progress notes', 'Finish|Gets certificate|What next?|4|Next-level offer'], labels: { v: '2' } }),
  // ---- Venn
  venn('dg5h-venn-product', 'h5Venn', 'sky', 'jakarta-jakarta', 'Product Fit Venn Diagram', ['business', 'technology'], ['product strategy', 'market fit', 'innovation', 'startup'], {
    kicker: 'Product strategy', head: 'Where good products live', items: ['Desirable|People want it', 'Feasible|We can build it', 'Viable|It makes money'], labels: { centre: 'Innovation' } }),
  venn('dg5h-venn-compare', 'h5Venn', 'coral', 'poppins-dmsans', 'Compare Two Options Venn Diagram', ['education'], ['compare and contrast', 'classroom', 'worksheet', 'two circles'], {
    kicker: 'Compare & contrast', head: 'Cats vs dogs', sub: 'What do they share?', items: ['Cats|Independent, quiet', 'Dogs|Loyal, love walks'], labels: { centre: 'Great pets' } }),
  venn('dg5h-venn-brand', 'h5Venn', 'dusk', 'grotesk-plex', 'Brand Values Venn Diagram', ['marketing'], ['brand strategy', 'brand values', 'positioning', 'workshop'], {
    kicker: 'Brand workshop', head: 'What makes us us', items: ['Craft|Made by hand', 'Planet|Low-waste materials', 'Community|Local makers'], labels: { centre: 'Fernwood brand' } }, 'a4-landscape'),
  // ---- fishbone
  fish('dg5h-fish-sales', 'h5Fishbone', 'sky', 'jakarta-jakarta', 'Low Sales Fishbone Diagram', ['business', 'marketing'], ['root cause analysis', 'sales problem', 'problem solving', 'strategy'], {
    kicker: 'Cause & effect', head: 'Why did spring sales drop?', labels: { effect: 'Sales down 12%', v: '1' }, items: ['Product|Old range;Sizes missing;Few colours', 'Price|Discount fatigue;Shipping costs;Rival deals', 'Promotion|Fewer emails;Weak ads;No launch', 'Place|Website slow;Store hours;Stockouts'] }),
  fish('dg5h-fish-class', 'h5Fishbone', 'mint', 'fredoka-nunito', 'Classroom Problem Fishbone', ['education'], ['root cause', 'teaching', 'classroom management', 'school improvement'], {
    kicker: 'Problem solving', head: 'Why is homework late?', labels: { effect: 'Late homework' }, items: ['Students|Busy evenings;Forgetting;Unclear task', 'Teachers|Late setting;Long tasks;Mixed dates', 'Tools|App login issues;No printer', 'Home|No quiet space;Shared devices;Clubs'] }, 'a4-landscape'),
  // ---- cycles
  cyc('dg5h-cycle-pdca', 'h5Cycle', 'slate', 'grotesk-plex', 'PDCA Cycle Diagram', ['business'], ['pdca', 'continuous improvement', 'quality management', 'lean'], {
    kicker: 'Continuous improvement', head: 'Plan, do, check, act', items: ['Plan|Set a clear goal', 'Do|Try it small', 'Check|Measure results', 'Act|Adopt or adjust'], labels: { centre: 'Better every week', v: '1' } }),
  cyc('dg5h-cycle-water', 'h5Cycle', 'sky', 'fredoka-nunito', 'Water Cycle Diagram', ['science', 'education'], ['science lesson', 'water cycle', 'classroom', 'nature'], {
    kicker: 'Science', head: 'The water cycle', sub: 'Water keeps moving around our planet.', items: ['Evaporation|Sun warms the sea', 'Condensation|Clouds form', 'Precipitation|Rain and snow', 'Collection|Rivers and lakes'], labels: { centre: 'Earth’s water', v: '2' } }),
  cyc('dg5h-cycle-content', 'h5Cycle', 'candy', 'poppins-dmsans', 'Content Marketing Cycle', ['marketing'], ['content cycle', 'marketing process', 'social media strategy', 'loop'], {
    kicker: 'Content engine', head: 'Create once, use often', items: ['Research|What people ask', 'Create|One strong piece', 'Repurpose|Clips & posts', 'Share|Every channel', 'Measure|What worked', 'Improve|Next topic'], labels: { centre: 'Content loop', v: '3' } }, 'a4-landscape'),
  cyc('dg5h-cycle-habit', 'h5Cycle', 'forest', 'dmserif-dmsans', 'Habit Loop Diagram', ['motivation', 'health'], ['habit loop', 'self improvement', 'psychology', 'coaching'], {
    kicker: 'Psychology', head: 'How habits form', items: ['Cue|A trigger', 'Craving|The wish', 'Response|The action', 'Reward|The good feeling'], labels: { centre: 'The habit loop', v: '2' } }),
  // ---- matrices
  mtx('dg5h-matrix-eisen', 'h5Matrix', 'paper', 'grotesk-plex', 'Urgent Important Matrix', ['business', 'motivation'], ['eisenhower matrix', 'time management', 'productivity', 'to do list'], {
    kicker: 'Time management', head: 'Urgent vs important', sub: 'Sort the week before it sorts you.', labels: { quads: 'Do now|Schedule|Delegate|Drop', axes: 'Less urgent →|More important ↑', nf: 'caveat', nw: '700' },
    items: ['0.1|0.9|Client deadline', '0.7|0.85|Plan Q3 goals', '0.25|0.6|Fix login bug', '0.6|0.62|Gym 3× a week', '0.15|0.3|Reply to forms', '0.8|0.15|Scroll news'] }),
  mtx('dg5h-matrix-brand', 'h5Matrix', 'midnight', 'poppins-dmsans', 'Competitor Positioning Map', ['marketing', 'business'], ['positioning map', 'competitor analysis', 'perceptual map', 'market research'], {
    kicker: 'Market map', head: 'Where we sit in the market', labels: { quads: 'Budget fun|Premium fun|Budget basic|Premium classic', axes: 'Price →|Playful ↑', v: '1' },
    items: ['0.2|0.8|Zippy Toys', '0.75|0.75|Us: Kiteworks', '0.3|0.3|ValueMart', '0.8|0.25|Heritage Co.', '0.55|0.55|Brightside'] }),
  mtx('dg5h-matrix-risk', 'h5Matrix', 'stone', 'jakarta-jakarta', 'Risk Matrix', ['business'], ['risk assessment', 'project risks', 'probability impact', 'planning'], {
    kicker: 'Risk review', head: 'Project risk map', labels: { quads: 'Watch|Act now|Accept|Plan for it', axes: 'Likelihood →|Impact ↑' },
    items: ['0.2|0.8|Key supplier closes', '0.8|0.85|Launch slips', '0.65|0.6|Budget overrun', '0.2|0.2|Office move', '0.85|0.3|Staff holidays'] }, 'a4-landscape'),
  // ---- funnels
  fun('dg5h-funnel-hiring', 'h5Funnel', 'lavender', 'poppins-dmsans', 'Hiring Funnel Diagram', ['business'], ['recruitment funnel', 'hiring metrics', 'hr report', 'talent'], {
    kicker: 'Recruitment', head: 'Hiring funnel this quarter', items: ['Applied|1,240|From job boards and referrals', 'Screened|310|Matched the core skills', 'Interviewed|64|Two rounds with the team', 'Offered|12|Within budget', 'Hired|9|Started this month'], labels: { v: '3' }, note: 'Sample figures' }),
  fun('dg5h-funnel-app', 'h5Funnel', 'lime', 'grotesk-plex', 'App User Funnel', ['technology', 'marketing'], ['user funnel', 'activation', 'growth metrics', 'saas'], {
    kicker: 'Growth', head: 'App activation funnel', items: ['Installs|20,000|Store page visits that installed', 'Sign-ups|9,400|Created an account', 'Activated|5,100|Finished the first task', 'Subscribed|1,350|Started a paid plan'], labels: { v: '2' }, note: 'Illustrative numbers' }),
  fun('dg5h-funnel-fundraise', 'h5Funnel', 'forest', 'dmserif-dmsans', 'Fundraising Funnel', ['nonprofit'], ['donor funnel', 'fundraising strategy', 'charity', 'supporters'], {
    kicker: 'Supporters', head: 'From first visit to regular giver', items: ['Visitors|30,000|Website and events', 'Followers|6,200|Newsletter and social', 'Donors|1,100|First gift', 'Regular givers|320|Monthly support'], labels: { v: '1' } }, 'a4-landscape'),
  // ---- pyramids
  pyr('dg5h-pyramid-food', 'h5Pyramid', 'mint', 'fredoka-nunito', 'Healthy Eating Pyramid', ['food', 'health'], ['nutrition', 'healthy eating', 'diet', 'school poster'], {
    kicker: 'Nutrition', head: 'Build a balanced plate', items: ['Treats|Now and then', 'Protein|Some every day', 'Grains|Brown bread, rice, oats', 'Fruit & veg|Most of what we eat'], labels: { v: '3' } }),
  pyr('dg5h-pyramid-brand', 'h5Pyramid', 'midnight', 'grotesk-plex', 'Brand Pyramid', ['marketing'], ['brand strategy', 'brand pyramid', 'positioning', 'brand essence'], {
    kicker: 'Brand strategy', head: 'The Kiteworks brand pyramid', items: ['Essence|Play outside', 'Personality|Curious, bright, kind', 'Emotional|Freedom and fun', 'Functional|Easy to fly, built to last', 'Features|Ripstop sail, 2-min setup'], labels: { v: '2' } }),
  pyr('dg5h-pyramid-goals', 'h5Pyramid', 'ivory', 'cinzel-garamond', 'Goals Pyramid', ['motivation', 'business'], ['goal setting', 'vision', 'strategy', 'planning'], {
    kicker: 'Planning', head: 'From vision to daily tasks', items: ['Vision|Where we want to be', 'Goals|This year’s targets', 'Projects|What we’ll build', 'Tasks|What we do today'], labels: { v: '1' } }, 'a4-landscape'),
  // ---- canvases
  bmc('dg5h-bmc-app', 'h5Canvas', 'sky', 'jakarta-jakarta', 'Lean Canvas Template', ['technology', 'business'], ['lean canvas', 'startup', 'business model', 'pitch'], {
    kicker: 'Business model canvas', head: 'Tidy — family chore app', labels: { v: '2' }, items: ['Key partners|Schools;Toy brands;App stores', 'Key activities|App design;Content;Support', 'Key resources|Dev team;Reward library', 'Value proposition|Chores without nagging;Rewards kids love', 'Relationships|In-app tips;Parent community', 'Channels|App stores;Parent blogs;Schools', 'Customers|Busy parents;Kids 6–12', 'Costs|Developers;Servers;Marketing', 'Revenue|Family plan;School licences'] }),
  bmc('dg5h-bmc-studio', 'h5Canvas', 'terracotta', 'dmserif-dmsans', 'Business Model Canvas for Creatives', ['business'], ['business model', 'freelancer', 'creative business', 'planning'], {
    kicker: 'Business model canvas', head: 'Clay & Kiln pottery studio', items: ['Key partners|Clay supplier;Local cafés;Craft fairs', 'Key activities|Classes;Making;Selling', 'Key resources|Kilns;Wheels;Teachers', 'Value proposition|Calm creative evenings;Handmade gifts', 'Relationships|Members club;Workshops', 'Channels|Studio shop;Markets;Website', 'Customers|Adults 25–60;Gift buyers;Teams', 'Costs|Rent;Clay & glaze;Firing', 'Revenue|Class passes;Pottery sales;Team events'] }, 'a4-landscape'),
  // ---- stairs
  stair('dg5h-stairs-career', 'h5Stairs', 'sky', 'jakarta-jakarta', 'Career Ladder Steps', ['business', 'education'], ['career ladder', 'progression', 'promotion path', 'hr'], {
    kicker: 'Career ladder', head: 'Growing in the support team', items: ['Associate|Learn the tools', 'Specialist|Own complex tickets', 'Senior|Coach new starters', 'Lead|Run a team of six'], labels: { v: '3' } }),
  stair('dg5h-stairs-learn', 'h5Stairs', 'candy', 'fredoka-nunito', 'Learning Steps Diagram', ['education', 'kids'], ['learning steps', 'reading levels', 'classroom', 'progress chart'], {
    kicker: 'Reading journey', head: 'Level up your reading', items: ['Sounds|Letters and phonics', 'Words|Blend and read', 'Sentences|Read with expression', 'Stories|Short chapter books', 'Explorer|Read anything!'], labels: { v: '2' } }, 'a4-landscape'),
];
