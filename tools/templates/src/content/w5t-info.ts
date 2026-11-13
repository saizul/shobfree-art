/** W5-T content: infographics (1080 × 2700). Figures are illustrative sample data; all brands fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_IG } from './w5t-tags.ts';

const ig = mk('infographic', F_IG, 'infographic');

export const W5T_INFO: Entry[] = [
  // ---------- waffle ----------
  ig('ig5t-waffle-remote', 't5IgWaffle', 'sky', 'jakarta-jakarta', 'Remote Work Waffle Chart Infographic', ['business'], ['remote work', 'survey results', 'waffle chart', 'percentage', 'workplace', 'statistics'], {
    kicker: 'Workplace survey 2027', head: 'How our team works now', sub: 'We asked 400 people at Northgate Labs where and how they get their best work done.',
    labels: { pct: '64', pctText: 'of the team now works from home at least two days a week.' },
    stats: [{ v: '81%', l: 'Feel more focused at home' }, { v: '57%', l: 'Miss casual office chats' }, { v: '72%', l: 'Want a flexible schedule' }, { v: '38%', l: 'Use a shared hot desk' }],
    note: 'Sample data for this template. Replace it with your own survey results.', brand: 'Northgate Labs', web: 'northgatelabs.example',
  }),
  ig('ig5t-waffle-water', 't5IgWaffle', 'ocean', 'poppins-dmsans', 'Water Use Waffle Infographic', ['nature', 'science'], ['water saving', 'environment', 'household water', 'eco', 'sustainability', 'waffle chart'], {
    kicker: 'Every drop counts', head: 'Where home water really goes', sub: 'A typical day in a four-person household, shown in 100 squares.',
    labels: { pct: '27', pctText: 'of indoor water is used by toilets: the single biggest use in most homes.', hs: 'band' },
    stats: [{ v: '22%', l: 'Showers and baths' }, { v: '19%', l: 'Taps and sinks' }, { v: '17%', l: 'Washing machine' }, { v: '12%', l: 'Hidden leaks' }],
    note: 'Illustrative figures for a template. Check local water-utility data before publishing.', brand: 'Clearbrook Water Trust', web: 'clearbrook.example',
  }),
  // ---------- cycle ----------
  ig('ig5t-cycle-design', 't5IgCycle', 'lavender', 'grotesk-plex', 'Design Thinking Cycle Infographic', ['business', 'technology'], ['design thinking', 'process', 'cycle diagram', 'ux design', 'innovation', 'workshop'], {
    kicker: 'Process guide', head: 'The design thinking loop', sub: 'Five stages you can repeat as often as you need. Every turn makes the idea sharper.',
    items: ['Empathise|Talk to real people and watch how they work today.|ear', 'Define|Write the problem in one clear sentence.|target', 'Ideate|Sketch many ideas fast. No idea is too wild.|lightbulb', 'Prototype|Build something rough you can put in hands.|pen-tool', 'Test|Learn what works, then go round again.|flask-conical'],
    labels: { center: 'Repeat & refine', centerSub: 'Most teams loop three to five times.' }, brand: 'Studio Fernhill', web: 'fernhill.example',
  }),
  // ---------- road ----------
  ig('ig5t-road-startup', 't5IgRoad', 'paper', 'montserrat-opensans', 'Startup Roadmap Road Infographic', ['business'], ['startup', 'roadmap', 'business plan', 'milestones', 'entrepreneur', 'journey'], {
    kicker: 'From idea to launch', head: 'Your first-year startup road', sub: 'Six milestones that most small founders pass on the way to their first customers.',
    items: ['Spot a problem|Collect ten real stories from people who have it.', 'Test the idea|Pre-sell or run a simple landing page.', 'Build the basics|Make the smallest version that solves it.', 'First customers|Onboard them by hand and listen closely.', 'Find your price|Try two price points and compare.', 'Grow steadily|Pick one channel and do it well.'],
    labels: { finish: 'Launch day' }, brand: 'Harbor Founders Club', web: 'harborfounders.example',
  }),
  // ---------- picto ----------
  ig('ig5t-picto-reading', 't5IgPicto', 'terracotta', 'dmserif-dmsans', 'Reading Habits Pictogram Infographic', ['education', 'lifestyle'], ['reading', 'books', 'library', 'statistics', 'pictogram', 'survey'], {
    kicker: 'Library survey', head: 'How Riverton reads', sub: 'What 1,200 library members told us about their reading life this year.',
    items: ['8|read before bed most nights', '6|borrowed an e-book at least once', '4|joined a book club or reading group', '7|discovered a new author through staff picks', '3|read mostly non-fiction'],
    note: 'Sample survey data for this template.', brand: 'Riverton Public Library', web: 'rivertonlibrary.example',
  }),
  // ---------- rank ----------
  ig('ig5t-rank-skills', 't5IgRank', 'midnight', 'grotesk-plex', 'Top Skills Ranking Infographic', ['technology', 'business'], ['skills', 'careers', 'ranking', 'job market', 'bar chart', 'top 8'], {
    kicker: 'Hiring report', head: 'Skills employers ask for most', sub: 'Share of 2,000 sample job ads that mention each skill.',
    items: ['Clear communication|68|%', 'Data literacy|54|%', 'Problem solving|51|%', 'Project management|43|%', 'Cloud basics|37|%', 'Design tools|29|%', 'A second language|21|%', 'Public speaking|18|%'],
    quote: 'Soft skills appear in more ads than any single software tool.', brand: 'Brightpath Careers', web: 'brightpath.example',
  }),
  // ---------- myth ----------
  ig('ig5t-myth-sleep', 't5IgMyth', 'royal', 'poppins-dmsans', 'Sleep Myths and Facts Infographic', ['health'], ['sleep', 'myth vs fact', 'wellness', 'health tips', 'rest', 'bedtime'], {
    kicker: 'Rest well', head: 'Five sleep myths, busted', sub: 'What science says about the habits we swear by.',
    items: ['You can catch up on all lost sleep at the weekend.|A lie-in helps a little, but a steady schedule matters more.', 'Older adults need much less sleep.|Most adults still need seven to nine hours a night.', 'A drink before bed helps you sleep better.|It may help you drift off but breaks up deeper sleep later.', 'Snoring is always harmless.|Loud, regular snoring is worth mentioning to a doctor.', 'Screens are fine if the brightness is low.|Late scrolling still keeps the brain alert; stop an hour before.'],
    brand: 'Calm Harbor Clinic', web: 'calmharbor.example',
  }),
  // ---------- hub ----------
  ig('ig5t-hub-coffee', 't5IgHub', 'coral', 'dmserif-dmsans', 'Perfect Coffee Hub Infographic', ['food'], ['coffee', 'barista', 'brewing guide', 'cafe', 'how to', 'coffee tips'], {
    kicker: 'Barista basics', head: 'Six secrets of a great cup', sub: 'Small details that make the biggest difference at home.',
    items: ['Fresh beans|Use beans within a month of roasting.|coffee', 'Grind to order|Grind just before brewing for full aroma.|cog', 'Right ratio|About 1 g of coffee to 16 g of water.|scale', 'Water heat|Just off the boil, around 93 °C.|thermometer', 'Clean kit|Rinse your gear after every brew.|droplets', 'Take notes|Change one thing at a time and taste.|notebook-pen'],
    note: 'Tip: warm your cup with hot water first so the coffee stays hot for longer.', labels: { photos: 'coffee' }, brand: 'Copper Kettle Coffee', web: 'copperkettle.example',
  }),
  // ---------- do / don't ----------
  ig('ig5t-dodont-email', 't5IgDoDont', 'slate', 'jakarta-jakarta', 'Email Etiquette Do and Don\'t Infographic', ['business'], ['email etiquette', 'dos and donts', 'office tips', 'communication', 'work email', 'professional'], {
    kicker: 'Office tips', head: 'Email etiquette at work', sub: 'Quick rules that keep every inbox friendly and clear.',
    items: ['Write a clear subject line|Leave the subject blank', 'Keep it short and scannable|Send a wall of text', 'Say what you need and by when|Hide the request at the end', 'Reply all only when needed|Copy the whole company', 'Read it once before sending|Write while you are angry', 'Sign off with your name|Use five different fonts'],
    labels: { icon: 'mail' }, brand: 'Lakeview Office Co.', web: 'lakeviewoffice.example',
  }),
  // ---------- decision ----------
  ig('ig5t-decision-adopt', 't5IgDecision', 'mint', 'fredoka-nunito', 'Should You Adopt a Dog Decision Infographic', ['lifestyle'], ['pet adoption', 'decision tree', 'flowchart', 'dogs', 'animal shelter', 'quiz'], {
    kicker: 'Before you adopt', head: 'Are you ready for a dog?', sub: 'Answer honestly and follow the arrows.',
    items: ['Do you have time for two walks a day?|Consider a cat or a smaller pet that needs less outdoor time.', 'Is your home pet friendly?|Check with your landlord or building first.', 'Can you budget for food and the vet?|Start a small pet savings pot for a few months.', 'Is everyone at home on board?|Talk it through together and visit the shelter as a family.'],
    labels: { final: 'You are ready to adopt!', finalSub: 'Visit Bayport Animal Rescue to meet your new friend.' }, brand: 'Bayport Animal Rescue', web: 'bayportrescue.example',
  }),
  // ---------- butterfly ----------
  ig('ig5t-fly-screen', 't5IgButterfly', 'dusk', 'montserrat-opensans', 'Weekday vs Weekend Screen Time Infographic', ['technology', 'lifestyle'], ['screen time', 'comparison', 'butterfly chart', 'digital wellbeing', 'habits', 'data'], {
    kicker: 'Digital habits', head: 'Screen time: weekday vs weekend', sub: 'Average minutes per day in a sample of 500 adults.',
    items: ['Social media|95|140', 'Video|70|165', 'Work apps|180|25', 'Messaging|60|75', 'News|35|40', 'Games|25|70', 'Music|45|60'],
    labels: { a: 'Weekday', b: 'Weekend', sumTitle: 'Weekends win on fun' }, note: 'Sample data. Work apps drop sharply at the weekend while video more than doubles.', brand: 'Unplugged Weekly', web: 'unplugged.example',
  }),
];
