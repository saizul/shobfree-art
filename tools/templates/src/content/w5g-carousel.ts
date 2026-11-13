/** W5-G carousels (80, multi-page 5–10 slides): tips, how-to, listicles, case studies, product features, before/after, stats, myths, checklists, quotes, toolkits, timelines, comparisons, glossaries, FAQs, photo stories. Fictional brands; figures are sample data; health/finance copy is general information. */
import type { Entry } from '../catalog.ts';
import { car } from './w5g-tags.ts';

const TIPS = ['tips', 'tips carousel', 'how to', 'educational'];
const LIST = ['listicle', 'list post', 'top list', 'roundup'];

export const W5G_CAROUSEL: Entry[] = [
  /* ---------- notebook tips ---------- */
  car('cr5g-note-study', 'g5Notebook', 'sky', 'poppins-dmsans', 'Study Smarter Notebook Tips Carousel', 'education', [...TIPS, 'study tips', 'students', 'exam prep', 'notebook', 'handwritten'], {
    kicker: 'Exam season', head: 'Seven study habits that actually work', sub: 'Small changes, better grades, less stress.', handle: '@brightdesk.notes',
    items: ['Study in short sprints|Work for 25 minutes, then rest for 5. Your brain keeps more when it gets breaks.', 'Teach it out loud|Explain the topic to a friend or your pet. Gaps show up fast.', 'Test yourself first|Try practice questions before rereading notes. Recall beats review.', 'Mix your subjects|Switching topics in one session helps you remember longer.', 'Sleep on it|A full night of sleep locks in what you learned today.', 'Put the phone away|Out of sight really is out of mind. Use another room.', 'Plan tomorrow tonight|Write three tasks before bed so mornings start fast.'],
    labels: { end: 'Save this for exam week and share it with your study group.' } }),
  car('cr5g-note-plants', 'g5Notebook', 'mint', 'jakarta-jakarta', 'Houseplant Care Notebook Tips Carousel', ['lifestyle', 'nature'], [...TIPS, 'houseplants', 'plant care', 'indoor plants', 'gardening'], {
    kicker: 'Plant parent 101', head: 'Keep your houseplants happy all year', sub: 'Five quick checks for greener leaves.', handle: '@leafandlight.home',
    items: ['Check the soil, not the calendar|Water when the top two centimetres feel dry.', 'Turn the pot weekly|Every side gets light and the plant grows straight.', 'Wipe the leaves|Dust blocks light. A damp cloth once a month helps.', 'Use pots with holes|Standing water rots roots faster than anything.', 'Feed in spring and summer|Most plants rest in winter and need less food.'],
    labels: { hf: 'kalam', end: 'Save this and give your plants a little love today.' } }),
  car('cr5g-note-budget', 'g5Notebook', 'paper', 'grotesk-plex', 'Weekly Budget Habits Notebook Carousel', 'finance', [...TIPS, 'budgeting', 'money tips', 'personal finance', 'saving'], {
    kicker: 'Money notes', head: 'Six tiny habits for a calmer budget', sub: 'General information, not financial advice.', handle: '@pennyjar.club',
    items: ['Pay yourself first|Move a small amount to savings the day you get paid.', 'Name every dollar|Give each part of your income a job before the month starts.', 'Wait 48 hours|Sleep on any purchase you did not plan.', 'Check in on Sundays|Ten minutes a week keeps surprises away.', 'Cancel one subscription|Most of us pay for at least one we forgot.', 'Celebrate small wins|Progress you notice is progress you keep.'],
    labels: { end: 'Save this list and start with just one habit this week.' } }),
  car('cr5g-note-write', 'g5Notebook', 'blush', 'playfair-lato', 'Better Writing Notebook Tips Carousel', ['education', 'marketing'], [...TIPS, 'writing tips', 'copywriting', 'content writing', 'blogging'], {
    kicker: 'Writing desk', head: 'Write clearer in five simple steps', handle: '@inkwell.studio',
    items: ['Lead with the point|Say the main idea in the first sentence.', 'Cut every extra word|If a word adds nothing, it takes something.', 'One idea per paragraph|Short blocks are easier to read on a phone.', 'Read it out loud|Your ear catches what your eye skips.', 'Sleep, then edit|Fresh eyes find the mistakes.'],
    labels: { hf: 'caveat', end: 'Save this before your next draft.' } }, 'ig-post'),
  car('cr5g-note-morning', 'g5Notebook', 'sunshine', 'fredoka-nunito', 'Morning Routine Notebook Carousel', ['lifestyle', 'motivation'], [...TIPS, 'morning routine', 'productivity', 'self care', 'wellbeing'], {
    kicker: 'Rise and shine', head: 'A morning routine you will keep', sub: 'Eight small steps, about 30 minutes.', handle: '@slowmornings.co',
    items: ['Open the curtains|Daylight tells your body the day has started.', 'Drink a glass of water|You wake up a little thirsty every day.', 'Make your bed|One finished task before 7 AM feels great.', 'Stretch for five minutes|Neck, shoulders, back. Nothing fancy.', 'Eat something simple|Fruit, oats or eggs. Keep it easy.', 'Write one goal|Just one thing that would make today good.', 'Skip the news for now|Your first hour belongs to you.', 'Step outside|Even two minutes of fresh air helps.'],
    labels: { hf: 'marker', end: 'Try it for a week and tell us how it feels.' } }),

  /* ---------- editorial listicle ---------- */
  car('cr5g-ed-books', 'g5Editorial', 'paper', 'playfair-lato', 'Autumn Reading List Editorial Carousel', ['education', 'lifestyle'], [...LIST, 'books', 'reading list', 'book club', 'editorial', 'magazine'], {
    kicker: 'The Reading Room', head: 'Six novels for slow autumn evenings', sub: 'Picked by the staff at Hollow Oak Books.', handle: 'hollowoakbooks.example',
    items: ['The Lantern Keeper|A quiet story about a lighthouse, a storm and two brothers who stopped talking.', 'Salt and Paper|Letters between a baker and a sailor over one long winter.', 'North of the River|A small town mystery with a big warm heart.', 'The Glass Orchard|Three generations, one apple farm, and a secret in the cellar.', 'Weekend at Larkspur|Funny, sharp and perfect for one rainy Saturday.', 'Maps of Home|Essays on moving, leaving and finding your people.'],
    labels: { photo: 'books', end: 'Which one goes on your list first?' }, cta: 'Visit the shop this weekend' }),
  car('cr5g-ed-apps', 'g5Editorial', 'mono', 'dmserif-dmsans', 'Best Productivity Apps Editorial Carousel', ['technology', 'business'], [...LIST, 'productivity apps', 'apps', 'tools', 'editorial'], {
    kicker: 'Desk Notes', head: 'Five apps that gave us our evenings back', sub: 'Tested for a month by our small team.', handle: '@desknotes.weekly',
    items: ['Planwise|Turns your to-do list into a calendar plan in one tap.', 'Quietmail|Batches your inbox into two calm deliveries a day.', 'Notely|Simple notes that sync and search instantly.', 'Focusbell|Blocks distracting sites during deep work hours.', 'Tallyhome|Shared lists for groceries, chores and plans.'],
    labels: { hf: 'dm', nf: 'dm-serif-display', end: 'Got a favourite we missed?' }, cta: 'Read the full review at desknotes.example' }),
  car('cr5g-ed-cities', 'g5Editorial', 'terracotta', 'notoserif-playfair', 'Weekend City Breaks Editorial Carousel', 'travel', [...LIST, 'city break', 'weekend trip', 'travel ideas', 'editorial'], {
    kicker: 'Wander Weekly', head: 'Seven city breaks you can do in a weekend', handle: 'wanderweekly.example',
    items: ['Porto Vale|Tiled streets, river views and pastries at every corner.', 'Lakeview|Boat rides at sunrise and a famous night market.', 'Riverton Old Town|Cobblestones, tiny museums and great coffee.', 'Cedar Harbour|Seafood, sea air and sunset walks on the pier.', 'Mont Clair|Hill trails in the morning, wine bars at night.', 'Elmstead|Gardens, galleries and a slow pace you will love.', 'Bayford|Beach mornings and a lively music scene.'],
    labels: { photo: 'city', end: 'Where are you heading next?' }, cta: 'Save this for your next long weekend' }),
  car('cr5g-ed-design', 'g5Editorial', 'ivory', 'cinzel-garamond', 'Interior Design Trends Editorial Carousel', ['lifestyle', 'real-estate'], [...LIST, 'interior design', 'home decor', 'trends', 'editorial'], {
    kicker: 'Home Edit', head: 'Five interior ideas we are loving this year', sub: 'Warm, calm and easy to try at home.', handle: '@homeedit.journal',
    items: ['Soft curves|Round tables, arched mirrors and sofas without sharp corners.', 'Earthy colour|Clay, olive and sand bring warmth to any room.', 'Mixed wood tones|Oak and walnut together look rich, not messy.', 'Statement lighting|One sculptural lamp can carry a whole room.', 'Fewer, better things|Clear surfaces feel like a deep breath.'],
    labels: { photo: 'interior', hf: 'play', end: 'Which idea would you try first?' } }),
  car('cr5g-ed-podcasts', 'g5Editorial', 'dusk', 'playfair-lato', 'Podcasts Worth Your Commute Carousel', ['music', 'education'], [...LIST, 'podcasts', 'podcast list', 'recommendations', 'editorial'], {
    kicker: 'Listen List', head: 'Six podcasts worth your commute', handle: '@listenlist.club',
    items: ['Small Talk Science|Ten-minute episodes on big questions.', 'The Long Table|Chefs talk about the meal that changed them.', 'Side Project Hour|Real people, real side businesses.', 'Quiet History|Stories from the past, told slowly.', 'Money, Plainly|General money talk without the jargon.', 'Field Notes|A walk outside, recorded every week.'],
    labels: { end: 'Tell us what we should listen to next.' } }, 'li-post'),

  /* ---------- how-to path ---------- */
  car('cr5g-steps-coffee', 'g5Steps', 'paper', 'jakarta-jakarta', 'Pour Over Coffee How-To Carousel', 'food', ['how to', 'step by step', 'coffee', 'pour over', 'barista', 'recipe', 'tutorial'], {
    kicker: 'Brew guide', head: 'Make a perfect pour over in six steps', sub: 'You need a dripper, a filter and fresh beans.', handle: '@slowbrew.co',
    items: ['Heat the water|Bring water to just below boiling, about 94 degrees.', 'Rinse the filter|Pour hot water through the paper to warm the dripper.', 'Grind 18 grams|Aim for a medium grind, like sea salt.', 'Let it bloom|Pour 40 ml of water and wait 30 seconds.', 'Pour in circles|Add water slowly until you reach 300 ml.', 'Enjoy it fresh|The best cup is the one you drink right away.'],
    icons: ['lucide:flame', 'lucide:droplets', 'lucide:coffee', 'lucide:timer', 'lucide:rotate-cw', 'lucide:heart'], cta: 'Save this for tomorrow morning', labels: { end: 'Your morning cup just got better.' } }),
  car('cr5g-steps-cv', 'g5Steps', 'slate', 'montserrat-opensans', 'Write a Strong CV How-To Carousel', ['business', 'education'], ['how to', 'step by step', 'cv tips', 'resume tips', 'job search', 'career'], {
    kicker: 'Career guide', head: 'Write a CV that gets read in five steps', handle: '@careerladder.hq',
    items: ['Start with a short summary|Two lines on who you are and what you want next.', 'Show results, not duties|Use numbers: saved, grew, launched, cut.', 'Match the job post|Mirror the skills the employer asks for.', 'Keep it to one or two pages|Recruiters skim. Make it easy.', 'Proofread twice|Then ask a friend to read it once more.'],
    icons: ['lucide:user', 'lucide:trending-up', 'lucide:target', 'lucide:file-text', 'lucide:check-check'], cta: 'Follow for more career tips' }, 'li-post'),
  car('cr5g-steps-garden', 'g5Steps', 'forest', 'poppins-dmsans', 'Start a Balcony Garden How-To Carousel', ['nature', 'lifestyle'], ['how to', 'step by step', 'balcony garden', 'gardening', 'urban garden', 'grow your own'], {
    kicker: 'Grow at home', head: 'Start a balcony garden this weekend', sub: 'Herbs and greens in four easy steps.', handle: '@tinygreen.space',
    items: ['Find your light|Most herbs want six hours of sun a day.', 'Pick big pots|Larger pots dry out slower and roots stay cool.', 'Choose easy plants|Basil, mint, chives and lettuce are great first picks.', 'Water in the morning|Plants drink before the heat of the day.'],
    icons: ['lucide:sun', 'lucide:package-open', 'lucide:sprout', 'lucide:droplet'], cta: 'Tag us in your garden photos' }),
  car('cr5g-steps-email', 'g5Steps', 'lavender', 'jakarta-jakarta', 'Email Newsletter Launch How-To Carousel', 'marketing', ['how to', 'step by step', 'email marketing', 'newsletter', 'small business', 'marketing tips'], {
    kicker: 'Marketing basics', head: 'Launch your first newsletter in six steps', handle: '@growthkit.studio',
    items: ['Pick one clear topic|Readers subscribe for a promise. Make it simple.', 'Choose a schedule|Weekly or monthly. Then stick to it.', 'Add a signup form|Put it on your site, bio and receipts.', 'Write a warm welcome|Tell new readers what to expect.', 'Keep it short|One main story and one call to action.', 'Check what works|Look at opens and clicks, then adjust.'],
    icons: ['lucide:lightbulb', 'lucide:calendar', 'lucide:mail-plus', 'lucide:hand-heart', 'lucide:scissors', 'lucide:chart-column'], cta: 'Follow for weekly marketing tips' }, 'ig-post'),
  car('cr5g-steps-run', 'g5Steps', 'coral', 'oswald-sourcesans', 'First 5K Training How-To Carousel', 'fitness', ['how to', 'step by step', 'running', '5k', 'beginner running', 'training plan'], {
    kicker: 'Couch to 5K', head: 'Run your first 5K in five stages', sub: 'General guidance. Listen to your body.', handle: '@riverside.runclub',
    items: ['Walk with purpose|Start with brisk 30 minute walks, three days a week.', 'Add short jogs|Jog one minute, walk two. Repeat eight times.', 'Stretch the jogs|Build to five minutes of running at a time.', 'Run for time, not speed|Aim for 20 minutes without stopping.', 'Race day|Start slow, smile, and enjoy the finish line.'],
    icons: ['lucide:footprints', 'lucide:activity', 'lucide:trending-up', 'lucide:timer', 'lucide:flag'], cta: 'Join our Saturday group runs', labels: { hf: 'oswald' } }),

  /* ---------- case study ---------- */
  car('cr5g-case-bakery', 'g5Case', 'coral', 'jakarta-jakarta', 'Bakery Rebrand Case Study Carousel', ['business', 'marketing'], ['case study', 'portfolio', 'branding', 'rebrand', 'agency', 'results', 'client work'], {
    brand: 'Northlight Studio', kicker: 'Case study', head: 'How a small bakery doubled its weekend orders', sub: 'Client: Crumb and Co., Riverton',
    items: ['Challenge|Great bread, but a tired look and almost no online orders.', 'Approach|A warm new identity, simple packaging and a one-page order site.', 'Launch|A neighbourhood tasting day and a loyalty card for regulars.'],
    stats: [{ v: '2x', l: 'weekend orders' }, { v: '+64%', l: 'repeat customers' }, { v: '3 wks', l: 'from brief to launch' }, { v: '4.9', l: 'average review score' }],
    quote: 'They understood our bakery better than we did. The new look feels like us.', author: 'Mara Ellis, owner', web: 'northlight.example', labels: { end: 'Planning a rebrand? Let us talk.' } }),
  car('cr5g-case-saas', 'g5Case', 'midnight', 'grotesk-plex', 'SaaS Onboarding Case Study Carousel', ['technology', 'business'], ['case study', 'saas', 'ux design', 'onboarding', 'product design', 'results'], {
    brand: 'Fieldwork UX', kicker: 'Case study', head: 'Cutting onboarding time from 9 days to 2', sub: 'Client: Ledgerly, finance software',
    items: ['Challenge|New customers took over a week to see any value.', 'Research|Twelve interviews showed setup steps nobody needed.', 'Design|A guided checklist and smart defaults replaced a long form.', 'Rollout|We tested with 50 customers before the full launch.'],
    stats: [{ v: '78%', l: 'faster setup' }, { v: '-41%', l: 'support tickets' }, { v: '+22%', l: 'trial to paid' }, { v: '6 wks', l: 'project length' }],
    web: 'fieldwork.example', labels: { hf: 'grotesk', note: 'Sample figures for illustration.' } }, 'li-post'),
  car('cr5g-case-gym', 'g5Case', 'lime', 'anton-roboto', 'Gym Membership Growth Case Study Carousel', ['fitness', 'marketing'], ['case study', 'social media marketing', 'gym marketing', 'growth', 'results'], {
    brand: 'Pulse Social', kicker: 'Client results', head: '300 new members in one season', sub: 'Client: Ironleaf Gym, Lakeview',
    items: ['Challenge|A new gym opening next to two big chains.', 'Idea|Real members, real stories, filmed every week.', 'Offer|A free first week and a bring-a-friend day.'],
    stats: [{ v: '300', l: 'new members' }, { v: '5x', l: 'reach on reels' }, { v: '$18', l: 'cost per signup' }, { v: '92%', l: 'kept after 3 months' }],
    quote: 'Our members became our best ads.', author: 'Dev Ramos, founder', web: 'pulsesocial.example', labels: { hf: 'anton' } }, 'ig-post'),
  car('cr5g-case-ngo', 'g5Case', 'ocean', 'poppins-dmsans', 'Nonprofit Fundraiser Case Study Carousel', ['nonprofit', 'marketing'], ['case study', 'fundraising', 'charity campaign', 'nonprofit marketing', 'impact'], {
    brand: 'Commonground Creative', kicker: 'Impact story', head: 'A clean water campaign that beat its goal', sub: 'Client: Wellspring Trust',
    items: ['Goal|Raise funds for 20 village wells in one month.', 'Story|We followed one family and their walk for water.', 'Channels|Short videos, email updates and a live counter page.', 'Result|The community shared the story further than any ad.'],
    stats: [{ v: '128%', l: 'of the goal raised' }, { v: '26', l: 'wells funded' }, { v: '4,100', l: 'donors' }, { v: '31 days', l: 'campaign' }],
    web: 'commonground.example' }),
  car('cr5g-case-shop', 'g5Case', 'blush', 'dmserif-dmsans', 'Online Boutique Case Study Carousel', ['ecommerce', 'fashion'], ['case study', 'ecommerce', 'online store', 'web design', 'conversion'], {
    brand: 'Atelier Pixel', kicker: 'Case study', head: 'A boutique store that sells while it sleeps', sub: 'Client: Juniper Lane Clothing',
    items: ['Before|Instagram orders by message and lots of missed sales.', 'Build|A fast online store with size guides and easy returns.', 'Growth|Abandoned cart emails and a simple referral code.'],
    stats: [{ v: '+3.1x', l: 'monthly revenue' }, { v: '2.8%', l: 'conversion rate' }, { v: '45%', l: 'orders on mobile' }],
    quote: 'I finally have weekends again.', author: 'June Park, founder', web: 'atelierpixel.example', labels: { hf: 'dm' } }),

  /* ---------- product features ---------- */
  car('cr5g-feat-planner', 'g5Feature', 'lavender', 'jakarta-jakarta', 'Planner App Features Carousel', ['technology', 'business'], ['product features', 'app features', 'product launch', 'mobile app', 'saas', 'feature carousel'], {
    brand: 'Planwise 4', head: 'Your week, planned before you ask', sub: 'Four new features that save hours.', handle: '@planwise.app', web: 'planwise.example',
    items: ['Auto schedule|Drop tasks in and Planwise finds the time for them.', 'Focus blocks|Protect your best hours from meetings.', 'Shared lists|Plan trips, chores and projects with anyone.', 'Weekly review|A calm summary every Friday afternoon.'],
    icons: ['lucide:calendar-clock', 'lucide:shield', 'lucide:users', 'lucide:sparkles'], labels: { photo: 'workspace', end: 'Try Planwise free for 14 days.' } }),
  car('cr5g-feat-bottle', 'g5Feature', 'ocean', 'poppins-dmsans', 'Smart Water Bottle Features Carousel', ['ecommerce', 'health'], ['product features', 'gadget', 'smart bottle', 'hydration', 'product launch'], {
    brand: 'Sipwell', head: 'The bottle that reminds you to drink', sub: 'Pairs with the Sipwell app.', handle: '@sipwell', web: 'sipwell.example',
    items: ['Glow reminders|A soft light pulses when it is time to sip.', 'Tracks every sip|Daily goals sync to your phone.', 'Cold for 24 hours|Double wall steel keeps drinks icy.', 'Two week battery|Charge it less, carry it more.', 'Fits cup holders|Built for cars, bikes and bags.'],
    icons: ['lucide:lightbulb', 'lucide:activity', 'lucide:snowflake', 'lucide:battery-full', 'lucide:car'], labels: { photo: 'fitness' } }),
  car('cr5g-feat-bank', 'g5Feature', 'emerald', 'grotesk-plex', 'Banking App New Features Carousel', ['finance', 'technology'], ['product features', 'fintech', 'banking app', 'app update', 'new features'], {
    brand: 'Coinly', head: 'Banking that explains itself', sub: 'General product information.', handle: '@coinly', web: 'coinly.example',
    items: ['Spending map|See where your money went this month at a glance.', 'Round-up savings|Spare change from each purchase goes to a goal.', 'Bill calendar|Never miss a due date again.', 'Instant card freeze|Lost your card? Freeze it in one tap.'],
    icons: ['lucide:chart-pie', 'lucide:piggy-bank', 'lucide:calendar-days', 'lucide:snowflake'], labels: { hf: 'grotesk' } }, 'li-post'),
  car('cr5g-feat-camera', 'g5Feature', 'midnight', 'montserrat-opensans', 'Travel Camera App Features Carousel', ['technology', 'travel'], ['product features', 'photo app', 'camera app', 'travel photos', 'app launch'], {
    brand: 'Wayframe', head: 'Travel photos that sort themselves', handle: '@wayframe.app', web: 'wayframe.example',
    items: ['Trip albums|Photos group by place and day, automatically.', 'Map view|Retrace every step of your journey.', 'Offline edits|Edit on the plane, sync at the hotel.'],
    icons: ['lucide:images', 'lucide:map', 'lucide:plane'], labels: { photo: 'travel', end: 'Download Wayframe before your next trip.' } }, 'ig-post'),
  car('cr5g-feat-desk', 'g5Feature', 'stone', 'dmserif-dmsans', 'Standing Desk Features Carousel', ['ecommerce', 'business'], ['product features', 'office furniture', 'standing desk', 'workspace', 'product page'], {
    brand: 'Elmwork Desk', head: 'Sit, stand and move all day', sub: 'Five reasons our desk is different.', handle: '@elmwork', web: 'elmwork.example',
    items: ['Quiet motors|Rises in seven seconds at a whisper.', 'Four memory presets|One tap to your perfect height.', 'Solid oak top|Made from responsibly sourced wood.', 'Cable tray built in|No more tangled wires.', 'Ten year warranty|Built to last a decade or more.'],
    icons: ['lucide:volume-x', 'lucide:bookmark', 'lucide:trees', 'lucide:cable', 'lucide:badge-check'], labels: { photo: 'workspace', hf: 'dm' } }),

  /* ---------- before / after ---------- */
  car('cr5g-ba-habits', 'g5BeforeAfter', 'coral', 'jakarta-jakarta', 'Before and After Habits Carousel', ['lifestyle', 'motivation'], ['before and after', 'habits', 'self improvement', 'productivity', 'comparison'], {
    kicker: 'Swap these', head: 'Five habit swaps that change your day', sub: 'Tiny switches, real results.', handle: '@betterdays.club',
    items: ['Scrolling in bed until midnight|Phone charging in the hallway by 10', 'Skipping breakfast|Oats and fruit ready the night before', 'Saying yes to everything|Protecting two evenings a week', 'One giant to-do list|Three priorities each morning', 'Coffee all afternoon|A short walk at 3 PM'] }),
  car('cr5g-ba-room', 'g5BeforeAfter', 'terracotta', 'playfair-lato', 'Room Makeover Before After Carousel', ['real-estate', 'lifestyle'], ['before and after', 'home makeover', 'interior design', 'renovation', 'decor'], {
    kicker: 'Makeover', head: 'One weekend, one living room', handle: '@weekendnest',
    items: ['Cold white bulbs|Warm 2700K lamps at three heights', 'Rug too small for the room|A rug that fits under the sofa legs', 'Bare walls|Two framed prints and a shelf', 'Clutter on every surface|Baskets with labels and lids', 'Curtains hung low|Rods raised close to the ceiling'], labels: { hf: 'play', before: 'Was', after: 'Now' } }),
  car('cr5g-ba-copy', 'g5BeforeAfter', 'slate', 'grotesk-plex', 'Copywriting Before After Carousel', 'marketing', ['before and after', 'copywriting', 'marketing tips', 'headlines', 'writing'], {
    kicker: 'Copy clinic', head: 'Rewrite your headlines like this', handle: '@copyclinic',
    items: ['We are a leading provider of solutions|We fix slow websites in 48 hours', 'Click here to learn more|See the three plans side by side', 'Our product is innovative|Cuts your monthly bills by a third', 'Sign up for our newsletter|One useful tip every Tuesday'], labels: { before: 'Weak', after: 'Strong' } }, 'li-post'),
  car('cr5g-ba-skin', 'g5BeforeAfter', 'blush', 'poppins-dmsans', 'Skincare Routine Swaps Carousel', 'beauty', ['before and after', 'skincare', 'routine', 'beauty tips', 'self care'], {
    kicker: 'Skin notes', head: 'Simple swaps for a gentler routine', sub: 'General tips, not medical advice.', handle: '@softskin.notes',
    items: ['Scrubbing every day|A gentle cleanser morning and night', 'Hot showers|Lukewarm water that keeps moisture in', 'Skipping sunscreen on cloudy days|SPF every single morning', 'Ten new products at once|One new product every two weeks', 'Sleeping in makeup|Two minutes to cleanse, every night'] }, 'ig-post'),
  car('cr5g-ba-desk', 'g5BeforeAfter', 'midnight', 'montserrat-opensans', 'Remote Work Setup Before After Carousel', ['business', 'technology'], ['before and after', 'remote work', 'home office', 'ergonomics', 'work from home'], {
    kicker: 'Home office', head: 'Fix your work-from-home setup', handle: '@remoteready',
    items: ['Laptop on the sofa|Screen at eye level on a stand', 'Kitchen chair|A chair that supports your lower back', 'Dark corner|Desk facing a window', 'Working until bedtime|A shutdown ritual at 6 PM', 'Notifications always on|Two scheduled inbox checks', 'Lunch at the keyboard|Twenty minutes away from the screen'] }),

  /* ---------- stats ---------- */
  car('cr5g-stats-remote', 'g5Stats', 'midnight', 'grotesk-plex', 'Remote Work Stats Carousel', ['business', 'technology'], ['statistics', 'data', 'infographic carousel', 'remote work', 'survey results', 'facts'], {
    kicker: 'Survey 2026', head: 'What remote teams told us this year', sub: '1,200 people at 80 small companies.', handle: '@workpulse.report',
    items: ['72%|say they focus better at home', '3.4|days a week is the favourite office mix', '58%|want fewer, shorter meetings', '41 min|saved on the average daily commute', '86%|would recommend their team to a friend'],
    note: 'Sample data from a fictional survey, for illustration.', cta: 'Get the full report at workpulse.example' }, 'li-post'),
  car('cr5g-stats-ocean', 'g5Stats', 'ocean', 'jakarta-jakarta', 'Ocean Facts Stats Carousel', ['nature', 'science'], ['statistics', 'facts', 'ocean', 'environment', 'did you know'], {
    kicker: 'Ocean week', head: 'The ocean by the numbers', sub: 'Rounded figures from public science sources.', handle: '@bluepage.facts',
    items: ['71%|of the planet is covered by ocean', '80%|of the ocean is still unmapped in detail', '50%|of the oxygen we breathe starts in the sea', '3,700 m|is the average ocean depth'],
    note: 'Rounded, widely cited figures; check current sources before quoting.', cta: 'Share this with an ocean lover' }),
  car('cr5g-stats-shop', 'g5Stats', 'lime', 'anton-roboto', 'Online Shopping Trends Stats Carousel', ['ecommerce', 'marketing'], ['statistics', 'ecommerce trends', 'data', 'marketing insights', 'shopping'], {
    kicker: 'Shop insights', head: 'How our customers shopped this year', handle: '@cartwise.insights',
    items: ['64%|of orders came from phones', '2.3x|more orders on rainy days', '19%|of shoppers used a gift card', '48 h|is the average delivery time', '35%|came back within a month'],
    note: 'Sample data from a fictional store.', labels: { hf: 'anton' } }, 'ig-post'),
  car('cr5g-stats-health', 'g5Stats', 'royal', 'poppins-dmsans', 'Sleep Facts Stats Carousel', 'health', ['statistics', 'sleep', 'health facts', 'wellness', 'data'], {
    kicker: 'Sleep week', head: 'Why sleep matters, in numbers', sub: 'General information, not medical advice.', handle: '@restwell.guide',
    items: ['7–9 h|is the usual adult sleep range', '90 min|is roughly one sleep cycle', '20 min|is a refreshing power nap', '1 in 3|adults say they do not sleep enough'],
    note: 'General, rounded figures for awareness.', cta: 'Save this and go to bed a little earlier' }),
  car('cr5g-stats-cafe', 'g5Stats', 'crimson', 'oswald-sourcesans', 'Coffee Shop Year in Numbers Carousel', ['food', 'business'], ['statistics', 'year in review', 'coffee shop', 'small business', 'thank you'], {
    kicker: 'Our year', head: 'Copper Kettle Cafe, a year in numbers', handle: '@copperkettle.cafe',
    items: ['48,210|cups of coffee poured', '3,900|cinnamon buns baked', '96%|of beans from small farms', '12|local artists on our walls', '1|very happy team'],
    note: 'Thank you for every visit.', cta: 'See you next year', labels: { hf: 'oswald' } }),

  /* ---------- myth vs fact ---------- */
  car('cr5g-myth-fitness', 'g5Myth', 'coral', 'anton-roboto', 'Fitness Myths vs Facts Carousel', 'fitness', ['myth vs fact', 'myths', 'fitness myths', 'workout tips', 'gym'], {
    kicker: 'Gym myths', head: 'Five fitness myths, busted', sub: 'General information, not medical advice.', handle: '@ironleaf.gym',
    items: ['Lifting weights makes you bulky|Building big muscle takes years of focused training and food.', 'You need to work out every day|Rest days are when your muscles recover and grow.', 'Sweat means a better workout|Sweat shows how warm you are, not how hard you worked.', 'Crunches burn belly fat|You cannot choose where fat burns. Whole-body work helps.', 'Stretching prevents all injuries|Warm-ups and good form matter just as much.'], labels: { hf: 'anton' } }),
  car('cr5g-myth-money', 'g5Myth', 'emerald', 'jakarta-jakarta', 'Money Myths vs Facts Carousel', 'finance', ['myth vs fact', 'money myths', 'personal finance', 'budgeting', 'saving'], {
    kicker: 'Money myths', head: 'Money myths that cost you', sub: 'General information, not financial advice.', handle: '@pennyjar.club',
    items: ['You need a big salary to save|Saving is about habits. Small amounts add up.', 'Budgets are boring and strict|A good budget gives you permission to spend.', 'Checking your balance is stressful|Looking often makes money feel calmer.', 'Investing is only for experts|Many people start with simple, low-cost options.'], note: 'General information. Talk to a qualified adviser for your situation.' }),
  car('cr5g-myth-plants', 'g5Myth', 'mint', 'fredoka-nunito', 'Plant Care Myths Carousel', ['nature', 'lifestyle'], ['myth vs fact', 'plant myths', 'houseplants', 'gardening tips'], {
    kicker: 'Plant myths', head: 'Plant care myths, cleared up', handle: '@leafandlight.home',
    items: ['Water every day|Most houseplants prefer drying out a little between drinks.', 'Cacti never need water|They need less, not none. Water deeply, then wait.', 'Big pots help plants grow faster|Too much soil stays wet and can rot roots.', 'Yellow leaves mean too little water|Overwatering is the most common cause.'] }, 'ig-post'),
  car('cr5g-myth-seo', 'g5Myth', 'sky', 'montserrat-opensans', 'SEO Myths vs Facts Carousel', ['marketing', 'technology'], ['myth vs fact', 'seo', 'seo myths', 'digital marketing', 'website tips'], {
    kicker: 'SEO myths', head: 'Six SEO myths to stop believing', handle: '@searchsimple',
    items: ['More keywords means better ranking|Clear, helpful pages beat stuffed ones.', 'SEO is a one-time job|Search changes. Pages need regular care.', 'Longer is always better|The best length is what answers the question.', 'Social likes boost rankings directly|They help people find you, not the ranking itself.', 'You must post every day|Quality and consistency beat volume.', 'Only big brands can rank|Local and niche pages win every day.'] }, 'li-post'),
  car('cr5g-myth-sleep', 'g5Myth', 'royal', 'dmserif-dmsans', 'Sleep Myths vs Facts Carousel', 'health', ['myth vs fact', 'sleep myths', 'sleep tips', 'wellness'], {
    kicker: 'Sleep myths', head: 'Sleep myths keeping you awake', sub: 'General information, not medical advice.', handle: '@restwell.guide',
    items: ['You can catch up on weekends|A regular schedule matters more than long lie-ins.', 'A drink helps you sleep|It can make sleep lighter later in the night.', 'Older adults need less sleep|Most adults still need seven hours or more.', 'Screens are fine if the brightness is low|Content that excites you keeps you awake too.'], labels: { hf: 'dm' } }),

  /* ---------- checklist ---------- */
  car('cr5g-check-move', 'g5Checklist', 'ocean', 'poppins-dmsans', 'Moving House Checklist Carousel', ['real-estate', 'lifestyle'], ['checklist', 'moving checklist', 'new home', 'moving day', 'to do list'], {
    kicker: 'Moving day', head: 'The moving week checklist', sub: 'Tick these off and sleep well on night one.', handle: '@keyandcrate',
    items: ['Book the van|Reserve it at least two weeks ahead and confirm the day before.', 'Pack a first-night box|Chargers, towels, kettle, snacks and bedding.', 'Label every box|Room name and three words about what is inside.', 'Update your address|Bank, work, doctor and subscriptions.', 'Photograph the meters|Take dated photos on move-out and move-in.', 'Meet a neighbour|A friendly hello makes a new place feel like home.'], labels: { unit: 'things to tick off' } }),
  car('cr5g-check-trip', 'g5Checklist', 'sunshine', 'fredoka-nunito', 'Travel Packing Checklist Carousel', 'travel', ['checklist', 'packing list', 'travel tips', 'holiday', 'trip planning'], {
    kicker: 'Pack smart', head: 'Never forget these on a trip', handle: '@carryon.club',
    items: ['Passport and copies|Keep a photo of your passport in your email.', 'Chargers and adapter|One multi-port charger saves space.', 'Medicines|In your hand luggage with the original labels.', 'A light jacket|Planes and evenings are colder than you think.', 'Reusable bottle|Fill it after security.', 'Snacks|Hungry travel is grumpy travel.', 'Offline maps|Download them before you go.'] }, 'ig-post'),
  car('cr5g-check-launch', 'g5Checklist', 'royal', 'jakarta-jakarta', 'Product Launch Checklist Carousel', ['business', 'marketing'], ['checklist', 'launch checklist', 'product launch', 'startup', 'marketing plan'], {
    kicker: 'Launch week', head: 'Your product launch checklist', handle: '@shipitweekly',
    items: ['Landing page live|Clear headline, one call to action, fast on mobile.', 'Email list warmed up|Tell subscribers a launch is coming.', 'Press kit ready|Logo, photos, short story and contact.', 'Support answers written|Top ten questions answered before launch.', 'Launch day plan|Who posts what, and when.'], labels: { unit: 'launch steps' } }, 'li-post'),
  car('cr5g-check-baby', 'g5Checklist', 'blush', 'poppins-dmsans', 'Hospital Bag Checklist Carousel', ['kids', 'health'], ['checklist', 'hospital bag', 'new baby', 'parenting', 'pregnancy'], {
    kicker: 'Almost time', head: 'The hospital bag checklist', sub: 'Pack it by week 36. General tips.', handle: '@littlenest.parents',
    items: ['Documents|ID, birth plan and any notes from your midwife.', 'Comfy clothes|Loose outfits, a robe and slippers.', 'Baby outfits|Two sleepsuits, a hat and a soft blanket.', 'Snacks and water|Labour can be long. Bring favourites.', 'Phone charger|With an extra long cable.', 'Car seat|Fitted in the car before the big day.'] }),
  car('cr5g-check-event', 'g5Checklist', 'lime', 'grotesk-plex', 'Event Planning Checklist Carousel', ['business', 'celebration'], ['checklist', 'event planning', 'event checklist', 'party planning', 'organiser'], {
    kicker: 'Event prep', head: 'Run a stress-free event', handle: '@eventdesk',
    items: ['Lock the date and venue|Everything else depends on it.', 'Send invites early|Six weeks for big events, two for small ones.', 'Confirm suppliers|Food, sound and seating, in writing.', 'Make a run sheet|Minute by minute plan for the day.', 'Plan for rain|Tents, umbrellas or an indoor backup.', 'Say thank you|Follow-up messages within 48 hours.'], labels: { hf: 'grotesk' } }),

  /* ---------- lesson quotes ---------- */
  car('cr5g-lesson-founder', 'g5Lessons', 'paper', 'dmserif-dmsans', 'Lessons From Ten Years in Business Carousel', ['business', 'motivation'], ['quotes carousel', 'lessons', 'business lessons', 'founder', 'entrepreneur', 'advice'], {
    kicker: 'Ten years in', head: 'Ten years of running a small business, in six lessons', handle: '@northbeam.founder',
    items: ['Cash is the oxygen. Watch it every week.|Lesson 1', 'Hire for kindness. You can teach the rest.|Lesson 2', 'Say no to good ideas so great ones get room.|Lesson 3', 'Your first customers are your best teachers.|Lesson 4', 'Rest is part of the plan, not a reward.|Lesson 5', 'Celebrate the small wins out loud.|Lesson 6'], labels: { end: 'Which lesson hits home for you?' } }, 'li-post'),
  car('cr5g-lesson-mind', 'g5Lessons', 'lavender', 'playfair-lato', 'Gentle Reminders Quote Carousel', 'motivation', ['quotes carousel', 'reminders', 'self care', 'mindfulness', 'positive quotes'], {
    kicker: 'Gentle reminders', head: 'Five things to remember on a hard day', handle: '@quietpages',
    items: ['You do not have to finish everything today.|', 'Rest is productive too.|', 'Progress is still progress when it is slow.|', 'You are allowed to change your mind.|', 'Drink some water. Step outside. Breathe.|'], labels: { lesson: 'Reminder', end: 'Send this to someone who needs it.' } }),
  car('cr5g-lesson-design', 'g5Lessons', 'mono', 'grotesk-plex', 'Design Principles Quote Carousel', ['business', 'technology'], ['quotes carousel', 'design principles', 'ux', 'design tips', 'creative'], {
    kicker: 'Studio rules', head: 'Seven design rules we pin above our desks', handle: '@fieldwork.ux',
    items: ['If everything is bold, nothing is.|Rule 1', 'White space is not empty space.|Rule 2', 'Design for the tired user at 11 PM.|Rule 3', 'One screen, one job.|Rule 4', 'Test with five people before fifty.|Rule 5', 'Make the next step obvious.|Rule 6', 'Delete before you decorate.|Rule 7'], labels: { qf: 'space-grotesk', hf: 'grotesk' } }, 'ig-post'),
  car('cr5g-lesson-chef', 'g5Lessons', 'terracotta', 'notoserif-playfair', 'Kitchen Wisdom Quote Carousel', 'food', ['quotes carousel', 'cooking tips', 'chef', 'kitchen', 'food quotes'], {
    kicker: 'From the kitchen', head: 'Things my grandmother taught me about cooking', handle: '@sundaypot',
    items: ['Taste as you go, every single time.|Nana Ruth', 'A sharp knife is a safe knife.|Nana Ruth', 'Salt the pasta water like the sea.|Nana Ruth', 'Let the meat rest. So should the cook.|Nana Ruth', 'Cook for people, not for photos.|Nana Ruth'] }),
  car('cr5g-lesson-run', 'g5Lessons', 'forest', 'oswald-sourcesans', 'Running Lessons Quote Carousel', ['fitness', 'motivation'], ['quotes carousel', 'running', 'motivation', 'marathon', 'lessons'], {
    kicker: 'Mile markers', head: 'What 26 miles taught me', handle: '@longrun.diaries',
    items: ['Start slower than you want to.|Mile 1', 'The middle miles are where races are won.|Mile 13', 'Thank every volunteer you pass.|Mile 18', 'Pain is temporary. Pride stays.|Mile 22', 'Finish with a smile. Someone is watching.|Mile 26'], labels: { qf: 'oswald', hf: 'oswald' } }),

  /* ---------- toolkit ---------- */
  car('cr5g-tool-creator', 'g5Toolkit', 'candy', 'poppins-dmsans', 'Creator Toolkit Resources Carousel', ['marketing', 'technology'], ['toolkit', 'resources', 'tools list', 'content creator', 'creator tools', 'apps'], {
    kicker: 'Creator kit', head: 'Six tools that run my content week', sub: 'Fictional apps, real habits.', handle: '@makeitdaily',
    items: ['Storyline|Plan a month of posts on one board.|Free', 'Clipcut|Trim and caption short videos in minutes.|Free plan', 'Tonebox|Royalty-free music sorted by mood.|Paid', 'Hashlab|Find hashtags people actually follow.|Free', 'Sendlater|Schedule posts across platforms.|Paid', 'Inbox Zero|One place for every comment and message.|Free plan'],
    icons: ['lucide:layout-grid', 'lucide:scissors', 'lucide:list-music', 'lucide:hash', 'lucide:clock', 'lucide:inbox'] }),
  car('cr5g-tool-study', 'g5Toolkit', 'sky', 'jakarta-jakarta', 'Free Study Resources Carousel', 'education', ['toolkit', 'resources', 'study tools', 'students', 'free resources', 'learning'], {
    kicker: 'Free for students', head: 'Five free study tools to try this term', handle: '@brightdesk.notes',
    items: ['Flashdeck|Make flashcards that repeat at the right time.|Free', 'Mindgrid|Turn notes into mind maps.|Free', 'Quietroom|Online study rooms with timers.|Free', 'Citeclean|Format references in one click.|Free', 'Readaloud|Listen to your notes on the bus.|Free'],
    icons: ['lucide:layers', 'lucide:network', 'lucide:timer', 'lucide:quote', 'lucide:headphones'] }, 'ig-post'),
  car('cr5g-tool-kitchen', 'g5Toolkit', 'coral', 'fredoka-nunito', 'Kitchen Essentials Toolkit Carousel', 'food', ['toolkit', 'kitchen essentials', 'cooking tools', 'home cooking', 'list'], {
    kicker: 'Kitchen kit', head: 'Seven tools every home cook needs', handle: '@sundaypot',
    items: ['Chef knife|One good knife beats a block of bad ones.|Must have', 'Cast iron pan|Lasts a lifetime and gets better with use.|Must have', 'Digital scale|Baking without guessing.|Nice to have', 'Microplane|Zest, garlic and hard cheese in seconds.|Nice to have', 'Sheet pan|Dinner for four on one tray.|Must have', 'Instant thermometer|Perfect chicken every time.|Nice to have', 'Wooden spoon|Gentle on pans, kind to hands.|Must have'],
    icons: ['lucide:utensils', 'lucide:cooking-pot', 'lucide:scale', 'lucide:citrus', 'lucide:square', 'lucide:thermometer', 'lucide:soup'] }),
  car('cr5g-tool-remote', 'g5Toolkit', 'slate', 'grotesk-plex', 'Remote Team Toolkit Carousel', ['business', 'technology'], ['toolkit', 'remote work tools', 'team tools', 'collaboration', 'software'], {
    kicker: 'Team stack', head: 'The tools our remote team relies on', handle: '@fernstack',
    items: ['Threadly|Async updates instead of daily calls.|Team plan', 'Whiteroom|A shared whiteboard for messy ideas.|Free plan', 'Shiplog|Release notes everyone reads.|Paid', 'Hellodesk|One inbox for customer questions.|Paid', 'Timezones|See who is awake at a glance.|Free'],
    icons: ['lucide:messages-square', 'lucide:pen-tool', 'lucide:rocket', 'lucide:life-buoy', 'lucide:globe'] }, 'li-post'),
  car('cr5g-tool-photo', 'g5Toolkit', 'dusk', 'montserrat-opensans', 'Photography Gear Toolkit Carousel', ['technology', 'travel'], ['toolkit', 'photography', 'camera gear', 'beginner photography', 'gear list'], {
    kicker: 'In my bag', head: 'Six things in my travel camera bag', handle: '@wayframe.app',
    items: ['A 35 mm lens|Wide enough for streets, close enough for faces.|Main lens', 'Spare batteries|Cold weather drains them fast.|Always', 'Lens cloth|Clean glass, sharp photos.|Always', 'Mini tripod|Night shots without the weight.|Sometimes', 'Rain cover|Weather is not a reason to stop.|Sometimes', 'Notebook|Write down places and names.|Always'],
    icons: ['lucide:aperture', 'lucide:battery', 'lucide:sparkles', 'lucide:triangle', 'lucide:umbrella', 'lucide:notebook-pen'] }),

  /* ---------- timeline ---------- */
  car('cr5g-time-brand', 'g5Timeline', 'ivory', 'cinzel-garamond', 'Brand History Timeline Carousel', ['business', 'retro'], ['timeline', 'history', 'brand story', 'company history', 'anniversary'], {
    kicker: 'Our story', head: 'Fifty years of Hartwell Tailors', sub: 'From one sewing machine to three shops.', handle: '@hartwell.tailors',
    items: ['1976|The first shop|Elena Hartwell opens a tiny workroom above the bakery.', '1988|Wedding suits|Our first bridal collection sells out in a month.', '2002|Next generation|Elena’s son joins and brings modern cuts.', '2015|Made to measure online|Customers book fittings from home.', '2026|Fifty years|Three shops and the same careful stitching.'], cta: 'Visit us for our anniversary week' }),
  car('cr5g-time-roadmap', 'g5Timeline', 'midnight', 'grotesk-plex', 'Product Roadmap Timeline Carousel', ['technology', 'business'], ['timeline', 'roadmap', 'product roadmap', 'startup', 'plans'], {
    kicker: 'Roadmap', head: 'Where Draftly is heading in 2027', handle: '@draftly',
    items: ['Q1|Offline mode|Write anywhere, sync when you are back online.', 'Q2|Team spaces|Shared folders with simple permissions.', 'Q3|Voice notes|Speak a draft and edit it as text.', 'Q4|Public pages|Publish any document as a clean web page.'], cta: 'Vote for features at draftly.example', labels: { hf: 'grotesk' } }, 'li-post'),
  car('cr5g-time-space', 'g5Timeline', 'royal', 'jakarta-jakarta', 'Space Exploration Timeline Carousel', ['science', 'education'], ['timeline', 'space history', 'science history', 'astronomy', 'education'], {
    kicker: 'Space history', head: 'Milestones in space exploration', sub: 'A short, simplified overview.', handle: '@orbitdaily',
    items: ['1957|First satellite|A small metal sphere starts the space age.', '1961|First person in orbit|A single orbit changes everything.', '1969|First Moon landing|Footprints on another world.', '1990|Space telescope|Sharp views of the deep universe.', '1998|Space station begins|Countries build a home in orbit together.', '2021|Flying on Mars|A small helicopter takes off on another planet.'], cta: 'Follow for more science stories' }),
  car('cr5g-time-wedding', 'g5Timeline', 'blush', 'cormorant-vibes', 'Our Love Story Timeline Carousel', ['love', 'celebration'], ['timeline', 'love story', 'wedding', 'couple', 'anniversary'], {
    kicker: 'Our story', head: 'How we got here', sub: 'Sam and Priya', handle: '#samandpriya2027',
    items: ['2019|First hello|A rainy bus stop and one shared umbrella.', '2020|First trip|A tent, a lake and very bad pancakes.', '2023|New home|Two cats, too many plants.', '2026|The question|She said yes on the same bus route.', '2027|Forever|See you at the wedding.'], labels: { hf: 'vibes' } }, 'ig-post'),
  car('cr5g-time-school', 'g5Timeline', 'sunshine', 'fredoka-nunito', 'School Year Timeline Carousel', ['education', 'kids'], ['timeline', 'school year', 'school calendar', 'students', 'parents'], {
    kicker: 'Maple Street Primary', head: 'Our school year at a glance', handle: 'maplestreet.example',
    items: ['Sep|Welcome back|New classes, new friends.', 'Oct|Harvest fair|Games, pies and a pumpkin contest.', 'Dec|Winter concert|Every class sings one song.', 'Mar|Science week|Volcanoes, rockets and slime.', 'May|Sports day|Races, relays and medals.', 'Jul|Summer party|Goodbye to our leavers.'] }),

  /* ---------- comparison ---------- */
  car('cr5g-cmp-rent', 'g5Compare', 'ocean', 'jakarta-jakarta', 'Renting vs Buying Comparison Carousel', ['real-estate', 'finance'], ['comparison', 'vs', 'renting vs buying', 'home buying', 'pros and cons'], {
    kicker: 'Big decision', head: 'Renting or buying a home?', sub: 'General information, not financial advice.', handle: '@keyandcrate',
    items: ['Upfront cost|A deposit and first month.|A down payment plus fees.', 'Flexibility|Move when the lease ends.|Selling takes time.', 'Repairs|The landlord handles them.|They are yours to fix.', 'Long term|Rent may rise each year.|You build ownership over time.'],
    labels: { a: 'Renting', b: 'Buying', end: 'The right answer depends on your plans and budget.' } }),
  car('cr5g-cmp-plans', 'g5Compare', 'lavender', 'poppins-dmsans', 'Basic vs Pro Plan Comparison Carousel', ['technology', 'business'], ['comparison', 'pricing plans', 'saas', 'basic vs pro', 'upgrade'], {
    kicker: 'Pick your plan', head: 'Basic or Pro: which fits you?', handle: '@planwise.app',
    items: ['Projects|Up to 3 projects.|Unlimited projects.', 'Team|Just you.|Up to 25 teammates.', 'Storage|5 GB.|1 TB with backups.', 'Support|Email within 48 hours.|Chat within an hour.'],
    labels: { a: 'Basic', b: 'Pro', end: 'Start on Basic, upgrade any time.' }, cta: 'Compare at planwise.example' }, 'li-post'),
  car('cr5g-cmp-coffee', 'g5Compare', 'paper', 'dmserif-dmsans', 'Espresso vs Pour Over Comparison Carousel', 'food', ['comparison', 'coffee', 'brewing methods', 'espresso', 'pour over'], {
    kicker: 'Coffee clash', head: 'Espresso vs pour over', handle: '@slowbrew.co',
    items: ['Taste|Bold, thick and intense.|Light, clear and bright.', 'Time|About 30 seconds.|About four minutes.', 'Gear|A machine and a grinder.|A dripper and a kettle.', 'Best for|A quick strong lift.|A slow weekend morning.'],
    labels: { a: 'Espresso', b: 'Pour over', end: 'Honestly? Both. Just not at the same time.' } }, 'ig-post'),
  car('cr5g-cmp-train', 'g5Compare', 'coral', 'oswald-sourcesans', 'Cardio vs Strength Training Comparison Carousel', 'fitness', ['comparison', 'cardio vs strength', 'workout', 'fitness tips', 'training'], {
    kicker: 'Training talk', head: 'Cardio or strength training?', sub: 'General information. Most people benefit from both.', handle: '@ironleaf.gym',
    items: ['Heart health|Great for your heart and lungs.|Helps too, especially with circuits.', 'Muscle|Keeps muscles working.|Builds and keeps muscle as you age.', 'Bones|Running helps bone density.|Lifting strengthens bones directly.', 'Time needed|30 minutes, most days.|Two or three sessions a week.'],
    labels: { a: 'Cardio', b: 'Strength', end: 'The best plan mixes both.', hf: 'oswald' } }),
  car('cr5g-cmp-email', 'g5Compare', 'mono', 'grotesk-plex', 'Email vs Social Media Marketing Comparison', 'marketing', ['comparison', 'email marketing', 'social media marketing', 'marketing strategy'], {
    kicker: 'Channel check', head: 'Social media or email?', handle: '@growthkit.studio',
    items: ['Ownership|The platform owns your audience.|You own your list.', 'Reach|Depends on the algorithm.|Lands in every inbox you send to.', 'Speed|Great for quick buzz.|Great for steady sales.', 'Cost|Free to post, paid to grow.|Low cost per message.', 'Best use|Discovery and community.|Loyalty and launches.'],
    labels: { a: 'Social', b: 'Email', end: 'Use social to meet people and email to keep them.' } }),

  /* ---------- glossary ---------- */
  car('cr5g-gloss-invest', 'g5Glossary', 'ivory', 'dmserif-dmsans', 'Investing Glossary Carousel', ['finance', 'education'], ['glossary', 'definitions', 'investing terms', 'finance basics', 'dictionary'], {
    kicker: 'Money words', head: 'Investing words, explained simply', sub: 'General information, not financial advice.', handle: '@pennyjar.club',
    items: ['Asset|/ˈa-set/ noun|Something you own that has value. / Her savings and her bike are both assets.', 'Compound interest|/ˈkom-pound/ noun|Interest you earn on earlier interest. / Small amounts grow faster over time.', 'Diversify|/dy-ˈver-si-fy/ verb|Spread money across different things to lower risk. / Do not keep all your eggs in one basket.', 'Index fund|/ˈin-deks/ noun|A fund that follows a whole market list. / One fund, hundreds of companies.', 'Liquidity|/li-ˈkwi-di-tee/ noun|How quickly something becomes cash. / A savings account is very liquid.'] }),
  car('cr5g-gloss-design', 'g5Glossary', 'mono', 'grotesk-plex', 'Design Terms Glossary Carousel', ['education', 'technology'], ['glossary', 'design terms', 'typography', 'graphic design basics', 'definitions'], {
    kicker: 'Design dictionary', head: 'Design words every beginner hears', handle: '@fieldwork.ux',
    items: ['Kerning|/ˈker-ning/ noun|The space between two letters. / Tighten the kerning in big headlines.', 'Hierarchy|/ˈhy-rar-kee/ noun|The order in which the eye reads things. / The headline should win the hierarchy.', 'Leading|/ˈle-ding/ noun|The space between lines of text. / More leading makes long text calmer.', 'Grid|/grid/ noun|Invisible lines that keep a layout tidy. / Align everything to the grid.', 'Contrast|/ˈkon-trast/ noun|Difference that helps things stand out. / Dark text on light paper has high contrast.', 'Whitespace|/ˈwite-space/ noun|Empty space that lets a design breathe. / Give the logo more whitespace.'], labels: { hf: 'grotesk' } }, 'li-post'),
  car('cr5g-gloss-coffee', 'g5Glossary', 'terracotta', 'playfair-lato', 'Coffee Words Glossary Carousel', 'food', ['glossary', 'coffee terms', 'barista', 'coffee lovers', 'definitions'], {
    kicker: 'Coffee words', head: 'Order like a barista', handle: '@slowbrew.co',
    items: ['Bloom|/bloom/ noun|The bubbles when hot water first meets fresh grounds. / Wait 30 seconds for the bloom.', 'Crema|/ˈkre-ma/ noun|The golden foam on top of an espresso. / Good crema means fresh beans.', 'Cortado|/kor-ˈta-do/ noun|Espresso with an equal splash of warm milk. / A cortado is smaller than a latte.', 'Single origin|/ˈsing-gul/ noun|Beans from one farm or region. / This single origin tastes like berries.'] }, 'ig-post'),
  car('cr5g-gloss-garden', 'g5Glossary', 'forest', 'notoserif-playfair', 'Gardening Terms Glossary Carousel', 'nature', ['glossary', 'gardening terms', 'plants', 'beginner gardener', 'definitions'], {
    kicker: 'Garden words', head: 'Gardening words for beginners', handle: '@tinygreen.space',
    items: ['Annual|/ˈan-yoo-al/ noun|A plant that lives for one season. / Basil is an annual.', 'Perennial|/pe-ˈren-ee-al/ noun|A plant that comes back every year. / Mint is a hardy perennial.', 'Mulch|/mulch/ noun|A layer on top of soil that keeps it moist. / Spread bark mulch in spring.', 'Deadhead|/ˈded-hed/ verb|Remove faded flowers to get more blooms. / Deadhead roses every week.', 'Compost|/ˈkom-post/ noun|Rotted kitchen and garden waste that feeds soil. / Add compost before planting.'] }),
  car('cr5g-gloss-tech', 'g5Glossary', 'midnight', 'jakarta-jakarta', 'Tech Jargon Glossary Carousel', ['technology', 'education'], ['glossary', 'tech terms', 'jargon', 'beginner tech', 'definitions'], {
    kicker: 'Tech talk', head: 'Tech jargon in plain English', handle: '@codecrumbs',
    items: ['API|/ay-pee-eye/ noun|A way for two apps to talk to each other. / The weather app uses an API.', 'Bug|/bug/ noun|A mistake in code that causes a problem. / We fixed the login bug.', 'Cloud|/kloud/ noun|Computers you use over the internet. / Your photos live in the cloud.', 'Encryption|/en-ˈkrip-shun/ noun|Scrambling data so only the right people can read it. / Messages are protected by encryption.', 'Latency|/ˈlay-ten-see/ noun|The delay before data arrives. / Low latency makes calls smooth.', 'Open source|/ˈoh-pen/ adjective|Software whose code anyone can read and improve. / Many tools are open source.'] }),

  /* ---------- FAQ ---------- */
  car('cr5g-faq-shop', 'g5Faq', 'candy', 'poppins-dmsans', 'Online Shop FAQ Carousel', 'ecommerce', ['faq', 'questions and answers', 'customer service', 'online store', 'shipping'], {
    kicker: 'You asked', head: 'Your top shop questions, answered', handle: '@junipers.lane', web: 'juniperlane.example',
    items: ['How long does shipping take?|Most orders arrive in two to four working days.', 'Can I return something?|Yes, within 30 days if it is unworn with tags.', 'Do you ship abroad?|We ship to 18 countries. See the list at checkout.', 'How do I find my size?|Every product page has a size guide with measurements.', 'Do you have gift wrap?|Yes, add it in your basket for a small fee.'] }),
  car('cr5g-faq-clinic', 'g5Faq', 'mint', 'jakarta-jakarta', 'Dental Clinic FAQ Carousel', 'health', ['faq', 'questions and answers', 'dental clinic', 'patients', 'healthcare'], {
    kicker: 'Patient FAQ', head: 'First visit? Here is what to know', sub: 'General information.', handle: '@brightsmile.dental', web: 'brightsmile.example',
    items: ['How early should I arrive?|Ten minutes early to fill in a short form.', 'Does a check-up hurt?|Most check-ups are quick and painless.', 'How often should I visit?|Many people come every six months. We will advise you.', 'Do you see children?|Yes, from their first tooth.'] }, 'ig-post'),
  car('cr5g-faq-gym', 'g5Faq', 'lime', 'oswald-sourcesans', 'Gym Membership FAQ Carousel', 'fitness', ['faq', 'questions and answers', 'gym membership', 'new members', 'fitness'], {
    kicker: 'New member FAQ', head: 'Everything you asked about joining', handle: '@ironleaf.gym',
    items: ['Is there a joining fee?|No joining fee this month.', 'Can I freeze my membership?|Yes, for up to three months a year.', 'Do you offer classes?|Over 40 classes a week, all included.', 'Is there parking?|Free parking behind the building.', 'Can I bring a friend?|Bring a friend free on Fridays.', 'Do you have trainers?|Yes. Your first session is on us.'], labels: { hf: 'oswald' } }),
  car('cr5g-faq-wedding', 'g5Faq', 'ivory', 'cormorant-vibes', 'Wedding Guest FAQ Carousel', ['love', 'celebration'], ['faq', 'wedding faq', 'wedding guests', 'questions', 'wedding info'], {
    kicker: 'Guest FAQ', head: 'Wedding day questions, answered', sub: 'Sam and Priya, June 12, 2027', handle: '#samandpriya2027',
    items: ['What should I wear?|Garden formal. Comfortable shoes for the lawn.', 'Can I bring a plus one?|If your invitation names a guest, yes.', 'Are kids welcome?|We love them, but this is an adults-only evening.', 'Where do I park?|Free parking at Willow House, signposted.', 'Is there a gift list?|Your presence is the gift. A card box will be there.'], labels: { hf: 'garIt' } }, 'ig-post'),
  car('cr5g-faq-app', 'g5Faq', 'sky', 'grotesk-plex', 'App Support FAQ Carousel', 'technology', ['faq', 'app support', 'help center', 'customer support', 'software'], {
    kicker: 'Help center', head: 'Quick answers from our support team', handle: '@draftly', web: 'help.draftly.example',
    items: ['Can I use Draftly offline?|Yes. Changes sync when you reconnect.', 'How do I share a document?|Tap Share, then add a name or copy the link.', 'Is my writing private?|Documents are private unless you share them.', 'Can I export to PDF?|Yes, from the menu on any document.'] }, 'li-post'),

  /* ---------- photo story ---------- */
  car('cr5g-photo-coast', 'g5PhotoStory', 'ocean', 'playfair-lato', 'Coastal Road Trip Photo Story Carousel', 'travel', ['photo story', 'travel diary', 'road trip', 'photo carousel', 'beach', 'travel blog'], {
    kicker: 'Travel diary', head: 'Five days on the coast road', sub: 'Small towns, big views.', handle: '@saltroad.trips',
    items: ['Day 1 – Bayford|We started with sunrise at the pier and fresh donuts.', 'Day 2 – Gull Point|A cliff path walk and a picnic in the wind.', 'Day 3 – Cedar Harbour|Fish and chips and a swim in very cold water.', 'Day 4 – Driftwood Bay|We found a hidden beach at low tide.', 'Day 5 – Home|Sandy shoes, full hearts.'], labels: { photo: 'beach', hf: 'play' }, cta: 'Save this route for summer' }),
  car('cr5g-photo-food', 'g5PhotoStory', 'coral', 'jakarta-jakarta', 'Market Food Tour Photo Story Carousel', 'food', ['photo story', 'food tour', 'street food', 'photo carousel', 'foodie'], {
    kicker: 'Food tour', head: 'Six bites at the Saturday market', handle: '@eatwithjo',
    items: ['Warm bread|The queue starts at 7. Worth it.', 'Fresh fruit|Peaches so ripe they drip.', 'Dumplings|Six for a few coins and pure joy.', 'Cheese stall|Try before you buy, always.', 'Coffee break|A tiny cart with a big line.', 'Dessert|Honey cake to finish.'], labels: { photo: 'food' } }, 'ig-post'),
  car('cr5g-photo-hike', 'g5PhotoStory', 'forest', 'oswald-sourcesans', 'Mountain Hike Photo Story Carousel', ['travel', 'nature'], ['photo story', 'hiking', 'mountain trail', 'photo carousel', 'outdoors', 'adventure'], {
    kicker: 'Trail log', head: 'Summit day on Granite Ridge', handle: '@trailtales',
    items: ['5:30 AM|Headlamps on, coffee in hand.', 'The forest|Two hours of quiet switchbacks.', 'Above the trees|Wind, rocks and huge views.', 'The summit|Cloud below us, sun above.', 'Back down|Tired legs, happy hearts.'], labels: { photo: 'mountain', hf: 'oswald' }, cta: 'Follow for more trail stories' }),
  car('cr5g-photo-home', 'g5PhotoStory', 'stone', 'dmserif-dmsans', 'Home Tour Photo Story Carousel', ['real-estate', 'lifestyle'], ['photo story', 'home tour', 'interior', 'photo carousel', 'house tour'], {
    kicker: 'Home tour', head: 'Inside our little city flat', handle: '@weekendnest',
    items: ['The living room|Morning light and a very loved sofa.', 'The kitchen|Small, but every inch works.', 'Reading corner|One chair, one lamp, many books.', 'The bedroom|Linen, plants and no screens.'], labels: { photo: 'interior', hf: 'dm' } }),
  car('cr5g-photo-city', 'g5PhotoStory', 'midnight', 'montserrat-opensans', 'City Night Walk Photo Story Carousel', ['travel', 'lifestyle'], ['photo story', 'city guide', 'night walk', 'photo carousel', 'urban'], {
    kicker: 'After dark', head: 'A night walk through Riverton', handle: '@citylights.walks',
    items: ['Old Bridge|Start here at sunset for the best colours.', 'Market Lane|Neon signs and noodle bars.', 'The Square|Street music every Friday.', 'River Steps|Quiet water and city lights.', 'Late cafe|Hot chocolate to end the walk.', 'Night bus|The view from the top deck.', 'Home|Already planning the next one.'], labels: { photo: 'night' } }, 'li-post'),
];
