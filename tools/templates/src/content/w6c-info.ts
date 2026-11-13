/** W6-C infographics (1080 × 2700): statistics, processes, comparisons, timelines, guides — fictional sources, sample data. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { entry, type Tier } from './w6c-tags.ts';

const TIER: Record<string, Tier> = {
  i6StatHero: 'premium', i6Anatomy: 'premium', i6Iceberg: 'premium', i6Rings: 'premium',
  i6Zigzag: 'professional', i6Spine: 'professional', i6Pyramid: 'professional', i6Funnel: 'professional',
  i6Versus: 'modern', i6Bento: 'modern', i6Tips: 'modern', i6Story: 'modern',
};
const STYLE: Record<string, string[]> = {
  i6StatHero: ['statistics', 'data', 'survey results'], i6Anatomy: ['diagram', 'callouts', 'explainer'], i6Iceberg: ['iceberg', 'illustrated', 'metaphor'],
  i6Rings: ['percentages', 'survey', 'rings'], i6Zigzag: ['process', 'steps', 'how to'], i6Spine: ['timeline', 'history', 'milestones'],
  i6Pyramid: ['pyramid', 'hierarchy', 'levels'], i6Funnel: ['funnel', 'conversion', 'stages'], i6Versus: ['comparison', 'versus', 'pros and cons'],
  i6Bento: ['dashboard', 'kpi', 'bento'], i6Tips: ['tips', 'list', 'checklist'], i6Story: ['data story', 'line chart', 'trends'],
};
const out: Entry[] = [];
const ids = new Set<string>();
function E(layout: string, slug: string, title: string, thm: string, st: string, topics: string[], extra: string[], copy: Copy) {
  const id = `ig6c-${slug}`;
  if (ids.has(id)) throw new Error(id);
  ids.add(id);
  out.push(entry('infographic', id, layout, title, topics, [...extra, ...STYLE[layout]!], { note: 'Sample data for this template.', ...copy }, { th: thm, st, tier: TIER[layout]! }));
}
const lb = (o: Record<string, string>) => ({ labels: o });

/* ---- StatHero ---- */
E('i6StatHero', 'remote-work', 'Remote Work Survey Infographic', 'porcelain', 'garamond', ['business'], ['remote work', 'workplace', 'hr'], {
  kicker: 'Workplace survey 2027', head: 'How our team really works', sub: 'We asked 420 people at Northvale how, where and when they do their best work.', brand: 'Northvale Analytics', web: 'northvale.example',
  stats: [{ v: '64%', l: 'work from home at least two days a week' }, { v: '3.2', l: 'office days chosen on average' }, { v: '81%', l: 'feel more focused at home' }, { v: '57%', l: 'miss casual chats' }],
  icons: ['lucide:house', 'lucide:building', 'lucide:coffee'], items: ['Quiet focus time||78', 'Flexible hours||72', 'Shorter commute||69', 'Team rituals||44', 'Hot desks||31'],
  quote: 'People want choice, not a rule: two anchor days and quiet time the rest of the week.', ...lb({ barsTitle: 'What people value most' }),
});
E('i6StatHero', 'household-water', 'Household Water Use Infographic', 'ocean-glass', 'jakarta', ['nature'], ['water saving', 'environment', 'household'], {
  kicker: 'Every drop counts', head: 'Where home water really goes', sub: 'A typical day in a four-person household in Lakeview.', brand: 'Clearwater Co.', web: 'clearwater.example',
  stats: [{ v: '27%', l: 'of indoor water is used by toilets — the biggest single use' }, { v: '540 L', l: 'used per home, per day' }, { v: '1 in 3', l: 'homes has a hidden leak' }, { v: '−20%', l: 'possible with simple fixes' }],
  icons: ['lucide:droplet', 'lucide:wrench', 'lucide:leaf'], items: ['Toilets||27', 'Showers and baths||22', 'Taps and sinks||19', 'Washing machine||17', 'Leaks||12'],
  quote: 'Fix leaks first: a dripping tap wastes more than a daily shower.', ...lb({ barsTitle: 'Share of daily use', hs: 'band' }),
});
E('i6StatHero', 'student-wellbeing', 'Student Wellbeing Infographic', 'ultraviolet', 'outfit', ['education', 'health'], ['students', 'school survey', 'wellbeing'], {
  kicker: 'Student voice survey', head: 'What students told us', sub: 'Results from 860 pupils aged 11 to 16 at Riverside Academy.', brand: 'Riverside Academy', web: 'riverside.example',
  stats: [{ v: '83%', l: 'say they feel safe and welcome at school every day' }, { v: '7.4 h', l: 'average sleep on school nights' }, { v: '62%', l: 'want more outdoor lessons' }, { v: '49%', l: 'read for fun each week' }],
  icons: ['lucide:shield-check', 'lucide:moon', 'lucide:trees'], items: ['Group projects||74', 'Outdoor lessons||62', 'Clubs after school||55', 'Quiet study rooms||48', 'Sports||35'],
  quote: 'Next year: two outdoor lessons a week and a quiet room open at lunch.',
});
E('i6StatHero', 'energy-mix', 'Clean Energy Mix Infographic', 'graphite-mint', 'grotesk', ['nature', 'science'], ['renewable energy', 'solar', 'electricity'], {
  kicker: 'Energy report', head: 'How clean is our power?', sub: 'Where the electricity in Pine Ridge came from this year.', brand: 'Tallgrass Energy', web: 'tallgrass.example',
  stats: [{ v: '58%', l: 'of our power came from renewable sources this year' }, { v: '+14%', l: 'more solar than last year' }, { v: '2,400', l: 'homes now own a share' }, { v: '−31%', l: 'carbon per household' }],
  icons: ['lucide:sun', 'lucide:wind', 'lucide:zap'], items: ['Rooftop and field solar||27', 'Wind||19', 'Hydro||12', 'Gas||34', 'Other||8'],
  quote: 'Two more community solar fields go live next spring.', ...lb({ barsTitle: 'Sources of electricity' }),
});
E('i6StatHero', 'coffee-habits', 'Coffee Habits Infographic', 'champagne', 'dmserif', ['food', 'lifestyle'], ['coffee', 'consumer survey', 'cafe'], {
  kicker: 'Reader survey', head: 'The way we drink coffee now', sub: 'What 1,200 readers told us about their daily cup.', brand: 'Fieldnote Coffee', web: 'fieldnote.example',
  stats: [{ v: '71%', l: 'brew their first cup at home before work' }, { v: '2.6', l: 'cups a day on average' }, { v: '44%', l: 'buy whole beans' }, { v: '38%', l: 'tried a new origin this year' }],
  icons: ['lucide:coffee', 'lucide:package', 'lucide:map'], items: ['Filter||41', 'Espresso||29', 'Cafetière||15', 'Pods||9', 'Cold brew||6'],
  quote: 'Home brewing is here to stay — and people want to know the farm.', ...lb({ barsTitle: 'Favourite brewing method' }),
});
/* ---- Zigzag ---- */
E('i6Zigzag', 'start-a-garden', 'How to Start a Garden Infographic', 'forest-cream', 'lora', ['nature', 'lifestyle'], ['gardening', 'how to', 'beginner guide'], {
  kicker: 'Beginner’s guide', head: 'Start a vegetable garden in six steps', sub: 'From bare soil to your first harvest.', brand: 'Greenhollow Farms', web: 'greenhollow.example',
  items: ['Pick a sunny spot|Six hours of sun a day is ideal', 'Test the soil|A simple kit tells you what to add', 'Start small|Two raised beds are plenty', 'Choose easy crops|Lettuce, beans, radish and herbs', 'Water early|Morning watering, deep and slow', 'Harvest often|Picking makes plants produce more'],
  icons: ['lucide:sun', 'lucide:flask-conical', 'lucide:square', 'lucide:sprout', 'lucide:droplets', 'lucide:carrot'],
});
E('i6Zigzag', 'onboarding-steps', 'Customer Onboarding Steps Infographic', 'arctic', 'sora', ['business', 'technology'], ['onboarding', 'customer journey', 'saas'], {
  kicker: 'Getting started', head: 'Your first week with Quillstack', sub: 'Five steps from sign-up to your first approved document.', brand: 'Quillstack', web: 'quillstack.example',
  items: ['Create your workspace|Invite your team in two minutes', 'Import procedures|Drag in the documents you have', 'Turn steps into checklists|One click per document', 'Set up approvals|Choose who signs off', 'Go live|Track progress on the dashboard'],
  icons: ['lucide:users', 'lucide:upload', 'lucide:list-checks', 'lucide:user-check', 'lucide:rocket'], ...lb({ hs: 'band' }),
});
E('i6Zigzag', 'recipe-bread', 'How to Bake Bread Infographic', 'terracotta', 'fraunces', ['food'], ['bread', 'baking', 'recipe', 'sourdough'], {
  kicker: 'Weekend baking', head: 'Your first loaf of slow bread', sub: 'Flour, water, salt and time — that is all.', brand: 'Hearthstone Bakery', web: 'hearthstone.example',
  items: ['Mix|500 g flour, 350 g water, 10 g salt, starter', 'Rest|One hour, covered', 'Fold|Four sets of folds, 30 minutes apart', 'Shape|Tight ball, into a floured basket', 'Prove overnight|In the fridge, 12 hours', 'Bake|250 °C, lid on 20 min, off 25 min'],
  icons: ['lucide:wheat', 'lucide:timer', 'lucide:hand', 'lucide:circle', 'lucide:moon', 'lucide:flame'],
});
E('i6Zigzag', 'job-application', 'Job Application Process Infographic', 'coral-reef', 'figtree', ['business'], ['hiring', 'recruitment', 'careers', 'job search'], {
  kicker: 'Careers', head: 'How hiring works at Cobalt Studio', sub: 'What to expect from application to first day.', brand: 'Cobalt Studio', web: 'cobaltstudio.example',
  items: ['Apply|A short form and your portfolio', 'Intro call|Thirty minutes with our team', 'Paid task|A small, real project', 'Studio visit|Meet everyone, ask anything', 'Offer|Within a week of your visit'],
  icons: ['lucide:send', 'lucide:phone', 'lucide:pen-tool', 'lucide:coffee', 'lucide:party-popper'], ...lb({ hs: 'center' }),
});
E('i6Zigzag', 'recycling-journey', 'Recycling Journey Infographic', 'sage-linen', 'jakarta', ['nature'], ['recycling', 'waste', 'sustainability'], {
  kicker: 'Where it goes', head: 'The journey of a glass bottle', sub: 'What happens after the recycling bin.', brand: 'Port Ellery Green Streets', web: 'greenstreets.example',
  items: ['Collected|Picked up with your weekly bin', 'Sorted|Separated by colour at the depot', 'Crushed|Turned into small pieces called cullet', 'Melted|Heated to 1,500 °C', 'Made new|Back on the shelf in 30 days'],
  icons: ['lucide:truck', 'lucide:funnel', 'lucide:hammer', 'lucide:flame', 'lucide:recycle'],
});
/* ---- Versus ---- */
E('i6Versus', 'rent-vs-buy', 'Rent vs Buy Comparison Infographic', 'navy-brass', 'montserrat', ['real-estate', 'finance'], ['renting', 'buying a home', 'mortgage'], {
  kicker: 'Home decisions', head: 'Renting or buying?', sub: 'An honest side-by-side for first-time movers.', brand: 'Harbor & Pine Realty', web: 'harborpine.example',
  icons: ['lucide:key', 'lucide:house'], items: ['Upfront cost|One month’s deposit|A deposit of 5–20%', 'Monthly cost|Rent can rise each year|Fixed-rate payments', 'Repairs|The landlord pays|You pay', 'Flexibility|Move with a month’s notice|Selling takes months', 'Long term|No equity built|You own an asset'],
  ...lb({ a: 'Renting', b: 'Buying' }),
});
E('i6Versus', 'ebike-vs-car', 'E-bike vs Car Commute Infographic', 'acid-lime', 'condensed', ['travel', 'technology'], ['commuting', 'e-bike', 'transport'], {
  kicker: 'City commute', head: 'E-bike vs car: the daily trip', sub: 'Ten kilometres across Riverton at rush hour.', brand: 'Pulse Mobility', web: 'pulsemobility.example',
  icons: ['lucide:bike', 'lucide:car'], items: ['Time|24 minutes|31 minutes', 'Cost per month|$49 plan|$380 all in', 'Parking|Free at the door|$12 a day', 'Exercise|Gentle cardio daily|None', 'Emissions|Near zero|2.3 kg per trip'],
  ...lb({ a: 'E-bike', b: 'Car' }),
});
E('i6Versus', 'tea-vs-coffee', 'Tea vs Coffee Infographic', 'blush-noir', 'playfair', ['food', 'health'], ['tea', 'coffee', 'caffeine'], {
  kicker: 'Cup by cup', head: 'Tea or coffee?', sub: 'How the two favourites compare.', brand: 'Wildroot Tea', web: 'wildroot.example',
  icons: ['lucide:leaf', 'lucide:coffee'], items: ['Caffeine|30–50 mg a cup|80–100 mg a cup', 'Flavour|Floral, grassy, smoky|Roasty, fruity, nutty', 'Brew time|2–5 minutes|4 minutes', 'Best for|Slow afternoons|Busy mornings', 'Varieties|Thousands of blends|Hundreds of origins'],
  ...lb({ a: 'Tea', b: 'Coffee' }),
});
E('i6Versus', 'inhouse-vs-agency', 'In-house vs Agency Infographic', 'ultraviolet', 'archivo', ['marketing', 'business'], ['agency', 'marketing team', 'outsourcing'], {
  kicker: 'Marketing teams', head: 'In-house team or agency?', sub: 'What growing companies weigh up.', brand: 'Cobalt Studio', web: 'cobaltstudio.example',
  icons: ['lucide:users', 'lucide:briefcase'], items: ['Cost|Salaries and tools|Monthly retainer', 'Speed to start|Months to hire|Weeks to start', 'Brand knowledge|Deep, every day|Built over time', 'Skills|A few specialists|A whole bench', 'Scale up or down|Hard|Easy'],
  ...lb({ a: 'In-house', b: 'Agency' }),
});
E('i6Versus', 'gym-vs-home', 'Gym vs Home Workout Infographic', 'steel-orange', 'redhat', ['fitness', 'health'], ['workout', 'gym', 'home fitness'], {
  kicker: 'Training choices', head: 'Gym or home workouts?', sub: 'Both work — pick what you will keep doing.', brand: 'Ember Fitness Club', web: 'emberfit.example',
  icons: ['lucide:dumbbell', 'lucide:house'], items: ['Equipment|Everything you need|A mat and two bands', 'Coaching|Coaches on the floor|Videos and apps', 'Motivation|Group energy|Self-driven', 'Cost|Monthly membership|Almost free', 'Time|Travel included|Start in a minute'],
  ...lb({ a: 'Gym', b: 'Home' }),
});
/* ---- Anatomy ---- */
E('i6Anatomy', 'perfect-cup', 'Anatomy of a Perfect Cup Infographic', 'onyx-gold', 'cormorant', ['food'], ['coffee', 'barista', 'brewing guide'], {
  kicker: 'Barista notes', head: 'Anatomy of a perfect cup', sub: 'Six things that make or break your coffee.', brand: 'Fieldnote Coffee', web: 'fieldnote.example',
  items: ['Fresh beans|Roasted within four weeks', 'The grind|Medium-fine for filter', 'Water|Filtered, just off the boil', 'Ratio|60 g of coffee per litre', 'Time|Three to four minutes', 'The cup|Warm it first'],
  icons: ['lucide:bean', 'lucide:settings', 'lucide:droplet', 'lucide:scale', 'lucide:timer', 'lucide:coffee'], ...lb({ photo: 'coffee' }),
});
E('i6Anatomy', 'healthy-plate', 'Healthy Plate Infographic', 'sage-linen', 'lora', ['health', 'food'], ['nutrition', 'healthy eating', 'diet'], {
  kicker: 'Everyday eating', head: 'What goes on a balanced plate', sub: 'A simple guide for most adults. General information only.', brand: 'Kestrel Health', web: 'kestrelhealth.example',
  items: ['Vegetables|Half the plate, mixed colours', 'Whole grains|A quarter: rice, oats, bread', 'Protein|A quarter: beans, fish, eggs', 'Healthy fats|Olive oil, nuts, seeds', 'Fruit|Two to three pieces a day', 'Water|The best drink with meals'],
  icons: ['lucide:salad', 'lucide:wheat', 'lucide:egg', 'lucide:nut', 'lucide:apple', 'lucide:glass-water'], ...lb({ photo: 'food' }),
});
E('i6Anatomy', 'workspace-setup', 'Healthy Workspace Setup Infographic', 'arctic', 'jakarta', ['health', 'business'], ['ergonomics', 'home office', 'desk setup'], {
  kicker: 'Desk ergonomics', head: 'Set up a desk your body will thank you for', sub: 'Small changes that stop aches before they start.', brand: 'Copperline Interiors', web: 'copperline.example',
  items: ['Screen height|Top of the screen at eye level', 'Arm’s length|Screen one arm away', 'Elbows|Bent at about 90°', 'Chair|Feet flat, back supported', 'Light|Window to the side, not behind', 'Breaks|Stand up every 45 minutes'],
  icons: ['lucide:monitor', 'lucide:ruler', 'lucide:hand', 'lucide:armchair', 'lucide:lamp', 'lucide:timer'], ...lb({ photo: 'workspace' }),
});
E('i6Anatomy', 'house-plant', 'Houseplant Care Infographic', 'forest-cream', 'garamond', ['nature', 'lifestyle'], ['plants', 'houseplants', 'plant care'], {
  kicker: 'Plant care', head: 'Keep your houseplants happy', sub: 'Six signs, six simple fixes.', brand: 'Verdance Labs', web: 'verdance.example',
  items: ['Yellow leaves|Usually too much water', 'Brown tips|Dry air: group plants together', 'Leggy stems|Needs more light', 'Drooping|Check if the soil is dry', 'Pale colour|Feed monthly in spring', 'Roots showing|Time for a bigger pot'],
  icons: ['lucide:leaf', 'lucide:wind', 'lucide:sun', 'lucide:droplets', 'lucide:sprout', 'lucide:flower-2'], ...lb({ photo: 'plants' }),
});
E('i6Anatomy', 'travel-packing', 'Carry-on Packing Infographic', 'ocean-glass', 'urbanist', ['travel'], ['packing', 'carry on', 'travel tips'], {
  kicker: 'Travel light', head: 'The one-bag packing list', sub: 'Everything for a week, nothing you will not use.', brand: 'Tidewater Travel', web: 'tidewater.example',
  items: ['Clothes|Five tops, two bottoms, layers', 'Shoes|Wear the heavy pair', 'Toiletries|Solid bars skip the liquids rule', 'Tech|One charger, one adapter', 'Documents|Copies in the cloud too', 'Snacks|For the delays that happen'],
  icons: ['lucide:shirt', 'lucide:footprints', 'lucide:soap-dispenser-droplet', 'lucide:plug', 'lucide:file-text', 'lucide:sandwich'], ...lb({ photo: 'travel' }),
});
/* ---- Spine ---- */
E('i6Spine', 'company-history', 'Company History Timeline Infographic', 'ivory-emerald', 'source', ['business'], ['company history', 'milestones', 'about us'], {
  kicker: 'Our story', head: 'Fifteen years of Lumen & Oak', sub: 'From one bench in a garage to a workshop of forty makers.', brand: 'Lumen & Oak', web: 'lumenoak.example',
  items: ['2012|One bench|First chair sold to a neighbour', '2015|First workshop|Eight makers, one van', '2018|Timber promise|Only managed forests', '2021|Repairs for life|Free refinishing for every piece', '2024|Studio two|Opened in Port Ellery', '2027|Forty makers|And still building to order'],
  icons: ['lucide:hammer', 'lucide:warehouse', 'lucide:trees', 'lucide:wrench', 'lucide:store', 'lucide:users'],
});
E('i6Spine', 'product-roadmap', 'Product Roadmap Timeline Infographic', 'aurora', 'sora', ['technology', 'business'], ['roadmap', 'product plan', 'software'], {
  kicker: 'Roadmap 2027', head: 'Where Orbitly is heading', sub: 'What we plan to ship, quarter by quarter. Dates may move.', brand: 'Orbitly', web: 'orbitly.example',
  items: ['Q1|Chat sync 2.0|Decisions become tasks automatically', 'Q2|Client portal|Share timelines safely', 'Q3|Risk radar|Slips flagged two weeks early', 'Q4|Mobile app|Everything in your pocket', '2028|Open API|Build on Orbitly'],
  icons: ['lucide:message-square', 'lucide:share-2', 'lucide:radar', 'lucide:smartphone', 'lucide:code'], ...lb({ hs: 'plain' }),
});
E('i6Spine', 'history-of-tea', 'History of Tea Timeline Infographic', 'champagne', 'cinzel', ['food', 'retro'], ['tea history', 'timeline', 'culture'], {
  kicker: 'A short history', head: 'Tea through the ages', sub: 'How one leaf travelled the world. A simplified overview.', brand: 'Wildroot Tea', web: 'wildroot.example',
  items: ['Ancient times|First cups|Leaves steeped in hot water', 'Middle ages|Tea houses|Rituals and ceremonies grow', '1600s|Trade routes|Tea reaches new continents', '1800s|Gardens|Large estates are planted', '1900s|The tea bag|Convenience changes the cup', 'Today|Whole leaf again|Small farms and fine blends'],
  icons: ['lucide:leaf', 'lucide:house', 'lucide:ship', 'lucide:trees', 'lucide:package', 'lucide:sparkles'],
});
E('i6Spine', 'wedding-timeline', 'Wedding Planning Timeline Infographic', 'rose-quartz', 'italic', ['love', 'celebration'], ['wedding planning', 'checklist', 'countdown'], {
  kicker: 'Planning countdown', head: 'Your wedding planning timeline', sub: 'What to book, and when.', brand: 'Marigold Weddings', web: 'marigoldweddings.example',
  items: ['12 months|Venue and date|Book the big things first', '9 months|Photographer|And caterer, band or DJ', '6 months|Invitations|Save-the-dates go out', '3 months|Final details|Menu, flowers, outfits', '1 month|Seating plan|Confirm every supplier', '1 week|Breathe|Hand the day to your planner'],
  icons: ['lucide:calendar', 'lucide:camera', 'lucide:mail', 'lucide:flower-2', 'lucide:list-checks', 'lucide:heart'],
});
E('i6Spine', 'space-missions', 'Space Exploration Timeline Infographic', 'indigo-night', 'grotesk', ['science', 'education'], ['space', 'astronomy', 'history of science'], {
  kicker: 'Science class', head: 'Milestones in space exploration', sub: 'Key moments, simplified for students.', brand: 'Lakeview High School', web: 'lakeviewhigh.example',
  items: ['1957|First satellite|A small sphere circles Earth', '1961|First human in orbit|A single trip around the planet', '1969|Moon landing|Footprints in lunar dust', '1990|Space telescope|Sharper views of deep space', '2000|Space station crew|People live in orbit', 'Today|Robots on Mars|Rovers search for water'],
  icons: ['lucide:satellite', 'lucide:rocket', 'lucide:moon', 'lucide:telescope', 'lucide:orbit', 'lucide:bot'],
});
/* ---- Bento ---- */
E('i6Bento', 'saas-metrics', 'SaaS Metrics Dashboard Infographic', 'graphite-mint', 'grotesk', ['technology', 'business'], ['metrics', 'saas', 'startup', 'kpi'], {
  kicker: 'Monthly snapshot', head: 'Northvale in numbers', sub: 'Our key numbers for June, shared openly.', brand: 'Northvale Analytics', web: 'northvale.example',
  stats: [{ v: '$412k', l: 'monthly recurring revenue' }, { v: '1,840', l: 'paying teams' }, { v: '94%', l: 'net revenue retention' }, { v: '4 h', l: 'median support reply' }, { v: '61', l: 'net promoter score' }],
  icons: ['lucide:headphones', 'lucide:heart'], items: ['Jan||210', 'Feb||236', 'Mar||268', 'Apr||301', 'May||355', 'Jun||412'],
  quote: 'Growth came from customers inviting their own clients.', author: 'Mira Okafor, CEO', ...lb({ barsTitle: 'Revenue by month ($k)' }),
});
E('i6Bento', 'fitness-year', 'Fitness Year in Review Infographic', 'acid-lime', 'outfit', ['fitness'], ['year in review', 'workout stats', 'gym'], {
  kicker: 'Your year at Ember', head: 'A year of getting stronger', sub: 'Club-wide numbers from every class this year.', brand: 'Ember Fitness Club', web: 'emberfit.example',
  stats: [{ v: '48k', l: 'classes attended' }, { v: '1.2M kg', l: 'lifted in total' }, { v: '72%', l: 'members hit a personal best' }, { v: '6', l: 'new coaches' }, { v: '312', l: 'beginners graduated' }],
  icons: ['lucide:users', 'lucide:trophy'], items: ['Jan||5.2', 'Mar||3.9', 'May||4.1', 'Jul||3.4', 'Sep||4.4', 'Nov||4.8', 'Dec||3.1'],
  quote: 'The best workout is the one you come back for.', author: 'Maya Torres, head coach', ...lb({ barsTitle: 'Classes per month (k)' }),
});
E('i6Bento', 'charity-impact', 'Charity Impact Dashboard Infographic', 'sunset', 'jakarta', ['nonprofit'], ['impact', 'donations', 'charity', 'annual report'], {
  kicker: 'Impact at a glance', head: 'What your gifts did this year', sub: 'Every number is a person, a meal or a morning.', brand: 'Riverbend Library Fund', web: 'riverbendfund.example',
  stats: [{ v: '48,200', l: 'books loaned' }, { v: '3,900', l: 'children in reading clubs' }, { v: '84%', l: 'of every dollar spent on programmes' }, { v: '640', l: 'volunteers' }, { v: '5', l: 'villages on the book bus route' }],
  icons: ['lucide:hand-heart', 'lucide:truck'], items: ['Q1||9', 'Q2||12', 'Q3||14', 'Q4||13'],
  quote: 'My daughter now reads to me at bedtime.', author: 'A parent in Riverton', ...lb({ barsTitle: 'Books loaned by quarter (k)' }),
});
E('i6Bento', 'shop-stats', 'Online Shop Stats Infographic', 'rose-quartz', 'urbanist', ['ecommerce', 'beauty'], ['online store', 'sales', 'e-commerce stats'], {
  kicker: 'Store report', head: 'Our online shop this season', sub: 'Spring sales, by the numbers.', brand: 'Solace Skin', web: 'solaceskin.example',
  stats: [{ v: '12.4k', l: 'orders this season' }, { v: '$38', l: 'average order' }, { v: '46%', l: 'chose refill pouches' }, { v: '2.1 days', l: 'average delivery' }, { v: '4.8', l: 'average review score' }],
  icons: ['lucide:truck', 'lucide:star'], items: ['Mar||3.1', 'Apr||3.9', 'May||5.4'],
  quote: 'Refills outsold new bottles for the first time.', author: 'Leon Hart, e-commerce', ...lb({ barsTitle: 'Orders by month (k)' }),
});
E('i6Bento', 'city-transport', 'City Transport Stats Infographic', 'cobalt-swiss', 'franklin', ['travel', 'politics'], ['public transport', 'city', 'mobility'], {
  kicker: 'Mobility snapshot', head: 'How Riverton gets around', sub: 'Trips in the city centre on a typical weekday.', brand: 'Riverton Planning Forum', web: 'rivertonforum.example',
  stats: [{ v: '41%', l: 'of trips by bus or tram' }, { v: '22%', l: 'on foot' }, { v: '58%', l: 'of trips under 5 km' }, { v: '18 min', l: 'average journey' }, { v: '+30%', l: 'cycling since last year' }],
  icons: ['lucide:footprints', 'lucide:bike'], items: ['Mon||84', 'Tue||91', 'Wed||95', 'Thu||93', 'Fri||88', 'Sat||52', 'Sun||37'],
  quote: 'Most journeys are short enough to walk or cycle.', author: 'Mobility working group', ...lb({ barsTitle: 'Tram trips by day (k)' }),
});
/* ---- Pyramid ---- */
E('i6Pyramid', 'needs-at-work', 'Needs at Work Pyramid Infographic', 'champagne', 'spectral', ['business', 'motivation'], ['employee engagement', 'pyramid', 'workplace'], {
  kicker: 'People & culture', head: 'What people need at work', sub: 'Each level rests on the one below it.', brand: 'Summit Advisory', web: 'summitadvisory.example',
  items: ['Purpose|Work that matters to someone', 'Growth|Learning and a path forward', 'Recognition|Effort is seen and thanked', 'Belonging|A team that has your back', 'Basics|Fair pay, safe place, clear role'],
  icons: ['lucide:star', 'lucide:trending-up', 'lucide:award', 'lucide:users', 'lucide:shield'], quote: 'Fix the base first: no ping-pong table makes up for unclear roles.',
});
E('i6Pyramid', 'content-pyramid', 'Content Marketing Pyramid Infographic', 'coral-reef', 'montserrat', ['marketing'], ['content strategy', 'social media', 'marketing plan'], {
  kicker: 'Content strategy', head: 'The content pyramid', sub: 'One big idea becomes a month of posts.', brand: 'Cobalt Studio', web: 'cobaltstudio.example',
  items: ['Pillar piece|One long guide or video a month', 'Articles|Four shorter posts from it', 'Newsletters|Weekly highlights', 'Social posts|Daily quotes, clips and tips', 'Comments|Conversations every day'],
  icons: ['lucide:book-open', 'lucide:file-text', 'lucide:mail', 'lucide:share-2', 'lucide:message-circle'], quote: 'Create once, publish everywhere — in the right size for each place.',
});
E('i6Pyramid', 'food-pyramid', 'Balanced Diet Pyramid Infographic', 'sage-linen', 'fraunces', ['health', 'food'], ['nutrition', 'food pyramid', 'healthy eating'], {
  kicker: 'Healthy eating', head: 'A balanced week of food', sub: 'More from the bottom, less from the top. General information only.', brand: 'Greenhollow Farms', web: 'greenhollow.example',
  items: ['Treats|Now and then', 'Dairy and alternatives|Two to three a day', 'Protein|Beans, fish, eggs, meat', 'Grains|Whole grains with most meals', 'Vegetables and fruit|The biggest part of every day'],
  icons: ['lucide:cake-slice', 'lucide:milk', 'lucide:fish', 'lucide:wheat', 'lucide:carrot'], quote: 'Eat a rainbow of vegetables, mostly from the season.',
});
E('i6Pyramid', 'savings-pyramid', 'Money Priorities Pyramid Infographic', 'navy-brass', 'source', ['finance'], ['personal finance', 'budgeting', 'savings'], {
  kicker: 'Money basics', head: 'Build your money pyramid', sub: 'Work from the bottom up. General information, not advice.', brand: 'Starwell Money', web: 'starwell.example',
  items: ['Goals|Travel, a home, a sabbatical', 'Long-term saving|Retirement and investments', 'Clear debts|Highest interest first', 'Emergency fund|Three months of costs', 'Budget|Know where your money goes'],
  icons: ['lucide:plane', 'lucide:piggy-bank', 'lucide:credit-card', 'lucide:umbrella', 'lucide:wallet'], quote: 'A small emergency fund makes every other goal less stressful.',
});
E('i6Pyramid', 'learning-pyramid', 'Learning Retention Pyramid Infographic', 'ultraviolet', 'jakarta', ['education'], ['study skills', 'learning', 'teaching'], {
  kicker: 'Study skills', head: 'Ways to learn, from passive to active', sub: 'Active methods usually stick better. A simplified classroom model.', brand: 'Brightpath Academy', web: 'brightpath.example',
  items: ['Listening|Lectures and podcasts', 'Reading|Books and notes', 'Watching|Videos and demos', 'Discussing|Talking it through in groups', 'Teaching others|Explaining makes it stick'],
  icons: ['lucide:ear', 'lucide:book', 'lucide:monitor-play', 'lucide:messages-square', 'lucide:graduation-cap'], quote: 'Try explaining today’s lesson to someone at home.',
});
/* ---- Tips ---- */
E('i6Tips', 'better-sleep', 'Better Sleep Tips Infographic', 'indigo-night', 'urbanist', ['health', 'lifestyle'], ['sleep', 'wellness', 'self care'], {
  kicker: 'Rest well', head: 'Seven habits for better sleep', sub: 'Small changes, better nights. General information only.', brand: 'Kestrel Health', web: 'kestrelhealth.example',
  items: ['Same time every day|Even at weekends', 'Morning light|Ten minutes outside', 'Caffeine before noon|It lingers for hours', 'Cool, dark room|Around 18 °C', 'Screens off|An hour before bed', 'Wind down|Read, stretch, breathe', 'Get up if awake|Return when sleepy'],
  icons: ['lucide:alarm-clock', 'lucide:sun', 'lucide:coffee', 'lucide:thermometer', 'lucide:smartphone', 'lucide:book-open', 'lucide:bed'],
});
E('i6Tips', 'save-money', 'Money Saving Tips Infographic', 'cherry-cream', 'abril', ['finance', 'lifestyle'], ['saving money', 'budget tips', 'frugal'], {
  kicker: 'Smart money', head: 'Six ways to save without noticing', sub: 'Set them up once, let them run. General information, not advice.', brand: 'Starwell Money', web: 'starwell.example',
  items: ['Pay yourself first|Move savings on payday', 'Round up|Spare change into a pot', 'Cancel one subscription|Check every quarter', 'Plan meals|Shop with a list', 'Wait 48 hours|Before any big buy', 'Name your goals|Holiday, deposit, cushion'],
  icons: ['lucide:wallet', 'lucide:coins', 'lucide:scissors', 'lucide:shopping-basket', 'lucide:clock', 'lucide:target'],
});
E('i6Tips', 'study-tips', 'Exam Study Tips Infographic', 'mono-paper', 'archivo', ['education'], ['exam tips', 'revision', 'students'], {
  kicker: 'Exam season', head: 'Revise smarter, not longer', sub: 'Tips from our tutors for the weeks before exams.', brand: 'Brightpath Academy', web: 'brightpath.example',
  items: ['Plan the weeks|A topic per day', 'Test yourself|Questions beat re-reading', 'Short sessions|25 minutes, then a break', 'Mix subjects|Switch every hour', 'Teach it|Explain to a friend', 'Sleep|Memory is built at night'],
  icons: ['lucide:calendar', 'lucide:circle-question-mark', 'lucide:timer', 'lucide:shuffle', 'lucide:users', 'lucide:moon'],
});
E('i6Tips', 'social-media-tips', 'Social Media Tips Infographic', 'ultraviolet', 'outfit', ['marketing'], ['social media tips', 'instagram tips', 'small business'], {
  kicker: 'Small business', head: 'Social media that actually works', sub: 'Habits from the brands we work with.', brand: 'Cobalt Studio', web: 'cobaltstudio.example',
  items: ['Show the people|Faces beat products', 'Post less, better|Three good posts a week', 'Reply fast|Within the hour', 'Use video|Short and real', 'Share customers|Repost with thanks', 'Measure monthly|Keep what works'],
  icons: ['lucide:users', 'lucide:calendar-check', 'lucide:message-circle', 'lucide:video', 'lucide:repeat', 'lucide:chart-column'],
});
E('i6Tips', 'eco-home', 'Eco Home Tips Infographic', 'forest-cream', 'vollkorn', ['nature', 'lifestyle'], ['eco friendly', 'sustainable living', 'green home'], {
  kicker: 'Greener home', head: 'Seven easy swaps for a greener home', sub: 'Good for the planet and your bills.', brand: 'Clearwater Co.', web: 'clearwater.example',
  items: ['Filter tap water|Skip bottled water', 'Wash at 30 °C|Clothes come out fine', 'LED bulbs|Use a tenth of the power', 'Line-dry|Sun is free', 'Compost scraps|Feed the garden', 'Refill, don’t rebuy|Soap, cleaner, shampoo', 'Draught-proof|Warmer rooms, lower bills'],
  icons: ['lucide:droplet', 'lucide:shirt', 'lucide:lightbulb', 'lucide:sun', 'lucide:sprout', 'lucide:refresh-cw', 'lucide:house'],
});
/* ---- Iceberg ---- */
E('i6Iceberg', 'success-iceberg', 'Success Iceberg Infographic', 'ocean-glass', 'dmserif', ['motivation', 'business'], ['success', 'motivation', 'hard work'], {
  kicker: 'The hidden part', head: 'What success really looks like', sub: 'People see the result. Below the surface is the work.', brand: 'Summit Advisory', web: 'summitadvisory.example',
  items: ['The launch|A big day, a big post', 'The award|Photos and applause', 'Late nights|Work nobody saw', 'Failed drafts|Dozens before the good one', 'Patience|Months with little to show', 'Learning|Courses, books, mentors', 'Support|Family and friends', 'Habits|Small daily steps'],
  ...lb({ above: 'What people see', below: 'What it took' }),
});
E('i6Iceberg', 'data-iceberg', 'Data Iceberg Infographic', 'arctic', 'grotesk', ['technology', 'business'], ['data', 'analytics', 'dashboard'], {
  kicker: 'Analytics', head: 'The iceberg behind every dashboard', sub: 'One chart sits on a lot of quiet work.', brand: 'Northvale Analytics', web: 'northvale.example',
  items: ['The chart|What the board sees', 'The headline|One number on a slide', 'Data cleaning|Typos, duplicates, gaps', 'Pipelines|Moving data every night', 'Definitions|What counts as a customer', 'Access|Who may see what', 'Testing|Checking every sum', 'Documentation|So others can trust it'],
  ...lb({ above: 'On the dashboard', below: 'Under the surface' }),
});
E('i6Iceberg', 'climate-iceberg', 'Hidden Costs Iceberg Infographic', 'deep-teal', 'source', ['nature', 'business'], ['sustainability', 'supply chain', 'climate'], {
  kicker: 'Supply chains', head: 'The hidden footprint of a T-shirt', sub: 'The label shows the price. The rest is out of sight. Simplified.', brand: 'Fable & Thread', web: 'fablethread.example',
  items: ['The price tag|What you pay at the till', 'The label|Size and fabric', 'Water|Thousands of litres for cotton', 'Dyes|Chemicals in rivers', 'Shipping|Miles across oceans', 'Wages|Who sewed it, for how much', 'Waste|Offcuts and unsold stock', 'End of life|Landfill or a second life'],
  ...lb({ above: 'What you see', below: 'What you don’t' }),
});
E('i6Iceberg', 'wellbeing-iceberg', 'Mental Health Iceberg Infographic', 'blush-noir', 'lora', ['health'], ['mental health', 'wellbeing', 'awareness'], {
  kicker: 'Awareness', head: 'What we see, and what we don’t', sub: 'A gentle reminder to ask how someone is really doing. General information.', brand: 'Kestrel Health', web: 'kestrelhealth.example',
  items: ['A smile|“I’m fine, thanks”', 'Showing up|At work every day', 'Tiredness|Sleep that never helps', 'Worry|Thoughts on repeat', 'Loneliness|Even in a crowd', 'Pressure|To keep it all together', 'Old stories|Things not yet said', 'Hope|Help makes a difference'],
  ...lb({ above: 'On the surface', below: 'Underneath' }),
});
E('i6Iceberg', 'project-iceberg', 'Project Work Iceberg Infographic', 'sandstone', 'jakarta', ['business'], ['project management', 'teamwork', 'planning'], {
  kicker: 'Project life', head: 'The project iceberg', sub: 'Why “just a small change” is rarely small.', brand: 'Orbitly', web: 'orbitly.example',
  items: ['The feature|What the client sees', 'The deadline|The date on the plan', 'Meetings|Hours of alignment', 'Edge cases|What happens if…', 'Testing|Every device, every browser', 'Reviews|Second pairs of eyes', 'Support|After launch', 'Docs|Notes for the future'],
  ...lb({ above: 'What gets noticed', below: 'What gets done' }),
});
/* ---- Funnel ---- */
E('i6Funnel', 'sales-funnel', 'Sales Funnel Infographic', 'cobalt-swiss', 'jakarta', ['marketing', 'business'], ['sales funnel', 'conversion', 'leads'], {
  kicker: 'From visitor to customer', head: 'Our sales funnel, explained', sub: 'Where people join, and where they drop off.', brand: 'Quillstack', web: 'quillstack.example',
  items: ['Visitors|Read a post or see an ad|100%', 'Sign-ups|Start a free trial|18%', 'Active trials|Create a first checklist|9%', 'Demos|Talk to our team|4%', 'Customers|Choose a paid plan|2.6%'],
  stats: [{ v: '14 days', l: 'average time to buy' }, { v: '3×', l: 'more likely to buy after a demo' }, { v: '$22', l: 'cost per sign-up' }],
});
E('i6Funnel', 'hiring-funnel', 'Hiring Funnel Infographic', 'sage-linen', 'figtree', ['business'], ['recruitment', 'hiring funnel', 'hr'], {
  kicker: 'Recruitment', head: 'From 600 applicants to one hire', sub: 'How a single design role was filled.', brand: 'Cobalt Studio', web: 'cobaltstudio.example',
  items: ['Applications|Portfolios received|600', 'Shortlist|Clear fit for the role|60', 'Intro calls|Thirty-minute chats|24', 'Paid task|A real mini-project|8', 'Studio visit|Meet the team|3', 'Offer|Accepted in a week|1'],
  stats: [{ v: '19 days', l: 'from posting to offer' }, { v: '100%', l: 'applicants got a reply' }, { v: '4.7', l: 'candidate rating' }],
});
E('i6Funnel', 'donor-journey', 'Donor Journey Funnel Infographic', 'plum-velvet', 'dmserif', ['nonprofit'], ['fundraising', 'donors', 'charity'], {
  kicker: 'Fundraising', head: 'How strangers become supporters', sub: 'Our donor journey, step by step.', brand: 'Aurora Dance Collective', web: 'auroradance.example',
  items: ['Audience|See a show or post|100%', 'Followers|Join our list|32%', 'First gift|Give once|8%', 'Regular givers|Monthly support|3%', 'Champions|Volunteer and share|1%'],
  stats: [{ v: '$18', l: 'average monthly gift' }, { v: '71%', l: 'still giving after a year' }, { v: '420', l: 'volunteer hours' }],
});
E('i6Funnel', 'app-adoption', 'App Adoption Funnel Infographic', 'aurora', 'urbanist', ['technology'], ['app funnel', 'activation', 'product analytics'], {
  kicker: 'Product analytics', head: 'Where new users drop off', sub: 'Seven days in the life of a new Starwell user.', brand: 'Starwell Money', web: 'starwell.example',
  items: ['Download|Install from the store|100%', 'Sign up|Create an account|64%', 'Connect bank|Link an account|41%', 'First goal|Name a savings pot|27%', 'Week two|Still active|22%'],
  stats: [{ v: '−23%', l: 'drop at bank linking' }, { v: '2 min', l: 'to set up a goal' }, { v: '+9 pts', l: 'after the new guide' }],
});
E('i6Funnel', 'event-funnel', 'Event Registration Funnel Infographic', 'sunset', 'redhat', ['music', 'marketing'], ['event marketing', 'tickets', 'registration'], {
  kicker: 'Event marketing', head: 'From poster to front row', sub: 'How our summer festival sold out.', brand: 'Northstar Events', web: 'northstarevents.example',
  items: ['Reached|Saw a post or poster|100%', 'Visited|Opened the event page|22%', 'Interested|Joined the waitlist|9%', 'Bought|Bought a ticket|5%', 'Attended|Came on the day|4.6%'],
  stats: [{ v: '48 h', l: 'early tickets sold out' }, { v: '36%', l: 'came with friends' }, { v: '92%', l: 'would come again' }],
});
/* ---- Rings ---- */
E('i6Rings', 'customer-survey', 'Customer Survey Results Infographic', 'porcelain', 'garamond', ['business', 'marketing'], ['customer survey', 'feedback', 'satisfaction'], {
  kicker: 'Customer survey', head: 'What our customers want', sub: '1,050 replies from our spring survey.', brand: 'Saltmarsh Kitchen', web: 'saltmarsh.example',
  stats: [{ v: '88%', l: 'love the seasonal menu' }, { v: '72%', l: 'want more vegetarian dishes' }, { v: '64%', l: 'would book a tasting night' }, { v: '57%', l: 'prefer booking online' }, { v: '41%', l: 'want earlier opening' }, { v: '93%', l: 'would recommend us' }],
  icons: ['lucide:utensils', 'lucide:salad', 'lucide:wine', 'lucide:smartphone', 'lucide:clock', 'lucide:heart'], quote: 'More vegetables, a monthly tasting night and online booking from June.',
});
E('i6Rings', 'gen-z-habits', 'Media Habits Survey Infographic', 'acid-lime', 'condensed', ['news', 'technology'], ['media habits', 'gen z', 'survey'], {
  kicker: 'Youth media survey', head: 'How under-25s get their news', sub: 'A survey of 900 people aged 16 to 24 in Bayport.', brand: 'Bayport Media Lab', web: 'bayportlab.example',
  stats: [{ v: '79%', l: 'via short videos' }, { v: '54%', l: 'from friends and family' }, { v: '38%', l: 'via podcasts' }, { v: '26%', l: 'read a news site weekly' }, { v: '61%', l: 'check a source before sharing' }, { v: '17%', l: 'pay for any news' }],
  icons: ['lucide:video', 'lucide:users', 'lucide:mic', 'lucide:newspaper', 'lucide:search', 'lucide:credit-card'], quote: 'Short video first, but most still check before they share.',
});
E('i6Rings', 'volunteer-survey', 'Volunteer Survey Infographic', 'terracotta', 'lora', ['nonprofit'], ['volunteers', 'community', 'charity survey'], {
  kicker: 'Volunteer survey', head: 'Why our volunteers keep coming', sub: 'What 320 volunteers told us this year.', brand: 'Riverbend Library Fund', web: 'riverbendfund.example',
  stats: [{ v: '91%', l: 'feel they make a difference' }, { v: '76%', l: 'made new friends' }, { v: '63%', l: 'learned a new skill' }, { v: '48%', l: 'volunteer every week' }, { v: '34%', l: 'brought a friend along' }, { v: '87%', l: 'plan to stay next year' }],
  icons: ['lucide:heart', 'lucide:users', 'lucide:lightbulb', 'lucide:calendar', 'lucide:user-plus', 'lucide:repeat'], quote: 'People stay for the friendships as much as the cause.',
});
E('i6Rings', 'patient-feedback', 'Patient Feedback Infographic', 'arctic', 'source', ['health'], ['patient survey', 'clinic', 'healthcare'], {
  kicker: 'Patient feedback', head: 'How patients rate our care', sub: 'Feedback from 640 visits this quarter.', brand: 'Cedarline Dental', web: 'cedarline.example',
  stats: [{ v: '96%', l: 'felt listened to' }, { v: '89%', l: 'seen on time' }, { v: '92%', l: 'understood the costs' }, { v: '78%', l: 'used evening hours' }, { v: '85%', l: 'felt less anxious' }, { v: '98%', l: 'would recommend us' }],
  icons: ['lucide:ear', 'lucide:clock', 'lucide:receipt', 'lucide:moon', 'lucide:face-slightly-smiling', 'lucide:thumbs-up'], quote: 'Evening appointments and clear prices matter most to families.',
});
E('i6Rings', 'travel-trends', 'Travel Trends Infographic', 'onyx-gold', 'cormorant', ['travel'], ['travel trends', 'tourism', 'holiday survey'], {
  kicker: 'Traveller survey', head: 'How people want to travel next', sub: 'Answers from 1,400 Tidewater travellers.', brand: 'Tidewater Travel', web: 'tidewater.example',
  stats: [{ v: '74%', l: 'prefer small groups' }, { v: '66%', l: 'want to meet locals' }, { v: '58%', l: 'choose trains when they can' }, { v: '45%', l: 'travel off-season' }, { v: '39%', l: 'slow trips over a week' }, { v: '82%', l: 'care where money goes' }],
  icons: ['lucide:users', 'lucide:handshake', 'lucide:train-front', 'lucide:calendar', 'lucide:hourglass', 'lucide:coins'], quote: 'Slower, smaller and more local is the new luxury.',
});
/* ---- Story ---- */
E('i6Story', 'housing-prices', 'Housing Market Trends Infographic', 'navy-brass', 'franklin', ['real-estate', 'finance'], ['housing market', 'property prices', 'market report'], {
  kicker: 'Market report', head: 'Bayport house prices, ten years on', sub: 'Average sale price, in thousands. Sample data.', brand: 'Harbor & Pine Realty', web: 'harborpine.example',
  items: ['2018||210', '2019||218', '2020|Rates cut|226', '2021||251', '2022||279', '2023|Peak|296', '2024||288', '2025||291', '2026||302', '2027||311'],
  stats: [{ v: '+48%', l: 'in ten years' }, { v: '64 days', l: 'average time on market' }, { v: '58', l: 'Flats' }, { v: '71', l: 'Terraced houses' }, { v: '83', l: 'Detached houses' }],
  ...lb({ chartTitle: 'Average price ($k)', barsTitle: 'Price change by type (%)' }),
});
E('i6Story', 'reading-trends', 'Reading Trends Infographic', 'crimson-ink', 'playfair', ['education', 'lifestyle'], ['reading', 'books', 'library'], {
  kicker: 'Library data', head: 'Riverton is reading again', sub: 'Books borrowed per month at our libraries.', brand: 'Riverbend Library Fund', web: 'riverbendfund.example',
  items: ['Jan||3.1', 'Feb||3.0', 'Mar||3.6', 'Apr||3.4', 'May|Book bus starts|4.2', 'Jun||4.6', 'Jul||5.1', 'Aug|Summer challenge|5.8', 'Sep||4.9', 'Oct||5.0'],
  stats: [{ v: '+61%', l: 'more loans since January' }, { v: '2,300', l: 'new library cards' }, { v: '72', l: 'Children' }, { v: '45', l: 'Teenagers' }, { v: '38', l: 'Adults' }],
  ...lb({ chartTitle: 'Loans per month (k)', barsTitle: 'Growth by age group (%)', hs: 'plain' }),
});
E('i6Story', 'ev-charging', 'EV Charging Growth Infographic', 'graphite-mint', 'mono', ['technology', 'nature'], ['electric vehicles', 'charging', 'clean transport'], {
  kicker: 'Clean transport', head: 'Charging points are catching up', sub: 'Public chargers in Lakeview, by quarter.', brand: 'Lakeview Energy Forum', web: 'lakeviewforum.example',
  items: ['Q1 25||120', 'Q2 25||140', 'Q3 25||175', 'Q4 25|Grant scheme|240', 'Q1 26||290', 'Q2 26||340', 'Q3 26||410', 'Q4 26|Fast hubs open|520'],
  stats: [{ v: '4.3×', l: 'more chargers in two years' }, { v: '6 min', l: 'average walk to a charger' }, { v: '82', l: 'Fast chargers busy' }, { v: '54', l: 'Street chargers busy' }, { v: '33', l: 'Car park chargers busy' }],
  ...lb({ chartTitle: 'Public charge points', barsTitle: 'Average use at peak (%)' }),
});
E('i6Story', 'sleep-data', 'Sleep Data Story Infographic', 'plum-velvet', 'outfit', ['health', 'lifestyle'], ['sleep data', 'wearables', 'wellness'], {
  kicker: 'Wellness data', head: 'What happens to sleep over a year', sub: 'Average nightly sleep of 2,000 app users, in hours. Sample data.', brand: 'Kestrel Health', web: 'kestrelhealth.example',
  items: ['Jan||6.8', 'Feb||6.9', 'Mar||7.0', 'Apr||7.1', 'May||7.0', 'Jun|Long days|6.7', 'Jul||6.6', 'Aug||6.8', 'Sep|Back to school|6.9', 'Oct||7.1', 'Nov||7.2', 'Dec|Holidays|7.4'],
  stats: [{ v: '7.0 h', l: 'average night' }, { v: '−36 min', l: 'in midsummer' }, { v: '64', l: 'Regular bedtime' }, { v: '51', l: 'Screens off early' }, { v: '42', l: 'Morning light' }],
  ...lb({ chartTitle: 'Hours per night', barsTitle: 'Users with each habit (%)' }),
});
E('i6Story', 'coffee-prices', 'Coffee Price Trends Infographic', 'champagne', 'source', ['food', 'finance'], ['coffee prices', 'commodity', 'market trends'], {
  kicker: 'Market watch', head: 'Why your coffee costs more', sub: 'Price we paid farmers per kilo of green coffee. Sample data.', brand: 'Fieldnote Coffee', web: 'fieldnote.example',
  items: ['2020||4.1', '2021||4.4', '2022|Frost|5.6', '2023||5.2', '2024|Drought|6.4', '2025||6.9', '2026||7.1', '2027||7.4'],
  stats: [{ v: '+80%', l: 'since 2020' }, { v: '11', l: 'partner farms paid above market' }, { v: '42', l: 'Green coffee' }, { v: '24', l: 'Roasting and staff' }, { v: '18', l: 'Packaging and delivery' }],
  ...lb({ chartTitle: 'Price per kg ($)', barsTitle: 'Where your bag price goes (%)' }),
});

export const W6C_INFO: Entry[] = out;
