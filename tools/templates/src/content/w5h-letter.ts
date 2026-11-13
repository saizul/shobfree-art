/** W5-H cover letters (A4 + US Letter). Fictional applicants, companies, phones +1 555 01xx, *.example sites. */
import type { Entry } from '../catalog.ts';
import { mk, F_CL } from './w5h-tags.ts';

const a4 = mk('cover-letter', F_CL, 'a4', ['cover letter template', 'job search']);
const us = mk('cover-letter', F_CL, 'letter', ['cover letter template', 'job search']);

interface D {
  name: string; role: string; job: string; org: string; mgr: string; addr: string; city: string;
  hook: string; mid: string; why: string; end?: number; skills?: string; email?: string; web?: string; phone: string; place: string;
  extra?: Record<string, string>;
}
const ENDS = [
  (o: string) => `Thank you for considering my application. I would welcome the chance to talk about how I could help ${o} in the year ahead.`,
  (o: string) => `I would love to bring this energy to ${o}. Thank you for your time — I look forward to hearing from you.`,
  (o: string) => `My CV gives more detail, and I am happy to share examples of my work. Thank you for reading, and I hope we can speak soon about ${o}.`,
  (o: string) => `I am available for an interview at your convenience and can start within four weeks. Thank you for considering me for ${o}.`,
  (o: string) => `It would be a pleasure to grow with ${o}. Thank you for your time and consideration.`,
];
const CLOSES = ['Kind regards,', 'Sincerely,', 'With thanks,', 'Best regards,', 'Warm regards,'];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, '');

function copy(d: D, i: number) {
  const first = d.name.split(' ')[0]!.toLowerCase(), last = d.name.split(' ').slice(-1)[0]!.toLowerCase();
  return {
    name: d.name, role: d.role, phone: d.phone, email: d.email ?? `${first}.${last}@mail.example`, web: d.web, place: d.place,
    date: ['12 March 2027', 'April 4, 2027', '18 May 2027', 'June 9, 2027', '2 September 2027'][i % 5],
    body: [
      `I am excited to apply for the ${d.job} position at ${d.org}. ${d.hook}`,
      d.mid,
      `What draws me to ${d.org} is ${d.why}`,
      ENDS[(d.end ?? i) % ENDS.length]!(d.org),
    ].join('\n'),
    labels: { to: `${d.mgr}|${d.job === d.role ? 'Hiring Manager' : 'Hiring Team'}|${d.org}|${d.addr}|${d.city}`, dear: `Dear ${d.mgr.replace(/^(\w+)\s.*\s(\w+)$/, '$1 $2').split(' ').length > 1 ? (d.mgr.startsWith('Dr') ? d.mgr : 'Ms. ' + d.mgr.split(' ').slice(-1)[0]) : d.mgr},`, close: CLOSES[i % CLOSES.length]!, ...(d.skills ? { skills: d.skills } : {}), ...(d.extra ?? {}) },
  };
}
let n = 0;
const L = (f: typeof a4, id: string, layout: string, pal: string, fonts: string, title: string, topics: string[], extra: string[], d: D, ex: Record<string, string> = {}) => {
  const k = copy(d, n++);
  // salutation: use the full name the applicant was given
  k.labels.dear = `Dear ${d.mgr},`;
  Object.assign(k.labels, ex);
  return f(`cl5h-${id}`, layout, pal, fonts, title, topics, [...extra, slug(d.job).length ? d.job.toLowerCase() : ''].filter(Boolean), k);
};

export const W5H_LETTER: Entry[] = [
  // ---- sidebar
  L(a4, 'designer', 'h5ClSidebar', 'slate', 'poppins-dmsans', 'Graphic Designer Cover Letter', ['business'], ['designer', 'creative job', 'modern'], {
    name: 'Maya Lindqvist', role: 'Graphic Designer', job: 'Senior Graphic Designer', org: 'Fable & Frame', mgr: 'Jordan Ellis', addr: '42 Canal Street', city: 'Port Ellery, PE2 4LB', phone: '+1 555 0142', place: 'Port Ellery', web: 'mayalind.example',
    hook: 'For six years I have built brand identities for cafés, charities and start-ups, and I love turning a messy brief into a calm, clear system.',
    mid: 'At Northlight Studio I led the rebrand of a regional food bank, which lifted online donations by a third. I also built a shared template library that saves our team around ten hours a week.',
    why: 'your thoughtful work for cultural clients and the way you share your process openly. I would bring strong typography, steady project management and a lot of curiosity.',
    skills: 'Brand identity|Typography|Art direction|Packaging|Client workshops' }),
  L(a4, 'nurse', 'h5ClSidebar', 'ocean', 'jakarta-jakarta', 'Registered Nurse Cover Letter', ['health'], ['nurse', 'healthcare job', 'hospital'], {
    name: 'Daniel Okafor', role: 'Registered Nurse', job: 'Staff Nurse, Children’s Ward', org: 'Riverside General Hospital', mgr: 'Helen Ward', addr: '1 Hospital Road', city: 'Riverton, RV1 3HQ', phone: '+1 555 0118', place: 'Riverton',
    hook: 'I am a registered nurse with four years of experience on busy paediatric and surgical wards.',
    mid: 'On my current ward I mentor student nurses and helped introduce a play-based pain checklist that families tell us makes a real difference. I stay calm in emergencies and keep clear notes for every handover.',
    why: 'your family-centred approach to care and your strong training programme for nurses who want to specialise.',
    skills: 'Paediatric care|Patient safety|Mentoring|Clear handovers|Family support' }, { side: 'soft' }),
  L(us, 'dev', 'h5ClSidebar', 'midnight', 'grotesk-plex', 'Software Developer Cover Letter', ['technology'], ['developer', 'tech job', 'engineering'], {
    name: 'Priya Raman', role: 'Software Developer', job: 'Frontend Engineer', org: 'Brightpath Labs', mgr: 'Marcus Lee', addr: '800 Market Lane, Suite 4', city: 'Lakeview, LV 20114', phone: '+1 555 0167', place: 'Lakeview', web: 'priyaraman.example',
    hook: 'I build fast, accessible web apps and care about the small details that make software feel kind to use.',
    mid: 'At Copperline I rebuilt our checkout in a modern framework, cutting load time in half and lifting conversions by 12%. I also run our monthly accessibility review and wrote the guide new hires now use.',
    why: 'your focus on tools for teachers and your open engineering blog. I would bring solid frontend skills and a habit of shipping small, steady improvements.',
    skills: 'TypeScript|Accessibility|Design systems|Testing|Performance' }),
  L(a4, 'teacher', 'h5ClSidebar', 'forest', 'dmserif-dmsans', 'Teacher Cover Letter', ['education'], ['teacher', 'school job', 'teaching'], {
    name: 'Grace Whitmore', role: 'Primary Teacher', job: 'Year 4 Class Teacher', org: 'Maple Grove Academy', mgr: 'Paul Hart', addr: 'Orchard Lane', city: 'Northgate, NG4 7PL', phone: '+1 555 0123', place: 'Northgate',
    hook: 'I have taught in lower key stage two for five years and believe every child deserves a classroom where they feel safe enough to try.',
    mid: 'Last year my class made the biggest reading progress in our trust, helped by a buddy-reading scheme I set up with Year 6. I also lead our eco club, which won a county award for its school garden.',
    why: 'your outdoor learning days and the warm, curious culture I saw on your open morning.',
    skills: 'Reading & phonics|Behaviour support|Outdoor learning|SEN inclusion|Parent partnership' }),
  L(a4, 'accountant', 'h5ClSidebar', 'ivory', 'cinzel-garamond', 'Accountant Cover Letter', ['finance', 'business'], ['accountant', 'finance job', 'professional'], {
    name: 'Henry Castell', role: 'Chartered Accountant', job: 'Financial Controller', org: 'Hartwell & Rowe', mgr: 'Sophie Grant', addr: '9 Exchange Square', city: 'Port Ellery, PE1 2EX', phone: '+1 555 0150', place: 'Port Ellery',
    hook: 'I am a chartered accountant with nine years of experience in month-end close, audit and cash-flow planning for growing firms.',
    mid: 'At Linden Group I moved our close from twelve days to five and led the switch to cloud bookkeeping across three offices without missing a single deadline.',
    why: 'your reputation for long-term client relationships and your investment in modern finance tools.',
    skills: 'Month-end close|Audit|Forecasting|Team leadership|Cloud accounting' }),
  L(us, 'barista', 'h5ClSidebar', 'terracotta', 'fredoka-nunito', 'Barista Cover Letter', ['food'], ['barista', 'cafe job', 'hospitality'], {
    name: 'Leo Martins', role: 'Barista', job: 'Head Barista', org: 'Little Fern Café', mgr: 'Rosa Bell', addr: '15 Mill Road', city: 'Riverton, RV 30212', phone: '+1 555 0177', place: 'Riverton',
    hook: 'I have pulled shots for three years at busy neighbourhood cafés, and nothing makes me happier than learning a regular’s order by name.',
    mid: 'At Bean There I trained six new baristas, dialled in our espresso every morning and created a seasonal drinks menu that became our best-selling winter line.',
    why: 'your focus on local roasters and the friendly community feel of your shop.',
    skills: 'Latte art|Training|Stock control|Customer care|Seasonal menus' }),
  // ---- band
  L(a4, 'marketing', 'h5ClBand', 'coral', 'poppins-dmsans', 'Marketing Manager Cover Letter', ['marketing'], ['marketing job', 'manager', 'modern'], {
    name: 'Chloe Bennett', role: 'Marketing Manager', job: 'Head of Marketing', org: 'Wildgrain Foods', mgr: 'Tom Ashby', addr: 'Unit 3, Harbour Works', city: 'Port Ellery, PE3 9HW', phone: '+1 555 0131', place: 'Port Ellery',
    hook: 'I lead small marketing teams that turn good products into brands people talk about.',
    mid: 'At Sunbeam Snacks I grew our email list from 8,000 to 60,000 in eighteen months and launched a refill range that sold out twice in its first season.',
    why: 'your honest, playful brand voice and your plans to reach new stores across the region.' }),
  L(us, 'sales', 'h5ClBand', 'sky', 'jakarta-jakarta', 'Sales Representative Cover Letter', ['business'], ['sales job', 'account manager', 'b2b'], {
    name: 'Marcus Reyes', role: 'Account Executive', job: 'Senior Account Executive', org: 'Cloudnest Software', mgr: 'Ava Chen', addr: '210 Pine Avenue', city: 'Lakeview, LV 20118', phone: '+1 555 0145', place: 'Lakeview',
    hook: 'I have spent five years helping small businesses choose software that saves them time, and I beat my target in each of the last eight quarters.',
    mid: 'Last year I closed 42 new accounts and built a referral programme with partners that now brings in a quarter of our team’s pipeline.',
    why: 'your product’s clear value for small teams and your culture of coaching.' }, { band: 'ink' }),
  L(a4, 'chef', 'h5ClBand', 'crimson', 'alfa-worksans', 'Chef Cover Letter', ['food'], ['chef', 'kitchen job', 'restaurant'], {
    name: 'Rafael Moreno', role: 'Sous Chef', job: 'Head Chef', org: 'The Copper Pot', mgr: 'Isla Fraser', addr: '7 Harbour Row', city: 'Bayport, BP2 6QR', phone: '+1 555 0172', place: 'Bayport',
    hook: 'I have cooked in fast-paced kitchens for ten years and now run the pass at a busy bistro serving 180 covers a night.',
    mid: 'I rewrote our menu around local suppliers, cut food waste by a fifth and trained a young brigade that now works with real confidence.',
    why: 'your seasonal menus and your support for young cooks starting out.' }),
  L(us, 'admin', 'h5ClBand', 'lavender', 'poppins-dmsans', 'Administrative Assistant Cover Letter', ['business'], ['admin job', 'office assistant', 'entry level'], {
    name: 'Sofia Nguyen', role: 'Administrative Assistant', job: 'Office Coordinator', org: 'Greenway Architects', mgr: 'Peter Holm', addr: '55 Elm Street', city: 'Northgate, NG 40021', phone: '+1 555 0109', place: 'Northgate',
    hook: 'I keep busy offices calm and organised, from diaries and travel to supplies and new-starter welcomes.',
    mid: 'At Brook & Lane I manage calendars for four partners, set up a shared booking system for meeting rooms and organise our annual client event for 150 guests.',
    why: 'your beautiful public buildings and your small, close-knit team.' }),
  L(a4, 'engineer', 'h5ClBand', 'slate', 'grotesk-plex', 'Engineer Cover Letter', ['technology', 'science'], ['engineer', 'engineering job', 'technical'], {
    name: 'Amir Haddad', role: 'Mechanical Engineer', job: 'Design Engineer', org: 'Quanta Robotics', mgr: 'Kai Moreno', addr: 'Innovation Park, Building C', city: 'Riverton, RV4 1IP', phone: '+1 555 0138', place: 'Riverton',
    hook: 'I am a mechanical engineer who loves taking a product from first sketch to a part on the production line.',
    mid: 'At Fenwick Motion I redesigned a gearbox housing that cut weight by 18% and cost by 11%, and led test plans that passed safety review first time.',
    why: 'your work on helper robots for hospitals and your hands-on prototyping lab.' }),
  // ---- monogram
  L(a4, 'lawyer', 'h5ClMono', 'ivory', 'cormorant-vibes', 'Legal Associate Cover Letter', ['business'], ['lawyer', 'legal job', 'law firm', 'elegant'], {
    name: 'Eleanor Vance', role: 'Solicitor', job: 'Associate Solicitor', org: 'Ashford Whitley LLP', mgr: 'Richard Ames', addr: '3 Temple Court', city: 'Port Ellery, PE1 1TC', phone: '+1 555 0115', place: 'Port Ellery',
    hook: 'I am a solicitor with four years of experience in employment law, advising both small businesses and individuals.',
    mid: 'I have run my own caseload of over sixty matters, settled most before tribunal and written plain-English guides that clients still share with their teams.',
    why: 'your respected employment practice and your pro bono clinic for young workers.' }),
  L(us, 'hr', 'h5ClMono', 'blush', 'playfair-lato', 'HR Coordinator Cover Letter', ['business'], ['hr job', 'human resources', 'people team'], {
    name: 'Natalie Brooks', role: 'HR Coordinator', job: 'People Partner', org: 'Northwind Logistics', mgr: 'Sara Nkemelu', addr: '400 Freight Way', city: 'Lakeview, LV 20130', phone: '+1 555 0156', place: 'Lakeview',
    hook: 'I help people feel welcome, supported and heard at work, and I enjoy building the processes that make that happen.',
    mid: 'I redesigned our onboarding so new starters have a buddy, a first-week plan and a 30-day check-in. Early leavers dropped by a third within a year.',
    why: 'your growth across the region and your focus on safe, fair warehouse work.' }),
  L(a4, 'pa', 'h5ClMono', 'stone', 'cinzel-garamond', 'Executive Assistant Cover Letter', ['business'], ['executive assistant', 'personal assistant', 'office job'], {
    name: 'Charlotte Hayes', role: 'Executive Assistant', job: 'Executive Assistant to the CEO', org: 'Merrow Capital', mgr: 'James Whitfield', addr: '18 Bank Street', city: 'Port Ellery, PE1 4BS', phone: '+1 555 0102', place: 'Port Ellery',
    hook: 'For seven years I have supported busy leaders with diaries, board papers and travel across three time zones.',
    mid: 'I currently support a managing director and her leadership team, plan our quarterly board meetings and introduced a shared task tracker the whole office now uses.',
    why: 'your long-term approach to investing and your reputation for treating staff well.' }),
  L(us, 'social', 'h5ClMono', 'candy', 'fredoka-nunito', 'Social Media Manager Cover Letter', ['marketing'], ['social media job', 'content creator', 'creative'], {
    name: 'Zoe Patel', role: 'Social Media Manager', job: 'Social Media Lead', org: 'Glow Theory', mgr: 'Mina Park', addr: '22 Bloom Avenue', city: 'Riverton, RV 30240', phone: '+1 555 0181', place: 'Riverton', web: 'zoepatel.example',
    hook: 'I create social content that feels human, and I love seeing a community grow around a brand.',
    mid: 'At Petal & Co. I grew our audience from 20,000 to 180,000 in two years with tutorials, creator collabs and a weekly live Q&A.',
    why: 'your inclusive campaigns and your bold, joyful visual style.' }),
  L(a4, 'pharma', 'h5ClMono', 'mint', 'jakarta-jakarta', 'Pharmacist Cover Letter', ['health'], ['pharmacist', 'healthcare job', 'pharmacy'], {
    name: 'Samuel Kwame', role: 'Pharmacist', job: 'Community Pharmacist', org: 'Willow Pharmacy', mgr: 'Joy Mensah', addr: '61 High Street', city: 'Northgate, NG2 5HS', phone: '+1 555 0127', place: 'Northgate',
    hook: 'I am a registered pharmacist who enjoys being a trusted, friendly face for my community.',
    mid: 'I run our flu clinic, which vaccinated over 1,200 people last winter, and set up a medicines check service for older patients living alone.',
    why: 'your independent spirit and your new health advice room.' }),
  // ---- split
  L(a4, 'architect', 'h5ClSplit', 'paper', 'grotesk-plex', 'Architect Cover Letter', ['real-estate', 'business'], ['architect', 'design job', 'minimal'], {
    name: 'Oskar Brandt', role: 'Architect', job: 'Project Architect', org: 'Greenway Architects', mgr: 'Peter Holm', addr: '55 Elm Street', city: 'Northgate, NG4 0AA', phone: '+1 555 0163', place: 'Northgate', web: 'oskarbrandt.example',
    hook: 'I design warm, low-energy buildings and enjoy seeing a project through from the first site visit to handover.',
    mid: 'I led the design of a timber community hall that won a regional sustainability prize and came in on budget, and I coordinate a team of four consultants on live projects.',
    why: 'your careful use of natural materials and your work on schools and libraries.' }),
  L(us, 'pm', 'h5ClSplit', 'sky', 'poppins-dmsans', 'Project Manager Cover Letter', ['business'], ['project manager', 'management job', 'operations'], {
    name: 'Rachel Kim', role: 'Project Manager', job: 'Senior Project Manager', org: 'Fieldnote Digital', mgr: 'Ben Adler', addr: '90 Harbor Street', city: 'Lakeview, LV 20102', phone: '+1 555 0133', place: 'Lakeview',
    hook: 'I keep complex projects on time, on budget and calm, and I make sure every person knows what happens next.',
    mid: 'I delivered a twelve-month website programme for a national charity two weeks early and introduced weekly demo days that improved client feedback scores by 30%.',
    why: 'your clear process and your focus on public-sector work that helps people.' }),
  L(a4, 'data', 'h5ClSplit', 'lime', 'grotesk-plex', 'Data Analyst Cover Letter', ['technology', 'business'], ['data analyst', 'analytics job', 'tech'], {
    name: 'Tariq Hussain', role: 'Data Analyst', job: 'Senior Data Analyst', org: 'Pocketbank', mgr: 'Elena Voss', addr: '12 Ledger Lane', city: 'Port Ellery, PE2 7LL', phone: '+1 555 0174', place: 'Port Ellery',
    hook: 'I turn messy data into clear answers that help teams make better decisions.',
    mid: 'I built our self-serve dashboards, now used by 200 colleagues each week, and found a sign-up drop-off that we fixed to add 9% more active users.',
    why: 'your mission to make saving simple and your open, data-friendly culture.' }),
  L(us, 'writer', 'h5ClSplit', 'blush', 'dmserif-dmsans', 'Content Writer Cover Letter', ['marketing'], ['copywriter', 'writing job', 'content writer'], {
    name: 'Isabel Torres', role: 'Content Writer', job: 'Senior Copywriter', org: 'Studio Nine', mgr: 'Hannah Cole', addr: '9 Print Works', city: 'Riverton, RV 30250', phone: '+1 555 0161', place: 'Riverton', web: 'isabeltorres.example',
    hook: 'I write words that help people understand, choose and act — from product pages to long-form guides.',
    mid: 'At Wavelength I rewrote our onboarding emails and help centre, which cut support tickets by a quarter and lifted trial-to-paid conversion by 7%.',
    why: 'your brave creative work and your love of a well-made sentence.' }),
  L(a4, 'event', 'h5ClSplit', 'dusk', 'poppins-dmsans', 'Event Coordinator Cover Letter', ['music', 'business'], ['event planner', 'events job', 'hospitality'], {
    name: 'Jasmine Clarke', role: 'Event Coordinator', job: 'Events Manager', org: 'Harbour Lights Festival', mgr: 'Owen Price', addr: 'Quay House', city: 'Bayport, BP1 2QH', phone: '+1 555 0186', place: 'Bayport',
    hook: 'I plan events that run smoothly backstage and feel effortless for guests.',
    mid: 'Last summer I coordinated a three-day food festival for 14,000 visitors, managing 80 traders, 60 volunteers and a tight safety plan.',
    why: 'your festival’s community roots and its plans to grow responsibly.' }),
  // ---- Swiss
  L(a4, 'ux', 'h5ClSwiss', 'mono', 'grotesk-plex', 'UX Designer Cover Letter', ['technology'], ['ux designer', 'product design', 'swiss style', 'minimal'], {
    name: 'Noah Fischer', role: 'UX Designer', job: 'Product Designer', org: 'Harbor App', mgr: 'Lena Fox', addr: '3 Dock Road', city: 'Port Ellery, PE3 1DR', phone: '+1 555 0144', place: 'Port Ellery', web: 'noahfischer.example',
    hook: 'I design simple, useful products by listening carefully to the people who use them.',
    mid: 'At Tidy I led research with 40 families and redesigned our task flow, raising weekly active use by 22%. I also maintain our component library.',
    why: 'your calm, well-crafted app and your research-led team.' }),
  L(us, 'research', 'h5ClSwiss', 'paper', 'grotesk-plex', 'Research Assistant Cover Letter', ['science', 'education'], ['research assistant', 'university job', 'academic'], {
    name: 'Ingrid Sato', role: 'Research Assistant', job: 'Laboratory Research Assistant', org: 'Northgate University', mgr: 'Dr. Alan Pryce', addr: 'School of Biosciences', city: 'Northgate, NG 40010', phone: '+1 555 0112', place: 'Northgate',
    hook: 'I recently completed my master’s in ecology and am keen to support research on pollinators and urban green space.',
    mid: 'For my thesis I ran a twelve-week field study across 30 city sites, managed the data in R and presented the results at a regional conference.',
    why: 'your lab’s work on city nature and its strong record of training early-career researchers.' }),
  L(a4, 'finance', 'h5ClSwiss', 'slate', 'jakarta-jakarta', 'Financial Analyst Cover Letter', ['finance'], ['financial analyst', 'finance job', 'corporate'], {
    name: 'Victor Lang', role: 'Financial Analyst', job: 'FP&A Analyst', org: 'Linden Group', mgr: 'Sophie Grant', addr: '1 Linden Plaza', city: 'Port Ellery, PE1 9LP', phone: '+1 555 0153', place: 'Port Ellery',
    hook: 'I build clear financial models that help leaders plan with confidence.',
    mid: 'I own the monthly forecast for a 40-million-dollar division, cut reporting time by two days with automated workbooks and support pricing reviews for new products.',
    why: 'your steady growth and the chance to work closely with operations teams.' }),
  L(us, 'it', 'h5ClSwiss', 'midnight', 'grotesk-plex', 'IT Support Cover Letter', ['technology'], ['it support', 'help desk job', 'technician'], {
    name: 'Ethan Brooks', role: 'IT Support Specialist', job: 'IT Support Lead', org: 'Helpwise', mgr: 'Dan Cole', addr: '77 Circuit Road', city: 'Lakeview, LV 20120', phone: '+1 555 0166', place: 'Lakeview',
    hook: 'I solve tech problems quickly and explain them in plain words.',
    mid: 'I support 300 staff across two sites, resolved 94% of tickets on first contact last year and led a laptop refresh with zero lost data.',
    why: 'your focus on great customer service and your friendly, growing team.' }),
  L(a4, 'consult', 'h5ClSwiss', 'stone', 'jakarta-jakarta', 'Consultant Cover Letter', ['business'], ['consultant', 'strategy job', 'management consulting'], {
    name: 'Amelia Ross', role: 'Strategy Consultant', job: 'Senior Consultant', org: 'Clearwater Partners', mgr: 'Michael Grey', addr: '25 Bridge Street', city: 'Port Ellery, PE1 6BS', phone: '+1 555 0105', place: 'Port Ellery',
    hook: 'I help organisations make sense of complex problems and agree on practical next steps.',
    mid: 'Recently I led a cost review for a regional transport operator that found two million in savings without cutting services, and I coach junior analysts on our team.',
    why: 'your work with public services and your collaborative style.' }),
  // ---- card with photo frame
  L(a4, 'stylist', 'h5ClCard', 'blush', 'playfair-lato', 'Hair Stylist Cover Letter', ['beauty'], ['hair stylist', 'salon job', 'beauty'], {
    name: 'Bella Romano', role: 'Hair Stylist', job: 'Senior Stylist', org: 'Velvet Hair Studio', mgr: 'Carla Diaz', addr: '14 Rose Street', city: 'Riverton, RV2 8RS', phone: '+1 555 0179', place: 'Riverton',
    hook: 'I have styled hair for seven years and specialise in colour, curls and bridal looks.',
    mid: 'I keep a fully booked column with over 300 loyal clients and run monthly training on colour for our junior team.',
    why: 'your beautiful salon, your great reviews and your focus on looking after hair health.' }),
  L(us, 'retail', 'h5ClCard', 'sky', 'poppins-dmsans', 'Retail Assistant Cover Letter', ['ecommerce', 'fashion'], ['retail job', 'sales assistant', 'store'], {
    name: 'Lucas Wright', role: 'Retail Assistant', job: 'Store Supervisor', org: 'Oakhaus Home', mgr: 'Fiona Blake', addr: '3 Market Square', city: 'Northgate, NG 40033', phone: '+1 555 0119', place: 'Northgate',
    hook: 'I love helping customers find exactly what they need, and I take pride in a tidy, welcoming shop floor.',
    mid: 'At Brightside I was named team member of the quarter twice, led our holiday displays and trained new starters on the tills and stock room.',
    why: 'your timeless furniture and the friendly service your store is known for.' }),
  L(a4, 'graduate', 'h5ClCard', 'lavender', 'fredoka-nunito', 'Graduate Cover Letter', ['education', 'business'], ['graduate job', 'first job', 'entry level', 'student'], {
    name: 'Aisha Bello', role: 'Business Graduate', job: 'Graduate Trainee', org: 'Merrow Group', mgr: 'Laura Finch', addr: 'Merrow House, 2 King Street', city: 'Port Ellery, PE1 3KS', phone: '+1 555 0104', place: 'Port Ellery',
    hook: 'I recently graduated with a first-class degree in business management and I am eager to start my career on your graduate scheme.',
    mid: 'Alongside my studies I worked part-time in a busy café and led our university enterprise society, where we ran a pop-up market that raised funds for a local shelter.',
    why: 'your rotations across different teams and your focus on mentoring new graduates.' }),
  L(us, 'trainer', 'h5ClCard', 'mint', 'jakarta-jakarta', 'Personal Trainer Cover Letter', ['fitness'], ['personal trainer', 'gym job', 'fitness coach'], {
    name: 'Jake Morrison', role: 'Personal Trainer', job: 'Senior Personal Trainer', org: 'Pulse Fitness', mgr: 'Raj Bose', addr: '100 Strength Way', city: 'Riverton, RV 30260', phone: '+1 555 0182', place: 'Riverton',
    hook: 'I help beginners feel at home in the gym and build habits that last.',
    mid: 'I coach 25 regular clients and run small-group classes for over-60s that now have a waiting list every term.',
    why: 'your welcoming community and your focus on long-term health over quick fixes.' }),
  L(a4, 'vet', 'h5ClCard', 'forest', 'poppins-dmsans', 'Veterinary Nurse Cover Letter', ['health', 'nature'], ['vet nurse', 'animal care', 'veterinary job'], {
    name: 'Olivia Hart', role: 'Veterinary Nurse', job: 'Registered Veterinary Nurse', org: 'Meadow Vets', mgr: 'Dr. Ewan Shaw', addr: 'Meadow Lane', city: 'Northgate, NG6 2ML', phone: '+1 555 0126', place: 'Northgate',
    hook: 'I am a registered veterinary nurse with five years of experience in busy small-animal practices.',
    mid: 'I run our nurse clinics for weight and dental care, support surgery every week and calm nervous pets — and their owners — with a gentle, patient approach.',
    why: 'your fear-free approach and your new rehabilitation centre.' }),
  // ---- classic
  L(a4, 'librarian', 'h5ClClassic', 'paper', 'cinzel-garamond', 'Librarian Cover Letter', ['education'], ['librarian', 'library job', 'classic', 'traditional'], {
    name: 'Thomas Ashworth', role: 'Librarian', job: 'Community Librarian', org: 'Riverton Libraries', mgr: 'Margaret Quill', addr: 'Central Library, Civic Square', city: 'Riverton, RV1 1CS', phone: '+1 555 0108', place: 'Riverton',
    hook: 'I have worked in public libraries for eight years and believe they are among the most welcoming places in any town.',
    mid: 'I started a homework club that now serves 60 children a week and a digital skills drop-in for older residents.',
    why: 'your plans to reopen the branch library as a community hub.' }),
  L(us, 'banker', 'h5ClClassic', 'ivory', 'playfair-lato', 'Banking Cover Letter', ['finance'], ['banking job', 'relationship manager', 'finance', 'formal'], {
    name: 'William Sterling', role: 'Relationship Manager', job: 'Senior Relationship Manager', org: 'Harbor Trust Bank', mgr: 'Catherine Doyle', addr: '1 Harbor Plaza', city: 'Lakeview, LV 20100', phone: '+1 555 0100', place: 'Lakeview',
    hook: 'For ten years I have looked after small-business clients, helping them borrow wisely and plan for growth.',
    mid: 'I manage a portfolio of 120 business clients with very low arrears and have grown deposits in my book by 30% over three years.',
    why: 'your long history with local businesses and your community lending programme.' }),
  L(a4, 'professor', 'h5ClClassic', 'stone', 'cormorant-vibes', 'Academic Cover Letter', ['education', 'science'], ['academic job', 'lecturer', 'university', 'faculty'], {
    name: 'Dr. Miriam Cole', role: 'Lecturer in History', job: 'Senior Lecturer in Modern History', org: 'Northgate University', mgr: 'Dr. Alan Pryce', addr: 'School of Humanities', city: 'Northgate, NG1 4UN', phone: '+1 555 0113', place: 'Northgate',
    hook: 'I am a historian of everyday life with six years of teaching experience and a recently published book.',
    mid: 'My modules on social history are among the most popular in my department, and I supervise four doctoral students working on oral history.',
    why: 'your department’s public history work and its strong links with local archives.' }),
  L(us, 'executive', 'h5ClClassic', 'royal', 'cinzel-garamond', 'Executive Cover Letter', ['business'], ['executive', 'director job', 'leadership', 'senior'], {
    name: 'Alexander Grant', role: 'Operations Director', job: 'Chief Operating Officer', org: 'Fernway Goods', mgr: 'Mara Quinn', addr: '500 Commerce Drive', city: 'Lakeview, LV 20150', phone: '+1 555 0103', place: 'Lakeview',
    hook: 'I have led operations for consumer brands for fifteen years, building teams that deliver reliably as companies grow.',
    mid: 'At Linden Retail I grew the business from 30 to 140 staff, opened two new warehouses and kept on-time delivery above 98%.',
    why: 'your strong brand and your next stage of growth.' }),
  // ---- bold
  L(a4, 'photo', 'h5ClBold', 'sunshine', 'anton-roboto', 'Photographer Cover Letter', ['lifestyle'], ['photographer', 'creative job', 'bold'], {
    name: 'Kai Anders', role: 'Photographer', job: 'Staff Photographer', org: 'Coastline Magazine', mgr: 'Nora Blake', addr: '12 Pier Street', city: 'Bayport, BP3 4PS', phone: '+1 555 0171', place: 'Bayport', web: 'kaianders.example',
    hook: 'I tell stories with pictures, from food shoots in tiny kitchens to portraits on windy beaches.',
    mid: 'My work has run in three national magazines, and I shoot weekly product sets for a lifestyle brand with very tight turnarounds.',
    why: 'your love of local people and places and your beautiful print issues.' }),
  L(us, 'mech', 'h5ClBold', 'crimson', 'oswald-sourcesans', 'Electrician Cover Letter', ['business'], ['electrician', 'trades job', 'skilled trade'], {
    name: 'Ryan Doyle', role: 'Electrician', job: 'Lead Electrician', org: 'Brightspark Electrical', mgr: 'Gary Holt', addr: '8 Trade Park', city: 'Riverton, RV 30270', phone: '+1 555 0184', place: 'Riverton',
    hook: 'I am a licensed electrician with nine years on commercial and domestic jobs.',
    mid: 'I led the rewiring of a three-storey school over a summer break, finished a week early and trained two apprentices who are now fully qualified.',
    why: 'your strong safety record and your work on solar and EV charging.' }),
  L(a4, 'motion', 'h5ClBold', 'lime', 'grotesk-plex', 'Video Editor Cover Letter', ['technology', 'music'], ['video editor', 'creative job', 'media'], {
    name: 'Mila Novak', role: 'Video Editor', job: 'Senior Video Editor', org: 'Orbit Studio', mgr: 'Ravi Sen', addr: '5 Reel Street', city: 'Port Ellery, PE2 5RS', phone: '+1 555 0175', place: 'Port Ellery', web: 'milanovak.example',
    hook: 'I cut videos that keep people watching, from 15-second ads to 20-minute documentaries.',
    mid: 'My edits for a travel channel doubled average watch time, and I built the motion templates our team still uses every week.',
    why: 'your playful, story-led work for brands I admire.' }),
  L(us, 'driver', 'h5ClBold', 'sky', 'montserrat-opensans', 'Delivery Driver Cover Letter', ['business'], ['driver job', 'logistics', 'delivery'], {
    name: 'Carlos Mendes', role: 'Delivery Driver', job: 'Route Driver', org: 'Northwind Logistics', mgr: 'Sara Nkemelu', addr: '400 Freight Way', city: 'Lakeview, LV 20130', phone: '+1 555 0187', place: 'Lakeview',
    hook: 'I have driven delivery routes for six years with a clean licence and a reputation for being on time.',
    mid: 'I complete around 120 drops a day, keep my van spotless and have been thanked by name in customer reviews more than forty times.',
    why: 'your safe-driving programme and the chance to grow into a team lead role.' }),
  L(a4, 'intern', 'h5ClBold', 'coral', 'poppins-dmsans', 'Internship Cover Letter', ['education', 'marketing'], ['internship', 'student', 'first job', 'entry level'], {
    name: 'Ella Fitzgerald-Moore', role: 'Marketing Student', job: 'Marketing Intern', org: 'Kiteworks', mgr: 'Dana Wells', addr: '14 Breeze Road', city: 'Bayport, BP2 1BR', phone: '+1 555 0188', place: 'Bayport',
    hook: 'I am a second-year marketing student looking for a summer internship where I can learn from a creative team.',
    mid: 'I run social media for my university’s outdoor club, growing it to 3,000 followers, and I designed posters for our charity kite day.',
    why: 'your joyful products and your love of getting families outdoors.' }),
  // ---- footer band
  L(a4, 'pm2', 'h5ClFooter', 'ocean', 'jakarta-jakarta', 'Product Manager Cover Letter', ['technology', 'business'], ['product manager', 'tech job', 'clean'], {
    name: 'Hannah Weiss', role: 'Product Manager', job: 'Senior Product Manager', org: 'Tidy', mgr: 'Yuki Tan', addr: '33 Nest Lane', city: 'Port Ellery, PE2 3NL', phone: '+1 555 0147', place: 'Port Ellery',
    hook: 'I build products people love by staying close to customers and keeping teams focused on what matters.',
    mid: 'I launched a family plan that became 40% of new revenue within a year and introduced monthly customer calls for the whole team.',
    why: 'your mission to make home life a little easier and your thoughtful design.' }, { mark: '1' }),
  L(us, 'care', 'h5ClFooter', 'mint', 'fredoka-nunito', 'Care Assistant Cover Letter', ['health', 'nonprofit'], ['care worker', 'support worker', 'healthcare job'], {
    name: 'Ruth Adeyemi', role: 'Care Assistant', job: 'Senior Care Assistant', org: 'Willowbank Care Home', mgr: 'Fay Ito', addr: '2 Willow Close', city: 'Northgate, NG 40044', phone: '+1 555 0128', place: 'Northgate',
    hook: 'I have cared for older adults for five years, and I treat every resident the way I would want my own grandparents treated.',
    mid: 'I lead our activities programme, introduced a weekly memory café with families and support new carers through their first month.',
    why: 'your warm, homely care and your strong inspection reports.' }, { mark: '2' }),
  L(a4, 'customer', 'h5ClFooter', 'coral', 'poppins-dmsans', 'Customer Service Cover Letter', ['business'], ['customer service', 'support job', 'call centre'], {
    name: 'Ben Carter', role: 'Customer Service Advisor', job: 'Customer Experience Lead', org: 'Harbor Outfitters', mgr: 'Ivy Chen', addr: '6 Anchor Street', city: 'Bayport, BP1 5AS', phone: '+1 555 0136', place: 'Bayport',
    hook: 'I turn frustrated customers into happy ones, and I enjoy finding the root cause so problems don’t come back.',
    mid: 'I hold a 97% satisfaction score across 8,000 conversations and wrote the refund guide our whole team now follows.',
    why: 'your outdoor gear, your generous returns policy and your friendly team.' }, { mark: '3' }),
  L(us, 'logistics', 'h5ClFooter', 'slate', 'grotesk-plex', 'Operations Coordinator Cover Letter', ['business'], ['operations job', 'logistics', 'coordinator'], {
    name: 'Felix Grant', role: 'Operations Coordinator', job: 'Operations Manager', org: 'Fernway Goods', mgr: 'Ana Ruiz', addr: '500 Commerce Drive', city: 'Lakeview, LV 20150', phone: '+1 555 0139', place: 'Lakeview',
    hook: 'I keep orders moving and teams in sync, even in the busiest weeks of the year.',
    mid: 'I redesigned our picking routes, cutting average pick time by 20%, and planned holiday staffing that kept same-day dispatch at 99%.',
    why: 'your fast growth and your focus on doing things the right way.' }, { mark: '4' }),
  L(a4, 'nonprofit', 'h5ClFooter', 'forest', 'dmserif-dmsans', 'Nonprofit Cover Letter', ['nonprofit'], ['charity job', 'fundraiser', 'nonprofit'], {
    name: 'Laura Mendez', role: 'Fundraising Officer', job: 'Community Fundraising Manager', org: 'Green Streets Trust', mgr: 'Jess Moore', addr: 'The Old Library, Park Road', city: 'Riverton, RV3 2PR', phone: '+1 555 0124', place: 'Riverton',
    hook: 'I raise money for causes I believe in, and I love helping supporters see the difference their gift makes.',
    mid: 'Last year my community events raised over 180,000 and our new monthly-giving scheme signed up 400 supporters in its first six months.',
    why: 'your tree-planting work in neighbourhoods that need it most.' }, { mark: '0' }),
  L(us, 'realtor', 'h5ClFooter', 'terracotta', 'playfair-lato', 'Real Estate Agent Cover Letter', ['real-estate'], ['real estate agent', 'realtor', 'property job'], {
    name: 'Grace Holloway', role: 'Real Estate Agent', job: 'Senior Sales Agent', org: 'Keystone Homes', mgr: 'Owen Marsh', addr: '20 Keystone Avenue', city: 'Riverton, RV 30280', phone: '+1 555 0158', place: 'Riverton',
    hook: 'I help families find homes they love and make a stressful process feel simple.',
    mid: 'I sold 46 homes last year, most within three weeks of listing, and my client reviews average 4.9 stars.',
    why: 'your strong local reputation and your honest, no-pressure approach.' }, { mark: '2' }),
  L(a4, 'translator', 'h5ClSplit', 'ivory', 'dmserif-dmsans', 'Translator Cover Letter', ['education', 'business'], ['translator', 'languages job', 'freelance'], {
    name: 'Clara Dubois', role: 'Translator', job: 'In-house Translator', org: 'Wordbridge Languages', mgr: 'Peter Lund', addr: '4 Babel Street', city: 'Port Ellery, PE3 2BS', phone: '+1 555 0114', place: 'Port Ellery',
    hook: 'I translate between French, Spanish and English, specialising in travel and consumer brands.',
    mid: 'I have translated over two million words for clients, including a full travel guide series, and I keep glossaries that help teams stay consistent.',
    why: 'your careful quality checks and your growing travel portfolio.' }),
  L(us, 'dental', 'h5ClMono', 'sky', 'jakarta-jakarta', 'Dental Assistant Cover Letter', ['health'], ['dental assistant', 'dentist', 'clinic job'], {
    name: 'Mei Lin Torres', role: 'Dental Assistant', job: 'Lead Dental Assistant', org: 'Bright Smile Dental', mgr: 'Dr. Paula Reid', addr: '18 Clover Street', city: 'Riverton, RV 30290', phone: '+1 555 0129', place: 'Riverton',
    hook: 'I have assisted in busy family practices for four years and love helping nervous patients feel at ease.',
    mid: 'I manage sterilisation and stock for three surgeries, set up our text reminder service that cut missed visits by a third, and train new assistants.',
    why: 'your gentle approach with children and your modern, friendly clinic.' }),
  L(a4, 'gardener', 'h5ClClassic', 'forest', 'notoserif-playfair', 'Landscape Gardener Cover Letter', ['nature'], ['gardener', 'landscaping job', 'outdoor work'], {
    name: 'Arthur Penrose', role: 'Landscape Gardener', job: 'Head Gardener', org: 'Ashcombe House Gardens', mgr: 'Lady Eleanor Price', addr: 'Ashcombe Estate Office', city: 'Northgate, NG8 1AE', phone: '+1 555 0107', place: 'Northgate',
    hook: 'I have cared for historic and private gardens for twelve years, with a special love of walled kitchen gardens.',
    mid: 'At Fernleigh Manor I restored a neglected rose garden, ran a volunteer team of fifteen and grew produce for the house café all year round.',
    why: 'your beautiful grounds and your plans to open the orchard to schools.' }),
  L(a4, 'teacher2', 'h5ClCard', 'candy', 'fredoka-nunito', 'Early Years Teacher Cover Letter', ['education', 'kids'], ['nursery teacher', 'early years', 'preschool job'], {
    name: 'Poppy Adams', role: 'Early Years Practitioner', job: 'Nursery Room Leader', org: 'Little Acorns Nursery', mgr: 'Hazel Brown', addr: '3 Acorn Way', city: 'Bayport, BP4 2AW', phone: '+1 555 0189', place: 'Bayport',
    hook: 'I have worked with two- to four-year-olds for six years and believe play is the most serious learning there is.',
    mid: 'I lead our pre-school room of 24 children, introduced a forest-school morning every week and keep parents close with daily photo diaries.',
    why: 'your outdoor garden, your calm rooms and your caring, experienced team.' }),
];
