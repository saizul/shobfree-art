/** W6-B reels, professional + modern tiers (explainer, chart, teaser, reviews, before/after, phone walkthrough, marquee, synthwave, Swiss blocks, stickers). Original copy; brands and numbers are fictional. */
import type { Entry } from '../catalog.ts';
import { reel as r } from './w6b-tags.ts';

const x = (...e: string[]) => ({ tier: 'professional' as const, extra: e });
const m = (...e: string[]) => ({ tier: 'modern' as const, extra: e });

export const W6B_REEL_B: Entry[] = [
  /* ---------- explainer ---------- */
  r('rl6b-exp-money', 'r6Explainer', 'mint', 'jakarta-jakarta', 'Money Habits Explainer Reel', ['finance', 'education'], x('explainer', 'tips', 'listicle', 'money tips', 'budgeting', 'educational'), {
    kicker: 'Money basics', head: '3 habits that make saving easier', items: ['Pay yourself first|Move a small amount on payday, before you spend.', 'Name your pots|“Holiday” is easier to protect than “savings”.', 'Review monthly|Ten minutes on the first Sunday of the month.'], head2: 'General info, not advice. Save this.', cta: 'Follow for more', brand: '@pennywise.app', labels: { tone: 'mint' } }),
  r('rl6b-exp-remote', 'r6Explainer', 'sky', 'jakarta-jakarta', 'Remote Work Tips Explainer Reel', ['business'], x('explainer', 'remote work', 'productivity', 'tips', 'listicle'), {
    kicker: 'Work smarter', head: '4 rules for calmer remote days', items: ['One tab per task|Close what you are not using.', 'Batch your messages|Check twice a day, not every ping.', 'Walk at lunch|Daylight resets your focus.', 'End with a list|Write tomorrow’s first task.'], cta: 'Share with your team', brand: 'Taskpad', labels: { tone: 'cobalt' } }),
  r('rl6b-exp-plants', 'r6Explainer', 'forest', 'poppins-dmsans', 'Houseplant Care Explainer Reel', ['nature'], x('explainer', 'plant care', 'houseplants', 'tips', 'listicle'), {
    kicker: 'Plant care 101', head: 'Why your plant is drooping', items: ['Too much water|Let the top 3 cm dry before watering.', 'Not enough light|Move it closer to a bright window.', 'Root bound|Roots out of the base? Pot up one size.'], cta: 'Ask us anything', brand: '@greenroom.plants', labels: { tone: 'forest' } }),
  r('rl6b-exp-marketing', 'r6Explainer', 'coral', 'grotesk-plex', 'Social Media Tips Explainer Reel', ['marketing'], x('explainer', 'social media tips', 'marketing', 'small business', 'listicle'), {
    kicker: 'Small business', head: '5 post ideas for slow weeks', items: ['Behind the counter|Show how something is made.', 'Meet the team|One person, one fun fact.', 'Customer question|Answer it in one slide.', 'Before and after|Progress beats perfection.', 'Quick poll|Let followers choose.'], cta: 'Save for later', brand: 'Brightline Studio', labels: { tone: 'tangerine', hf: 'grotesk' } }),
  r('rl6b-exp-sleep', 'r6Explainer', 'lavender', 'jakarta-jakarta', 'Better Sleep Explainer Reel', ['health'], x('explainer', 'sleep tips', 'wellness', 'health tips', 'listicle'), {
    kicker: 'Sleep better', head: '3 small changes for deeper sleep', items: ['Same wake time|Even at weekends.', 'Cool, dark room|Around 18 °C works for most.', 'Screens down early|Thirty minutes before bed.'], head2: 'General information — talk to your doctor if sleep is a struggle.', cta: 'Follow for more', brand: 'Stillwater', labels: { tone: 'lilac' } }),

  /* ---------- chart ---------- */
  r('rl6b-chart-sales', 'r6Chart', 'midnight', 'grotesk-plex', 'Monthly Sales Chart Reel', ['business'], x('bar chart', 'data', 'sales report', 'statistics', 'growth'), {
    kicker: 'Monthly update', head: 'Online orders keep climbing', stats: [{ v: '1.2k', l: 'JAN' }, { v: '1.6k', l: 'FEB' }, { v: '1.5k', l: 'MAR' }, { v: '2.1k', l: 'APR' }, { v: '2.8k', l: 'MAY' }], sub: 'May was our best month yet — thank you.', note: 'Sample figures for illustration.', labels: { tone: 'navy' } }),
  r('rl6b-chart-steps', 'r6Chart', 'lime', 'grotesk-plex', 'Weekly Steps Chart Reel', ['fitness', 'health'], x('bar chart', 'fitness data', 'steps', 'weekly progress', 'statistics'), {
    kicker: 'My week', head: 'Steps this week', stats: [{ v: '6k', l: 'MON' }, { v: '8k', l: 'TUE' }, { v: '5k', l: 'WED' }, { v: '11k', l: 'THU' }, { v: '9k', l: 'FRI' }, { v: '14k', l: 'SAT' }], sub: 'Saturday hike did the heavy lifting.', note: 'Edit the bars with your own numbers.', labels: { hi: '5' } }),
  r('rl6b-chart-survey', 'r6Chart', 'sky', 'jakarta-jakarta', 'Survey Results Chart Reel', ['business', 'marketing'], x('survey results', 'bar chart', 'customer research', 'data', 'statistics'), {
    kicker: 'Customer survey', head: 'What you want from us next', stats: [{ v: '62', l: 'APP' }, { v: '48', l: 'DELIV.' }, { v: '35', l: 'GIFTS' }, { v: '21', l: 'CLASSES' }], sub: 'An app is coming this autumn.', note: '% of 1,200 respondents. Sample data.', labels: { tone: 'cobalt', hi: '0' } }),
  r('rl6b-chart-energy', 'r6Chart', 'forest', 'grotesk-plex', 'Solar Output Chart Reel', ['nature', 'science'], x('bar chart', 'solar energy', 'sustainability', 'data', 'statistics'), {
    kicker: 'Rooftop solar', head: 'Our panels in their first summer', stats: [{ v: '310', l: 'JUN' }, { v: '420', l: 'JUL' }, { v: '395', l: 'AUG' }, { v: '280', l: 'SEP' }], sub: 'kWh per month — enough to run the office.', note: 'Illustrative numbers.', labels: { tone: 'forest', hi: '1' } }),
  r('rl6b-chart-reading', 'r6Chart', 'paper', 'dmserif-dmsans', 'Reading Challenge Chart Reel', ['education', 'lifestyle'], x('reading challenge', 'bar chart', 'books', 'progress', 'statistics'), {
    kicker: 'Reading challenge', head: 'Books read each season', stats: [{ v: '4', l: 'WINTER' }, { v: '6', l: 'SPRING' }, { v: '9', l: 'SUMMER' }, { v: '7', l: 'AUTUMN' }], sub: 'Twenty-six books. Summer holidays won.', note: 'Swap in your own reading log.', labels: { tone: 'oat', hi: '2', hf: 'dm' } }),

  /* ---------- teaser ---------- */
  r('rl6b-tea-fest', 'r6Teaser', 'dusk', 'anton-roboto', 'Music Festival Teaser Reel', ['music', 'celebration'], x('festival teaser', 'save the date', 'line-up', 'event promo', 'tickets'), {
    kicker: 'Save the date', head: 'Riverside Fest', head2: 'Line-up', items: ['Saltlight', 'Neon Orchard', 'Low Tide', 'Marlowe & the Tide', 'The Paper Kites Club'], date: '12–14 September', time: 'Gates 12 PM', place: 'North Meadow, Riverton', price: 'From $59', cta: 'Get tickets', brand: 'riversidefest.example', labels: { tiles: '12|SEP|2026', tone: 'plum' } }),
  r('rl6b-tea-summit', 'r6Teaser', 'sky', 'anton-roboto', 'Tech Summit Teaser Reel', ['technology', 'business'], x('conference teaser', 'summit', 'speakers', 'event promo', 'save the date'), {
    kicker: 'Save the date', head: 'Build Forward Summit', head2: 'Speakers', items: ['Ada Kerr', 'Omar Haddad', 'Priya Raman', 'Tomás Herrera', '+ 20 more'], date: '3–4 March 2027', time: '9 AM – 6 PM', place: 'Pier 9 Hall', price: 'Early bird $249', cta: 'Claim a pass', brand: 'buildforward.example', labels: { tiles: '03|MAR|2027', tone: 'cobalt' } }),
  r('rl6b-tea-market', 'r6Teaser', 'terracotta', 'alfa-worksans', 'Night Market Teaser Reel', ['food', 'celebration'], x('night market', 'food market', 'event teaser', 'save the date'), {
    kicker: 'It’s back', head: 'Harbour Night Market', head2: 'On the menu', items: ['Dumplings', 'Wood-fired flatbread', 'Churros', 'Cold brew', 'Live jazz'], date: 'Every Friday in July', time: '5 – 11 PM', place: 'Dockside Yard', price: 'Free entry', cta: 'Plan your visit', brand: '@harbournightmarket', labels: { tiles: 'FRI|JUL|5PM', tone: 'oat', hf: 'alfa-slab-one' } }),
  r('rl6b-tea-run', 'r6Teaser', 'lime', 'anton-roboto', 'City Run Teaser Reel', ['fitness'], x('race teaser', 'running event', 'save the date', 'marathon', 'sign up'), {
    kicker: 'Race day', head: 'Riverton 10K', head2: 'What you get', items: ['Chip timing', 'Finisher medal', 'Tech tee', 'Water every 3 km', 'Pacers'], date: 'Sunday 6 April', time: 'Start 8:00 AM', place: 'Old Bridge', price: '$35 entry', cta: 'Enter now', brand: 'rivertonrun.example', labels: { tiles: '06|APR|8AM' } }),
  r('rl6b-tea-launch', 'r6Teaser', 'royal', 'anton-roboto', 'Product Launch Teaser Reel', ['ecommerce', 'technology'], x('launch teaser', 'coming soon', 'product launch', 'countdown', 'save the date'), {
    kicker: 'Coming soon', head: 'Something new is landing', head2: 'What to expect', items: ['A new colour', 'Longer battery', 'Lighter case', 'Same price', 'Free engraving'], date: 'Thursday 10 October', time: '10 AM online', place: 'pulseaudio.example', price: 'Join the waitlist', cta: 'Notify me', brand: 'Pulse Audio', labels: { tiles: '10|OCT|10AM', tone: 'plum' } }),

  /* ---------- review carousel ---------- */
  r('rl6b-stars-cafe', 'r6Stars', 'paper', 'dmserif-dmsans', 'Cafe Reviews Carousel Reel', ['food', 'business'], x('reviews', 'testimonials', 'five stars', 'social proof', 'customer love'), {
    kicker: 'What regulars say', items: ['Best cardamom bun in town, hands down.|Hannah M.|Regular', 'Staff remember my order every morning.|Jules P.|Neighbour', 'Quiet, bright, great coffee. My office now.|Dev R.|Freelancer'], head: 'Average from 640 local reviews', cta: 'Visit us', brand: '@cornercup.cafe', labels: { avg: '4.9', tone: 'oat' } }),
  r('rl6b-stars-app', 'r6Stars', 'sky', 'jakarta-jakarta', 'App Store Reviews Reel', ['technology'], x('app reviews', 'testimonials', 'five stars', 'social proof', 'saas'), {
    kicker: 'Loved by teams', items: ['Planning went from an hour to fifteen minutes.|Omar H.|Ops lead', 'Finally a list app my whole family uses.|Leila A.|Parent of three', 'Clean, fast and it works offline.|Ben T.|Designer'], head: 'Rated by 12,000 users', cta: 'Try it free', brand: 'Taskpad', labels: { avg: '4.8', tone: 'cobalt', hf: 'jakarta' } }),
  r('rl6b-stars-salon', 'r6Stars', 'blush', 'playfair-lato', 'Salon Client Reviews Reel', ['beauty'], x('salon reviews', 'client testimonials', 'five stars', 'beauty', 'social proof'), {
    kicker: 'Client love', items: ['A cut that grows out beautifully.|Rosa B.|Cut & gloss', 'Calm, kind and so skilled.|Mei L.|Colour', 'I left feeling like myself again.|Ana P.|Restyle'], head: 'From 300+ client reviews', cta: 'Book an appointment', brand: 'Velvet Room Salon', labels: { avg: '5.0', tone: 'blush', hf: 'play' } }),
  r('rl6b-stars-hotel', 'r6Stars', 'royal', 'cinzel-garamond', 'Hotel Guest Reviews Reel', ['travel'], x('guest reviews', 'hotel', 'testimonials', 'five stars', 'hospitality'), {
    kicker: 'From the guest book', items: ['A view we still talk about.|James & Ana|Garden Suite', 'Breakfast worth waking up for.|Priya S.|Two nights', 'Quiet, warm and beautifully kept.|Tom W.|Business stay'], head: 'Guest rating this year', cta: 'Book your stay', brand: 'Hotel Amberly', labels: { avg: '4.9', tone: 'plum', hf: 'garIt' } }),
  r('rl6b-stars-tutor', 'r6Stars', 'mint', 'poppins-dmsans', 'Tutoring Parent Reviews Reel', ['education', 'kids'], x('parent reviews', 'tutoring', 'testimonials', 'education', 'five stars'), {
    kicker: 'Parents say', items: ['Maths is no longer a battle at home.|Leila A.|Year 7 parent', 'Patient, clear and always prepared.|Mark D.|Year 10 parent', 'Grades up, stress down.|Sofia R.|Year 12 parent'], head: 'Average parent rating', cta: 'Book a trial lesson', brand: 'Brightpath Tutors', labels: { avg: '4.9', tone: 'mint' } }),

  /* ---------- before / after ---------- */
  r('rl6b-ba-room', 'r6BeforeAfter', 'stone', 'jakarta-jakarta', 'Room Makeover Before After Reel', ['real-estate', 'lifestyle'], x('before and after', 'makeover', 'renovation', 'interior design', 'transformation'), {
    head: 'A tired living room…', head2: '…now light, warm and calm', items: ['New paint', 'Linen curtains', 'Oak shelves'], cta: 'Book a design call', labels: { photo: 'interior', tone: 'chalk' } }),
  r('rl6b-ba-garden', 'r6BeforeAfter', 'forest', 'poppins-dmsans', 'Garden Makeover Before After Reel', ['nature'], x('before and after', 'garden makeover', 'landscaping', 'transformation'), {
    head: 'Spring clean-up day one', head2: 'Six weeks later', items: ['Raised beds', 'Native plants', 'Gravel path'], cta: 'Get a quote', labels: { photo: 'plants', tone: 'forest' } }),
  r('rl6b-ba-cake', 'r6BeforeAfter', 'candy', 'jakarta-jakarta', 'Cake Decorating Before After Reel', ['food'], x('before and after', 'cake decorating', 'baking', 'transformation', 'process'), {
    head: 'Plain sponge, 9 AM', head2: 'Party ready by noon', items: ['Buttercream', 'Fresh berries', 'Gold leaf'], cta: 'Order a custom cake', labels: { photo: 'bakery', tone: 'blush' } }),
  r('rl6b-ba-hair', 'r6BeforeAfter', 'lavender', 'jakarta-jakarta', 'Salon Transformation Reel', ['beauty'], x('before and after', 'hair transformation', 'salon', 'makeover'), {
    head: 'Before the gloss', head2: 'After: soft, shiny, healthy', items: ['Trim', 'Gloss', 'Blow-dry'], cta: 'Book this look', labels: { photo: 'beauty', tone: 'lilac', before: 'Before', after: 'After' } }),
  r('rl6b-ba-desk', 'r6BeforeAfter', 'slate', 'jakarta-jakarta', 'Desk Setup Before After Reel', ['technology', 'business'], x('before and after', 'desk setup', 'workspace', 'productivity', 'transformation'), {
    head: 'Cable chaos', head2: 'Clean desk, clear head', items: ['Cable tray', 'Monitor arm', 'Desk mat'], cta: 'Shop the setup', labels: { photo: 'workspace', tone: 'navy' } }),

  /* ---------- phone walkthrough ---------- */
  r('rl6b-ph-budget', 'r6Phone', 'mint', 'jakarta-jakarta', 'Budget App Walkthrough Reel', ['finance', 'technology'], x('app walkthrough', 'tutorial', 'how to', 'app demo', 'fintech'), {
    head: 'Budgeting in three taps', brand: 'Pennywise', items: ['Connect your account|Read-only and encrypted.|Accounts', 'Choose your alerts|Get a nudge before you overspend.|Alerts', 'You are all set|Your first weekly summary arrives Monday.|Done'], cta: 'Download free', labels: { tone: 'mint' } }),
  r('rl6b-ph-booking', 'r6Phone', 'coral', 'jakarta-jakarta', 'Booking App Walkthrough Reel', ['business', 'technology'], x('app walkthrough', 'online booking', 'tutorial', 'how to', 'app demo'), {
    head: 'Book a table in seconds', brand: 'Tablely', items: ['Pick a restaurant|Browse by street or cuisine.|Nearby', 'Set your preferences|Window seat? High chair?|Options', 'Booked!|We will send a reminder.|Confirmed'], cta: 'Get the app', labels: { tone: 'tangerine' } }),
  r('rl6b-ph-fitness', 'r6Phone', 'lime', 'grotesk-plex', 'Workout App Walkthrough Reel', ['fitness', 'technology'], x('app walkthrough', 'workout app', 'tutorial', 'fitness tracker', 'app demo'), {
    head: 'Train smarter this month', brand: 'Ironleaf', items: ['Pick a plan|Strength, run or mobility.|Plans', 'Tune your week|Rest days and reminders.|Settings', 'Workout logged|Streak: 12 days.|Nice work'], cta: 'Start free trial', labels: { hf: 'grotesk' } }),
  r('rl6b-ph-shop', 'r6Phone', 'blush', 'jakarta-jakarta', 'Shopping App Walkthrough Reel', ['ecommerce', 'technology'], x('app walkthrough', 'online shopping', 'how to order', 'tutorial', 'app demo'), {
    head: 'Order your weekly flowers', brand: 'Petal Post', items: ['Choose a bouquet|New designs every Monday.|Shop', 'Pick delivery|Same day before 2 PM.|Delivery', 'On its way|Track it live.|Ordered'], cta: 'Shop the app', labels: { tone: 'blush' } }),
  r('rl6b-ph-learn', 'r6Phone', 'sky', 'jakarta-jakarta', 'Language App Walkthrough Reel', ['education', 'technology'], x('app walkthrough', 'language learning', 'tutorial', 'edtech', 'app demo'), {
    head: 'Five minutes a day', brand: 'Wordly', items: ['Pick a language|Twelve to choose from.|Courses', 'Set a daily goal|Gentle reminders, no guilt.|Goals', 'Lesson complete|You learned 8 new words.|Great job'], cta: 'Start learning', labels: { tone: 'cobalt' } }),

  /* ---------- modern: marquee ---------- */
  r('rl6b-mq-sale', 'r6Marquee', 'mono', 'anton-roboto', 'Marquee Type Sale Reel', ['ecommerce'], m('kinetic typography', 'marquee', 'sale reel', 'bold type', 'scrolling text'), {
    head: 'Up to 50% off', sub: 'This weekend only, in store and online.', cta: 'Shop the sale', labels: { word: 'SALE', tone: 'acid' } }),
  r('rl6b-mq-drop', 'r6Marquee', 'mono', 'anton-roboto', 'Marquee Type New Drop Reel', ['fashion'], m('kinetic typography', 'marquee', 'new drop', 'streetwear', 'bold type'), {
    head: 'Drop 05 lands Friday', sub: 'Heavyweight tees and a new cap.', cta: 'Set a reminder', labels: { word: 'DROP 05', tone: 'noir' } }),
  r('rl6b-mq-open', 'r6Marquee', 'mono', 'anton-roboto', 'Marquee Type Now Open Reel', ['food', 'business'], m('kinetic typography', 'marquee', 'now open', 'grand opening', 'bold type'), {
    head: 'Now open on Mill Street', sub: 'Coffee from 7 AM, every day.', cta: 'Find us', labels: { word: 'OPEN', tone: 'plum' } }),
  r('rl6b-mq-gig', 'r6Marquee', 'mono', 'anton-roboto', 'Marquee Type Gig Reel', ['music'], m('kinetic typography', 'marquee', 'gig', 'live tonight', 'bold type'), {
    head: 'Live tonight at The Foundry', sub: 'Doors 7 PM. A few tickets left.', cta: 'Get tickets', labels: { word: 'LIVE', tone: 'navy' } }),
  r('rl6b-mq-hiring', 'r6Marquee', 'mono', 'anton-roboto', 'Marquee Type Hiring Reel', ['business'], m('kinetic typography', 'marquee', 'hiring', 'we are hiring', 'jobs'), {
    head: 'We are hiring baristas', sub: 'Part time, flexible shifts, free coffee.', cta: 'Apply today', labels: { word: 'HIRING', tone: 'forest' } }),

  /* ---------- modern: synthwave ---------- */
  r('rl6b-syn-party', 'r6Synth', 'dusk', 'grotesk-plex', 'Synthwave Party Reel', ['music', 'celebration'], m('synthwave', 'retro futurist', '80s', 'neon', 'party', 'y2k'), {
    kicker: 'Saturday night', head: 'Neon Nights', head2: 'Neon Nights', items: ['Doors|9 PM', 'Music|Synth & disco', 'Dress|Neon or chrome', 'Entry|$10'], cta: 'Get on the list', labels: { tone: 'plum' } }),
  r('rl6b-syn-game', 'r6Synth', 'midnight', 'grotesk-plex', 'Synthwave Game Launch Reel', ['gaming'], m('synthwave', 'retro gaming', 'game launch', 'neon', 'arcade'), {
    kicker: 'New game', head: 'Starline Racer', head2: 'Out now', items: ['Platforms|PC & console', 'Players|1–4', 'Tracks|24', 'Price|$19.99'], cta: 'Play now', labels: { tone: 'acid', sky1: '#071436', sky2: '#2a0f4f' } }),
  r('rl6b-syn-radio', 'r6Synth', 'royal', 'grotesk-plex', 'Synthwave Radio Show Reel', ['music'], m('synthwave', 'radio show', 'podcast', 'retro', 'neon'), {
    kicker: 'Late-night radio', head: 'Midnight Drive', head2: 'Tune in', items: ['Day|Fridays', 'Time|11 PM', 'Host|DJ Kestrel', 'Where|Riverton FM'], cta: 'Listen live', labels: { tone: 'navy' } }),
  r('rl6b-syn-sale', 'r6Synth', 'dusk', 'grotesk-plex', 'Retro Futurist Sale Reel', ['ecommerce'], m('synthwave', 'retro sale', 'neon', 'y2k', '80s'), {
    kicker: 'Summer sale', head: 'Totally 50% off', head2: 'Sale details', items: ['Ends|Sunday', 'Code|RAD50', 'Shipping|Free over $40', 'Returns|30 days'], cta: 'Shop now', labels: { tone: 'plum', sky1: '#1a0b2e', sky2: '#5a1647' } }),
  r('rl6b-syn-class', 'r6Synth', 'midnight', 'grotesk-plex', 'Synthwave Fitness Class Reel', ['fitness'], m('synthwave', 'fitness class', 'spin class', 'neon', 'retro'), {
    kicker: 'New class', head: 'Retro Ride', head2: 'Ride with us', items: ['When|Thu 7 PM', 'Length|45 min', 'Level|All', 'Music|80s only'], cta: 'Book a bike', labels: { tone: 'navy', sky1: '#08122e', sky2: '#33104d' } }),

  /* ---------- modern: Swiss blocks ---------- */
  r('rl6b-blk-agency', 'r6Blocks', 'mono', 'grotesk-plex', 'Swiss Blocks Agency Reel', ['business', 'marketing'], m('swiss style', 'grid', 'agency', 'brand reel', 'typographic'), {
    head: 'We make brands feel clear', items: ['Strategy first', 'Design that lasts', 'Launches that land'], head2: 'Let’s talk', cta: 'Start a project', brand: 'Brightline Studio', labels: { tone: 'swiss' } }),
  r('rl6b-blk-course', 'r6Blocks', 'mono', 'grotesk-plex', 'Swiss Blocks Course Reel', ['education'], m('swiss style', 'online course', 'grid', 'typographic', 'education'), {
    head: 'Typography in four weeks', items: ['Week 1: Hierarchy', 'Week 2: Grids', 'Week 3: Pairing'], head2: 'Enrol before Friday', cta: 'Enrol now', brand: 'Northgate School of Design', labels: { tone: 'cobalt' } }),
  r('rl6b-blk-gallery', 'r6Blocks', 'mono', 'grotesk-plex', 'Swiss Blocks Exhibition Reel', ['music', 'lifestyle'], m('swiss style', 'exhibition', 'gallery', 'grid', 'typographic'), {
    head: 'Posters 1950–1980', items: ['200 works', 'One collection', 'First time shown'], head2: 'Now open', cta: 'Buy tickets', brand: 'Riverton Print Museum', labels: { tone: 'chalk' } }),
  r('rl6b-blk-values', 'r6Blocks', 'mono', 'grotesk-plex', 'Swiss Blocks Company Values Reel', ['business'], m('swiss style', 'company values', 'culture', 'grid', 'typographic'), {
    head: 'How we work', items: ['Say it simply', 'Ship small, often', 'Leave it better'], head2: 'Join us', cta: 'See open roles', brand: 'Greystone Works', labels: { tone: 'butter' } }),
  r('rl6b-blk-menu', 'r6Blocks', 'mono', 'grotesk-plex', 'Swiss Blocks Menu Reel', ['food'], m('swiss style', 'new menu', 'restaurant', 'grid', 'typographic'), {
    head: 'Spring kitchen is open', items: ['Peas & mint', 'Wild garlic gnocchi', 'Rhubarb tart'], head2: 'Book a table', cta: 'Reserve', brand: 'Canteen Nord', labels: { tone: 'swiss', hf: 'inter' } }),

  /* ---------- modern: sticker bomb ---------- */
  r('rl6b-stk-snack', 'r6Stickers', 'sunshine', 'fredoka-nunito', 'Sticker Bomb Snack Launch Reel', ['food', 'ecommerce'], m('stickers', 'playful', 'product launch', 'snack', 'fun'), {
    head: 'New flavour!', cta: 'Grab a pack', labels: { photo: 'food', stickers: 'NEW!|so crunchy|limited run', tone: 'butter' } }),
  r('rl6b-stk-pet', 'r6Stickers', 'candy', 'fredoka-nunito', 'Sticker Bomb Pet Shop Reel', ['lifestyle', 'ecommerce'], m('stickers', 'pet shop', 'playful', 'pet treats', 'fun'), {
    head: 'Treat Tuesday', cta: 'Shop treats', labels: { photo: 'produce', stickers: '2 for 1|good boy|all natural', tone: 'blush' } }),
  r('rl6b-stk-cafe', 'r6Stickers', 'mint', 'fredoka-nunito', 'Sticker Bomb Drink Special Reel', ['food'], m('stickers', 'drink special', 'cafe', 'playful', 'summer'), {
    head: 'Iced matcha is back', cta: 'Order now', labels: { photo: 'tea', stickers: 'BACK!|so fresh|oat milk +0', tone: 'mint' } }),
  r('rl6b-stk-kids', 'r6Stickers', 'sky', 'fredoka-nunito', 'Sticker Bomb Kids Class Reel', ['kids', 'education'], m('stickers', 'kids class', 'playful', 'art class', 'fun'), {
    head: 'Saturday art club', cta: 'Book a spot', labels: { photo: 'school', stickers: 'ages 6–10|messy fun|all materials', tone: 'glacier' } }),
  r('rl6b-stk-beauty', 'r6Stickers', 'lavender', 'fredoka-nunito', 'Sticker Bomb Beauty Haul Reel', ['beauty'], m('stickers', 'beauty haul', 'playful', 'new in', 'fun'), {
    head: 'Haul of the month', cta: 'Shop the haul', labels: { photo: 'beauty', stickers: 'NEW IN|obsessed|under $20', tone: 'lilac' } }),
];
