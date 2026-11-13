/** W5-A reels: countdowns and event teasers. Original copy; events, venues and people are fictional. */
import type { Entry } from '../catalog.ts';
import { reel as r } from './w5a-tags.ts';

export const W5A_EVENT: Entry[] = [
  /* ---------- flip clock ---------- */
  r('rl5a-flip-launch', 'r5FlipClock', 'midnight', 'grotesk-plex', 'Launch Countdown Flip Clock Reel', ['technology', 'business'], ['countdown', 'countdown timer', 'flip clock', 'product launch', 'coming soon'], {
    kicker: 'Launching soon', head: 'Volt City One goes live in', time: '05:14:32:09', date: 'Monday 10 March · 9 AM', place: 'Online at voltcity.example', cta: 'Get notified', labels: { hf: 'grotesk' } }),
  r('rl5a-flip-newyear', 'r5FlipClock', 'royal', 'cinzel-garamond', 'New Year Countdown Flip Clock Reel', ['celebration'], ['countdown', 'new year', 'new year eve', 'flip clock', 'party'], {
    kicker: 'Almost there', head: 'Counting down to the new year', time: '00:03:59:59', date: '31 December · Midnight', place: 'Rooftop at The Lumen Hotel', cta: 'Book your spot', labels: { hf: 'cinzel' } }),
  r('rl5a-flip-sale', 'r5FlipClock', 'crimson', 'anton-roboto', 'Sale Ends Flip Clock Reel', ['ecommerce'], ['countdown', 'sale ends', 'last chance', 'flip clock', 'urgency'], {
    kicker: 'Last chance', head: 'Winter sale ends in', time: '01:06:45:12', date: 'Ends Sunday at midnight', place: 'In store and online', cta: 'Shop now', labels: { hf: 'anton', units: 'day|hours|min|sec' } }),
  r('rl5a-flip-wedding', 'r5FlipClock', 'blush', 'cormorant-vibes', 'Wedding Countdown Flip Clock Reel', ['love', 'celebration'], ['countdown', 'wedding countdown', 'save the date', 'flip clock', 'couple'], {
    kicker: 'Ava & Leo', head: 'Until we say I do', time: '42:10:05:30', date: 'Saturday 20 September', place: 'Willow Barn, Ashford', cta: 'RSVP', labels: { hf: 'vibes' } }),
  r('rl5a-flip-marathon', 'r5FlipClock', 'lime', 'oswald-sourcesans', 'Race Day Countdown Flip Clock Reel', ['fitness', 'celebration'], ['countdown', 'race day', 'marathon', 'flip clock', 'running'], {
    kicker: 'Riverside 10K', head: 'Race day starts in', time: '09:20:00:00', date: 'Sunday 6 April · 8 AM', place: 'Start line: Riverside Park', cta: 'Register now', labels: { hf: 'oswald' } }),

  /* ---------- calendar page ---------- */
  r('rl5a-cal-meetup', 'r5CalPage', 'ocean', 'dmserif-dmsans', 'Community Meetup Save the Date Reel', ['business', 'technology'], ['save the date', 'calendar', 'meetup', 'event teaser', 'community'], {
    head: 'Design & Coffee Meetup', time: '6:30 PM', place: 'The Loft, 12 Dock Street', cta: 'Save your seat', labels: { month: 'April', day: '18', weekday: 'Thursday' } }),
  r('rl5a-cal-market', 'r5CalPage', 'terracotta', 'playfair-lato', 'Farmers Market Date Reel', ['food', 'nature'], ['save the date', 'calendar', 'farmers market', 'event', 'weekend'], {
    head: 'Harvest Market Day', time: '8 AM – 2 PM', place: 'Mill Square', cta: 'Add to calendar', labels: { month: 'October', day: '05', weekday: 'Saturday', hf: 'playIt' } }),
  r('rl5a-cal-parents', 'r5CalPage', 'sky', 'poppins-dmsans', 'School Event Date Reel', ['education', 'kids'], ['save the date', 'school event', 'parents evening', 'calendar', 'reminder'], {
    head: 'Parents Evening', time: '4 – 7 PM', place: 'Maple Grove School Hall', cta: 'Book a slot', labels: { month: 'March', day: '12', weekday: 'Wednesday', hf: 'fredoka' } }),
  r('rl5a-cal-bday', 'r5CalPage', 'candy', 'fredoka-nunito', 'Birthday Party Date Reel', ['celebration', 'kids'], ['save the date', 'birthday party', 'calendar', 'invitation', 'kids party'], {
    head: 'Mia turns 7!', time: '2 PM', place: 'Bounce Barn, Elm Road', cta: 'RSVP to Jen', labels: { month: 'July', day: '27', weekday: 'Sunday', hf: 'lilita' } }),
  r('rl5a-cal-blood', 'r5CalPage', 'crimson', 'montserrat-opensans', 'Blood Drive Date Reel', ['health', 'nonprofit'], ['save the date', 'blood drive', 'donate', 'community event', 'calendar'], {
    head: 'Community Blood Drive', time: '10 AM – 4 PM', place: 'Eastport Civic Centre', cta: 'Book a time', labels: { month: 'May', day: '09', weekday: 'Friday', hf: 'archivo' } }),

  /* ---------- ticket ---------- */
  r('rl5a-ticket-concert', 'r5Ticket', 'dusk', 'bebas-inter', 'Concert Ticket Reel', ['music', 'celebration'], ['concert', 'ticket', 'gig', 'live music', 'tickets on sale'], {
    kicker: 'Tickets on sale', head: 'Midnight Harbour Live', sub: 'with special guest Nova Lane', date: '14 JUN', time: '7 PM', place: 'Eastport Arena', cta: 'Get tickets', labels: { seat: 'GA' } }),
  r('rl5a-ticket-film', 'r5Ticket', 'midnight', 'oswald-sourcesans', 'Film Night Ticket Reel', ['music', 'lifestyle'], ['movie night', 'film screening', 'ticket', 'cinema', 'outdoor film'], {
    kicker: 'Outdoor cinema', head: 'Film Under the Stars', sub: 'Bring a blanket, we bring popcorn', date: '02 AUG', time: '8:30 PM', place: 'Linden Park Lawn', cta: 'Reserve a spot', labels: { seat: 'Free', hf: 'oswald' } }),
  r('rl5a-ticket-theatre', 'r5Ticket', 'crimson', 'cinzel-garamond', 'Theatre Show Ticket Reel', ['celebration', 'elegant'], ['theatre', 'play', 'ticket', 'stage show', 'opening night'], {
    kicker: 'Opening night', head: 'The Paper Lighthouse', sub: 'A new play by the Old Town Players', date: '21 NOV', time: '7:30 PM', place: 'Old Town Playhouse', cta: 'Book seats', labels: { seat: 'Row F', seatLabel: 'Seat', hf: 'cinzel' } }),
  r('rl5a-ticket-conf', 'r5Ticket', 'sky', 'jakarta-jakarta', 'Conference Pass Ticket Reel', ['business', 'technology'], ['conference', 'event pass', 'ticket', 'summit', 'early bird'], {
    kicker: 'Early-bird passes', head: 'Build Summit 2027', sub: 'Two days of talks for product teams', date: '16 SEP', time: '9 AM', place: 'Harbour Convention Hall', cta: 'Grab a pass', labels: { seat: 'Full pass', seatLabel: 'Pass', hf: 'jakarta' } }),
  r('rl5a-ticket-comedy', 'r5Ticket', 'sunshine', 'alfa-worksans', 'Comedy Night Ticket Reel', ['humor', 'celebration'], ['comedy night', 'stand up', 'ticket', 'open mic', 'night out'], {
    kicker: 'Laughs guaranteed', head: 'Open Mic Comedy', sub: 'Five comics, one very small stage', date: '08 MAR', time: '8 PM', place: 'The Crooked Spoon', cta: 'Get tickets', labels: { seat: '$12', seatLabel: 'Entry', hf: 'alfa-slab-one' } }),

  /* ---------- lineup ---------- */
  r('rl5a-lineup-festival', 'r5Lineup', 'midnight', 'bebas-inter', 'Music Festival Lineup Reel', ['music', 'celebration'], ['festival lineup', 'music festival', 'line up', 'concert', 'summer festival'], {
    kicker: 'Summer 2027', head: 'Tidewater Fest', items: ['Midnight Harbour', 'Nova Lane', 'The Paper Kites Club', 'Juno & the Echoes', 'Saltwater Choir', 'DJ Marlow', 'Amber Fields'], date: '18 – 20 July', place: 'Tidewater Meadows' }),
  r('rl5a-lineup-jazz', 'r5Lineup', 'royal', 'playfair-lato', 'Jazz Night Lineup Reel', ['music', 'elegant'], ['jazz night', 'lineup', 'live music', 'concert series', 'bar'], {
    kicker: 'Fridays in October', head: 'Blue Lantern Jazz', items: ['Ellis Moore Trio', 'Rosa Vance Quartet', 'Sam Okoro', 'The Late Hours', 'Mira Chen'], date: 'Every Friday · 9 PM', place: 'The Blue Lantern Bar', labels: { hf: 'playIt' } }),
  r('rl5a-lineup-talks', 'r5Lineup', 'slate', 'grotesk-plex', 'Conference Speakers Lineup Reel', ['business', 'technology'], ['speaker lineup', 'conference', 'tech talks', 'agenda', 'summit'], {
    kicker: 'Speakers announced', head: 'Build Summit', items: ['Priya Raman', 'Daniel Okafor', 'Lena Cho', 'Marcus Hale', 'Iris Moreau', 'Theo Hart'], date: '16 – 17 September', place: 'Harbour Convention Hall', labels: { hf: 'grotesk' } }),
  r('rl5a-lineup-food', 'r5Lineup', 'terracotta', 'oswald-sourcesans', 'Food Festival Vendors Lineup Reel', ['food', 'celebration'], ['food festival', 'vendors', 'lineup', 'street food', 'market'], {
    kicker: 'Who is cooking', head: 'Street Eats Weekend', items: ['Saffron Spoon', 'Tacos Luna', 'Dumpling Lab', 'Crumb & Co', 'Smoke Yard BBQ', 'Gelato Dolce'], date: '9 – 10 August', place: 'Old Rail Yard', labels: { hf: 'oswald' } }),
  r('rl5a-lineup-indie', 'r5Lineup', 'dusk', 'anton-roboto', 'Indie Gig Lineup Reel', ['music'], ['gig lineup', 'indie music', 'live bands', 'night', 'tickets'], {
    kicker: 'One night only', head: 'Loud Little Night', items: ['Static Bloom', 'Paper Planes', 'Hollow Pines', 'Vera & the Vans', 'Glow Club'], date: 'Saturday 15 March', place: 'The Warehouse Stage', labels: { hf: 'anton' } }),

  /* ---------- webinar ---------- */
  r('rl5a-webinar-marketing', 'r5Webinar', 'sky', 'jakarta-jakarta', 'Marketing Webinar Reel', ['marketing', 'business'], ['webinar', 'live session', 'online event', 'register', 'workshop'], {
    kicker: 'Free webinar', head: 'Email that people actually open', name: 'Priya Raman', role: 'Growth lead, Lumen Tools', date: 'Thu 24 April', time: '1 PM GMT', cta: 'Register free', web: 'lumentools.example/live' }),
  r('rl5a-webinar-finance', 'r5Webinar', 'emerald', 'dmserif-dmsans', 'Personal Finance Live Session Reel', ['finance', 'education'], ['webinar', 'money class', 'live session', 'online workshop', 'register'], {
    kicker: 'Live class', head: 'Your first budget, together', name: 'Daniel Okafor', role: 'Money coach', date: 'Tue 6 May', time: '7 PM EST', cta: 'Save my seat', web: 'calmcents.example', labels: { hf: 'dm' } }),
  r('rl5a-webinar-health', 'r5Webinar', 'mint', 'poppins-dmsans', 'Health Talk Live Reel', ['health'], ['webinar', 'health talk', 'live q&a', 'wellbeing', 'online event'], {
    kicker: 'Live Q&A', head: 'Sleep better in seven days', name: 'Dr. Amara Ade', role: 'Sleep specialist', date: 'Wed 14 May', time: '6 PM', cta: 'Join for free', web: 'wellnotes.example' }),
  r('rl5a-webinar-design', 'r5Webinar', 'lavender', 'grotesk-plex', 'Design Workshop Live Reel', ['technology', 'education'], ['webinar', 'design workshop', 'live demo', 'online class', 'ux'], {
    kicker: 'Live workshop', head: 'Design a logo in one hour', name: 'Iris Moreau', role: 'Brand designer', date: 'Sat 17 May', time: '11 AM', cta: 'Reserve a spot', web: 'studioiris.example', labels: { hf: 'grotesk' } }),
  r('rl5a-webinar-career', 'r5Webinar', 'slate', 'montserrat-opensans', 'Career Panel Live Reel', ['business', 'education'], ['webinar', 'career panel', 'job search', 'live event', 'students'], {
    kicker: 'Live panel', head: 'Landing your first tech job', name: 'Marcus Hale', role: 'Hiring manager', date: 'Mon 2 June', time: '5 PM', cta: 'Sign up', web: 'careerdesk.example', labels: { hf: 'archivo' } }),

  /* ---------- days left ---------- */
  r('rl5a-days-exam', 'r5DaysLeft', 'sky', 'jakarta-jakarta', 'Exam Countdown Days Left Reel', ['education'], ['countdown', 'days left', 'exam countdown', 'study plan', 'students'], {
    kicker: 'Final exams', head: 'Seven days. You have got this.', date: 'Starts Monday 9 June', cta: 'Get the study plan', labels: { left: '7', total: '30' } }),
  r('rl5a-days-trip', 'r5DaysLeft', 'ocean', 'montserrat-opensans', 'Trip Countdown Days Left Reel', ['travel'], ['countdown', 'days to go', 'vacation', 'holiday countdown', 'trip'], {
    kicker: 'Out of office soon', head: 'Lisbon, here we come', date: 'Flight on 2 August', labels: { left: '12', total: '60', unit: 'days to go', hf: 'archivo' } }),
  r('rl5a-days-launch', 'r5DaysLeft', 'midnight', 'grotesk-plex', 'Launch Days Left Reel', ['business', 'technology'], ['countdown', 'days left', 'launch countdown', 'coming soon', 'startup'], {
    kicker: 'Tidy Planner 2.0', head: 'The big update lands soon', date: 'Release on 1 April', cta: 'Join the beta', labels: { left: '3', total: '30', hf: 'grotesk' } }),
  r('rl5a-days-wedding', 'r5DaysLeft', 'blush', 'cormorant-vibes', 'Wedding Days to Go Reel', ['love', 'celebration'], ['countdown', 'wedding countdown', 'days to go', 'save the date', 'couple'], {
    kicker: 'Ava & Leo', head: 'Until forever begins', date: '20 September · Willow Barn', labels: { left: '50', total: '100', hf: 'vibes' } }),
  r('rl5a-days-charity', 'r5DaysLeft', 'forest', 'oswald-sourcesans', 'Charity Run Days Left Reel', ['nonprofit', 'fitness'], ['countdown', 'charity run', 'fundraiser', 'days left', 'sponsor'], {
    kicker: 'Run for the river', head: 'Charity 5K is nearly here', date: 'Sunday 18 May · Riverside Park', cta: 'Sponsor me', labels: { left: '21', total: '60', hf: 'oswald' } }),
];
