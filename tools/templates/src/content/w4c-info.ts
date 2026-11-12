/**
 * W4-C infographics (English). Tips and processes are general knowledge; any figures that could be mistaken for
 * real statistics are marked as sample data. Brands and sites are fictional (*.example).
 */
import type { Entry } from '../catalog.ts';
import { mk } from './w4c-tags.ts';

const ig = mk('infographic', ['infographic', 'info-graphic', 'data-visual', 'explainer', 'tall']);
const SAMPLE = 'Sample data for this template. Replace with your own figures and sources.';

export const W4C_INFOGRAPHICS: Entry[] = [
  /* ================= steps ================= */
  ig('ig4c-steps-startup', 'w4cIgSteps', 'sky', 'jakarta-jakarta', 'How to start a small business infographic', ['business'], ['startup-guide', 'how-to', 'entrepreneur', 'steps'], {
    kicker: 'Step by step', head: 'Start a small business in 7 steps', sub: 'From idea to first customer', brand: 'Riverton Business Hub', web: 'riverton-hub.example',
    items: ['lightbulb|Find a problem|Talk to 20 people about what annoys them.', 'search|Check the market|Who else solves it, and at what price?', 'clipboard-list|Write a one-page plan|Customers, costs, price and goals.', 'landmark|Register the business|Choose a name and the right legal form.', 'wallet|Sort out money|Open a business account and track every cost.', 'megaphone|Tell people|Start with friends, neighbours and one channel.', 'handshake|Win customer one|Then ask them what to improve.'],
  }),
  ig('ig4c-steps-coffee', 'w4cIgSteps', 'terracotta', 'dmserif-dmsans', 'How to brew pour-over coffee infographic', ['food'], ['coffee', 'recipe', 'how-to', 'barista'], {
    kicker: 'Brew guide', head: 'The perfect pour-over', sub: 'Six steps, four minutes', brand: 'Copper Kettle Coffee', web: 'copperkettle.example',
    items: ['flame|Heat the water|Just off the boil, about 94 °C.', 'scale|Weigh the coffee|15 g of coffee for 250 g of water.', 'cog|Grind medium-fine|Like coarse sand.', 'droplets|Bloom|Pour 30 g of water and wait 30 seconds.', 'rotate-cw|Pour slowly|Small circles until you reach 250 g.', 'coffee|Enjoy|Total time: about three minutes.'],
  }),
  ig('ig4c-steps-recycle', 'w4cIgSteps', 'mint', 'fredoka-nunito', 'How recycling works infographic', ['nature', 'education'], ['recycling', 'environment', 'sustainability', 'process'], {
    kicker: 'From bin to new thing', head: 'How recycling works', brand: 'Riverton Recycles', web: 'riverton-recycles.example',
    items: ['trash|You sort|Rinse and put items in the right bin.', 'truck|Collection|Lorries bring bins to the sorting centre.', 'funnel|Sorting|Machines and people separate materials.', 'package|Baling|Materials are pressed into big blocks.', 'factory|Reprocessing|Melted, pulped or shredded into new material.', 'recycle|New products|Bottles, boxes and cans come back to shops.'],
  }),
  ig('ig4c-steps-hiring', 'w4cIgSteps', 'lavender', 'poppins-dmsans', 'Hiring process infographic', ['business'], ['recruitment', 'hiring-process', 'hr', 'job-application'], {
    kicker: 'For candidates', head: 'Our hiring process', sub: 'What happens after you apply', brand: 'Greenleaf Studio', web: 'greenleaf.example/jobs',
    items: ['file-text|Apply|Send your CV and a short note.', 'phone|Intro call|A 20-minute chat with our team.', 'pen-tool|Small task|A paid two-hour exercise.', 'users|Meet the team|Two conversations, no trick questions.', 'badge-check|Offer|We reply within five working days.'],
  }),
  ig('ig4c-steps-plant', 'w4cIgSteps', 'forest', 'baloo-fredoka', 'How to grow a plant from seed infographic', ['nature', 'kids', 'education'], ['gardening', 'seeds', 'kids-science', 'how-to'], {
    kicker: 'Grow your own', head: 'From seed to sprout', brand: 'Willow Lane Garden Club', web: 'willowlane-gardens.example',
    items: ['package-open|Choose a seed|Beans and sunflowers are easy.', 'shovel|Fill a pot|Use soft, damp compost.', 'sprout|Plant it|Push it in about 2 cm deep.', 'droplets|Water gently|Keep the soil damp, not soggy.', 'sun|Give it light|A sunny windowsill is perfect.', 'flower-2|Watch it grow|First leaves in about a week!'],
  }),
  ig('ig4c-steps-security', 'w4cIgSteps', 'midnight', 'grotesk-plex', 'Secure your accounts infographic', ['technology'], ['cybersecurity', 'passwords', 'online-safety', 'checklist'], {
    kicker: 'Online safety', head: 'Secure your accounts in an afternoon', brand: 'Bytefix IT', web: 'bytefix.example',
    items: ['key-round|Get a password manager|It remembers so you do not have to.', 'refresh-cw|Change reused passwords|Start with email and banking.', 'smartphone|Turn on two-step sign-in|Use an app, not text messages, if you can.', 'mail-exclamation-point|Learn the phishing signs|Urgency, odd senders, strange links.', 'hard-drive|Back up your files|Keep one copy offline.', 'download|Update everything|Phone, laptop and router.'],
  }),
  ig('ig4c-steps-event', 'w4cIgSteps', 'dusk', 'montserrat-opensans', 'Event planning checklist infographic', ['celebration', 'business'], ['event-planning', 'checklist', 'party-planning', 'timeline'], {
    kicker: 'Planner', head: 'Plan an event without the panic', brand: 'Confetti Lane', web: 'confettilane.example',
    items: ['target|Set the goal|Who is it for and what should they feel?', 'wallet|Fix the budget|Add 10% for surprises.', 'map-pin|Book the venue|Visit it at the same time of day.', 'utensils|Food & drink|Ask about allergies early.', 'send|Invite guests|Six weeks before for most events.', 'clipboard-check|Run of show|Minute-by-minute plan for the day.', 'heart|Say thank you|Message guests within two days.'],
  }),

  /* ================= stats ================= */
  ig('ig4c-stats-remote', 'w4cIgStats', 'paper', 'grotesk-plex', 'Remote work statistics infographic', ['business', 'technology'], ['remote-work', 'survey-results', 'workplace', 'statistics'], {
    kicker: 'Survey results', head: 'How we work now', sub: 'What 1,200 office workers told us', brand: 'Future of Work Summit', web: 'futurework.example', icons: ['lucide:house', 'lucide:calendar-days', 'lucide:video', 'lucide:party-popper'],
    stats: [{ v: '64%', l: 'work from home at least two days a week' }, { v: '2.6', l: 'office days in an average week' }, { v: '9 h', l: 'of meetings per week' }, { v: '78%', l: 'happy with their current setup' }],
    labels: { donut: 'Hybrid|58;Office|27;Remote|15', donutTitle: 'Where people work', chart: '2023|41;2024|49;2025|56;2026|61;2027|64', chartTitle: 'Share working from home 2+ days (%)', source: SAMPLE },
  }),
  ig('ig4c-stats-coffee', 'w4cIgStats', 'coral', 'poppins-dmsans', 'Coffee shop customer insights infographic', ['food', 'marketing'], ['customer-insights', 'cafe', 'marketing-data', 'statistics'], {
    kicker: 'Customer insights', head: 'Who buys our coffee?', brand: 'Copper Kettle Coffee', web: 'copperkettle.example', icons: ['lucide:users', 'lucide:clock', 'lucide:coffee', 'lucide:repeat'],
    stats: [{ v: '1,840', l: 'customers a week across three cafés' }, { v: '8:15', l: 'busiest minute of the day' }, { v: '$5.40', l: 'average spend' }, { v: '62%', l: 'come back within 7 days' }],
    labels: { donut: 'Flat white|34;Latte|28;Americano|18;Cold brew|12;Tea|8', donutTitle: 'Most ordered drinks', chart: 'Mon|260;Tue|248;Wed|271;Thu|284;Fri|312;Sat|338', chartTitle: 'Customers per day', source: SAMPLE },
  }),
  ig('ig4c-stats-energy', 'w4cIgStats', 'mint', 'jakarta-jakarta', 'Home energy use infographic', ['nature', 'lifestyle'], ['energy-saving', 'home-energy', 'sustainability', 'bills'], {
    kicker: 'At home', head: 'Where your energy goes', brand: 'Riverton Energy Advice', web: 'energy-advice.example', icons: ['lucide:flame', 'lucide:lightbulb', 'lucide:thermometer', 'lucide:plug'],
    stats: [{ v: '−10%', l: 'turning the heating down 1 °C (typical estimate)' }, { v: '6×', l: 'longer life of LED bulbs vs old bulbs (typical)' }, { v: '30 °C', l: 'washing temperature for most loads' }, { v: '5%', l: 'of use is devices on standby' }],
    labels: { donut: 'Heating|55;Hot water|18;Appliances|15;Cooking|7;Lighting|5', donutTitle: 'Typical home energy split', chart: 'Jan|340;Mar|260;May|150;Jul|110;Sep|160;Nov|290', chartTitle: 'Energy use by month (kWh)', source: 'Typical figures for a mid-sized home; yours will differ. Sample data.' },
  }),
  ig('ig4c-stats-social', 'w4cIgStats', 'candy', 'montserrat-opensans', 'Social media growth report infographic', ['marketing'], ['social-media', 'marketing-report', 'growth', 'analytics'], {
    kicker: 'Year in review', head: 'Our social media in 2027', brand: 'Glow Theory', web: 'glowtheory.example', icons: ['lucide:users', 'lucide:heart', 'lucide:play', 'lucide:message-circle'],
    stats: [{ v: '96k', l: 'followers, up from 12k' }, { v: '5.8%', l: 'average engagement rate' }, { v: '412', l: 'short videos posted' }, { v: '18k', l: 'comments answered' }],
    labels: { donut: 'Video|52;Photo|26;Stories|15;Live|7', donutTitle: 'Engagement by format', chart: 'Q1|18;Q2|34;Q3|61;Q4|96', chartTitle: 'Followers (thousands)', source: SAMPLE },
  }),
  ig('ig4c-stats-school', 'w4cIgStats', 'sky', 'fredoka-nunito', 'School year in numbers infographic', ['education', 'kids'], ['school-statistics', 'year-in-numbers', 'parents', 'report'], {
    kicker: 'Our school year', head: 'Riverside in numbers', brand: 'Riverside Academy', web: 'riversideacademy.example', icons: ['lucide:book-open', 'lucide:trophy', 'lucide:bus', 'lucide:apple'],
    stats: [{ v: '6,400', l: 'library books borrowed' }, { v: '14', l: 'sports trophies won' }, { v: '22', l: 'school trips' }, { v: '31k', l: 'breakfasts served' }],
    labels: { donut: 'Sports|34;Music|22;Coding|18;Art|16;Drama|10', donutTitle: 'Most popular clubs', chart: 'Sep|94;Oct|96;Nov|95;Dec|93;Jan|95;Feb|97', chartTitle: 'Attendance by month (%)', source: SAMPLE },
  }),
  ig('ig4c-stats-fitness', 'w4cIgStats', 'lime', 'anton-roboto', 'Fitness challenge results infographic', ['fitness', 'health'], ['fitness-challenge', 'gym-results', 'workout-stats', 'community'], {
    kicker: '30-day challenge', head: 'What 200 members achieved', brand: 'Iron Hour Gym', web: 'ironhour.example', icons: ['lucide:dumbbell', 'lucide:footprints', 'lucide:flame', 'lucide:medal'],
    stats: [{ v: '4,800', l: 'workouts logged' }, { v: '9.2M', l: 'steps walked' }, { v: '+21%', l: 'average squat strength' }, { v: '176', l: 'members finished' }],
    labels: { donut: 'Strength|46;Cardio|30;Mobility|14;Classes|10', donutTitle: 'Workout types', chart: 'Wk 1|980;Wk 2|1160|1,160;Wk 3|1270|1,270;Wk 4|1390|1,390', chartTitle: 'Workouts per week', source: SAMPLE },
  }),
  ig('ig4c-stats-charity', 'w4cIgStats', 'sunshine', 'alfa-worksans', 'Charity impact numbers infographic', ['nonprofit'], ['impact-report', 'charity', 'donations', 'statistics'], {
    kicker: 'Your impact', head: 'Where your donation goes', brand: 'Open Table Trust', web: 'opentable-trust.example', icons: ['lucide:utensils', 'lucide:school', 'lucide:hand-heart', 'lucide:sprout'],
    stats: [{ v: '62k', l: 'school meals served' }, { v: '18', l: 'partner schools' }, { v: '140', l: 'volunteers' }, { v: '87¢', l: 'of each dollar spent on meals' }],
    labels: { donut: 'Food|62;Kitchens|25;Admin|8;Fundraising|5', donutTitle: 'How each dollar is spent', donutCenter: '87¢', chart: '2023|21;2024|34;2025|47;2026|62', chartTitle: 'Meals served (thousands)', source: SAMPLE },
  }),

  /* ================= timeline ================= */
  ig('ig4c-time-web', 'w4cIgTimeline', 'midnight', 'grotesk-plex', 'History of the web timeline infographic', ['technology', 'education'], ['internet-history', 'timeline', 'technology-history', 'web'], {
    kicker: 'A short history', head: 'How the web grew up', brand: 'Riverton Devs', web: 'riverton-devs.example',
    items: ['1989|An idea at a lab|A proposal for linked documents.', '1991|First website|A single page explaining the web.', '1993|Pictures arrive|Browsers start showing images.', '1998|Search gets smart|Search engines rank pages by links.', '2004|The social web|People publish as easily as they read.', '2007|Web in your pocket|Touchscreen phones go mainstream.', '2020s|Apps everywhere|Video calls, maps and shops in a browser.'],
    labels: { source: 'Simplified overview for teaching; dates rounded.' },
  }),
  ig('ig4c-time-company', 'w4cIgTimeline', 'ocean', 'jakarta-jakarta', 'Company history timeline infographic', ['business'], ['company-history', 'milestones', 'about-us', 'timeline'], {
    kicker: 'Our story', head: 'Twenty years of Harbor Supply', brand: 'Harbor Supply Co.', web: 'harborsupply.example',
    items: ['2007|One van, two people|Deliveries from a garage on Quay Street.', '2010|First warehouse|Space for 400 pallets.', '2014|100 customers|Shops and cafés across Riverton.', '2018|Barcode picking|Errors cut by half.', '2022|Electric vans|First five on city routes.', '2027|Lakeview hub|Next-day delivery for the region.'],
  }),
  ig('ig4c-time-space', 'w4cIgTimeline', 'royal', 'montserrat-opensans', 'Space exploration timeline infographic', ['science', 'education'], ['space', 'astronomy', 'history', 'timeline'], {
    kicker: 'Reaching for the stars', head: 'Milestones in space', brand: 'Discovery Dock Science Centre', web: 'discoverydock.example',
    items: ['1957|First satellite|A small sphere circles the Earth.', '1961|First human in orbit|One trip around the planet.', '1969|Footsteps on the Moon|Two astronauts walk on the surface.', '1990|Space telescope|Sharp views above the atmosphere.', '1998|Space station begins|Crews start living in orbit.', '2012|Rover on Mars|A car-sized robot explores the red planet.'],
    labels: { source: 'Key events in the history of spaceflight, simplified for learners.' },
  }),
  ig('ig4c-time-wedding', 'w4cIgTimeline', 'blush', 'cormorant-vibes', 'Wedding planning timeline infographic', ['love', 'celebration'], ['wedding-planning', 'timeline', 'checklist', 'bride'], {
    kicker: 'Planner', head: 'Your wedding countdown', brand: 'Confetti Lane', web: 'confettilane.example',
    items: ['12 mo|Budget & date|Choose a season and a guest count.', '10 mo|Venue|Book the venue and the officiant.', '8 mo|Suppliers|Photographer, caterer, music.', '6 mo|Invitations|Send save-the-dates.', '3 mo|Details|Flowers, cake and the menu.', '1 mo|Final numbers|Seating plan and timings.', '1 wk|Relax|Hand everything to your planner.'],
  }),
  ig('ig4c-time-project', 'w4cIgTimeline', 'slate', 'oswald-sourcesans', 'Project roadmap timeline infographic', ['business', 'technology'], ['project-timeline', 'roadmap', 'milestones', 'planning'], {
    kicker: 'Roadmap 2027', head: 'Library renewal project', brand: 'City Library Renewal', web: 'citylibrary.example',
    items: ['Jan|Design signed off|Final drawings approved.', 'Mar|Roof replaced|Ahead of the rainy season.', 'Jun|Interior fit-out|Shelving, lighting, seating.', 'Aug|Technology|Self-service and Wi-Fi.', 'Sep|Move collections|80,000 books return.', 'Oct|Reopening|Community open day.'],
  }),
  ig('ig4c-time-coffee', 'w4cIgTimeline', 'terracotta', 'playfair-lato', 'Journey of a coffee bean infographic', ['food', 'education'], ['coffee', 'supply-chain', 'farm-to-cup', 'process'], {
    kicker: 'Farm to cup', head: 'The journey of a coffee bean', brand: 'Copper Kettle Coffee', web: 'copperkettle.example',
    items: ['Step 1|Grow|Coffee cherries ripen on the bush.', 'Step 2|Pick|Ripe cherries are picked by hand.', 'Step 3|Process|Fruit is removed and beans dried.', 'Step 4|Ship|Green beans travel in sacks.', 'Step 5|Roast|Heat turns them brown and fragrant.', 'Step 6|Brew|Ground and brewed into your cup.'],
  }),
  ig('ig4c-time-life', 'w4cIgTimeline', 'sunshine', 'fredoka-nunito', 'Butterfly life cycle infographic', ['science', 'kids', 'nature'], ['life-cycle', 'butterfly', 'biology', 'kids-science'], {
    kicker: 'Nature for kids', head: 'The life of a butterfly', brand: 'Grade 3 Science', web: 'class3.example',
    items: ['Stage 1|Egg|Laid on a leaf, smaller than a pinhead.', 'Stage 2|Caterpillar|Eats and grows very fast.', 'Stage 3|Chrysalis|A hard case where it changes shape.', 'Stage 4|Butterfly|Wings dry, and off it flies!'],
  }),

  /* ================= compare ================= */
  ig('ig4c-vs-rent', 'w4cIgCompare', 'sky', 'jakarta-jakarta', 'Renting vs buying a home infographic', ['real-estate', 'finance'], ['rent-vs-buy', 'comparison', 'home-buying', 'money'], {
    kicker: 'Big decision', head: 'Renting vs buying', sub: 'What changes for you', brand: 'Keystone Homes', web: 'keystonehomes.example', icons: ['lucide:key-round', 'lucide:house'],
    items: ['Upfront cost|Deposit of 1–2 months|Deposit of 5–20% plus fees', 'Monthly cost|Rent can rise each year|Fixed or variable mortgage', 'Repairs|Landlord pays|You pay', 'Flexibility|Move with a month’s notice|Selling takes months', 'Long term|No asset at the end|You own your home'],
    labels: { sides: 'Renting|Buying', verdict: 'Buying usually makes sense if you plan to stay five years or more. Get advice for your own situation.' },
  }),
  ig('ig4c-vs-cats', 'w4cIgCompare', 'candy', 'baloo-fredoka', 'Cats vs dogs infographic', ['kids', 'lifestyle'], ['pets', 'cats-vs-dogs', 'comparison', 'fun-facts'], {
    kicker: 'Which pet suits you?', head: 'Cats vs dogs', brand: 'Happy Paws Clinic', web: 'happypaws.example', icons: ['lucide:cat', 'lucide:dog'],
    items: ['Walks|Not needed|Twice a day', 'Space|Fine in a flat|Loves a garden', 'Alone time|Happy for hours|Prefers company', 'Training|Litter tray, mostly|Lots of practice', 'Cuddles|On their terms|Whenever you like'],
    labels: { sides: 'Cats|Dogs', verdict: 'Both make wonderful friends. Choose the one that fits your home and your time.' },
  }),
  ig('ig4c-vs-cloud', 'w4cIgCompare', 'midnight', 'grotesk-plex', 'Cloud vs on-premise infographic', ['technology', 'business'], ['cloud-computing', 'it-comparison', 'servers', 'business-it'], {
    kicker: 'IT decision guide', head: 'Cloud vs your own server', brand: 'Bytefix IT', web: 'bytefix.example', icons: ['lucide:cloud', 'lucide:server'],
    items: ['Start-up cost|Low, pay monthly|High, buy hardware', 'Maintenance|Done by provider|Your team or IT partner', 'Scaling|Minutes|Weeks', 'Control|Shared responsibility|Full control', 'Internet outage|Harder to work|Office keeps working'],
    labels: { sides: 'Cloud|On-premise', verdict: 'Most small offices start in the cloud and keep a local backup for peace of mind.' },
  }),
  ig('ig4c-vs-tea', 'w4cIgCompare', 'forest', 'dmserif-dmsans', 'Tea vs coffee infographic', ['food', 'health'], ['tea-vs-coffee', 'drinks', 'comparison', 'caffeine'], {
    kicker: 'Morning debate', head: 'Tea vs coffee', brand: 'Pantry Magazine', web: 'pantry.example', icons: ['lucide:leaf', 'lucide:coffee'],
    items: ['Caffeine (cup)|About 30–50 mg|About 80–100 mg', 'Brew time|3–5 minutes|1–4 minutes', 'Flavour|Grassy to malty|Fruity to chocolatey', 'Best with|Biscuits|Pastries', 'Popular in|Tea rooms|Cafés'],
    labels: { sides: 'Tea|Coffee', verdict: 'Typical ranges; caffeine depends on strength and cup size.' },
  }),
  ig('ig4c-vs-ev', 'w4cIgCompare', 'mint', 'poppins-dmsans', 'Electric vs petrol car infographic', ['technology', 'nature'], ['electric-car', 'ev', 'comparison', 'transport'], {
    kicker: 'Buying a car?', head: 'Electric vs petrol', brand: 'Riverton Energy Advice', web: 'energy-advice.example', icons: ['lucide:plug-zap', 'lucide:fuel'],
    items: ['Running cost|Lower per mile|Higher per mile', 'Refuel|Charge at home overnight|5 minutes at a station', 'Servicing|Fewer moving parts|Regular oil changes', 'Noise|Very quiet|Engine noise', 'Range|Plan longer trips|Long range, easy refuel'],
    labels: { sides: 'Electric|Petrol', verdict: 'For short daily trips with home charging, electric is often cheaper to run.' },
  }),
  ig('ig4c-vs-study', 'w4cIgCompare', 'lavender', 'fredoka-nunito', 'Online vs classroom learning infographic', ['education'], ['online-learning', 'e-learning', 'comparison', 'students'], {
    kicker: 'Ways to learn', head: 'Online vs classroom', brand: 'Open Skills Institute', web: 'openskills.example', icons: ['lucide:laptop', 'lucide:school'],
    items: ['Schedule|Learn any time|Fixed timetable', 'Help|Forums and video calls|Ask the teacher directly', 'Focus|Needs self-discipline|Routine helps', 'Friends|Online groups|Classmates every day', 'Cost|Often lower|Travel and materials'],
    labels: { sides: 'Online|Classroom', verdict: 'Many learners mix both: online lessons with regular meet-ups.' },
  }),
  ig('ig4c-vs-freelance', 'w4cIgCompare', 'coral', 'montserrat-opensans', 'Freelance vs full-time job infographic', ['business', 'finance'], ['freelancing', 'career', 'comparison', 'work'], {
    kicker: 'Career choices', head: 'Freelance vs full-time', brand: 'Next Chapter Coaching', web: 'nextchapter.example', icons: ['lucide:laptop', 'lucide:building'],
    items: ['Income|Varies month to month|Steady salary', 'Hours|You choose|Set by employer', 'Benefits|Arrange your own|Leave, pension, insurance', 'Variety|Many clients|One team', 'Admin|Invoices and tax|Handled for you'],
    labels: { sides: 'Freelance|Full-time', verdict: 'Try freelancing on the side first, with savings for three months.' },
  }),

  /* ================= list ================= */
  ig('ig4c-list-sleep', 'w4cIgList', 'royal', 'poppins-dmsans', 'Tips for better sleep infographic', ['health', 'lifestyle'], ['sleep-tips', 'wellbeing', 'health-tips', 'habits'], {
    kicker: 'Rest well', head: '7 habits for better sleep', brand: 'Lakeview Family Clinic', web: 'lakeviewclinic.example',
    items: ['alarm-clock|Same time every day|Even at weekends.', 'sun|Morning light|Ten minutes outside after waking.', 'coffee|Coffee before noon|Caffeine lasts for hours.', 'smartphone|Screens off early|30 minutes before bed.', 'thermometer|Cool, dark room|Around 18 °C is ideal for many.', 'book-open|Wind down|Read, stretch or listen to music.', 'bed|Bed is for sleep|Get up if you can’t sleep after 20 minutes.'],
    labels: { source: 'General advice. Speak to a doctor about ongoing sleep problems.' },
  }),
  ig('ig4c-list-money', 'w4cIgList', 'emerald', 'oswald-sourcesans', 'Money saving tips infographic', ['finance', 'lifestyle'], ['saving-money', 'budget-tips', 'personal-finance', 'frugal'], {
    kicker: 'Budget basics', head: '8 easy ways to save', brand: 'The Ledger', web: 'whitford.example',
    items: ['wallet|Pay yourself first|Move savings on payday.', 'list-checks|Shop with a list|And never hungry.', 'repeat|Check subscriptions|Cancel what you do not use.', 'utensils|Cook at home|Batch-cook on Sundays.', 'lightbulb|Switch to LEDs|Lower bills every month.', 'bike|Walk or cycle|Short trips add up.', 'tag|Wait 48 hours|Before any big purchase.', 'piggy-bank|Round up|Save the change on each payment.'],
  }),
  ig('ig4c-list-remote', 'w4cIgList', 'sky', 'jakarta-jakarta', 'Working from home tips infographic', ['business', 'lifestyle'], ['remote-work', 'productivity', 'home-office', 'tips'], {
    kicker: 'Home office', head: 'Work from home like a pro', brand: 'Future of Work Summit', web: 'futurework.example',
    items: ['armchair|A proper desk|Even a small one helps.', 'clock|Set your hours|Start and stop at the same time.', 'shirt|Get dressed|It tells your brain it is work time.', 'coffee|Real breaks|Step away from the screen.', 'message-circle|Over-communicate|Write down decisions.', 'door-closed|Close the door|End the day on purpose.'],
  }),
  ig('ig4c-list-study', 'w4cIgList', 'sunshine', 'fredoka-nunito', 'Exam study tips infographic', ['education'], ['study-tips', 'exam-revision', 'students', 'learning'], {
    kicker: 'Exam season', head: 'Revise smarter, not longer', brand: 'Northgate High School', web: 'northgate-high.example',
    items: ['calendar|Make a plan|A little every day beats cramming.', 'timer|25-minute blocks|Then a 5-minute break.', 'brain|Test yourself|Flashcards and past papers.', 'users|Teach a friend|Explaining shows what you know.', 'apple|Eat and drink well|Your brain needs fuel.', 'moon|Sleep|Memories are stored while you sleep.'],
  }),
  ig('ig4c-list-eco', 'w4cIgList', 'forest', 'dmserif-dmsans', 'Eco-friendly habits infographic', ['nature', 'lifestyle'], ['eco-tips', 'sustainability', 'zero-waste', 'green-living'], {
    kicker: 'Small changes', head: '8 green habits for every day', brand: 'Coastal Wildlife Trust', web: 'coastalwildlife.example',
    items: ['shopping-bag|Carry a bag|Keep one in every coat.', 'cup-soda|Refill a bottle|Tap water is fine.', 'carrot|Eat seasonal|Local food travels less.', 'shirt|Repair clothes|Sew a button, save a shirt.', 'recycle|Sort your waste|Rinse before recycling.', 'droplets|Shorter showers|Four minutes is plenty.', 'bike|Walk or bike|For trips under 3 km.', 'sprout|Plant something|Bees will thank you.'],
  }),
  ig('ig4c-list-interview', 'w4cIgList', 'slate', 'montserrat-opensans', 'Job interview tips infographic', ['business', 'education'], ['job-interview', 'career-tips', 'job-search', 'hiring'], {
    kicker: 'Career tips', head: 'Ace your next interview', brand: 'Next Chapter Coaching', web: 'nextchapter.example',
    items: ['search|Research the company|Know what they do and why.', 'file-text|Re-read the job ad|Match your stories to it.', 'messages-square|Prepare three stories|Problem, action, result.', 'shirt|Dress one step up|From what the team wears.', 'clock|Arrive 10 minutes early|Or log in early online.', 'circle-question-mark|Ask good questions|About the team and the work.', 'mail|Send a thank-you|The same day.'],
  }),
  ig('ig4c-list-social', 'w4cIgList', 'candy', 'poppins-dmsans', 'Social media tips for small business infographic', ['marketing', 'business'], ['social-media-tips', 'small-business', 'marketing-tips', 'content'], {
    kicker: 'For small shops', head: 'Social media that sells', brand: 'Loudhouse Agency', web: 'loudhouse.example',
    items: ['target|Pick one platform|Where your customers already are.', 'camera|Show real people|Behind the scenes beats stock photos.', 'calendar|Post on a schedule|Three times a week is plenty.', 'message-circle|Reply to everyone|Comments are conversations.', 'video|Use short video|Under 30 seconds.', 'chart-bar|Check what works|Do more of it.'],
  }),

  /* ================= pyramid ================= */
  ig('ig4c-pyr-needs', 'w4cIgPyramid', 'ocean', 'jakarta-jakarta', 'Hierarchy of needs pyramid infographic', ['education', 'health'], ['psychology', 'pyramid', 'hierarchy', 'wellbeing'], {
    kicker: 'Psychology basics', head: 'A pyramid of human needs', sub: 'A classic model from psychology: basic needs first', brand: 'Northgate University', web: 'northgate-uni.example',
    items: ['sparkles|Growth|Becoming your best self', 'award|Esteem|Respect and confidence', 'heart|Belonging|Friends, family and love', 'shield-check|Safety|Health, home and security', 'apple|Body|Food, water, rest and warmth'],
    stats: [{ v: '5', l: 'levels in the classic model' }, { v: '1943', l: 'year the idea was first published' }, { v: '1st', l: 'basic needs come first' }],
    labels: { source: 'Simplified for teaching. Many psychologists see the levels as overlapping.' },
  }),
  ig('ig4c-pyr-food', 'w4cIgPyramid', 'coral', 'baloo-fredoka', 'Healthy food pyramid infographic', ['health', 'food', 'kids'], ['nutrition', 'food-pyramid', 'healthy-eating', 'school'], {
    kicker: 'Eat well', head: 'The healthy eating pyramid', brand: 'Healthy Kids Club', web: 'healthykids.example',
    items: ['candy|Treats|A little, sometimes', 'milk|Dairy|2–3 servings a day', 'egg|Protein|Eggs, beans, fish, meat', 'wheat|Grains|Bread, rice, pasta, oats', 'carrot|Fruit & veg|Lots, every day'],
    stats: [{ v: '5+', l: 'portions of fruit and veg a day' }, { v: '6', l: 'glasses of water' }, { v: '60', l: 'minutes of play' }],
    labels: { source: 'General guidance for children; follow your local health advice.' },
  }),
  ig('ig4c-pyr-marketing', 'w4cIgPyramid', 'lime', 'grotesk-plex', 'Marketing funnel pyramid infographic', ['marketing', 'business'], ['marketing-funnel', 'customer-journey', 'sales-funnel', 'strategy'], {
    kicker: 'Customer journey', head: 'From stranger to fan', brand: 'Loudhouse Agency', web: 'loudhouse.example',
    items: ['heart|Loyalty|They tell their friends', 'shopping-cart|Purchase|They buy for the first time', 'scale|Consideration|They compare you with others', 'eye|Interest|They follow and read', 'megaphone|Awareness|They hear about you'],
    stats: [{ v: '100k', l: 'people reached' }, { v: '3%', l: 'become customers' }, { v: '40%', l: 'customers return' }],
    labels: { source: SAMPLE },
  }),
  ig('ig4c-pyr-learning', 'w4cIgPyramid', 'lavender', 'poppins-dmsans', 'Levels of learning pyramid infographic', ['education'], ['learning-levels', 'teaching', 'pyramid', 'classroom'], {
    kicker: 'For teachers', head: 'Six levels of thinking', brand: 'Open Skills Institute', web: 'openskills.example',
    items: ['lightbulb|Create|Design something new', 'scale|Evaluate|Judge and justify', 'search|Analyse|Compare and question', 'wrench|Apply|Use it in a new situation', 'message-circle|Understand|Explain in your own words', 'book-open|Remember|Recall facts and terms'],
    labels: { source: 'Based on a widely used model of learning objectives, simplified.' },
  }),
  ig('ig4c-pyr-business', 'w4cIgPyramid', 'crimson', 'oswald-sourcesans', 'Business strategy pyramid infographic', ['business'], ['strategy', 'mission-vision', 'company-goals', 'pyramid'], {
    kicker: 'Strategy on a page', head: 'From purpose to daily work', brand: 'Harbor Supply Co.', web: 'harborsupply.example',
    items: ['flag|Purpose|Why we exist', 'eye|Vision|Where we are going', 'target|Goals|What we must achieve', 'map|Plans|How we will get there', 'list-checks|Daily work|What we do this week'],
    stats: [{ v: '1', l: 'purpose everyone can say' }, { v: '3', l: 'goals per year' }, { v: '52', l: 'weekly check-ins' }],
  }),
  ig('ig4c-pyr-fitness', 'w4cIgPyramid', 'midnight', 'anton-roboto', 'Fitness pyramid infographic', ['fitness', 'health'], ['fitness-pyramid', 'exercise-guide', 'training', 'health-tips'], {
    kicker: 'Training basics', head: 'The fitness pyramid', brand: 'Iron Hour Gym', web: 'ironhour.example',
    items: ['trophy|Sport skills|Practise what you love', 'dumbbell|Strength|2–3 times a week', 'heart-pulse|Cardio|150 minutes a week', 'footprints|Daily movement|Walk, stretch, take stairs', 'bed|Sleep & food|The foundation of everything'],
    stats: [{ v: '150', l: 'minutes of moderate activity a week (common guideline)' }, { v: '2+', l: 'strength sessions' }, { v: '7–9 h', l: 'sleep for adults' }],
    labels: { source: 'General guidance; check with a professional before starting a new programme.' },
  }),
];
