/** W5-A reels: news flash, daily brief, podcast clips, captions, reviews, hiring, app features. Fictional news, people and brands. */
import type { Entry } from '../catalog.ts';
import { reel as r } from './w5a-tags.ts';

export const W5A_MEDIA: Entry[] = [
  /* ---------- breaking news ---------- */
  r('rl5a-news-park', 'r5Breaking', 'mono', 'oswald-sourcesans', 'Breaking Local News Reel', ['news', 'politics'], ['breaking news', 'news flash', 'local news', 'news update', 'headline'], {
    kicker: 'Breaking', time: 'LIVE · 14:32', head: 'Riverton council approves new riverside park', sub: 'The 12-acre park will open in spring with play areas, a boardwalk and a community garden.', brand: 'RIVERTON NOW', note: 'Bus routes 4 and 7 diverted until Friday · Library open late on Thursday', labels: { photo: 'city' } }),
  r('rl5a-news-weather', 'r5Breaking', 'mono', 'oswald-sourcesans', 'Weather Alert News Flash Reel', ['news', 'nature'], ['weather alert', 'storm warning', 'news flash', 'breaking news', 'safety update'], {
    kicker: 'Weather alert', time: 'UPDATED 06:10', head: 'Heavy rain warning for the coast tonight', sub: 'Up to 60 mm expected after 8 PM. Avoid low roads and check local updates.', brand: 'COAST WEATHER', note: 'Ferry services paused · Schools open as normal · Updates every hour', labels: { photo: 'night', red: '#c2410c' } }),
  r('rl5a-news-sport', 'r5Breaking', 'mono', 'oswald-sourcesans', 'Sports Result News Flash Reel', ['news', 'fitness'], ['sports news', 'match result', 'news flash', 'breaking', 'local team'], {
    kicker: 'Full time', time: 'FINAL · 21:47', head: 'Eastport Harriers win the county cup 3–1', sub: 'A late double from the captain seals the club’s first cup in nine seasons.', brand: 'EASTPORT SPORT', note: 'Victory parade on Saturday at noon · Tickets for the final replay sold out', labels: { photo: 'sports', red: '#1d4ed8' } }),
  r('rl5a-news-tech', 'r5Breaking', 'mono', 'grotesk-plex', 'Tech News Flash Reel', ['news', 'technology'], ['tech news', 'product news', 'news flash', 'update', 'announcement'], {
    kicker: 'Just in', time: 'TODAY · 09:00', head: 'Lumen Tools makes its planner app free for students', sub: 'Every student account gets the full version, no card needed, starting today.', brand: 'TECH BRIEF', note: 'Sign-ups open now · Works offline · Available on web and mobile', labels: { photo: 'tech', red: '#7c3aed', hf: 'grotesk' } }),
  r('rl5a-news-vote', 'r5Breaking', 'mono', 'oswald-sourcesans', 'Election Day Update Reel', ['news', 'politics'], ['election update', 'civic news', 'vote', 'polling stations', 'news flash'], {
    kicker: 'Election day', time: 'POLLS OPEN 7–8', head: 'Polls are open across Lakeview County', sub: 'Bring photo ID. Find your polling station on the county website.', brand: 'LAKEVIEW COUNTY', note: 'Free shuttle from the library every 30 minutes · Accessible booths at every site', labels: { photo: 'city', red: '#0f766e' } }),

  /* ---------- daily brief ---------- */
  r('rl5a-brief-morning', 'r5Brief', 'paper', 'playfair-lato', 'Morning News Brief Reel', ['news'], ['news brief', 'daily news', 'three things to know', 'morning update', 'newsletter'], {
    date: 'Tuesday, 14 April', head: 'Three things to know', items: ['City|New cycle lanes open on Harbour Road this week', 'Weather|Sunny and 19°C, light breeze by the afternoon', 'Culture|The spring book fair returns to Mill Square'], brand: 'The Morning Note' }),
  r('rl5a-brief-business', 'r5Brief', 'ivory', 'dmserif-dmsans', 'Business Brief Reel', ['news', 'business'], ['business news', 'market brief', 'daily brief', 'founders', 'newsletter'], {
    date: 'Friday, 6 June', head: 'This week in small business', items: ['Funding|Local maker grants open for applications', 'Retail|Weekend footfall up across the high street', 'Tips|Why simple pricing pages convert better'], brand: 'Main Street Weekly', labels: { hf: 'dm' } }),
  r('rl5a-brief-science', 'r5Brief', 'sky', 'grotesk-plex', 'Science News Brief Reel', ['news', 'science'], ['science news', 'discovery', 'daily brief', 'research', 'facts'], {
    date: 'Monday, 3 March', head: 'Science, briefly', items: ['Space|Students track a comet from the school roof', 'Nature|Rare orchids bloom again in Fenwick woods', 'Health|Why short walks after meals help digestion'], brand: 'Curious Minds', labels: { hf: 'grotesk' } }),
  r('rl5a-brief-school', 'r5Brief', 'mint', 'poppins-dmsans', 'School News Brief Reel', ['news', 'education'], ['school news', 'parents update', 'weekly brief', 'announcements', 'newsletter'], {
    date: 'Week 12 · Spring term', head: 'Maple Grove this week', items: ['Events|Sports day moved to Thursday', 'Clubs|Robotics club starts after school Monday', 'Reminder|Trip forms due back by Friday'], brand: 'Maple Grove School', labels: { hf: 'fredoka' } }),
  r('rl5a-brief-climate', 'r5Brief', 'forest', 'playfair-lato', 'Climate News Brief Reel', ['news', 'nature'], ['climate news', 'environment', 'green news', 'weekly brief', 'sustainability'], {
    date: 'Earth Week edition', head: 'Good green news', items: ['Energy|Town hall roof now runs on solar', 'Rivers|Volunteers clear 2 tonnes of litter', 'Food|Community fridge opens on Elm Street'], brand: 'Green Hollow Trust' }),

  /* ---------- podcast wave ---------- */
  r('rl5a-pod-business', 'r5Wave', 'midnight', 'grotesk-plex', 'Business Podcast Clip Reel', ['business', 'music'], ['podcast clip', 'audiogram', 'episode teaser', 'podcast', 'interview'], {
    brand: 'Small Wins Podcast', head: 'How we got our first 100 customers', name: 'with Daniel Okafor', quote: 'We did things that did not scale, on purpose, for a whole year.', labels: { ep: 'EP 42' } }),
  r('rl5a-pod-wellness', 'r5Wave', 'lavender', 'dmserif-dmsans', 'Wellness Podcast Clip Reel', ['health', 'music'], ['podcast clip', 'audiogram', 'wellness podcast', 'episode', 'mental health'], {
    brand: 'Soft Hours', head: 'Rest without guilt', name: 'with Dr. Amara Ade', quote: 'Your body keeps the score of every skipped break.', labels: { ep: 'EP 17', hf: 'dm' } }),
  r('rl5a-pod-tech', 'r5Wave', 'lime', 'grotesk-plex', 'Tech Podcast Clip Reel', ['technology', 'music'], ['podcast clip', 'tech podcast', 'audiogram', 'episode', 'developers'], {
    brand: 'Ship It Weekly', head: 'Building calm software', name: 'with Priya Raman', quote: 'The best feature we shipped this year was a setting that turns features off.', labels: { ep: 'EP 88' } }),
  r('rl5a-pod-food', 'r5Wave', 'coral', 'fredoka-nunito', 'Food Podcast Clip Reel', ['food', 'music'], ['podcast clip', 'food podcast', 'audiogram', 'chef interview', 'episode'], {
    brand: 'Table for Two', head: 'The secret to great home bread', name: 'with baker Rosa Vance', quote: 'Time is the ingredient nobody puts on the list.', labels: { ep: 'EP 09', hf: 'fredoka' } }),
  r('rl5a-pod-history', 'r5Wave', 'terracotta', 'playfair-lato', 'Story Podcast Clip Reel', ['education', 'music'], ['podcast clip', 'storytelling', 'audiogram', 'history podcast', 'episode'], {
    brand: 'Long Ago Lane', head: 'The lighthouse keeper’s letters', name: 'narrated by Theo Hart', quote: 'Every night for forty years, she wrote one line to the sea.', labels: { ep: 'EP 23', hf: 'playIt' } }),

  /* ---------- captions ---------- */
  r('rl5a-cap-founder', 'r5Captions', 'paper', 'montserrat-opensans', 'Founder Interview Captions Reel', ['business'], ['subtitles', 'captions', 'talking head', 'interview clip', 'podcast clip', 'multi scene'], {
    name: 'Daniel Okafor', brand: '@smallwinspod', items: ['The first version was honestly embarrassing.', 'But real people used it every single day.', 'That told us more than any plan ever could.'], labels: { hi: 'embarrassing,real,plan' } }),
  r('rl5a-cap-coach', 'r5Captions', 'midnight', 'montserrat-opensans', 'Coach Tip Captions Reel', ['fitness', 'motivation'], ['subtitles', 'captions', 'coach tip', 'talking head', 'motivation'], {
    name: 'Coach Marcus', brand: '@ironleaf.fit', items: ['You do not need a perfect plan.', 'You need a plan you will actually repeat.', 'Three workouts a week. Every week.'], labels: { hi: 'perfect,repeat,every' } }),
  r('rl5a-cap-teacher', 'r5Captions', 'sky', 'jakarta-jakarta', 'Teacher Tip Captions Reel', ['education'], ['subtitles', 'captions', 'study tip', 'teacher', 'learning'], {
    name: 'Ms. Patel', brand: '@studywithpriya', items: ['Re-reading your notes feels productive.', 'Testing yourself actually is productive.', 'Close the book and try to explain it.'], labels: { hi: 'feels,actually,explain', hf: 'jakarta' } }),
  r('rl5a-cap-doctor', 'r5Captions', 'mint', 'poppins-dmsans', 'Health Tip Captions Reel', ['health'], ['subtitles', 'captions', 'health tip', 'talking head', 'wellbeing'], {
    name: 'Dr. Amara Ade', brand: '@wellnotes', items: ['Most people do not need more sleep hacks.', 'They need the same bedtime every night.', 'Boring works. Try it for two weeks.'], labels: { hi: 'hacks,same,boring' } }),
  r('rl5a-cap-chef', 'r5Captions', 'crimson', 'anton-roboto', 'Chef Tip Captions Reel', ['food'], ['subtitles', 'captions', 'chef tip', 'cooking', 'kitchen'], {
    name: 'Chef Rosa', brand: '@tablefortwo', items: ['Stop crowding the pan.', 'Give every piece room to brown.', 'Colour is flavour.'], labels: { hi: 'crowding,room,flavour', hf: 'anton' } }),

  /* ---------- review ---------- */
  r('rl5a-review-cafe', 'r5Review', 'paper', 'dmserif-dmsans', 'Cafe Customer Review Reel', ['food', 'business'], ['customer review', 'testimonial', 'five stars', 'rating', 'social proof'], {
    kicker: 'What guests say', quote: 'The best flat white in town and the friendliest team. My Saturday ritual now.', author: 'Hannah Brooks', role: 'Regular since 2024', note: '4.9 from 860 reviews', brand: 'Kettle & Kiln' }),
  r('rl5a-review-app', 'r5Review', 'sky', 'jakarta-jakarta', 'App Review Testimonial Reel', ['technology', 'business'], ['app review', 'testimonial', 'five stars', 'user review', 'rating'], {
    kicker: 'Loved by planners', quote: 'Finally a planner that does not shout at me. My week feels lighter.', author: 'Marco Silva', role: 'Teacher, Lisbon', note: '4.8 average · 12,000 ratings', brand: 'Tidy Planner', labels: { hf: 'jakarta' } }),
  r('rl5a-review-salon', 'r5Review', 'blush', 'cormorant-vibes', 'Salon Client Review Reel', ['beauty', 'business'], ['client review', 'salon', 'testimonial', 'five stars', 'beauty'], {
    kicker: 'Client love', quote: 'I walked out feeling like the best version of me. Thank you, Lumen team!', author: 'Aisha Rahman', role: 'Colour client', note: 'Rated 5.0 by 320 clients', brand: 'Lumen Hair Studio', labels: { hf: 'garIt' } }),
  r('rl5a-review-course', 'r5Review', 'lavender', 'poppins-dmsans', 'Course Student Review Reel', ['education'], ['student review', 'course testimonial', 'five stars', 'online course', 'feedback'], {
    kicker: 'Student stories', quote: 'I went from zero to my first freelance logo job in six weeks.', author: 'Leo Martins', role: 'Design Basics graduate', note: '2,400 students · 4.9 rating', brand: 'June Learning' }),
  r('rl5a-review-plumber', 'r5Review', 'slate', 'montserrat-opensans', 'Local Service Review Reel', ['business', 'real-estate'], ['customer review', 'local business', 'testimonial', 'trades', 'five stars'], {
    kicker: 'Neighbours recommend', quote: 'Came the same day, fixed the leak in an hour and left the kitchen spotless.', author: 'Peter Lowe', role: 'Eastport homeowner', note: '5.0 from 190 local jobs', brand: 'FlowRight Plumbing', labels: { hf: 'archivo' } }),

  /* ---------- hiring ---------- */
  r('rl5a-hire-cafe', 'r5Hiring', 'terracotta', 'oswald-sourcesans', 'Cafe Hiring Reel', ['business', 'food'], ['hiring', 'job opening', 'we are hiring', 'careers', 'join our team'], {
    kicker: 'Kettle & Kiln', head: "We're hiring", items: ['Barista|Full time', 'Kitchen assistant|Part time', 'Weekend server|Sat–Sun'], cta: 'Apply in store or online', web: 'kettleandkiln.example/jobs', labels: { perks: 'Free coffee|Flexible shifts|Tips shared', hf: 'oswald' } }),
  r('rl5a-hire-startup', 'r5Hiring', 'midnight', 'grotesk-plex', 'Startup Hiring Reel', ['business', 'technology'], ['hiring', 'tech jobs', 'startup careers', 'remote jobs', 'join us'], {
    kicker: 'Lumen Tools', head: 'Join the team', items: ['Product designer|Remote', 'Frontend engineer|Remote', 'Support lead|London'], cta: 'See open roles', web: 'lumentools.example/careers', labels: { perks: '4-day week|Learning budget|Remote first', hf: 'grotesk' } }),
  r('rl5a-hire-retail', 'r5Hiring', 'coral', 'anton-roboto', 'Retail Store Hiring Reel', ['business', 'fashion'], ['hiring', 'retail jobs', 'store staff', 'seasonal jobs', 'now hiring'], {
    kicker: 'Maison Ella', head: 'Now hiring', items: ['Sales associate|Full time', 'Visual merchandiser|Full time', 'Holiday staff|Seasonal'], cta: 'Apply today', web: 'maisonella.example/jobs', labels: { perks: 'Staff discount|Paid training|Career growth', hf: 'anton' } }),
  r('rl5a-hire-clinic', 'r5Hiring', 'ocean', 'jakarta-jakarta', 'Clinic Hiring Reel', ['health', 'business'], ['hiring', 'healthcare jobs', 'nurse', 'clinic careers', 'join us'], {
    kicker: 'Brightside Dental', head: 'Come work with us', items: ['Dental nurse|Full time', 'Receptionist|Part time', 'Hygienist|3 days'], cta: 'Send your CV', web: 'brightside.example/careers', labels: { perks: 'Weekends off|Pension|CPD support', hf: 'jakarta' } }),
  r('rl5a-hire-volunteer', 'r5Hiring', 'forest', 'fredoka-nunito', 'Volunteers Wanted Reel', ['nonprofit'], ['volunteers wanted', 'volunteer', 'charity', 'community', 'join us'], {
    kicker: 'Green Hollow Trust', head: 'Volunteers wanted', items: ['Tree planting|Saturdays', 'Litter pickers|Flexible', 'Event helpers|Monthly'], cta: 'Sign up to help', web: 'greenhollow.example/volunteer', labels: { perks: 'Meet neighbours|Learn skills|Free lunch', hf: 'fredoka' } }),

  /* ---------- app feature phone ---------- */
  r('rl5a-app-planner', 'r5Phone', 'sky', 'jakarta-jakarta', 'Planner App Feature Reel', ['technology', 'business'], ['app feature', 'app promo', 'mobile app', 'product demo', 'saas'], {
    kicker: 'New in Tidy Planner', head: 'Your week at a glance', items: ['Drag to plan', 'Smart reminders', 'Habit streaks', 'Works offline'], cta: 'Try it free' }),
  r('rl5a-app-fitness', 'r5Phone', 'lime', 'grotesk-plex', 'Fitness App Feature Reel', ['fitness', 'technology'], ['fitness app', 'app feature', 'workout tracker', 'mobile app', 'demo'], {
    kicker: 'Ironleaf app', head: 'Train smarter', items: ['Guided workouts', 'Progress charts', 'Rest timer', 'Coach chat'], cta: 'Download now', labels: { hf: 'grotesk' } }),
  r('rl5a-app-budget', 'r5Phone', 'emerald', 'dmserif-dmsans', 'Budget App Feature Reel', ['finance', 'technology'], ['budget app', 'finance app', 'app feature', 'money tracker', 'mobile app'], {
    kicker: 'Calm Cents', head: 'Money, minus the stress', items: ['Auto categories', 'Bill reminders', 'Saving pots', 'Bank-level privacy'], cta: 'Start budgeting', labels: { hf: 'dm' } }),
  r('rl5a-app-recipe', 'r5Phone', 'coral', 'fredoka-nunito', 'Recipe App Feature Reel', ['food', 'technology'], ['recipe app', 'meal planner', 'app feature', 'cooking app', 'mobile app'], {
    kicker: 'Plate Plan', head: 'Dinner, decided', items: ['Weekly meal plan', 'Smart shopping list', 'Step-by-step mode', 'Pantry tracker'], cta: 'Get the app', labels: { hf: 'fredoka' } }),
  r('rl5a-app-language', 'r5Phone', 'lavender', 'poppins-dmsans', 'Language App Feature Reel', ['education', 'technology'], ['language app', 'learning app', 'app feature', 'education app', 'mobile'], {
    kicker: 'Lingo Leaf', head: 'Ten minutes a day', items: ['Bite-size lessons', 'Speaking practice', 'Daily streaks', 'Offline packs'], cta: 'Start learning' }),
];
