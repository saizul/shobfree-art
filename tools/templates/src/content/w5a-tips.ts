/** W5-A reels: tips, listicles, how-to, myths vs facts, stats, polls, FAQs. Original copy; facts are general and sourced fictionally where noted. */
import type { Entry } from '../catalog.ts';
import { reel as r } from './w5a-tags.ts';

export const W5A_TIPS: Entry[] = [
  /* ---------- steps (multi-page) ---------- */
  r('rl5a-steps-latte', 'r5Steps', 'terracotta', 'oswald-sourcesans', 'Latte Art How-To Steps Reel', ['food', 'education'], ['how to', 'tutorial', 'step by step', 'coffee', 'barista tips', 'multi scene'], {
    kicker: 'Barista basics', head: 'Pour your first latte heart', items: ['Steam the milk|Aim for glossy micro-foam, like wet paint.', 'Tilt the cup|Pour from high into the centre to mix.', 'Drop and wiggle|Bring the jug close and let the foam float.', 'Pull through|Lift and cut through the middle to make the heart.'], cta: 'Follow for more', handle: '@kettleandkiln', labels: { hf: 'oswald' } }),
  r('rl5a-steps-budget', 'r5Steps', 'emerald', 'jakarta-jakarta', 'Monthly Budget Steps Reel', ['finance', 'education'], ['budgeting', 'money tips', 'step by step', 'personal finance', 'tutorial'], {
    kicker: 'Money basics', head: 'Build a budget in 4 steps', items: ['List your income|Use what actually lands in your account.', 'Cover the musts|Rent, bills, food and transport first.', 'Pay future you|Move savings on payday, not month-end.', 'Spend the rest freely|Guilt-free, because the plan is done.'], cta: 'Save this', handle: '@calmcents', labels: { hf: 'jakarta', end: 'General education, not financial advice' } }),
  r('rl5a-steps-plant', 'r5Steps', 'mint', 'fredoka-nunito', 'Repot a Plant Steps Reel', ['nature', 'lifestyle'], ['how to', 'plant care', 'gardening tips', 'step by step', 'houseplants'], {
    kicker: 'Plant care', head: 'Repot without the stress', items: ['Water the day before|Moist roots slide out easily.', 'Go one size up|Only 2–5 cm wider than the old pot.', 'Loosen the roots|Gently tease out any circling roots.', 'Fresh mix, light press|Water through and let it drain.'], cta: 'More plant tips', handle: '@greenroom.plants', labels: { hf: 'fredoka' } }),
  r('rl5a-steps-resume', 'r5Steps', 'slate', 'grotesk-plex', 'Resume Tips Steps Reel', ['business', 'education'], ['career tips', 'resume', 'job search', 'step by step', 'cv advice'], {
    kicker: 'Career tips', head: 'Fix your resume in 15 minutes', items: ['Lead with results|Numbers beat duties: "cut costs 18%".', 'One page, clean fonts|Recruiters scan for six seconds.', 'Match the job post|Mirror the key skills they ask for.'], cta: 'Follow for career tips', handle: '@careerdesk', labels: { hf: 'grotesk' } }),
  r('rl5a-steps-skincare', 'r5Steps', 'blush', 'dmserif-dmsans', 'Night Skincare Routine Steps Reel', ['beauty', 'health'], ['skincare routine', 'night routine', 'step by step', 'beauty tips', 'self care'], {
    kicker: 'Night routine', head: 'Four steps before bed', items: ['Cleanse|Massage for sixty seconds, then rinse.', 'Tone|Pat in with your hands, no cotton pad needed.', 'Treat|One serum at a time, let it sink in.', 'Moisturise|Seal it all in and sleep well.'], cta: 'Save your routine', handle: '@softleaf.skin', labels: { hf: 'dm' } }),

  /* ---------- checklist ---------- */
  r('rl5a-check-packing', 'r5Check', 'sky', 'jakarta-jakarta', 'Carry-on Packing Checklist Reel', ['travel'], ['checklist', 'packing list', 'travel tips', 'carry on', 'to do'], {
    kicker: 'Before you fly', head: 'Carry-on checklist', items: ['Passport and boarding pass', 'Charger and power bank', 'Refillable water bottle', 'Liquids in a clear bag', 'Snacks and a warm layer'], note: 'Screenshot this before your next trip.', handle: '@wanderkit' }),
  r('rl5a-check-moving', 'r5Check', 'terracotta', 'poppins-dmsans', 'Moving Day Checklist Reel', ['real-estate', 'lifestyle'], ['checklist', 'moving house', 'new home', 'to do list', 'tips'], {
    kicker: 'Moving soon?', head: 'Moving day checklist', items: ['Photograph the meter readings', 'Pack an open-first box', 'Label boxes by room', 'Keep keys in one pouch', 'Update your address'], note: 'From the team at Harbour Homes.', handle: '@harbourhomes' }),
  r('rl5a-check-wedding', 'r5Check', 'ivory', 'cormorant-vibes', 'Wedding Week Checklist Reel', ['celebration', 'love'], ['checklist', 'wedding planning', 'bride', 'to do', 'wedding tips'], {
    kicker: 'Wedding week', head: 'The final checklist', items: ['Confirm vendor arrival times', 'Break in your shoes', 'Pack an emergency kit', 'Write your vows down', 'Give the rings to someone calm'], note: 'Then breathe. It is going to be lovely.', handle: '@everafterplanning', labels: { hf: 'garIt' } }),
  r('rl5a-check-launch', 'r5Check', 'midnight', 'grotesk-plex', 'Product Launch Checklist Reel', ['business', 'marketing'], ['checklist', 'launch plan', 'startup', 'marketing checklist', 'to do'], {
    kicker: 'Launch week', head: 'Pre-launch checklist', items: ['Landing page tested on mobile', 'Email list warmed up', 'Press kit ready to send', 'Support replies drafted', 'Team knows the launch hour'], note: 'Ship it, then listen.', handle: '@foundernotes', labels: { hf: 'grotesk' } }),
  r('rl5a-check-selfcare', 'r5Check', 'lavender', 'fredoka-nunito', 'Sunday Reset Checklist Reel', ['health', 'lifestyle'], ['checklist', 'sunday reset', 'self care', 'routine', 'wellbeing'], {
    kicker: 'Sunday reset', head: 'Gentle reset list', items: ['Fresh sheets on the bed', 'Plan three easy dinners', 'Ten-minute tidy', 'Walk without your phone', 'Lay out Monday clothes'], note: 'Tick what you can. Skip what you cannot.', handle: '@softhours', labels: { hf: 'fredoka' } }),

  /* ---------- myth vs fact ---------- */
  r('rl5a-myth-water', 'r5Myth', 'ocean', 'grotesk-plex', 'Hydration Myth vs Fact Reel', ['health', 'science'], ['myth vs fact', 'myth busting', 'health tips', 'hydration', 'fact check'], {
    kicker: 'Health myths', head: 'You must drink exactly eight glasses a day.', sub: 'Needs vary with size, activity and weather. Food counts too.', note: 'General information only. Ask your doctor about your own needs.', handle: '@wellnotes' }),
  r('rl5a-myth-carbs', 'r5Myth', 'paper', 'jakarta-jakarta', 'Nutrition Myth vs Fact Reel', ['food', 'health'], ['myth vs fact', 'nutrition', 'diet myths', 'healthy eating', 'fact check'], {
    kicker: 'Nutrition myths', head: 'Eating after 8 PM makes you gain weight.', sub: 'What you eat across the day matters more than the clock.', note: 'General information, not medical advice.', handle: '@plateplan', labels: { hf: 'jakarta' } }),
  r('rl5a-myth-money', 'r5Myth', 'emerald', 'dmserif-dmsans', 'Money Myth vs Fact Reel', ['finance', 'education'], ['myth vs fact', 'money myths', 'saving', 'personal finance', 'fact check'], {
    kicker: 'Money myths', head: 'You need a lot of money to start saving.', sub: 'A small, automatic amount every week builds the habit first.', note: 'General education, not financial advice.', handle: '@calmcents', labels: { hf: 'dm' } }),
  r('rl5a-myth-plants', 'r5Myth', 'mint', 'fredoka-nunito', 'Plant Care Myth vs Fact Reel', ['nature', 'science'], ['myth vs fact', 'plant care', 'gardening', 'houseplants', 'fact check'], {
    kicker: 'Plant myths', head: 'More water means a happier plant.', sub: 'Overwatering is the top cause of houseplant loss. Check the soil first.', note: 'Push a finger 3 cm in: dry means water.', handle: '@greenroom.plants', labels: { hf: 'fredoka' } }),
  r('rl5a-myth-tech', 'r5Myth', 'midnight', 'grotesk-plex', 'Phone Battery Myth vs Fact Reel', ['technology', 'science'], ['myth vs fact', 'tech tips', 'battery', 'smartphone', 'fact check'], {
    kicker: 'Tech myths', head: 'Charging overnight ruins your battery.', sub: 'Modern phones stop at full and manage the charge for you.', note: 'Heat is the real enemy: avoid charging under a pillow.', handle: '@techtidbits' }),

  /* ---------- big stat ---------- */
  r('rl5a-stat-mobile', 'r5Stat', 'sky', 'jakarta-jakarta', 'Mobile Shopping Stat Reel', ['marketing', 'ecommerce'], ['statistic', 'data', 'infographic', 'marketing insight', 'chart'], {
    kicker: 'Store survey 2026', head: 'of our customers now order from their phone.', stats: [{ v: '72', l: 'Phone' }, { v: '21', l: 'Laptop' }, { v: '7', l: 'In store tablet' }], note: 'Source: Northlane customer survey, 1,200 replies (fictional example data).', handle: '@northlane.supply', labels: { big: '72%', hf: 'jakarta' } }),
  r('rl5a-stat-sleep', 'r5Stat', 'royal', 'montserrat-opensans', 'Sleep Survey Stat Reel', ['health', 'science'], ['statistic', 'sleep', 'survey', 'data', 'wellbeing'], {
    kicker: 'Team wellbeing poll', head: 'of our team sleep better on no-meeting Fridays.', stats: [{ v: '64', l: 'Sleep better' }, { v: '28', l: 'No change' }, { v: '8', l: 'Not sure' }], note: 'Internal poll of 85 people at Lumen Tools (example data).', handle: '@lumentools', labels: { big: '64%' } }),
  r('rl5a-stat-recycle', 'r5Stat', 'forest', 'grotesk-plex', 'Recycling Impact Stat Reel', ['nature', 'nonprofit'], ['statistic', 'recycling', 'impact report', 'sustainability', 'data'], {
    kicker: 'Our year in numbers', head: 'tonnes of waste kept out of landfill by volunteers.', stats: [{ v: '18', l: 'Plastic' }, { v: '12', l: 'Paper' }, { v: '6', l: 'Glass' }], note: 'Green Hollow Trust annual report (example figures).', handle: '@greenhollow.trust', labels: { big: '36 t', hf: 'grotesk' } }),
  r('rl5a-stat-reading', 'r5Stat', 'paper', 'playfair-lato', 'Reading Habit Stat Reel', ['education', 'lifestyle'], ['statistic', 'reading', 'library', 'survey', 'data'], {
    kicker: 'Library members told us', head: 'read more since joining our book club.', stats: [{ v: '81', l: 'Read more' }, { v: '15', l: 'About the same' }, { v: '4', l: 'Read less' }], note: 'Fern & Folio member survey (example data).', handle: '@fernandfolio', labels: { big: '81%', hf: 'play' } }),
  r('rl5a-stat-fitness', 'r5Stat', 'lime', 'bebas-inter', 'Workout Progress Stat Reel', ['fitness'], ['statistic', 'fitness progress', 'members', 'challenge results', 'data'], {
    kicker: '30-day challenge results', head: 'of members finished every single session.', stats: [{ v: '58', l: 'All 30 days' }, { v: '31', l: '20+ days' }, { v: '11', l: 'Under 20' }], note: 'Ironleaf Fitness, 240 members (example data).', handle: '@ironleaf.fit', labels: { big: '58%', hf: 'bebas' } }),

  /* ---------- this or that ---------- */
  r('rl5a-vs-coffee-tea', 'r5Versus', 'midnight', 'montserrat-opensans', 'Coffee or Tea Poll Reel', ['food', 'humor'], ['this or that', 'poll', 'would you rather', 'engagement post', 'comment'], {
    head: 'Morning team?', items: ['Coffee', 'Tea'], cta: 'Comment A or B', labels: { photos: 'coffee,tea' } }),
  r('rl5a-vs-beach-mountain', 'r5Versus', 'ocean', 'montserrat-opensans', 'Beach or Mountains Poll Reel', ['travel', 'humor'], ['this or that', 'travel poll', 'vacation', 'would you rather', 'comment'], {
    head: 'Pick your getaway', items: ['Beach', 'Mountains'], cta: 'Vote in the comments', labels: { photos: 'beach,mountain' } }),
  r('rl5a-vs-city-nature', 'r5Versus', 'slate', 'oswald-sourcesans', 'City or Nature Poll Reel', ['travel', 'lifestyle'], ['this or that', 'poll', 'city break', 'nature', 'comment'], {
    head: 'Weekend plans?', items: ['City lights', 'Green trails'], cta: 'Comment A or B', labels: { photos: 'city,nature', hf: 'oswald' } }),
  r('rl5a-vs-books-music', 'r5Versus', 'royal', 'fredoka-nunito', 'Books or Music Poll Reel', ['education', 'music'], ['this or that', 'poll', 'hobbies', 'engagement', 'comment'], {
    head: 'Rainy day pick', items: ['A good book', 'A new album'], cta: 'Tell us in the comments', labels: { photos: 'books,music', hf: 'fredoka' } }),
  r('rl5a-vs-cake-cookies', 'r5Versus', 'candy', 'fredoka-nunito', 'Cake or Cookies Poll Reel', ['food', 'humor'], ['this or that', 'poll', 'dessert', 'bakery', 'comment'], {
    head: 'Dessert dilemma', items: ['Cake', 'Pastries'], cta: 'Comment A or B', labels: { photos: 'bakery,bakery' } }),

  /* ---------- FAQ chat ---------- */
  r('rl5a-chat-shipping', 'r5Chat', 'sky', 'jakarta-jakarta', 'Shipping FAQ Chat Reel', ['ecommerce', 'business'], ['faq', 'customer service', 'chat', 'questions and answers', 'online store'], {
    brand: 'Northlane Supply', head: 'Your top questions', items: ['How long does delivery take?|2–4 working days, tracked.', 'Can I return my order?|Yes, free returns within 30 days.', 'Do you ship abroad?|To 24 countries. Fees at checkout.'], cta: 'More answers in bio' }),
  r('rl5a-chat-clinic', 'r5Chat', 'mint', 'poppins-dmsans', 'Dental Clinic FAQ Chat Reel', ['health', 'business'], ['faq', 'clinic', 'patient questions', 'chat', 'healthcare'], {
    brand: 'Brightside Dental', head: 'You asked, we answered', items: ['Do you take new patients?|Yes, book online any time.', 'Is whitening safe?|With a dentist, yes. We check first.', 'Weekend hours?|Saturdays 9 AM – 1 PM.'], cta: 'Book a check-up' }),
  r('rl5a-chat-course', 'r5Chat', 'lavender', 'fredoka-nunito', 'Online Course FAQ Chat Reel', ['education'], ['faq', 'online course', 'student questions', 'chat', 'enrolment'], {
    brand: 'June Learning', head: 'Course questions', items: ['Do I need experience?|None. We start from zero.', 'How long is each lesson?|About 12 minutes.', 'Do I get a certificate?|Yes, after the final project.'], cta: 'Enrol today', labels: { hf: 'fredoka' } }),
  r('rl5a-chat-gym', 'r5Chat', 'lime', 'grotesk-plex', 'Gym Membership FAQ Chat Reel', ['fitness', 'business'], ['faq', 'gym', 'membership', 'chat', 'questions'], {
    brand: 'Ironleaf Fitness', head: 'New member FAQ', items: ['Can I freeze my plan?|Up to 2 months a year.', 'Are classes included?|All classes, every plan.', 'Is there parking?|Free for 2 hours.'], cta: 'Start a free week', labels: { hf: 'grotesk' } }),
  r('rl5a-chat-rental', 'r5Chat', 'paper', 'dmserif-dmsans', 'Rental FAQ Chat Reel', ['real-estate'], ['faq', 'renting', 'tenant questions', 'chat', 'property'], {
    brand: 'Harbour Homes', head: 'Renting with us', items: ['Are pets allowed?|In most homes, just ask.', 'What is the deposit?|Five weeks of rent.', 'How fast are repairs?|Urgent ones within 24 hours.'], cta: 'See available homes' }),

  /* ---------- notebook ---------- */
  r('rl5a-note-study', 'r5Notebook', 'paper', 'poppins-dmsans', 'Study Tips Notebook Reel', ['education'], ['study tips', 'notebook', 'handwritten', 'students', 'exam prep'], {
    head: 'How I study smarter', items: ['25 minutes on, 5 minutes off', 'Explain it out loud to a wall', 'Test yourself before re-reading', 'Sleep beats one more hour'], note: 'try it this week!', handle: '@studywithpriya' }),
  r('rl5a-note-writing', 'r5Notebook', 'paper', 'poppins-dmsans', 'Writing Tips Notebook Reel', ['education', 'lifestyle'], ['writing tips', 'notebook', 'handwritten', 'authors', 'creative writing'], {
    head: 'Notes for writers', items: ['Write the messy draft fast', 'Cut the first paragraph', 'Read it out loud', 'Let it rest one night'], note: 'then edit with fresh eyes', handle: '@inkandhour' }),
  r('rl5a-note-kitchen', 'r5Notebook', 'paper', 'poppins-dmsans', 'Kitchen Hacks Notebook Reel', ['food', 'lifestyle'], ['kitchen hacks', 'cooking tips', 'notebook', 'handwritten', 'recipe tips'], {
    head: 'Kitchen notes', items: ['Salt pasta water like the sea', 'Rest meat before slicing', 'Freeze herbs in olive oil', 'Toast spices for 30 seconds'], note: 'save for dinner tonight', handle: '@saffronspoon' }),
  r('rl5a-note-money', 'r5Notebook', 'paper', 'poppins-dmsans', 'Saving Tips Notebook Reel', ['finance'], ['money tips', 'saving', 'notebook', 'handwritten', 'budget'], {
    head: 'Little money rules', items: ['Wait 48 hours before big buys', 'Cancel one unused subscription', 'Cook at home three nights', 'Automate savings on payday'], note: 'general tips, not advice', handle: '@calmcents' }),
  r('rl5a-note-garden', 'r5Notebook', 'paper', 'poppins-dmsans', 'Garden Tips Notebook Reel', ['nature'], ['gardening tips', 'notebook', 'handwritten', 'balcony garden', 'plants'], {
    head: 'Balcony garden notes', items: ['Herbs love morning sun', 'Water at the soil, not leaves', 'Pinch basil tops often', 'Use pots with drain holes'], note: 'happy growing!', handle: '@greenroom.plants' }),

  /* ---------- hook + tips ---------- */
  r('rl5a-hook-sleep', 'r5Hook', 'royal', 'anton-roboto', 'Sleep Hack Hook Reel', ['health', 'lifestyle'], ['hook', 'tips', 'sleep hacks', 'wellbeing', 'listicle'], {
    kicker: 'Stop scrolling', head: 'Can not fall asleep? Try this', items: ['Same wake-up time, even on weekends', 'Dim the lights an hour before bed', 'Keep the bedroom cool and dark'], cta: 'Save for tonight', handle: '@wellnotes' }),
  r('rl5a-hook-productivity', 'r5Hook', 'sunshine', 'anton-roboto', 'Productivity Hook Reel', ['business', 'motivation'], ['hook', 'productivity tips', 'work smarter', 'listicle', 'office'], {
    kicker: 'Wait!', head: '3 habits that saved my week', items: ['Plan tomorrow before you log off', 'Batch email twice a day', 'Hardest task before lunch'], cta: 'Follow for more', handle: '@deskwisdom' }),
  r('rl5a-hook-travel', 'r5Hook', 'ocean', 'bebas-inter', 'Travel Hack Hook Reel', ['travel'], ['hook', 'travel hacks', 'tips', 'listicle', 'budget travel'], {
    kicker: 'Before you book', head: 'Flights cheaper with these', items: ['Search in a private window', 'Be flexible by one or two days', 'Set fare alerts early'], cta: 'Save for your next trip', handle: '@wanderkit', labels: { hf: 'bebas' } }),
  r('rl5a-hook-social', 'r5Hook', 'coral', 'anton-roboto', 'Social Media Tips Hook Reel', ['marketing', 'business'], ['hook', 'social media tips', 'content creator', 'listicle', 'marketing'], {
    kicker: 'Small business?', head: 'Post less. Get more.', items: ['Hook in the first second', 'One idea per post', 'Reply to every comment'], cta: 'Save these tips', handle: '@growthgarden' }),
  r('rl5a-hook-cooking', 'r5Hook', 'crimson', 'alfa-worksans', 'Cooking Mistakes Hook Reel', ['food'], ['hook', 'cooking tips', 'kitchen mistakes', 'listicle', 'home cook'], {
    kicker: 'You are doing it wrong', head: 'Fix your fried rice', items: ['Use day-old rice', 'Very hot pan, small batches', 'Soy sauce at the very end'], cta: 'Try it tonight', handle: '@saffronspoon', labels: { hf: 'alfa-slab-one' } }),
];
