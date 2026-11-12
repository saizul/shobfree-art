/** W4-J corporate presentation decks (8–12 slides). Companies, people and figures are fictional sample data. */
import type { Entry } from '../catalog.ts';
import type { Slide } from '../copy.ts';
import type { JSlide } from '../layouts/w4j-deck.ts';
import { mk } from './w4j-tags.ts';

const pr = mk('presentation', ['presentation', 'slides', 'slide deck', 'powerpoint alternative', 'corporate deck', 'business presentation']);
const S = (s: JSlide[]) => s as unknown as Slide[];
const cover = (head: string, sub: string, kicker: string, date: string, photo?: string): JSlide => ({ kind: 'cover', head, sub, kicker, items: [date], ...(photo ? { photo } : {}) });
const end = (head: string, sub: string): JSlide => ({ kind: 'end', head, sub });

export const W4J_DECK: Entry[] = [
  // ---------- company profiles ----------
  pr('pr4j-deck-profile-brightpath', 'j4DeckCorp', 'ocean', 'oswald-sourcesans', 'Company Profile Presentation', ['business'], ['company profile', 'about us', 'corporate profile', 'logistics'], {
    brand: 'Brightpath Logistics', phone: '+1 555 0142', email: 'hello@brightpath.example', web: 'brightpath.example',
    slides: S([
      cover('Moving cities, one parcel at a time', 'Company profile 2027', 'Brightpath Logistics', 'January 2027', 'city'),
      { kind: 'agenda', head: 'Contents', items: ['Who we are', 'What we do', 'Our numbers', 'How we have grown', 'Our team', 'Working together'] },
      { kind: 'about', head: 'Who we are', kicker: 'About', sub: 'Brightpath is a regional delivery company founded in Port Ellery in 2014. We run same-day and next-day routes for 600 local businesses with a fleet that is now 70% electric.', items: ['Family-owned and independent', 'Depots in three cities', 'Carbon-neutral routes by 2028'], photo: 'city' },
      { kind: 'numbers', head: 'Brightpath in numbers', kicker: 'Scale', stats: [{ v: '2.4M', l: 'parcels delivered last year' }, { v: '98.7%', l: 'on-time delivery rate' }, { v: '410', l: 'people on the team' }, { v: '70%', l: 'electric vans' }], sub: 'Sample figures for this template.' },
      { kind: 'services', head: 'What we do', kicker: 'Services', items: ['lucide:truck|Same-day delivery|Order by noon, delivered by 6 pm.', 'lucide:package|Warehousing|Pick, pack and store with us.', 'lucide:repeat|Returns|Free, simple returns for your customers.', 'lucide:leaf|Green routes|Electric vans in every city centre.'] },
      { kind: 'timeline', head: 'How we have grown', kicker: 'History', items: ['2014|First van|Two founders, one route', '2018|Second depot|Riverton opens', '2021|Electric fleet|First 50 EV vans', '2024|Three cities|Lakeview depot', '2027|Next|Cold-chain delivery'] },
      { kind: 'team', head: 'Leadership team', kicker: 'People', items: ['Linda Park|CEO|Ten years from picker to chief', 'Carlos Mendes|Operations|Runs every depot', 'Ruth Adeyemi|Finance|Keeps us honest', 'Omar Haddad|Technology|Routing and apps'] },
      { kind: 'statement', head: 'Our promise', kicker: 'Values', sub: 'Every parcel is someone’s small business. We treat it that way.', items: ['— The Brightpath team'] },
      end('Let’s move something together', 'Talk to our partnerships team'),
    ]),
  }),
  pr('pr4j-deck-profile-copper', 'j4DeckBand', 'coral', 'montserrat-opensans', 'Agency Credentials Deck', ['marketing', 'business'], ['company profile', 'agency credentials', 'creds deck', 'capabilities'], {
    brand: 'Copperline Studio', email: 'hello@copperline.example', web: 'copperline.example',
    slides: S([
      cover('Ideas with good manners', 'Studio credentials', 'Copperline Studio', 'Spring 2027', 'workspace'),
      { kind: 'about', head: 'Hello, we are Copperline', kicker: 'About us', sub: 'An independent brand and campaign studio of 24 people in New York and Lisbon. We help ambitious companies look as good as they are.', items: ['Founded 2015', 'Independent and employee-owned', 'B Corp in progress'], photo: 'workspace' },
      { kind: 'services', head: 'What we do best', kicker: 'Capabilities', items: ['lucide:compass|Strategy|Positioning and naming', 'lucide:pen-tool|Identity|Logos and design systems', 'lucide:monitor|Digital|Websites and products', 'lucide:megaphone|Campaigns|Launches that land'] },
      { kind: 'numbers', head: 'Ten years in numbers', kicker: 'Track record', stats: [{ v: '200+', l: 'brands launched' }, { v: '14', l: 'design awards' }, { v: '86%', l: 'clients who come back' }] },
      { kind: 'process', head: 'How a project runs', kicker: 'Process', items: ['Listen|Workshops and research', 'Shape|Strategy and concepts', 'Make|Design and build', 'Launch|Rollout and support'] },
      { kind: 'team', head: 'Who you will work with', kicker: 'Team', items: ['Ines Carvalho|Design director', 'Leo Brandt|Art director', 'Zara Patel|Strategy lead', 'Noah Kim|Producer'] },
      { kind: 'statement', head: 'What clients say', kicker: 'Testimonial', sub: 'Your client’s words here — a short quote you have permission to use.', items: ['Placeholder — client name, company'] },
      end('Let’s make something good', 'hello@copperline.example'),
    ]),
  }),
  pr('pr4j-deck-profile-veltrix', 'j4DeckKpi', 'midnight', 'grotesk-plex', 'Tech Company Overview Deck', ['technology', 'business'], ['company overview', 'company profile', 'tech company', 'saas'], {
    brand: 'Veltrix Cloud', email: 'partners@veltrix.example', web: 'veltrix.example',
    slides: S([
      cover('Infrastructure that stays out of your way', 'Company overview', 'Veltrix Cloud', 'Q1 2027'),
      { kind: 'agenda', head: 'Agenda', kicker: 'Overview', items: ['Company at a glance', 'Platform', 'Customers', 'Growth', 'Roadmap', 'Partnering'] },
      { kind: 'numbers', head: 'At a glance', kicker: 'Company', stats: [{ v: '40K', l: 'businesses on the platform' }, { v: '40', l: 'edge regions' }, { v: '99.99%', l: 'uptime last 12 months' }, { v: '180', l: 'employees, fully remote' }], sub: 'Sample figures for this template.' },
      { kind: 'services', head: 'The platform', kicker: 'Products', items: ['lucide:server|Compute|Containers that scale to zero', 'lucide:database|Data|Managed Postgres and cache', 'lucide:globe|Edge|Deploy to 40 regions', 'lucide:shield-check|Security|SSO, audit log, secrets'] },
      { kind: 'chart', head: 'Revenue growth', kicker: 'Growth', items: ['2022|$4M', '2023|$9M', '2024|$17M', '2025|$29M', '2026|$46M'], sub: 'Net revenue retention above 130% for three years running (sample data).' },
      { kind: 'kpi', head: 'Health metrics', kicker: 'Operations', items: ['Gross margin|78%|+4 pts|good', 'NRR|134%|+6 pts|good', 'Churn|1.1%|-0.3 pts|good', 'Support CSAT|4.8|+0.2|good', 'Burn multiple|0.9x|-0.4|good', 'Incidents|3|+1|bad'] },
      { kind: 'roadmap', head: '2027 roadmap', kicker: 'Roadmap', sub: 'Q1|Q2|Q3|Q4', items: ['Edge functions|1|2|Beta', 'GPU instances|2|4|GA in Q4', 'EU sovereign cloud|1|3|Frankfurt + Paris', 'Partner marketplace|3|4|Launch'] },
      end('Build with us', 'partners@veltrix.example'),
    ]),
  }),

  // ---------- quarterly reviews ----------
  pr('pr4j-deck-qbr-tidewell', 'j4DeckKpi', 'slate', 'jakarta-jakarta', 'Quarterly Business Review Deck', ['business'], ['quarterly review', 'qbr', 'quarterly report', 'business review', 'kpi'], {
    brand: 'Tidewell CRM', email: 'ops@tidewell.example',
    slides: S([
      cover('Q3 business review', 'Results, lessons and the plan for Q4', 'Quarterly review', 'October 2026'),
      { kind: 'agenda', head: 'Agenda', kicker: 'Q3 review', items: ['Headline results', 'Revenue', 'Customer health', 'What went well', 'What we will fix', 'Q4 priorities'] },
      { kind: 'kpi', head: 'Headline results', kicker: 'Scorecard', items: ['New ARR|$1.8M|+22%|good', 'Net retention|118%|+3 pts|good', 'Win rate|27%|-2 pts|bad', 'Sales cycle|34 days|-5 days|good', 'Pipeline|$6.2M|+15%|good', 'Logo churn|2.4%|+0.4 pts|bad'] },
      { kind: 'chart', head: 'Revenue by month', kicker: 'Revenue', items: ['Apr|$410K', 'May|$455K', 'Jun|$498K', 'Jul|$520K', 'Aug|$566K', 'Sep|$612K'], sub: 'Six straight months of growth, led by mid-market upgrades (sample data).' },
      { kind: 'funnel', head: 'Pipeline conversion', kicker: 'Sales', items: ['Leads|4,200|Inbound + outbound', 'Qualified|1,150|27%', 'Demos|520|45%', 'Proposals|210|40%', 'Won|57|27%'] },
      { kind: 'swot', head: 'What we learned', kicker: 'Retrospective', items: ['Went well|Mid-market upgrades;Faster onboarding;Partner leads doubled', 'Needs work|Win rate in enterprise;Pricing page clarity', 'Opportunities|Outlook-style email sync;EMEA partners', 'Risks|Two large renewals in Q4;Hiring pace'] },
      { kind: 'table', head: 'Q4 budget', kicker: 'Finance', items: ['Area|Q3 actual|Q4 plan|Change', 'Sales|$820K|$900K|+10%', 'Marketing|$410K|$460K|+12%', 'Customer success|$290K|$320K|+10%', 'R&D|$1.1M|$1.15M|+5%'] },
      { kind: 'services', head: 'Q4 priorities', kicker: 'Next quarter', items: ['lucide:target|Win enterprise|New security pack', 'lucide:mail|Email sync|Ship by November', 'lucide:handshake|Partners|Five EMEA resellers', 'lucide:users|Hiring|Eight AEs onboarded'] },
      end('Questions?', 'Thank you'),
    ]),
  }),
  pr('pr4j-deck-qbr-kettle', 'j4DeckBand', 'terracotta', 'dmserif-dmsans', 'Quarterly Report Presentation Retail', ['business', 'food'], ['quarterly review', 'retail', 'cafe business', 'quarterly report'], {
    brand: 'Kettle & Crumb', email: 'team@kettlecrumb.example',
    slides: S([
      cover('Summer quarter review', 'Three cafés, one great season', 'Quarterly review', 'Q3 2026', 'coffee'),
      { kind: 'numbers', head: 'The quarter at a glance', kicker: 'Highlights', stats: [{ v: '$612K', l: 'sales, up 18%' }, { v: '94K', l: 'cups poured' }, { v: '4.7', l: 'average review score (sample)' }] },
      { kind: 'chart', head: 'Sales by café', kicker: 'Sales', items: ['Market Sq.|$248K', 'Harbour|$201K', 'Station|$163K'], sub: 'Harbour café grew fastest after the new terrace opened in June.' },
      { kind: 'table', head: 'Best sellers', kicker: 'Menu', items: ['Item|Units|Margin|Trend', 'Flat white|31,200|72%|Up', 'Iced latte|18,450|70%|Up', 'Almond croissant|9,800|61%|Flat', 'Banana bread|7,300|66%|Down'] },
      { kind: 'swot', head: 'Looking back', kicker: 'Review', items: ['Strengths|Loyal regulars;Terrace seating;Fast morning service', 'Weaknesses|Afternoon dip;Long weekend queues', 'Opportunities|Office catering;Online pre-orders', 'Threats|Bean prices up 9%;New chain nearby'] },
      { kind: 'timeline', head: 'Next quarter', kicker: 'Plan', items: ['Oct|Pre-order app|Pilot at Station', 'Nov|Winter menu|Four new drinks', 'Dec|Catering|Office packages'] },
      { kind: 'team', head: 'Café leads', kicker: 'Team', items: ['Sofia Russo|Market Square', 'Jamie Collins|Harbour', 'Ken Ito|Station'] },
      end('Thank you, team', 'On to a cosy winter'),
    ]),
  }),
  pr('pr4j-deck-qbr-fernhill', 'j4DeckCorp', 'mint', 'poppins-dmsans', 'Clinic Quarterly Performance Deck', ['health', 'business'], ['quarterly review', 'healthcare', 'performance review', 'kpi'], {
    brand: 'Fernhill Health', email: 'board@fernhill.example',
    slides: S([
      cover('Quarterly performance', 'Clinic network update for the board', 'Board pack', 'Q2 2027'),
      { kind: 'agenda', head: 'Agenda', items: ['Patient access', 'Quality', 'People', 'Finance', 'Next quarter'] },
      { kind: 'kpi', head: 'Patient access', kicker: 'Access', items: ['Same-week appointments|82%|+9 pts|good', 'Average wait|11 min|-4 min|good', 'Online bookings|61%|+12 pts|good', 'Missed visits|5.2%|-1.1 pts|good'] },
      { kind: 'numbers', head: 'Quality', kicker: 'Quality', stats: [{ v: '96%', l: 'screening targets met' }, { v: '0', l: 'serious incidents' }, { v: '4.8', l: 'patient feedback score (sample)' }] },
      { kind: 'chart', head: 'Visits per month', kicker: 'Activity', items: ['Jan|8.1K', 'Feb|7.9K', 'Mar|8.6K', 'Apr|8.8K', 'May|9.2K', 'Jun|9.5K'], sub: 'Northgate clinic added 1,300 visits a month since opening (sample data).' },
      { kind: 'table', head: 'Finance summary', kicker: 'Finance', items: ['Line|Budget|Actual|Variance', 'Income|$4.10M|$4.22M|+3%', 'Staff costs|$2.60M|$2.58M|-1%', 'Premises|$0.48M|$0.50M|+4%', 'Surplus|$0.32M|$0.41M|+28%'] },
      { kind: 'process', head: 'Next quarter', kicker: 'Plan', items: ['Recruit|Two GPs, one nurse', 'Extend|Saturday clinics', 'Digital|Repeat prescriptions online', 'Wellbeing|Staff support program'] },
      end('Thank you', 'Questions and discussion'),
    ]),
  }),

  // ---------- sales kickoffs ----------
  pr('pr4j-deck-sko-tidewell', 'j4DeckBand', 'royal', 'jakarta-jakarta', 'Sales Kickoff Presentation', ['business', 'marketing'], ['sales kickoff', 'sko', 'sales meeting', 'sales strategy', 'team kickoff'], {
    brand: 'Tidewell CRM', email: 'sales@tidewell.example',
    slides: S([
      cover('Sales kickoff 2027', 'Win more of the deals we deserve', 'SKO', 'January 2027'),
      { kind: 'statement', head: 'This year in one line', kicker: 'Theme', sub: 'Fewer, bigger, happier customers.', items: ['— Rachel Moore, VP revenue'] },
      { kind: 'numbers', head: 'Where we landed in 2026', kicker: 'Last year', stats: [{ v: '$7.4M', l: 'new ARR' }, { v: '126%', l: 'of target' }, { v: '312', l: 'new customers' }] },
      { kind: 'numbers', head: 'The 2027 target', kicker: 'This year', stats: [{ v: '$11M', l: 'new ARR target' }, { v: '40', l: 'enterprise logos' }, { v: '25%', l: 'win rate goal' }] },
      { kind: 'funnel', head: 'The math', kicker: 'Pipeline', items: ['Pipeline needed|$44M|4x coverage', 'Qualified|$22M', 'Proposals|$15M', 'Closed|$11M|Target'] },
      { kind: 'services', head: 'Plays for 2027', kicker: 'Strategy', items: ['lucide:building|Enterprise pack|SSO, audit, SLA', 'lucide:repeat|Expansion|Seats + add-ons', 'lucide:handshake|Partners|Resellers in EMEA', 'lucide:graduation-cap|Enablement|Monthly deal clinics'] },
      { kind: 'roadmap', head: 'Product coming your way', kicker: 'Roadmap', sub: 'Q1|Q2|Q3|Q4', items: ['Email sync|1|2|Ships March', 'Forecasting|2|3', 'Mobile 2.0|2|4', 'AI call notes|3|4|Beta'] },
      { kind: 'team', head: 'Region leads', kicker: 'Team', items: ['Ben Torres|EMEA', 'Kei Tanaka|APAC', 'Ana Duarte|Partners', 'Amara Singh|Customer success'] },
      { kind: 'kpi', head: 'How we will measure it', kicker: 'Scorecard', items: ['Pipeline created|$44M|monthly|good', 'Win rate|25%|quarterly|good', 'Ramp time|90 days|per AE|good'] },
      end('Let’s go win', 'See you at the bar after'),
    ]),
  }),
  pr('pr4j-deck-sko-saltmarsh', 'j4DeckKpi', 'lime', 'grotesk-plex', 'Sales Strategy Kickoff Deck Dark', ['business', 'technology'], ['sales kickoff', 'go to market', 'sales plan'], {
    brand: 'Saltmarsh Insights', email: 'revenue@saltmarsh.example',
    slides: S([
      cover('Go-to-market kickoff', 'FY27 plan for the revenue team', 'Kickoff', 'February 2027'),
      { kind: 'agenda', head: 'Today', kicker: 'Agenda', items: ['Where we are|Results and lessons', 'Where we go|Targets and segments', 'How we win|Plays and enablement', 'Q&A'] },
      { kind: 'chart', head: 'Bookings by quarter', kicker: 'FY26', items: ['Q1|$1.1M', 'Q2|$1.4M', 'Q3|$1.6M', 'Q4|$2.3M'], sub: 'Q4 was our best quarter ever, driven by data-team expansions (sample data).' },
      { kind: 'swot', head: 'Market view', kicker: 'Analysis', items: ['Strengths|Fast time to value;Loved by analysts', 'Weaknesses|Few enterprise references', 'Opportunities|Finance teams;Retail analytics', 'Threats|Bundled BI suites;Budget freezes'] },
      { kind: 'services', head: 'Target segments', kicker: 'Focus', items: ['lucide:shopping-cart|Retail|Store and online sales data', 'lucide:landmark|Finance|Month-end reporting', 'lucide:truck|Logistics|Route and cost analytics'] },
      { kind: 'process', head: 'Our sales motion', kicker: 'Process', items: ['Prospect|Data-led outreach', 'Discover|Pain + metrics', 'Prove|Two-week pilot', 'Expand|More teams, more seats'] },
      { kind: 'kpi', head: 'FY27 targets', kicker: 'Targets', items: ['Bookings|$9.5M|+48%|good', 'New logos|140|+35%|good', 'Expansion|38%|of bookings|good'] },
      end('Go get them', 'revenue@saltmarsh.example'),
    ]),
  }),
  pr('pr4j-deck-sko-kinetic', 'j4DeckCorp', 'crimson', 'anton-roboto', 'Team Kickoff Meeting Deck', ['business', 'fitness'], ['kickoff meeting', 'team meeting', 'annual plan'], {
    brand: 'Kinetic Grove Gyms', email: 'hq@kineticgrove.example',
    slides: S([
      cover('Season kickoff', 'Club managers meeting', 'Kinetic Grove', 'September 2026', 'fitness'),
      { kind: 'numbers', head: 'Last season', kicker: 'Results', stats: [{ v: '12,400', l: 'members' }, { v: '+18%', l: 'class bookings' }, { v: '91%', l: 'member satisfaction (sample)' }] },
      { kind: 'chart', head: 'Members by club', kicker: 'Clubs', items: ['Riverton|4.1K', 'Lakeview|3.2K', 'Northgate|2.9K', 'Harbour|2.2K'], sub: 'Northgate grew fastest after the new studio opened.' },
      { kind: 'services', head: 'Big moves this season', kicker: 'Plan', items: ['lucide:smartphone|Member app|Book in two taps', 'lucide:dumbbell|Strength zones|Every club', 'lucide:users|Coach academy|Train 30 coaches'] },
      { kind: 'timeline', head: 'Season calendar', kicker: 'Dates', items: ['Sep|Kickoff', 'Oct|App launch', 'Jan|New-year push', 'Mar|Spring challenge', 'Jun|Summer camp'] },
      { kind: 'team', head: 'Club managers', kicker: 'Team', items: ['Jordan Blake|Riverton', 'Mia Chen|Lakeview', 'Owen Price|Northgate', 'Lila Rossi|Harbour'] },
      { kind: 'statement', head: 'One more thing', kicker: 'Culture', sub: 'Every member should leave feeling stronger than they came in.' },
      end('Let’s have a strong season', 'hq@kineticgrove.example'),
    ]),
  }),

  // ---------- project proposals ----------
  pr('pr4j-deck-prop-website', 'j4DeckBand', 'sky', 'poppins-dmsans', 'Project Proposal Presentation', ['business', 'technology'], ['project proposal', 'proposal deck', 'pitch to client', 'website redesign'], {
    brand: 'Pixelfold Digital', email: 'projects@pixelfold.example', web: 'pixelfold.example',
    slides: S([
      cover('Website redesign proposal', 'Prepared for Lakeview Books', 'Proposal', 'March 2027', 'books'),
      { kind: 'about', head: 'What we heard', kicker: 'Brief', sub: 'Lakeview Books wants more online orders, an events calendar people actually use, and a site staff can update without help.', items: ['Online orders flat for two years', 'Events listed in three places', 'Slow on phones'], photo: 'books' },
      { kind: 'services', head: 'What we will deliver', kicker: 'Scope', items: ['lucide:layout-grid|New design|Mobile-first, accessible', 'lucide:shopping-bag|Shop|Fast checkout', 'lucide:calendar|Events|One calendar, RSVPs', 'lucide:pencil|Easy editing|Staff-friendly CMS'] },
      { kind: 'roadmap', head: 'Timeline', kicker: 'Plan', sub: 'Wk 1-2|Wk 3-4|Wk 5-6|Wk 7-8', items: ['Discovery|1|1', 'Design|2|3', 'Build|3|4', 'Launch + training|4|4'] },
      { kind: 'table', head: 'Investment', kicker: 'Budget', items: ['Phase|Weeks|Cost|Notes', 'Discovery|2|$4,000|Workshops', 'Design|3|$9,500|3 rounds', 'Build|4|$16,000|Shop + CMS', 'Total|8|$29,500|Fixed fee'] },
      { kind: 'team', head: 'Your team', kicker: 'People', items: ['Zara Patel|Project lead', 'Noah Kim|Designer', 'Tom Becker|Developer'] },
      { kind: 'process', head: 'Next steps', kicker: 'Decide', items: ['Approve|Sign the proposal', 'Kickoff|Workshop in week 1', 'Review|Weekly demos', 'Launch|Go live in week 8'] },
      end('Thank you', 'projects@pixelfold.example'),
    ]),
  }),
  pr('pr4j-deck-prop-solar', 'j4DeckCorp', 'forest', 'jakarta-jakarta', 'Business Proposal Deck Green', ['business', 'nature'], ['project proposal', 'business proposal', 'sustainability', 'solar'], {
    brand: 'Greenfield Energy Partners', email: 'projects@greenfield.example',
    slides: S([
      cover('Rooftop solar for Brightpath depots', 'Proposal and business case', 'Proposal', 'May 2027', 'nature'),
      { kind: 'statement', head: 'The opportunity', kicker: 'Summary', sub: 'Three depot roofs could cover 60% of your fleet charging with clean energy.' },
      { kind: 'numbers', head: 'Business case', kicker: 'Impact', stats: [{ v: '1.2 MW', l: 'installed capacity' }, { v: '$310K', l: 'yearly savings (estimate)' }, { v: '6.5 yrs', l: 'payback period (estimate)' }] },
      { kind: 'process', head: 'How we deliver', kicker: 'Approach', items: ['Survey|Roof and grid checks', 'Design|Panels and storage', 'Install|One depot at a time', 'Monitor|Live dashboard'] },
      { kind: 'roadmap', head: 'Project plan', kicker: 'Timeline', sub: 'Q3|Q4|Q1|Q2', items: ['Surveys + permits|1|2', 'Port Ellery depot|2|3', 'Riverton depot|3|4', 'Lakeview depot|3|4'] },
      { kind: 'table', head: 'Costs and returns', kicker: 'Finance', items: ['Depot|Cost|Savings / yr|Payback', 'Port Ellery|$820K|$128K|6.4 yrs', 'Riverton|$640K|$101K|6.3 yrs', 'Lakeview|$540K|$81K|6.7 yrs'] },
      { kind: 'swot', head: 'Risks and mitigations', kicker: 'Risks', items: ['Permits|Early pre-application meetings', 'Roof strength|Structural survey first', 'Grid limits|Battery storage option', 'Weather|Insurance and phased install'] },
      end('Let’s power the fleet', 'projects@greenfield.example'),
    ]),
  }),
  pr('pr4j-deck-prop-it', 'j4DeckKpi', 'royal', 'grotesk-plex', 'IT Project Proposal Deck', ['technology', 'business'], ['project proposal', 'it project', 'digital transformation', 'cloud migration'], {
    brand: 'Tallwater Bank · IT', email: 'it-pmo@tallwater.example',
    slides: S([
      cover('Moving core apps to the cloud', 'Project proposal for the steering committee', 'IT proposal', 'April 2027'),
      { kind: 'agenda', head: 'Agenda', kicker: 'Proposal', items: ['Why now', 'Scope', 'Plan', 'Costs', 'Risks', 'Decision needed'] },
      { kind: 'kpi', head: 'Why now', kicker: 'Problem', items: ['Server age|9 yrs|end of support|bad', 'Release cycle|6 weeks|target 1 week|bad', 'Hosting cost|$2.1M|per year|bad'] },
      { kind: 'services', head: 'Scope', kicker: 'Scope', items: ['lucide:server|12 core apps|Re-platform', 'lucide:database|Data|Migrate and encrypt', 'lucide:shield-check|Security|Zero-trust access', 'lucide:graduation-cap|Training|120 engineers'] },
      { kind: 'roadmap', head: 'Plan', kicker: 'Timeline', sub: 'H1 27|H2 27|H1 28|H2 28', items: ['Landing zone|1|1', 'Wave 1 apps|1|2', 'Wave 2 apps|2|3', 'Decommission|3|4'] },
      { kind: 'chart', head: 'Five-year cost', kicker: 'Finance', items: ['Today|$10.5M', 'Cloud|$7.2M'], sub: 'A projected saving of about $3.3M over five years (estimate, sample data).' },
      { kind: 'swot', head: 'Risks', kicker: 'Risk', items: ['Downtime|Blue-green cutovers', 'Skills|Training + partner', 'Cost overrun|Monthly FinOps review', 'Compliance|Regulator engagement early'] },
      { kind: 'statement', head: 'Decision needed', kicker: 'Ask', sub: 'Approve phase one funding of $1.4M to start the landing zone in June.' },
      end('Thank you', 'it-pmo@tallwater.example'),
    ]),
  }),

  // ---------- extra corporate decks ----------
  pr('pr4j-deck-onboard-quill', 'j4DeckBand', 'lavender', 'poppins-dmsans', 'New Employee Onboarding Presentation', ['business', 'education'], ['onboarding', 'new hire orientation', 'employee handbook', 'hr presentation'], {
    brand: 'Quillstack', email: 'people@quillstack.example',
    slides: S([
      cover('Welcome to Quillstack', 'Your first-week guide', 'Onboarding', 'Updated 2027'),
      { kind: 'agenda', head: 'Your first week', kicker: 'Overview', items: ['Who we are', 'How we work', 'Tools you will use', 'Benefits', 'Your first 30 days', 'Who to ask'] },
      { kind: 'about', head: 'Who we are', kicker: 'Company', sub: 'Quillstack makes documents your team actually reads. We are 85 people across 14 countries, working remotely with two hubs in Lisbon and London.', items: ['Founded 2019', 'Remote-first', 'Customers in 60 countries'], photo: 'workspace' },
      { kind: 'services', head: 'How we work', kicker: 'Culture', items: ['lucide:pencil|Write it down|Docs over meetings', 'lucide:clock|Core hours|10 am – 3 pm local', 'lucide:heart|Be kind|Assume good intent', 'lucide:rocket|Ship small|Every week'] },
      { kind: 'table', head: 'Tools you will use', kicker: 'Tools', items: ['Tool|What for|Access', 'Quillstack|Docs and wikis|Day 1', 'Chat|Team talk|Day 1', 'Tracker|Projects|Day 2', 'HR portal|Leave and pay|Day 3'] },
      { kind: 'numbers', head: 'Benefits at a glance', kicker: 'Benefits', stats: [{ v: '28', l: 'days of holiday' }, { v: '$600', l: 'home office budget' }, { v: '20 wks', l: 'paid parental leave' }] },
      { kind: 'timeline', head: 'Your first 30 days', kicker: 'Plan', items: ['Day 1|Laptop and hellos', 'Week 1|Meet your buddy', 'Week 2|First small task', 'Day 30|Check-in with manager'] },
      { kind: 'team', head: 'Who to ask', kicker: 'Contacts', items: ['Amara Singh|People team', 'Tom Becker|IT help', 'Your buddy|Anything at all'] },
      end('We are glad you are here', 'people@quillstack.example'),
    ]),
  }),
  pr('pr4j-deck-annual-nonprofit', 'j4DeckCorp', 'emerald', 'playfair-lato', 'Annual Report Summary Deck', ['business', 'nonprofit'], ['annual report', 'year in review', 'impact report', 'board meeting'], {
    brand: 'Riverbend Community Trust', email: 'hello@riverbend.example',
    slides: S([
      cover('2026 year in review', 'Impact, finances and what comes next', 'Annual report', 'February 2027', 'nature'),
      { kind: 'numbers', head: 'Our year in numbers', kicker: 'Impact', stats: [{ v: '18,300', l: 'meals served' }, { v: '640', l: 'volunteers' }, { v: '52', l: 'community events' }, { v: '$1.3M', l: 'raised' }] },
      { kind: 'timeline', head: 'Highlights', kicker: 'Year', items: ['Mar|New food hub', 'Jun|Summer reading club', 'Sep|Repair café', 'Dec|Winter coat drive'] },
      { kind: 'chart', head: 'Where the money went', kicker: 'Finance', items: ['Programs|$910K', 'Volunteers|$140K', 'Fundraising|$120K', 'Admin|$95K'], sub: '84 cents of every dollar went directly to programs (sample data).' },
      { kind: 'statement', head: 'In their words', kicker: 'Stories', sub: 'A community member’s words here — a short quote shared with permission.', items: ['Placeholder quote'] },
      { kind: 'roadmap', head: '2027 plans', kicker: 'Next', sub: 'Q1|Q2|Q3|Q4', items: ['Second food hub|1|3', 'Youth mentoring|2|4', 'Volunteer academy|1|2'] },
      { kind: 'team', head: 'Board of trustees', kicker: 'Governance', items: ['Helena Marsh|Chair', 'Samuel Osei|Treasurer', 'Grace Whitfield|Secretary', 'Daniel Reyes|Trustee'] },
      end('Thank you for standing with us', 'hello@riverbend.example'),
    ]),
  }),
  pr('pr4j-deck-strategy-marrow', 'j4DeckKpi', 'ivory', 'cinzel-garamond', 'Strategy Offsite Presentation', ['business', 'finance'], ['strategy', 'offsite', 'three year plan', 'leadership meeting'], {
    brand: 'Marrow Advisory', email: 'partners@marrow.example',
    slides: S([
      cover('Three-year strategy', 'Leadership offsite pack', 'Strategy', 'June 2027'),
      { kind: 'statement', head: 'Where we want to be', kicker: 'Ambition', sub: 'The advisor founders call first — in three cities, with twice the impact.' },
      { kind: 'swot', head: 'Where we stand', kicker: 'Analysis', items: ['Strengths|Partner-led service;Founder referrals', 'Weaknesses|Capacity in Q4;Few digital offers', 'Opportunities|Family businesses;Finance-as-a-service', 'Threats|Big-firm pricing;Talent market'] },
      { kind: 'services', head: 'Three bets', kicker: 'Strategy', items: ['lucide:map|New city|Open Lakeview office', 'lucide:layers|Productised|Fixed-fee CFO service', 'lucide:users|People|Grow to 40 advisors'] },
      { kind: 'kpi', head: 'How we will know', kicker: 'Targets', items: ['Revenue|$12M|by 2030|good', 'Clients|180|active|good', 'Referral share|60%|of new work|good'] },
      { kind: 'roadmap', head: 'Sequencing', kicker: 'Plan', sub: '2027|2028|2029|2030', items: ['CFO service|1|2', 'Lakeview office|2|3', 'Hiring plan|1|4', 'Brand refresh|1|1'] },
      { kind: 'process', head: 'Next 90 days', kicker: 'Actions', items: ['Agree|Final strategy', 'Assign|Owners per bet', 'Budget|Investment plan', 'Share|Tell the team'] },
      end('Discussion', 'partners@marrow.example'),
    ]),
  }),
  pr('pr4j-deck-marketing-orbitly', 'j4DeckCorp', 'lavender', 'montserrat-opensans', 'Marketing Plan Review Deck', ['marketing', 'technology'], ['marketing review', 'campaign results', 'marketing plan', 'quarterly marketing'], {
    brand: 'Orbitly', email: 'marketing@orbitly.example',
    slides: S([
      cover('Marketing review: H1', 'What worked, what didn’t, what’s next', 'Marketing', 'July 2027'),
      { kind: 'kpi', head: 'H1 scorecard', kicker: 'Results', items: ['Signups|48K|+31%|good', 'Paid conversion|6.1%|+0.8 pts|good', 'CAC|$42|-12%|good', 'Organic traffic|310K|+44%|good', 'Paid traffic|120K|-8%|bad', 'Email CTR|3.4%|+0.6 pts|good'] },
      { kind: 'chart', head: 'Signups by channel', kicker: 'Channels', items: ['Organic|21K', 'Referral|11K', 'Paid|9K', 'Partners|4K', 'Social|3K'], sub: 'Organic content now drives almost half of all signups (sample data).' },
      { kind: 'funnel', head: 'Activation funnel', kicker: 'Product', items: ['Signups|48K', 'Connected inbox|31K|65%', 'Used quiet hours|19K|61%', 'Paid|2.9K|15%'] },
      { kind: 'services', head: 'Campaigns that worked', kicker: 'Wins', items: ['lucide:mail|Inbox zero week|12K signups', 'lucide:mic|Podcast tour|8 episodes', 'lucide:users|Referral boost|+40% invites'] },
      { kind: 'roadmap', head: 'H2 plan', kicker: 'Plan', sub: 'Jul|Aug|Sep|Oct', items: ['Launch week|1|1', 'Partner program|2|3', 'Brand campaign|3|4', 'Pricing test|2|2'] },
      { kind: 'table', head: 'H2 budget', kicker: 'Budget', items: ['Channel|H1|H2|Change', 'Content|$90K|$120K|+33%', 'Paid|$210K|$150K|-29%', 'Events|$40K|$70K|+75%', 'Partners|$20K|$60K|+200%'] },
      end('Thanks!', 'marketing@orbitly.example'),
    ]),
  }),
  pr('pr4j-deck-partner-veltrix', 'j4DeckBand', 'midnight', 'grotesk-plex', 'Partnership Proposal Deck', ['business', 'technology'], ['partnership proposal', 'partner program', 'business development', 'alliance'], {
    brand: 'Veltrix Cloud', email: 'partners@veltrix.example', web: 'veltrix.example/partners',
    slides: S([
      cover('Partnering with Veltrix', 'A proposal for Pixelfold Digital', 'Partner program', 'August 2027'),
      { kind: 'statement', head: 'Why partner', kicker: 'Opportunity', sub: 'Your clients need fast, reliable hosting. We need agencies who build great products.' },
      { kind: 'services', head: 'What you get', kicker: 'Benefits', items: ['lucide:percent|20% revenue share|For three years', 'lucide:graduation-cap|Training|Free certification', 'lucide:life-buoy|Priority support|Shared channel', 'lucide:megaphone|Co-marketing|Case studies + events'] },
      { kind: 'process', head: 'How it works', kicker: 'Program', items: ['Join|Sign partner terms', 'Certify|Two-day course', 'Build|Launch client sites', 'Grow|Tier up with volume'] },
      { kind: 'table', head: 'Partner tiers', kicker: 'Tiers', items: ['Tier|Clients|Rev share|Perks', 'Registered|1+|15%|Training', 'Silver|10+|20%|Co-marketing', 'Gold|30+|25%|Dedicated manager'] },
      { kind: 'numbers', head: 'Partners like you', kicker: 'Proof', stats: [{ v: '140', l: 'agency partners' }, { v: '$38K', l: 'average yearly share (sample)' }, { v: '9 days', l: 'to first launch' }] },
      { kind: 'timeline', head: 'First 90 days', kicker: 'Plan', items: ['Week 1|Kickoff', 'Week 2|Certification', 'Month 1|First client', 'Month 3|Joint case study'] },
      end('Let’s build together', 'partners@veltrix.example'),
    ]),
  }),
];
