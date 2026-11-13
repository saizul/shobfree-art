/**
 * W6-C presentations: premium decks (11–13 slides) for fictional companies — pitch, sales, marketing plan, quarterly
 * review, product launch, company profile, strategy, annual review, case study, onboarding, impact, sponsorship —
 * across the W6-C deck systems. 40 decks are animated (page transitions + staggered entrances). Figures are sample data.
 */
import type { Entry } from '../catalog.ts';
import type { Slide } from '../copy.ts';
import type { S6 } from '../layouts/w6c-deckkit.ts';
import { entry, type Tier } from './w6c-tags.ts';
import { COS, type Co } from './w6c-cos.ts';

const hash = (s: string) => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
/** Deterministic number in [a, b] for a company + key. */
const nm = (co: Co, key: string, a: number, b: number) => a + (hash(co.slug + key) % (b - a + 1));
const fmt = (n: number) => n >= 1000 ? `${Math.round(n / 100) / 10}k` : String(n);
const Y = '2027';
const firstName = (p: string) => p.split('|')[0]!.split(' ')[0]!;
const person = (co: Co, i: number) => co.ppl[i % co.ppl.length]!.replace('|', ', ');
const feats = (co: Co) => co.feat.map(([, a, b]) => `${a}|${b}`);
const icons = (co: Co) => co.feat.map(([i]) => i);
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

type Gen = (co: Co) => S6[];
const T: Record<string, [string, string[], Gen]> = {
  pitch: ['Investor Pitch Deck', ['pitch deck', 'investor deck', 'startup', 'fundraising', 'seed round'], (co) => {
    const g = nm(co, 'g', 18, 46), u = nm(co, 'u', 120, 980), r = nm(co, 'r', 3, 9);
    return [
      { k: 'cover', kick: `Investor presentation · ${Y}`, h: co.what, s: `${co.b} — ${co.ind.toLowerCase()} for ${co.who}.`, note: person(co, 0) },
      { k: 'statement', kick: 'Why now', h: 'The opportunity', s: `${co.who.replace(/^./, (x) => x.toUpperCase())} deserve *better than the old way*.`, note: 'Three problems we hear in every conversation.' },
      { k: 'cards', kick: 'The problem', h: 'What is broken today', items: co.prob },
      { k: 'split', kick: 'Our solution', h: `Meet ${co.b}`, s: co.what + '.', items: feats(co).slice(0, 3) },
      { k: 'cards', kick: 'Product', h: 'How it works', items: feats(co), icons: icons(co) },
      { k: 'market', kick: 'Market', h: 'A market ready to move', stats: [{ v: `$${nm(co, 'm1', 8, 40)}B`, l: 'Total addressable market' }, { v: `$${nm(co, 'm2', 2, 7)}.${nm(co, 'm3', 1, 9)}B`, l: 'Serviceable in our regions' }, { v: `$${nm(co, 'm4', 120, 480)}M`, l: 'Our five-year target' }] },
      { k: 'line', kick: 'Traction', h: 'Growing every month', vals: [4, 6, 9, 13, 19, 26, 34].map((v) => Math.round((v * u) / 34)), cats: months, hi: `+${g}% MoM`, stats: [{ v: fmt(u), l: `${co.unit} in July` }, { v: `${nm(co, 'ret', 82, 96)}%`, l: 'still with us after 90 days' }] },
      { k: 'compare', kick: 'Why we win', h: 'Built differently', a: 'Typical options', b: co.b, ia: ['Slow to start', 'Hidden costs', 'One size fits all', 'Support by ticket'], ib: ['Live in days', 'One clear price', 'Made for ' + co.who.split(' ').slice(0, 3).join(' '), 'A named human'] },
      { k: 'team', kick: 'Team', h: 'The people building it', items: co.ppl },
      { k: 'timeline', kick: 'Roadmap', h: 'The next eighteen months', n: '2', items: [`Q1 ${Y}|Launch city two|Live app goes live`, `Q2 ${Y}|Partnerships|Three channel partners`, `Q4 ${Y}|Scale|Double the team`, `Q2 2028|Series A|Ready to raise`] },
      { k: 'stats', kick: 'The ask', h: `Raising $${r}M seed`, stats: [{ v: `$${r}M`, l: 'Seed round' }, { v: `${nm(co, 'run', 18, 30)}`, l: 'Months of runway' }, { v: fmt(u * 4), l: `${co.unit} target by 2028` }], note: 'Sample figures for this template.' },
      { k: 'end', kick: 'Thank you', h: 'Let’s build it together', s: `Next step: a thirty-minute call with ${firstName(co.ppl[0]!)}.` },
    ];
  }],
  sales: ['Sales Deck', ['sales deck', 'sales presentation', 'client pitch', 'b2b', 'proposal deck'], (co) => [
    { k: 'cover', kick: `Prepared for your team · ${Y}`, h: `How ${co.b} helps ${co.who}`, s: co.what + '.', note: person(co, 3) },
    { k: 'statement', kick: 'What we heard', h: 'Your challenge', s: `You need *results you can see* — without adding work for your team.` },
    { k: 'cards', kick: 'Challenges', h: 'Where it hurts today', items: co.prob },
    { k: 'process', kick: 'How it works', h: 'Four simple steps', items: ['Discovery call|We learn your goals in thirty minutes', 'Tailored plan|A clear proposal within a week', 'Go live|Set up and running', 'Review|Monthly check-ins with your lead'] },
    { k: 'cards', kick: 'What you get', h: `Inside ${co.b}`, items: feats(co), icons: icons(co) },
    { k: 'stats', kick: 'Results', h: 'What clients see', stats: [{ v: `${nm(co, 's1', 24, 68)}%`, l: 'less time spent on admin' }, { v: `${nm(co, 's2', 2, 6)}×`, l: 'faster than doing it in-house' }, { v: `${nm(co, 's3', 89, 98)}%`, l: 'renew after the first year' }], note: 'Sample figures for this template.' },
    { k: 'quote', kick: 'Client story', h: 'In their words', s: `We would rather earn your trust every month than lock you into a contract.`, note: person(co, 0), photo: co.photo },
    { k: 'pricing', kick: 'Packages', h: 'Pick the right fit', items: ['Starter|$90|Core features;Email support;Monthly report', 'Growth|$240|Everything in Starter;Named lead;Weekly check-in;Priority support', 'Scale|$480|Everything in Growth;Custom setup;Quarterly review'] },
    { k: 'timeline', kick: 'Onboarding', h: 'Your first thirty days', n: '1', items: ['Day 1|Kick-off|Meet your lead', 'Week 1|Set-up|Accounts and data', 'Week 2|Training|Your team, hands on', 'Day 30|Review|First results'] },
    { k: 'compare', kick: 'Why switch', h: 'Before and after', a: 'Today', b: `With ${co.b}`, ia: co.prob.map((p) => p.split('|')[0]!), ib: co.feat.slice(0, 3).map(([, a]) => a) },
    { k: 'end', kick: 'Next steps', h: 'Let’s talk', s: 'Book a thirty-minute call and we will map your first month.' },
  ]],
  marketing: ['Marketing Plan Presentation', ['marketing plan', 'marketing strategy', 'campaign plan', 'go to market', 'brand plan'], (co) => [
    { k: 'cover', kick: `Marketing plan · ${Y}`, h: `${co.b} marketing plan ${Y}`, s: `Growing ${co.unit} with fewer, better campaigns.`, note: person(co, 3) },
    { k: 'agenda', kick: 'Contents', h: 'Agenda', items: ['Where we are|What worked last year', 'Audience|Who we are talking to', 'Channels|Where we will show up', 'Calendar|Campaigns by quarter', 'Budget and KPIs|How we will measure'] },
    { k: 'section', n: '01', h: 'Where we are', s: 'A quick look back before we look ahead.' },
    { k: 'stats', kick: 'Last year', h: 'The starting point', stats: [{ v: fmt(nm(co, 'v', 1200, 9800)), l: 'monthly site visits' }, { v: `${nm(co, 'o', 31, 58)}%`, l: 'email open rate' }, { v: `$${nm(co, 'c', 9, 48)}`, l: 'cost per new customer' }, { v: `${nm(co, 'n', 40, 72)}`, l: 'net promoter score' }] },
    { k: 'matrix', kick: 'Analysis', h: 'Where we stand', items: ['Strengths|Loyal regulars and a clear story', 'Weaknesses|Small team, little paid reach', 'Opportunities|Partnerships and local press', 'Threats|Bigger brands with bigger budgets'] },
    { k: 'section', n: '02', h: 'The plan', s: 'Three channels, four campaigns, one message.' },
    { k: 'cards', kick: 'Channels', h: 'Where we will show up', items: ['Social video|Short behind-the-scenes clips', 'Email|A monthly letter worth opening', 'Partners|Shared offers with neighbours', 'Events|Small, memorable, local'], icons: ['lucide:video', 'lucide:mail', 'lucide:handshake', 'lucide:calendar'] },
    { k: 'donut', kick: 'Budget mix', h: 'Where the money goes', stats: [{ v: '40%', l: 'Social and video' }, { v: '25%', l: 'Email and content' }, { v: '35%', l: 'Partners and events' }] },
    { k: 'timeline', kick: 'Calendar', h: 'Campaigns by quarter', n: '1', items: ['Q1|New year, new habits|Social + email push', 'Q2|Spring launch|Partner campaign', 'Q3|Summer stories|Customer videos', 'Q4|Year-end offer|Gift bundles'] },
    { k: 'table', kick: 'Budget', h: 'Budget by quarter', cols: ['Channel', 'Q1', 'Q2', 'Q3', 'Q4'], rows: ['Social|$4k|$5k|$6k|$6k', 'Email|$1k|$1k|$1k|$2k', 'Partners|$2k|$4k|$3k|$5k', 'Events|—|$3k|$2k|$4k'], note: 'Sample budget for this template.' },
    { k: 'line', kick: 'Targets', h: 'What we will track', vals: [10, 12, 15, 17, 21, 24, 28], cats: months, hi: 'Goal', stats: [{ v: `+${nm(co, 't1', 18, 40)}%`, l: 'new customers' }, { v: `${nm(co, 't2', 45, 70)}%`, l: 'email open rate' }] },
    { k: 'end', kick: 'Questions?', h: 'Thank you', s: 'Feedback welcome before we lock the plan.' },
  ]],
  qbr: ['Quarterly Business Review', ['quarterly review', 'qbr', 'business review', 'results', 'report deck'], (co) => {
    const q = nm(co, 'q', 1, 3);
    return [
      { k: 'cover', kick: `Quarterly business review · Q${q} ${Y}`, h: `Q${q} ${Y} business review`, s: `${co.b} — results, lessons and the plan ahead.`, note: person(co, 0) },
      { k: 'stats', kick: 'Headlines', h: 'The quarter at a glance', stats: [{ v: `$${nm(co, 'rev', 120, 980)}k`, l: 'revenue, ahead of plan' }, { v: `+${nm(co, 'gr', 8, 31)}%`, l: 'growth versus last quarter' }, { v: fmt(nm(co, 'cu', 300, 4200)), l: `active ${co.unit}` }] },
      { k: 'chart', kick: 'Revenue', h: 'Revenue by month', vals: [nm(co, 'a', 40, 60), nm(co, 'b', 55, 70), nm(co, 'c', 60, 80), nm(co, 'd', 70, 90), nm(co, 'e', 85, 100), nm(co, 'f', 95, 120)], cats: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], stats: [{ v: `+${nm(co, 'gr', 8, 31)}%`, l: 'quarter on quarter' }], s: 'Strongest month since launch, led by repeat customers.', note: 'Values in $k. Sample data.' },
      { k: 'line', kick: 'Customers', h: 'Retention keeps climbing', vals: [72, 74, 75, 78, 81, 83, 86], cats: months, hi: '86%', stats: [{ v: '86%', l: '90-day retention' }, { v: `${nm(co, 'nps', 48, 71)}`, l: 'net promoter score' }] },
      { k: 'donut', kick: 'Mix', h: 'Where revenue came from', stats: [{ v: `${nm(co, 'm1', 40, 55)}%`, l: 'Repeat customers' }, { v: `${nm(co, 'm2', 20, 30)}%`, l: 'New customers' }, { v: `${nm(co, 'm3', 10, 20)}%`, l: 'Partners' }] },
      { k: 'section', n: '02', h: 'Wins and lessons', s: 'What went well, and what we will change.' },
      { k: 'cards', kick: 'Wins', h: 'What went well', items: ['New partner live|Two weeks ahead of plan', 'Support times halved|Answers within four hours', 'Best month ever|June beat every record'], icons: ['lucide:handshake', 'lucide:clock', 'lucide:trophy'] },
      { k: 'compare', kick: 'Plan vs actual', h: 'Commitments', a: 'Planned', b: 'Delivered', ia: ['Launch in one new area', 'Hire two people', 'Cut costs by 5%', 'Refresh the website'], ib: ['Launched in two areas', 'Hired three people', 'Costs down 7%', 'Website moves to Q3'] },
      { k: 'table', kick: 'Scorecard', h: 'Key numbers', cols: ['Metric', 'Target', 'Actual', 'Status'], rows: ['Revenue|$500k|$540k|Ahead', 'New customers|900|1,020|Ahead', 'Retention|85%|86%|On track', 'Cost per sale|$32|$35|Behind'], note: 'Sample data for this template.' },
      { k: 'timeline', kick: 'Next quarter', h: 'Priorities for next quarter', n: '1', items: ['July|Website refresh|New pages live', 'August|Partner two|Second channel', 'September|Price review|New packages', 'October|Planning|Next year’s budget'] },
      { k: 'end', kick: 'Discussion', h: 'Questions and next steps', s: 'Thank you — decisions needed today are on the last page of the notes.' },
    ];
  }],
  launch: ['Product Launch Deck', ['product launch', 'launch deck', 'new product', 'announcement', 'go to market'], (co) => [
    { k: 'cover', kick: `Launch · ${Y}`, h: `Introducing the new ${co.b}`, s: co.what + '.', note: person(co, 2) },
    { k: 'statement', kick: 'The moment', h: 'Why now', s: `Built for ${co.who} who want *more with less effort*.` },
    { k: 'split', kick: 'The product', h: 'Designed for everyday use', s: co.what + '.', items: feats(co).slice(0, 3) },
    { k: 'cards', kick: 'Features', h: 'Key features', items: feats(co), icons: icons(co) },
    { k: 'gallery', kick: 'In use', h: 'See it in real life', s: `${co.b} in homes, offices and shops in ${co.city}.` },
    { k: 'process', kick: 'Getting started', h: 'Up and running in minutes', items: ['Choose|Pick the plan that fits', 'Set up|Guided, step by step', 'Use|Results from day one', 'Grow|Add more as you need'] },
    { k: 'pricing', kick: 'Pricing', h: 'Simple plans', items: ['Basic|$19|Core features;Email help', 'Plus|$39|Everything in Basic;Priority help;Monthly insights', 'Team|$89|Everything in Plus;Up to ten people'] },
    { k: 'timeline', kick: 'Go to market', h: 'Launch plan', n: '2', items: ['1 Mar|Teaser|Waitlist opens', '15 Mar|Preview|Press and partners', '1 Apr|Launch day|Live in all channels', '30 Apr|Follow-up|Stories from first users'] },
    { k: 'stats', kick: 'Goals', h: 'Launch targets', stats: [{ v: fmt(nm(co, 'w', 5, 30) * 1000), l: 'waitlist sign-ups' }, { v: fmt(nm(co, 'o', 400, 900)), l: 'orders in week one' }, { v: `${nm(co, 'rec', 60, 80)}%`, l: 'would recommend' }], note: 'Sample targets for this template.' },
    { k: 'quote', kick: 'From the team', h: 'Why we built it', s: 'We built the thing we wanted for ourselves — then let a thousand people break it before launch.', note: person(co, 2) },
    { k: 'end', kick: 'Launch day', h: 'Let’s launch it', s: `Find out more at ${co.web}.` },
  ]],
  profile: ['Company Profile Presentation', ['company profile', 'company overview', 'about us', 'corporate profile', 'business profile'], (co) => [
    { k: 'cover', kick: 'Company profile', h: co.b, s: co.what + '.', note: `${co.city} · since 20${nm(co, 'yr', 12, 21)}` },
    { k: 'statement', kick: 'Our mission', h: 'Why we exist', s: `We make *${co.what.split(' ').slice(0, 4).join(' ').toLowerCase()}* simple for ${co.who}.` },
    { k: 'stats', kick: 'At a glance', h: `${co.b} today`, stats: [{ v: `20${nm(co, 'yr', 12, 21)}`, l: 'founded' }, { v: `${nm(co, 'ppl', 12, 140)}`, l: 'people on the team' }, { v: fmt(nm(co, 'cu', 900, 9000)), l: co.unit + ' served' }, { v: `${nm(co, 'cit', 2, 9)}`, l: 'cities' }] },
    { k: 'split', kick: 'What we do', h: 'Services', s: `${co.ind} for ${co.who}.`, items: feats(co).slice(0, 3) },
    { k: 'cards', kick: 'How we work', h: 'Our approach', items: feats(co), icons: icons(co) },
    { k: 'timeline', kick: 'Our story', h: 'Milestones', n: '4', items: [`20${nm(co, 'yr', 12, 21)}|Founded|A small team in ${co.city}`, '2023|First partner|Grew beyond our town', '2025|New studio|Doubled the team', `${Y}|Next chapter|New cities, same values`] },
    { k: 'gallery', kick: 'Inside', h: 'Where the work happens', s: `Our home in ${co.city}, open to visitors every Friday.` },
    { k: 'team', kick: 'Leadership', h: 'Meet the team', items: co.ppl },
    { k: 'quote', kick: 'Clients', h: 'What people say', s: 'They felt like part of our team from the very first week.', note: `A client in ${co.city}`, photo: co.photo },
    { k: 'end', kick: 'Get in touch', h: 'Let’s work together', s: `Visit ${co.web} or call us any weekday.` },
  ]],
  strategy: ['Strategy Presentation', ['strategy', 'strategic plan', 'business plan', 'vision', 'okr'], (co) => [
    { k: 'cover', kick: `Strategy ${Y}–2030`, h: 'Five years, four priorities', s: `${co.b} — where we are going and how we get there.`, note: person(co, 0) },
    { k: 'agenda', kick: 'Contents', h: 'Today', items: ['Vision|Where we are going', 'Context|Where we stand', 'Priorities|What matters most', 'Roadmap|How we get there', 'Measures|How we will know'] },
    { k: 'statement', kick: 'Vision', h: 'Our vision', s: `By 2030, *every* one of ${co.who} in our region knows ${co.b}.` },
    { k: 'section', n: '01', h: 'Where we stand', s: 'An honest look at our position.' },
    { k: 'matrix', kick: 'SWOT', h: 'Strengths and risks', items: ['Strengths|Loyal customers, strong reputation', 'Weaknesses|Manual processes, one location', 'Opportunities|New regions and partners', 'Threats|Rising costs and new rivals'] },
    { k: 'section', n: '02', h: 'Where we are going', s: 'Four priorities for the next five years.' },
    { k: 'cards', kick: 'Priorities', h: 'Four strategic pillars', items: ['Customers|Make every visit effortless', 'People|Grow and keep great talent', 'Reach|Two new regions by 2029', 'Planet|Halve our footprint'], icons: ['lucide:heart', 'lucide:users', 'lucide:map', 'lucide:leaf'] },
    { k: 'process', kick: 'Roadmap', h: 'Three phases', items: ['Foundations|2027 — systems and team', 'Expansion|2028–29 — new regions', 'Leadership|2030 — best in class'] },
    { k: 'table', kick: 'Measures', h: 'How we will know', cols: ['Goal', '2027', '2029', '2030'], rows: ['Customers|10k|18k|25k', 'Satisfaction|80|85|90', 'Regions|1|2|3', 'Footprint|-10%|-35%|-50%'], note: 'Sample targets for this template.' },
    { k: 'line', kick: 'Growth', h: 'The path to 2030', vals: [10, 12, 15, 18, 21, 25], cats: ['2025', '2026', '2027', '2028', '2029', '2030'], hi: '25k', stats: [{ v: '2.5×', l: 'customers by 2030' }, { v: '3', l: 'regions served' }] },
    { k: 'end', kick: 'Thank you', h: 'Let’s get to work', s: 'Questions and ideas welcome.' },
  ]],
  annual: ['Annual Review Presentation', ['annual review', 'annual report', 'year in review', 'results', 'yearly report'], (co) => [
    { k: 'cover', kick: `Annual review · ${Y}`, h: 'A year of steady growth', s: `${co.b} — results, people and plans.`, note: person(co, 0) },
    { k: 'statement', kick: 'From the founder', h: 'Letter', s: `This was the year we *grew up without growing apart*.`, note: person(co, 0) },
    { k: 'stats', kick: 'Highlights', h: 'The year in numbers', stats: [{ v: `+${nm(co, 'g', 18, 64)}%`, l: 'revenue growth' }, { v: fmt(nm(co, 'u', 1200, 9800)), l: co.unit }, { v: `${nm(co, 'h', 4, 22)}`, l: 'new team members' }, { v: `${nm(co, 's', 88, 97)}%`, l: 'customer satisfaction' }] },
    { k: 'chart', kick: 'Revenue', h: 'Five years of growth', vals: [nm(co, 'r1', 20, 30), nm(co, 'r2', 32, 42), nm(co, 'r3', 45, 58), nm(co, 'r4', 60, 74), nm(co, 'r5', 80, 98)], cats: ['2023', '2024', '2025', '2026', Y], stats: [{ v: `${nm(co, 'cg', 28, 44)}%`, l: 'average yearly growth' }], s: 'Every year bigger than the last, with no outside funding.', note: 'Values indexed. Sample data.' },
    { k: 'donut', kick: 'Impact', h: 'What we care about', stats: [{ v: `${nm(co, 'i1', 60, 90)}%`, l: 'local suppliers' }, { v: `${nm(co, 'i2', 40, 70)}%`, l: 'women in leadership' }, { v: `${nm(co, 'i3', 70, 95)}%`, l: 'waste diverted' }] },
    { k: 'cards', kick: 'Milestones', h: 'Moments that mattered', items: ['New home|We moved into a bigger studio', 'First award|Recognised by our peers', 'Community|Hundreds of volunteer hours'], icons: ['lucide:house', 'lucide:award', 'lucide:hand-heart'] },
    { k: 'gallery', kick: 'Our year', h: 'In pictures', s: 'Thank you to everyone who visited, bought, wrote or helped.' },
    { k: 'timeline', kick: 'Year in review', h: 'Month by month', n: '4', items: ['Q1|New team|Four new hires', 'Q2|Launch|A new service line', 'Q3|Expansion|Second location', 'Q4|Record|Best quarter ever'] },
    { k: 'team', kick: 'People', h: 'The leadership team', items: co.ppl },
    { k: 'quote', kick: 'Looking ahead', h: 'Next year', s: 'We will keep doing fewer things, better — and keep listening.', note: person(co, 0) },
    { k: 'end', kick: 'Thank you', h: 'Here’s to next year', s: `${co.web}` },
  ]],
  casestudy: ['Case Study Presentation', ['case study', 'success story', 'client story', 'results', 'portfolio'], (co) => [
    { k: 'cover', kick: 'Case study', h: `How ${co.b} cut costs by a third`, s: `A ${co.ind.toLowerCase()} story from ${co.city}.`, note: person(co, 1) },
    { k: 'statement', kick: 'The challenge', h: 'Where it started', s: `Busy, growing and *stuck in manual work*.`, note: 'Before the project, every week ended in overtime.' },
    { k: 'cards', kick: 'Challenges', h: 'Three things to fix', items: co.prob },
    { k: 'process', kick: 'Approach', h: 'What we did', items: ['Listen|Two weeks of interviews', 'Map|Every step on one wall', 'Fix|Three quick wins first', 'Scale|Roll out to every team'] },
    { k: 'split', kick: 'Solution', h: 'What changed', s: 'Simple tools, clear owners and a weekly rhythm.', items: feats(co).slice(0, 3) },
    { k: 'compare', kick: 'Before and after', h: 'The difference', a: 'Before', b: 'After', ia: ['Nine-day month end', 'Weekly overtime', 'Three tools', 'Guesswork'], ib: ['Three-day month end', 'No overtime', 'One shared system', 'Live numbers'] },
    { k: 'stats', kick: 'Results', h: 'Results after six months', stats: [{ v: `${nm(co, 'c', 28, 38)}%`, l: 'lower operating costs' }, { v: `${nm(co, 'h', 8, 20)}h`, l: 'saved per person, per week' }, { v: `${nm(co, 's', 90, 99)}%`, l: 'team satisfaction' }], note: 'Sample results for this template.' },
    { k: 'line', kick: 'Trend', h: 'Costs, month by month', vals: [100, 96, 88, 80, 74, 70, 67], cats: months, hi: '-33%', stats: [{ v: '-33%', l: 'cost per order' }, { v: '6', l: 'months to payback' }] },
    { k: 'quote', kick: 'Client', h: 'In their words', s: 'For the first time in years, we end the week on time — and we know our numbers.', note: person(co, 0), photo: co.photo },
    { k: 'end', kick: 'Your turn', h: 'Could this be you?', s: 'Let’s talk about your first quick win.' },
  ]],
  onboarding: ['Team Onboarding Presentation', ['onboarding', 'employee onboarding', 'training', 'welcome deck', 'new hire'], (co) => [
    { k: 'cover', kick: 'Welcome aboard', h: `Welcome to ${co.b}`, s: 'Your first thirty days, step by step.', note: person(co, 3) },
    { k: 'agenda', kick: 'Today', h: 'What we will cover', items: ['Who we are|Our story and mission', 'How we work|Values and habits', 'Your team|People to meet', 'First month|What to expect', 'Tools|Accounts and access'] },
    { k: 'statement', kick: 'Our mission', h: 'Why we are here', s: `We help ${co.who} — and *we do it together*.` },
    { k: 'cards', kick: 'Values', h: 'How we work', items: ['Be clear|Say what you mean, kindly', 'Own it|Finish what you start', 'Stay curious|Ask, learn, share', 'Look after each other|Breaks are part of the job'], icons: ['lucide:message-circle', 'lucide:circle-check', 'lucide:lightbulb', 'lucide:heart'] },
    { k: 'team', kick: 'People', h: 'Faces you will meet', items: co.ppl },
    { k: 'process', kick: 'First month', h: 'Your first thirty days', items: ['Week 1|Meet, read, shadow', 'Week 2|First small project', 'Week 3|Own a piece of work', 'Week 4|Check-in with your lead'] },
    { k: 'timeline', kick: 'First week', h: 'Your first week', n: '1', items: ['Monday|Welcome|Tour and lunch', 'Tuesday|Tools|Accounts set up', 'Wednesday|Shadow|Sit with your team', 'Friday|Retro|What surprised you?'] },
    { k: 'table', kick: 'Tools', h: 'Tools you will use', cols: ['Tool', 'Used for', 'Owner'], rows: ['Chat|Daily talk|Everyone', 'Docs|Procedures|Operations', 'Tasks|Project work|Team leads', 'Calendar|Meetings|Everyone'] },
    { k: 'quote', kick: 'From the team', h: 'A word of advice', s: 'Ask the question. Everyone here was new once, and nobody minds.', note: person(co, 1) },
    { k: 'end', kick: 'Questions?', h: 'Glad you are here', s: `Your buddy will say hello today. Help is at hello@${co.web}.` },
  ]],
  impact: ['Impact Report Presentation', ['impact report', 'nonprofit', 'charity', 'donor presentation', 'fundraising'], (co) => [
    { k: 'cover', kick: `Impact report · ${Y}`, h: 'What your support made possible', s: `${co.b} — a year of ${co.what.split(' ').slice(0, 3).join(' ').toLowerCase()}.`, note: person(co, 0) },
    { k: 'statement', kick: 'Thank you', h: 'Thank you', s: `Because of you, *more people found a place to belong* this year.` },
    { k: 'stats', kick: 'Reach', h: 'The year in numbers', stats: [{ v: fmt(nm(co, 'r', 1200, 9000)), l: co.unit + ' reached' }, { v: fmt(nm(co, 'v', 120, 900)), l: 'volunteers' }, { v: fmt(nm(co, 'h', 2000, 9000)), l: 'volunteer hours' }] },
    { k: 'donut', kick: 'Your gift', h: 'Where every dollar goes', stats: [{ v: `${nm(co, 'p', 78, 86)}%`, l: 'programmes' }, { v: `${nm(co, 'f', 8, 14)}%`, l: 'fundraising' }, { v: `${nm(co, 'a', 4, 9)}%`, l: 'running costs' }] },
    { k: 'cards', kick: 'Programmes', h: 'What we do', items: feats(co), icons: icons(co) },
    { k: 'gallery', kick: 'Moments', h: 'A year in pictures', s: 'Photos shared with permission by our community.' },
    { k: 'quote', kick: 'Stories', h: 'In their words', s: 'It was the first place in a long time where someone asked how I was doing.', note: 'A programme member' },
    { k: 'chart', kick: 'Growth', h: 'More people every year', vals: [nm(co, 'g1', 30, 40), nm(co, 'g2', 42, 55), nm(co, 'g3', 58, 70), nm(co, 'g4', 72, 90)], cats: ['2024', '2025', '2026', Y], stats: [{ v: `+${nm(co, 'gg', 20, 40)}%`, l: 'people reached this year' }], s: 'Growth came mostly from word of mouth.', note: 'Indexed. Sample data.' },
    { k: 'timeline', kick: 'Next year', h: 'What comes next', n: '1', items: ['Spring|New site|A second space opens', 'Summer|Holiday club|For 200 children', 'Autumn|Training|Volunteer academy', 'Winter|Warm spaces|Open seven days'] },
    { k: 'pricing', kick: 'Give', h: 'Ways to help', items: ['Friend|$10/mo|Funds one weekly session;Thank-you letter', 'Champion|$25/mo|Funds a month of clubs;Impact updates;Event invites', 'Patron|$100/mo|Funds a programme term;Site visit'] },
    { k: 'end', kick: 'Thank you', h: 'Together we go further', s: `Give at ${co.web}` },
  ]],
  sponsor: ['Sponsorship Deck', ['sponsorship deck', 'sponsorship proposal', 'event sponsorship', 'partnership', 'media kit'], (co) => [
    { k: 'cover', kick: `Sponsorship · ${Y} season`, h: `Partner with ${co.b}`, s: `Put your brand in front of ${fmt(nm(co, 'a', 12, 60) * 1000)} engaged ${co.unit}.`, note: person(co, 1) },
    { k: 'statement', kick: 'Why partner', h: 'Why us', s: `Our audience shows up, *stays all day* and remembers who made it possible.` },
    { k: 'stats', kick: 'Audience', h: 'Who comes', stats: [{ v: fmt(nm(co, 'a', 12, 60) * 1000), l: 'guests per season' }, { v: `${nm(co, 'age', 24, 38)}`, l: 'median age' }, { v: `${nm(co, 'loc', 55, 80)}%`, l: 'from the region' }, { v: `${nm(co, 'ret', 40, 65)}%`, l: 'come back each year' }] },
    { k: 'donut', kick: 'Reach', h: 'Beyond the day', stats: [{ v: `${nm(co, 's1', 60, 85)}%`, l: 'follow us on social' }, { v: `${nm(co, 's2', 30, 55)}%`, l: 'open our emails' }, { v: `${nm(co, 's3', 70, 92)}%`, l: 'recall sponsors' }] },
    { k: 'gallery', kick: 'The experience', h: 'What it feels like', s: 'Stages, food, workshops and quiet corners.' },
    { k: 'cards', kick: 'Benefits', h: 'What sponsors get', items: ['Visibility|Logo on stages and tickets', 'Experience|A space to meet guests', 'Content|Photos and video rights', 'Data|A full report after the event'], icons: ['lucide:eye', 'lucide:tent', 'lucide:camera', 'lucide:chart-column'] },
    { k: 'pricing', kick: 'Packages', h: 'Sponsorship levels', items: ['Supporter|$5k|Logo on website;Two passes;Social thank-you', 'Partner|$15k|Stage branding;Activation space;Ten passes;Report', 'Presenting|$40k|Naming rights;Premium space;Full content package'] },
    { k: 'process', kick: 'How it works', h: 'From yes to showtime', items: ['Call|We learn your goals', 'Plan|Activation designed together', 'Build|We handle production', 'Report|Results within two weeks'] },
    { k: 'timeline', kick: 'Season', h: 'Key dates', n: '1', items: ['March|Contracts|Packages confirmed', 'May|Announce|Line-up and partners', 'July|Showtime|Three-day event', 'August|Report|Results shared'] },
    { k: 'quote', kick: 'Partners', h: 'What partners say', s: 'The most useful three days of our marketing year, and the easiest to run.', note: 'A returning partner' },
    { k: 'end', kick: 'Let’s talk', h: 'Join us this season', s: `Contact ${firstName(co.ppl[1]!)} for the full media kit.` },
  ]],
};

const PREFER: Record<string, string[]> = {
  riverbend: ['impact', 'annual'], 'aurora-dance': ['impact', 'sponsor'], northstar: ['sponsor', 'profile'], tallgrass: ['impact', 'pitch'],
  marigold: ['profile', 'sales'], 'velvet-note': ['sponsor', 'profile'], brightpath: ['onboarding', 'marketing'],
};
const ORDER = ['pitch', 'sales', 'marketing', 'qbr', 'launch', 'profile', 'strategy', 'annual', 'casestudy', 'onboarding'];

/** Deck systems: [layout, tier, style words, transition-less theme/style variants]. */
export const SYSTEMS: [string, Tier, string[], [string, string][]][] = [
  ['d6Atelier', 'premium', ['editorial', 'minimal', 'photo'], [['porcelain', 'garamond'], ['champagne', 'cormorant'], ['forest-cream', 'spectral'], ['blush-noir', 'bodoni'], ['sandstone', 'garamond']]],
  ['d6Noir', 'premium', ['dark', 'luxury', 'gold frame'], [['onyx-gold', 'cormorant'], ['navy-brass', 'playfair'], ['deep-teal', 'bodoni'], ['plum-velvet', 'italic'], ['olive-grove', 'cinzel']]],
  ['d6Editorial', 'premium', ['magazine', 'editorial', 'arch'], [['crimson-ink', 'playfair'], ['porcelain', 'dmserif'], ['champagne', 'abril'], ['arctic', 'source'], ['sage-linen', 'vollkorn']]],
  ['d6Ribbon', 'premium', ['flowing', 'ribbon', 'elegant'], [['rose-quartz', 'italic'], ['ultraviolet', 'jakarta'], ['sunset', 'dmserif'], ['arctic', 'sora'], ['sage-linen', 'lora']]],
  ['d6Horizon', 'premium', ['sunrise', 'landscape', 'airy'], [['terracotta', 'fraunces'], ['sunset', 'lora'], ['arctic', 'urbanist'], ['sage-linen', 'spectral'], ['coral-reef', 'dmserif']]],
  ['d6Halo', 'premium', ['glow', 'gradient', 'circle'], [['aurora', 'sora'], ['indigo-night', 'urbanist'], ['ocean-glass', 'jakarta'], ['plum-velvet', 'dmserif'], ['graphite-mint', 'outfit']]],
  ['d6Terra', 'premium', ['organic', 'arch', 'earthy'], [['terracotta', 'lora'], ['sandstone', 'vollkorn'], ['champagne', 'fraunces'], ['sage-linen', 'garamond'], ['cherry-cream', 'dmserif']]],
  ['d6Mosaic', 'premium', ['photo grid', 'collage', 'photo'], [['porcelain', 'jakarta'], ['ivory-emerald', 'source'], ['coral-reef', 'figtree'], ['steel-orange', 'franklin'], ['arctic', 'vietnam']]],
  ['d6Ledger', 'professional', ['corporate', 'colour band', 'business'], [['arctic', 'jakarta'], ['navy-brass', 'source'], ['ivory-emerald', 'figtree'], ['coral-reef', 'montserrat'], ['steel-orange', 'vietnam']]],
  ['d6Sidebar', 'professional', ['sidebar', 'corporate', 'structured'], [['arctic', 'sora'], ['porcelain', 'franklin'], ['sage-linen', 'jakarta'], ['steel-orange', 'grotesk'], ['champagne', 'source']]],
  ['d6Column', 'professional', ['two column', 'monogram', 'clean'], [['ivory-emerald', 'lora'], ['coral-reef', 'urbanist'], ['arctic', 'figtree'], ['terracotta', 'jakarta'], ['forest-cream', 'source']]],
  ['d6Blueprint', 'professional', ['technical', 'grid', 'tech'], [['graphite-mint', 'grotesk'], ['arctic', 'mono'], ['indigo-night', 'grotesk'], ['steel-orange', 'mono'], ['ocean-glass', 'grotesk']]],
  ['d6Swiss', 'professional', ['swiss', 'grid', 'typographic'], [['cobalt-swiss', 'franklin'], ['crimson-ink', 'archivo'], ['steel-orange', 'franklin'], ['mono-paper', 'redhat'], ['cobalt-swiss', 'archivo']]],
  ['d6Bento', 'professional', ['bento', 'rounded', 'grid'], [['sage-linen', 'jakarta'], ['champagne', 'outfit'], ['arctic', 'urbanist'], ['rose-quartz', 'figtree'], ['porcelain', 'sora']]],
  ['d6Aurora', 'modern', ['gradient mesh', 'glassmorphism', 'futuristic'], [['aurora', 'urbanist'], ['indigo-night', 'sora'], ['plum-velvet', 'outfit'], ['ocean-glass', 'urbanist'], ['graphite-mint', 'jakarta']]],
  ['d6Brutal', 'modern', ['brutalist', 'neo brutalism', 'bold'], [['mono-paper', 'archivo'], ['cherry-cream', 'condensed'], ['ultraviolet', 'archivo'], ['acid-lime', 'condensed'], ['steel-orange', 'archivo']]],
  ['d6Retro', 'modern', ['retro', 'vintage', 'sunburst', '70s'], [['cherry-cream', 'abril'], ['terracotta', 'abril'], ['sunset', 'abril'], ['sandstone', 'abril'], ['blush-noir', 'abril']]],
  ['d6Pulse', 'modern', ['y2k', 'retro futurist', 'chrome', 'sparkle'], [['ultraviolet', 'outfit'], ['rose-quartz', 'urbanist'], ['aurora', 'outfit'], ['coral-reef', 'redhat'], ['acid-lime', 'outfit']]],
];

export function buildDecks(): Entry[] {
  const out: Entry[] = [];
  const used = new Map<string, number>();
  const N = SYSTEMS.length * 5;
  for (let i = 0; i < N; i++) {
    const co = COS[i % COS.length]!;
    const round = Math.floor(i / COS.length);
    const pref = PREFER[co.slug];
    const type = pref ? pref[round % pref.length]! : ORDER[(i + round * 3) % ORDER.length]!;
    const key = `${co.slug}-${type}`;
    if (used.has(key)) continue;
    used.set(key, 1);
    const [sysName, tier, words, variants] = SYSTEMS[i % SYSTEMS.length]!;
    const [thm, st] = variants[Math.floor(i / SYSTEMS.length) % variants.length]!;
    const anim = [0, 2, 4, 7].includes((i + Math.floor(i / SYSTEMS.length)) % 9);
    const [tt, words2, gen] = T[type]!;
    const slides = gen({ ...co });
    out.push(entry('presentation', `pr6c-${type}-${co.slug}`, sysName, `${co.b} ${tt}`, co.topics, [...words2, ...words, co.ind.toLowerCase()],
      { brand: co.b, web: co.web, email: `hello@${co.web}`, phone: `+1 555 01${String(10 + (i % 89)).padStart(2, '0')}`, date: `${['March', 'April', 'June', 'September', 'October'][i % 5]} ${Y}`, slides: slides as unknown as Slide[], labels: { photo: co.photo } },
      { th: thm, st, tier, anim, style: [] }));
  }
  return out;
}
export const W6C_DECKS: Entry[] = buildDecks();
