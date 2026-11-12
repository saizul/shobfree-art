/** W4-M everyday personal posts & WhatsApp-status greetings. Original copy; all names fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_IG, F_FB, F_STORY, F_PIN, F_PERSONAL, F_BDAY, F_QUOTE, F_ANN } from './w4m-tags.ts';

const ig = mk('instagram-post', F_IG, 'ig-post', F_PERSONAL);
const igp = mk('instagram-post', F_IG, 'ig-portrait', F_PERSONAL);
const fb = mk('facebook-post', F_FB, 'fb-post', F_PERSONAL);
const fbp = mk('facebook-post', F_FB, 'fb-portrait', F_PERSONAL);
const st = mk('story', F_STORY, 'story', F_PERSONAL);
const wa = mk('story', ['whatsapp status', 'greeting', 'wishes'], 'whatsapp-status', F_PERSONAL);
const pin = mk('pinterest-pin', F_PIN, 'pinterest', F_PERSONAL);
const bd = mk('birthday', F_BDAY, 'fb-post', F_PERSONAL);
const bds = mk('birthday', F_BDAY, 'story', F_PERSONAL);
const bdw = mk('story', [...F_BDAY, 'whatsapp status'], 'whatsapp-status', F_PERSONAL);
const qu = mk('quote', F_QUOTE, 'ig-post', F_PERSONAL);
const qus = mk('quote', F_QUOTE, 'story', F_PERSONAL);
const an = mk('announcement', F_ANN, 'fb-post', F_PERSONAL);
const anp = mk('announcement', F_ANN, 'fb-portrait', F_PERSONAL);

export const W4M_GREET: Entry[] = [
  // birthday photo
  bd('bd4m-photo-sister', 'm4Bday', 'candy', 'fredoka-nunito', 'Happy birthday sister photo post', ['celebration', 'kids'], ['birthday wishes for sister', 'photo frame', 'confetti'], {
    kicker: 'Today is all about you', head: 'Happy Birthday', name: 'Little Sis', sub: 'Stay loud, stay silly, stay exactly you.', note: 'Love, Maya', labels: { photo: 'none' } }),
  bds('bd4m-photo-dad', 'm4Bday', 'midnight', 'montserrat-opensans', 'Happy birthday dad story', ['celebration', 'kids'], ['birthday wishes for dad', 'father', 'photo frame'], {
    kicker: 'To the best dad', head: 'Happy Birthday', name: 'Dad', sub: 'Thank you for every lift, every lesson and every bad joke.', note: 'From all of us', labels: { photo: 'none' } }),
  ig('ig4m-bday-friend', 'm4Bday', 'sunshine', 'poppins-dmsans', 'Birthday wish for a friend post', ['celebration'], ['birthday', 'best friend', 'birthday wishes', 'photo frame'], {
    kicker: 'Cheers to you', head: 'Happy Birthday', name: 'Jordan', sub: 'Another lap around the sun — let\'s make it the best one yet.', labels: { photo: 'none' } }),
  igp('ig4m-bday-mom', 'm4Bday', 'blush', 'playfair-lato', 'Happy birthday mom portrait post', ['celebration', 'love'], ['birthday', 'birthday wishes for mom', 'mother', 'photo frame'], {
    kicker: 'For the heart of our home', head: 'Happy Birthday', name: 'Mum', sub: 'Everything good in us started with you.', note: 'With love, Anna & Tom', labels: { photo: 'flowers' } }),
  bdw('bd4m-photo-wa', 'm4Bday', 'lavender', 'cormorant-vibes', 'Birthday WhatsApp status with photo', ['celebration'], ['birthday status', 'whatsapp birthday', 'photo frame'], {
    kicker: 'Birthday girl', head: 'Happy Birthday', name: 'Priya', sub: 'Wishing you love, laughter and a very big cake.', labels: { photo: 'none' } }),
  fbp('fb4m-bday-grandpa', 'm4Bday', 'forest', 'dmserif-dmsans', 'Grandpa 80th birthday post', ['celebration', 'kids'], ['birthday', '80th birthday', 'grandfather', 'family'], {
    kicker: '80 years young', head: 'Happy Birthday', name: 'Grandpa Joe', sub: 'Eight decades of stories, and we want to hear every one again.', labels: { photo: 'none' } }),
  // cake
  bd('bd4m-cake-classic', 'm4BdayCake', 'coral', 'fredoka-nunito', 'Birthday cake and bunting post', ['celebration'], ['birthday cake', 'bunting', 'candles', 'party'], {
    kicker: 'Make a wish', head: 'Happy Birthday', name: 'Sam', sub: 'Hope your day is as sweet as this cake.', note: 'xoxo', labels: { candles: '5' } }),
  bds('bd4m-cake-kid', 'm4BdayCake', 'sky', 'fredoka-nunito', 'Kids birthday cake story', ['celebration', 'kids'], ['kids birthday', 'turning 7', 'birthday cake', 'candles'], {
    kicker: 'Guess who is 7?', head: 'Happy 7th Birthday', name: 'Leo', sub: 'Seven candles, one big wish.', labels: { candles: '7' } }),
  ig('ig4m-cake-pastel', 'm4BdayCake', 'mint', 'cormorant-vibes', 'Pastel birthday cake post', ['celebration'], ['birthday cake', 'pastel', 'birthday wishes'], {
    head: 'Happy Birthday', name: 'Ella', sub: 'May your year be full of soft mornings and big dreams.', labels: { candles: '3' } }),
  bdw('bd4m-cake-wa', 'm4BdayCake', 'candy', 'poppins-dmsans', 'Birthday cake WhatsApp status', ['celebration'], ['birthday status', 'birthday cake', 'whatsapp birthday'], {
    kicker: 'It\'s your day', head: 'Happy Birthday!', name: 'Aunt Rosa', sub: 'Eat the cake, open the presents, nap later.', note: 'From Lucy', labels: { candles: '4' } }),
  fb('fb4m-cake-office', 'm4BdayCake', 'slate', 'jakarta-jakarta', 'Office birthday cake post', ['celebration', 'business'], ['coworker birthday', 'team birthday', 'birthday cake'], {
    kicker: 'From the whole team', head: 'Happy Birthday', name: 'Nora', sub: 'Cake in the kitchen at 3 pm — come sing!', labels: { candles: '5' } }),
  igp('ig4m-cake-twins', 'm4BdayCake', 'royal', 'playfair-lato', 'Twins birthday cake post', ['celebration', 'kids'], ['twins birthday', 'birthday cake', 'double celebration'], {
    kicker: 'Double the fun', head: 'Happy Birthday, Twins', name: 'Ava & Mila', sub: 'Two wishes, one cake, zero sharing arguments (hopefully).', labels: { candles: '6' } }),
  // age
  bd('bd4m-age-30', 'm4BdayAge', 'crimson', 'bebas-inter', 'Big 30 birthday post', ['celebration', 'bold'], ['30th birthday', 'milestone birthday', 'dirty thirty', 'age'], {
    head: 'Happy birthday', name: 'Marcus', sub: 'Thirty looks good on you.', labels: { age: '30' } }),
  bds('bd4m-age-18', 'm4BdayAge', 'lime', 'anton-roboto', '18th birthday story', ['celebration', 'bold'], ['18th birthday', 'eighteen', 'milestone birthday'], {
    head: 'Officially an adult', name: 'Zoe', sub: 'Happy 18th — the world is yours.', labels: { age: '18' } }),
  ig('ig4m-age-50', 'm4BdayAge', 'royal', 'cinzel-garamond', '50th birthday gold post', ['celebration', 'elegant'], ['50th birthday', 'fifty', 'golden birthday', 'milestone'], {
    head: 'Fifty & fabulous', name: 'Linda', sub: 'Half a century of grace, grit and great taste.', labels: { age: '50', nf: 'cinzel' } }),
  bdw('bd4m-age-1', 'm4BdayAge', 'sky', 'fredoka-nunito', 'First birthday WhatsApp status', ['celebration', 'kids'], ['first birthday', '1st birthday', 'baby birthday', 'one year old'], {
    head: 'Our baby is one!', name: 'Noah', sub: 'One year of giggles and sleepless nights.', labels: { age: '1', nf: 'titan-one' } }),
  igp('ig4m-age-40', 'm4BdayAge', 'dusk', 'oswald-sourcesans', '40th birthday portrait post', ['celebration', 'bold'], ['40th birthday', 'forty', 'milestone birthday'], {
    head: 'Happy birthday', name: 'Chris', sub: 'Forty, fit and forever young at heart.', labels: { age: '40' } }),
  fb('fb4m-age-21', 'm4BdayAge', 'candy', 'bebas-inter', '21st birthday post', ['celebration', 'bold'], ['21st birthday', 'twenty one', 'party'], {
    head: 'Cheers to 21', name: 'Bella', sub: 'Let the celebrations begin!', labels: { age: '21', nf: 'bangers' } }),
  // congrats
  ig('ig4m-congrats-grad', 'm4Congrats', 'royal', 'playfair-lato', 'Congratulations graduate post', ['education', 'celebration'], ['congratulations', 'graduation', 'graduate', 'proud'], {
    head: 'Congratulations', name: 'Class of 2026', sub: 'All the late nights were worth it. We are so proud of you.', note: 'Love, Mum & Dad', labels: { icon: 'lucide:graduation-cap' } }),
  fb('fb4m-congrats-promo', 'm4Congrats', 'slate', 'jakarta-jakarta', 'Congratulations on your promotion post', ['business', 'celebration'], ['congratulations', 'promotion', 'career', 'well done'], {
    head: 'Well Done!', name: 'Priya Shah — Team Lead', sub: 'Congratulations on a promotion you truly earned.', note: 'From the design team' }),
  st('st4m-congrats-race', 'm4Congrats', 'lime', 'anton-roboto', 'Congratulations on finishing race story', ['fitness', 'celebration'], ['congratulations', 'marathon', 'race finished', 'achievement'], {
    head: 'You Did It!', name: 'First Marathon: 4:12:09', sub: '42.2 km of pure determination.', labels: { icon: 'lucide:footprints' } }),
  wa('wa4m-congrats-exam', 'm4Congrats', 'sunshine', 'fredoka-nunito', 'Exam results congratulations status', ['education', 'celebration'], ['congratulations', 'exam results', 'passed', 'top marks'], {
    head: 'Congratulations!', name: 'Top marks, Aisha!', sub: 'Hard work pays off. Treat yourself today.', labels: { icon: 'lucide:star' } }),
  igp('ig4m-congrats-house', 'm4Congrats', 'forest', 'dmserif-dmsans', 'Congrats on your new home post', ['real-estate', 'celebration'], ['congratulations', 'new home', 'homeowners', 'housewarming'], {
    head: 'Congrats, Homeowners!', name: 'Dan & Mei', sub: 'Here is to new keys, new memories and a very big moving day.', labels: { icon: 'lucide:key' } }),
  an('an4m-congrats-team', 'm4Congrats', 'coral', 'poppins-dmsans', 'Team congratulations announcement', ['business', 'celebration'], ['congratulations', 'team win', 'award', 'shout out'], {
    head: 'Congratulations', name: 'Our Volunteers of the Year', sub: 'Thank you for 1,200 hours of kindness this year.', note: 'Riverside Community Club' }),
  // thank you
  ig('ig4m-thanks-wishes', 'm4Thanks', 'blush', 'cormorant-vibes', 'Thank you for the birthday wishes post', ['celebration', 'love'], ['thank you', 'thanks for the wishes', 'grateful', 'birthday'], {
    head: 'Thank you', sub: 'For all the birthday wishes, calls and cake. My heart is full.', name: '— Sophie' }),
  fbp('fb4m-thanks-support', 'm4Thanks', 'sky', 'playfair-lato', 'Thank you for your support post', ['nonprofit', 'lifestyle'], ['thank you', 'support', 'gratitude', 'appreciation'], {
    kicker: 'From all of us', head: 'Thank You', sub: 'Your kindness this year meant more than we can say.', name: 'The Okafor family' }),
  st('st4m-thanks-teacher', 'm4Thanks', 'mint', 'fredoka-nunito', 'Thank you teacher story', ['education'], ['thank you teacher', 'teacher appreciation', 'end of year'], {
    head: 'Thank You!', sub: 'For your patience, your stories and believing in every one of us.', name: 'Class 3B' }),
  wa('wa4m-thanks-status', 'm4Thanks', 'lavender', 'cormorant-vibes', 'Thank you WhatsApp status', ['lifestyle'], ['thank you', 'grateful', 'thanks everyone'], {
    head: 'Thank you', sub: 'Feeling so loved today. Thank you, everyone.', name: '— Nadia' }),
  igp('ig4m-thanks-wedding', 'm4Thanks', 'ivory', 'cinzel-garamond', 'Wedding thank you post', ['love', 'elegant'], ['thank you', 'wedding thank you', 'guests'], {
    kicker: 'Mr & Mrs Bell', head: 'Thank you', sub: 'For dancing, laughing and celebrating our day with us.', name: 'Ruth & Henry' }),
  fb('fb4m-thanks-nurses', 'm4Thanks', 'ocean', 'jakarta-jakarta', 'Thank you nurses post', ['health'], ['thank you', 'nurses', 'healthcare heroes', 'appreciation'], {
    kicker: 'Ward 7, with gratitude', head: 'Thank you', sub: 'To the nurses who looked after Dad with so much care.', name: 'The Brennan family' }),
  // morning
  ig('ig4m-morning-coffee', 'm4Morning', 'paper', 'playfair-lato', 'Good morning coffee post', ['lifestyle', 'motivation'], ['good morning', 'morning wishes', 'coffee', 'sunrise'], {
    head: 'Good Morning', sub: 'New day, fresh coffee, endless possibilities.' }),
  wa('wa4m-morning-sun', 'm4Morning', 'coral', 'cormorant-vibes', 'Good morning WhatsApp status', ['lifestyle', 'motivation'], ['good morning', 'morning status', 'whatsapp greeting', 'sunrise'], {
    kicker: 'Rise & shine', head: 'Good Morning', sub: 'May your day be full of small, happy surprises.', name: 'Have a lovely day' }),
  st('st4m-morning-monday', 'm4Morning', 'sky', 'poppins-dmsans', 'Good morning Monday story', ['motivation'], ['good morning', 'monday motivation', 'new week'], {
    kicker: 'Monday', head: 'Good Morning', sub: 'Start small. Start now. Start with a smile.', labels: { icon: 'lucide:sun' } }),
  fb('fb4m-morning-tea', 'm4Morning', 'mint', 'dmserif-dmsans', 'Good morning tea post', ['lifestyle'], ['good morning', 'tea time', 'morning wishes'], {
    head: 'Good Morning', sub: 'Slow sips and soft light — have a gentle day.' }),
  wa('wa4m-morning-family', 'm4Morning', 'sunshine', 'fredoka-nunito', 'Good morning family WhatsApp status', ['lifestyle', 'kids'], ['good morning', 'family', 'whatsapp greeting'], {
    kicker: 'Hello, family', head: 'Good Morning!', sub: 'Breakfast is ready and the sun is out.', labels: { icon: 'lucide:sun' } }),
  igp('ig4m-morning-sunday', 'm4Morning', 'terracotta', 'cormorant-vibes', 'Good morning Sunday post', ['lifestyle'], ['good morning', 'sunday', 'weekend vibes'], {
    kicker: 'Sunday', head: 'Good Morning', sub: 'No alarms, no rush, just a long breakfast.' }),
  // night
  ig('ig4m-night-sweet', 'm4Night', 'midnight', 'cormorant-vibes', 'Good night sweet dreams post', ['lifestyle'], ['good night', 'sweet dreams', 'night wishes', 'moon'], {
    head: 'Good Night', sub: 'Rest well — tomorrow is a brand-new page.' }),
  wa('wa4m-night-status', 'm4Night', 'midnight', 'cormorant-vibes', 'Good night WhatsApp status', ['lifestyle'], ['good night', 'night status', 'whatsapp greeting', 'stars'], {
    kicker: 'Sleep tight', head: 'Good Night', sub: 'May your dreams be soft and your sleep be deep.', name: 'Sweet dreams' }),
  st('st4m-night-stars', 'm4Night', 'royal', 'playfair-lato', 'Good night stars story', ['lifestyle', 'nature'], ['good night', 'starry night', 'sweet dreams'], {
    kicker: 'Lights out', head: 'Sweet Dreams', sub: 'Count the stars, not the worries.', labels: { sky: '#0e1430', sky2: '#283b6b' } }),
  fb('fb4m-night-kids', 'm4Night', 'midnight', 'fredoka-nunito', 'Good night for kids post', ['kids'], ['good night', 'bedtime', 'kids', 'moon and stars'], {
    head: 'Night Night', sub: 'Pyjamas on, teeth brushed, story time!', labels: { sky: '#1b2350', sky2: '#4b3f87' } }),
  wa('wa4m-night-love', 'm4Night', 'midnight', 'cormorant-vibes', 'Good night love WhatsApp status', ['love'], ['good night', 'good night my love', 'romantic'], {
    head: 'Good Night, Love', sub: 'Thinking of you under the same moon.', labels: { sky: '#241238', sky2: '#5a2d63' } }),
  igp('ig4m-night-calm', 'm4Night', 'midnight', 'dmserif-dmsans', 'Calm good night portrait post', ['lifestyle', 'motivation'], ['good night', 'calm', 'self care', 'rest'], {
    kicker: 'End of day', head: 'Rest Is Productive Too', sub: 'Close the laptop. You did enough today.', labels: { sky: '#10202e', sky2: '#2d4f63' } }),
  // big quote
  qu('qu4m-big-begin', 'm4Quote', 'paper', 'dmserif-dmsans', 'Begin anyway quote card', ['motivation'], ['inspirational quote', 'motivation', 'start'], {
    quote: 'You don\'t have to see the whole staircase. Just take the next step.', author: 'Daily reminder', handle: '@morningpages.example' }),
  qu('qu4m-big-kind', 'm4Quote', 'mint', 'playfair-lato', 'Kindness quote card', ['motivation', 'lifestyle'], ['kindness quote', 'be kind', 'positive'], {
    quote: 'Be the reason someone believes in good people today.', author: 'Note to self' }),
  qus('qu4m-big-rest', 'm4Quote', 'lavender', 'cormorant-vibes', 'Rest quote story', ['motivation', 'health'], ['self care quote', 'rest', 'mental health'], {
    quote: 'Rest is not a reward for finishing. It is part of the work.', author: 'Gentle reminder' }),
  ig('ig4m-big-grow', 'm4Quote', 'forest', 'grotesk-plex', 'Growth quote post', ['motivation'], ['quote', 'growth', 'progress', 'inspirational quote'], {
    quote: 'Small progress is still progress. Keep watering your roots.', author: 'Weekly mantra' }),
  fb('fb4m-big-home', 'm4Quote', 'terracotta', 'dmserif-dmsans', 'Home is people quote post', ['lifestyle', 'love'], ['quote', 'family quote', 'home'], {
    quote: 'Home isn\'t a place. It\'s the people who save you a seat at the table.', author: 'Family saying' }),
  pin('pin4m-big-brave', 'm4Quote', 'coral', 'alfa-worksans', 'Be brave quote pin', ['motivation'], ['quote', 'courage', 'brave', 'inspirational quote'], {
    quote: 'Do it scared. Courage is just fear that kept walking.', author: 'Pin this for later' }),
  // photo quote
  qu('qu4m-photo-ocean', 'm4QuotePhoto', 'ocean', 'playfair-lato', 'Ocean photo quote card', ['motivation', 'nature'], ['quote', 'photo quote', 'ocean', 'calm'], {
    quote: 'Let the waves carry away what you no longer need.', author: 'Seaside thought', labels: { photo: 'beach' } }),
  qus('qu4m-photo-mountain', 'm4QuotePhoto', 'stone', 'dmserif-dmsans', 'Mountain photo quote story', ['motivation', 'travel'], ['quote', 'photo quote', 'mountain', 'adventure'], {
    quote: 'The view is worth every step of the climb.', author: 'Trail wisdom', labels: { photo: 'mountain' } }),
  ig('ig4m-photo-books', 'm4QuotePhoto', 'paper', 'cormorant-vibes', 'Books photo quote post', ['education', 'motivation'], ['quote', 'reading quote', 'books'], {
    quote: 'A room without books is a room waiting for a story.', author: 'Reading corner', labels: { photo: 'books' } }),
  wa('wa4m-photo-flowers', 'm4QuotePhoto', 'blush', 'cormorant-vibes', 'Flower photo quote WhatsApp status', ['motivation', 'nature'], ['quote', 'whatsapp quote', 'flowers', 'positive'], {
    quote: 'Bloom where you are planted, even if it takes a while.', author: 'Status of the day', labels: { photo: 'flowers' } }),
  fbp('fb4m-photo-city', 'm4QuotePhoto', 'midnight', 'grotesk-plex', 'City lights photo quote post', ['motivation'], ['quote', 'city', 'hustle', 'night'], {
    quote: 'Dream big, work quietly, let the results talk.', author: 'Late-night note', labels: { photo: 'night' } }),
  pin('pin4m-photo-coffee', 'm4QuotePhoto', 'terracotta', 'playfair-lato', 'Coffee photo quote pin', ['lifestyle', 'food'], ['quote', 'coffee quote', 'morning'], {
    quote: 'First coffee, then conquer the world.', author: 'Morning rule', labels: { photo: 'coffee' } }),
  // note quote
  qu('qu4m-note-yellow', 'm4QuoteNote', 'paper', 'poppins-dmsans', 'Sticky note quote card', ['motivation', 'humor'], ['quote', 'sticky note', 'handwritten', 'reminder'], {
    quote: 'Drink water. Text your mum. You are doing better than you think.', author: 'Me, to me', handle: '@dailynotes.example' }),
  qus('qu4m-note-pink', 'm4QuoteNote', 'blush', 'poppins-dmsans', 'Pink sticky note quote story', ['motivation'], ['quote', 'sticky note', 'affirmation', 'self love'], {
    quote: 'I am allowed to take up space.', author: 'Daily affirmation', labels: { note: '#ffc6d9' } }),
  ig('ig4m-note-todo', 'm4QuoteNote', 'paper', 'grotesk-plex', 'Life to-do note post', ['humor', 'lifestyle'], ['quote', 'sticky note', 'funny', 'to do'], {
    quote: 'To do today: 1. Breathe 2. Snack 3. Be nice 4. Repeat', author: 'Weekend plan', labels: { note: '#c9f1d7', qf: 'indie-flower' } }),
  fb('fb4m-note-blue', 'm4QuoteNote', 'sky', 'poppins-dmsans', 'Blue sticky note quote post', ['motivation'], ['quote', 'sticky note', 'motivation'], {
    quote: 'Done is better than perfect. Hit send.', author: 'Office wall', labels: { note: '#cfe6ff', qf: 'permanent-marker' } }),
  wa('wa4m-note-status', 'm4QuoteNote', 'paper', 'poppins-dmsans', 'Sticky note WhatsApp status', ['motivation', 'humor'], ['quote', 'whatsapp status', 'sticky note', 'mood'], {
    quote: 'Current status: busy being calm.', author: 'Mood' }),
  pin('pin4m-note-study', 'm4QuoteNote', 'paper', 'poppins-dmsans', 'Study motivation note pin', ['education', 'motivation'], ['quote', 'study motivation', 'sticky note', 'exam'], {
    quote: 'One chapter at a time. Future you says thanks.', author: 'Study desk', labels: { note: '#ffe0a8', qf: 'kalam' } }),
  // travel memory
  ig('ig4m-travel-beach', 'm4Travel', 'ocean', 'jakarta-jakarta', 'Beach travel memory post', ['travel'], ['travel memories', 'vacation', 'beach', 'throwback'], {
    kicker: 'Throwback', head: 'Where the Sea Meets the Sky', date: 'June 2026', place: 'Coral Cove', sub: 'Already planning the next trip.', labels: { photo: 'beach' } }),
  igp('ig4m-travel-mountain', 'm4Travel', 'forest', 'oswald-sourcesans', 'Mountain travel memory portrait', ['travel', 'nature'], ['travel memories', 'hiking', 'mountain', 'adventure'], {
    kicker: 'Summit day', head: 'Above the Clouds', date: 'August 2026', place: 'Pine Ridge', sub: '5 a.m. start, zero regrets.', labels: { photo: 'mountain' } }),
  st('st4m-travel-city', 'm4Travel', 'slate', 'grotesk-plex', 'City travel memory story', ['travel'], ['travel memories', 'city break', 'weekend getaway'], {
    kicker: 'Weekend getaway', head: 'Old Streets, New Favourites', date: 'May 2026', place: 'Port Alma', sub: 'Coffee, cobblestones and a tram ride.', labels: { photo: 'city' } }),
  fb('fb4m-travel-roadtrip', 'm4Travel', 'sunshine', 'alfa-worksans', 'Road trip memory post', ['travel'], ['travel memories', 'road trip', 'adventure'], {
    kicker: 'Day 3 of 10', head: 'Windows Down, Music Up', date: 'July 2026', place: 'Coast Road', labels: { photo: 'travel' } }),
  wa('wa4m-travel-status', 'm4Travel', 'coral', 'jakarta-jakarta', 'Travel WhatsApp status', ['travel'], ['travel status', 'on holiday', 'out of office'], {
    kicker: 'Out of office', head: 'On Holiday — Back Soon!', date: '10 – 20 August', place: 'Somewhere sunny', labels: { photo: 'beach' } }),
  pin('pin4m-travel-lake', 'm4Travel', 'sky', 'playfair-lato', 'Lake trip travel memory pin', ['travel', 'nature'], ['travel memories', 'lake', 'cabin trip'], {
    kicker: 'Cabin weekend', head: 'Mornings by the Lake', date: 'September 2026', place: 'Silver Lake', sub: 'Mist, pancakes and a canoe.', labels: { photo: 'nature' } }),
  // boarding pass
  ig('ig4m-board-honeymoon', 'm4Boarding', 'ocean', 'jakarta-jakarta', 'Honeymoon boarding pass post', ['travel', 'love'], ['boarding pass', 'honeymoon', 'trip announcement', 'travel'], {
    kicker: 'Boarding pass', head: 'Honeymoon Mode', sub: 'Two weeks, zero emails.', items: ['Passengers|Mr & Mrs Hale', 'Date|12 Sep 2026', 'Seat|Together', 'Gate|Happily ever after'], labels: { from: 'HOM|Home sweet home', to: 'ISL|Island paradise', photo: 'beach' } }),
  igp('ig4m-board-trip', 'm4Boarding', 'sunshine', 'grotesk-plex', 'Trip announcement boarding pass', ['travel'], ['boarding pass', 'trip announcement', 'vacation countdown'], {
    kicker: 'Boarding pass', head: 'Girls Trip 2026', sub: 'Five friends, one villa, zero plans.', items: ['Passengers|The Squad', 'Departs|3 June', 'Class|First class fun', 'Bags|Too many'], labels: { from: 'WRK|Work', to: 'FUN|Fun', photo: 'city' } }),
  st('st4m-board-family', 'm4Boarding', 'coral', 'fredoka-nunito', 'Family holiday boarding pass story', ['travel', 'kids'], ['boarding pass', 'family holiday', 'surprise trip'], {
    kicker: 'Surprise!', head: 'We\'re Going on Holiday!', sub: 'Pack your swimsuits, kids.', items: ['Passengers|Family of four', 'Date|21 July', 'Seat|Window, obviously', 'Snacks|Unlimited'], labels: { from: 'HOM|Home', to: 'SEA|Seaside', photo: 'beach' } }),
  fb('fb4m-board-anniv', 'm4Boarding', 'blush', 'playfair-lato', 'Anniversary trip boarding pass post', ['travel', 'love'], ['boarding pass', 'anniversary trip', 'gift'], {
    kicker: 'Anniversary gift', head: 'Pack Your Bags, Love', sub: 'Three nights in the mountains.', items: ['Passenger|Ellie', 'Date|14 Feb', 'Seat|Next to me', 'Return|Reluctantly'], labels: { from: 'CTY|City', to: 'MTN|Mountains', photo: 'mountain' } }),
  pin('pin4m-board-gap', 'm4Boarding', 'midnight', 'grotesk-plex', 'Gap year boarding pass pin', ['travel', 'education'], ['boarding pass', 'gap year', 'backpacking'], {
    kicker: 'Boarding pass', head: 'Gap Year Starts Now', sub: '12 countries, one backpack.', items: ['Traveller|Sam Reyes', 'Departs|1 October', 'Duration|9 months', 'Budget|Tight'], labels: { from: 'HOM|Hometown', to: 'WLD|The world', photo: 'travel' } }),
  wa('wa4m-board-status', 'm4Boarding', 'sky', 'jakarta-jakarta', 'Travel day boarding pass status', ['travel'], ['boarding pass', 'travel day', 'whatsapp status', 'airport'], {
    kicker: 'Travel day', head: 'Off We Go!', sub: 'Offline until Monday.', items: ['Flight|Morning', 'Seat|14A', 'Mood|Excited', 'Return|Monday'], labels: { from: 'NOW|Today', to: 'FUN|Holiday', photo: 'city' } }),
  // engaged
  an('an4m-engaged-yes', 'm4Engaged', 'blush', 'cormorant-vibes', 'We are engaged announcement', ['love', 'celebration'], ['engagement announcement', 'she said yes', 'engaged', 'ring'], {
    kicker: 'Big news', head: 'She Said Yes', name: 'Hana & Omar', sub: 'Under the old oak tree, exactly where we met.', date: '02 · 08 · 2026', labels: { photo: 'none' } }),
  igp('ig4m-engaged-classic', 'm4Engaged', 'ivory', 'cinzel-garamond', 'Engagement announcement portrait post', ['love', 'elegant'], ['engagement announcement', 'engaged', 'proposal'], {
    kicker: 'Forever starts now', head: 'We\'re Engaged', name: 'Grace & Daniel', sub: 'Thank you for all your love and wishes.', date: 'Summer 2026', labels: { photo: 'flowers' } }),
  ig('ig4m-engaged-he', 'm4Engaged', 'midnight', 'playfair-lato', 'He said yes engagement post', ['love', 'celebration'], ['engagement', 'he said yes', 'proposal'], {
    kicker: 'Plot twist', head: 'He Said Yes!', name: 'Tom & Alex', sub: 'Best question I ever asked.', date: '18 · 05 · 2026', labels: { photo: 'none' } }),
  st('st4m-engaged-story', 'm4Engaged', 'blush', 'cormorant-vibes', 'Engagement story', ['love'], ['engagement', 'engaged', 'ring', 'proposal story'], {
    kicker: 'Swipe up for the story', head: 'Engaged!', name: 'Lena & Marco', sub: 'A sunset, a beach and one very nervous Marco.', labels: { photo: 'beach' } }),
  fb('fb4m-engaged-save', 'm4Engaged', 'mint', 'dmserif-dmsans', 'Engaged and save the date post', ['love', 'celebration'], ['engagement', 'save the date', 'wedding coming'], {
    kicker: 'Engaged — wedding next spring', head: 'Two Hearts, One Yes', name: 'Iris & Ben', date: 'Wedding: April 2027', labels: { photo: 'wedding' } }),
  wa('wa4m-engaged-status', 'm4Engaged', 'lavender', 'cormorant-vibes', 'Engagement WhatsApp status', ['love'], ['engagement', 'whatsapp status', 'engaged'], {
    kicker: 'Officially', head: 'Engaged', name: 'Mira & Sid', date: 'Today!', labels: { photo: 'none' } }),
  // baby
  an('an4m-baby-boy', 'm4Baby', 'sky', 'fredoka-nunito', 'New baby boy announcement', ['kids', 'celebration'], ['birth announcement', 'new baby', 'baby boy', 'welcome baby'], {
    kicker: 'Welcome to the world', name: 'Oliver James', sub: 'Our hearts have grown a size.', items: ['Born|12 May', 'Time|6:42 am', 'Weight|3.4 kg', 'Length|51 cm'], labels: { photo: 'none' } }),
  anp('an4m-baby-girl', 'm4Baby', 'blush', 'cormorant-vibes', 'New baby girl announcement', ['kids', 'celebration'], ['birth announcement', 'baby girl', 'it\'s a girl'], {
    kicker: 'It\'s a girl', name: 'Lily Rose', sub: 'Tiny hands, big love.', items: ['Born|3 March', 'Time|11:15 pm', 'Weight|3.1 kg', 'Length|49 cm'], labels: { photo: 'none' } }),
  ig('ig4m-baby-neutral', 'm4Baby', 'mint', 'poppins-dmsans', 'New baby announcement post', ['kids'], ['birth announcement', 'newborn', 'new baby', 'family of three'], {
    kicker: 'And then there were three', name: 'Robin', sub: 'Thank you for all the love and lasagne.', items: ['Born|20 Oct', 'Weight|3.6 kg', 'Length|52 cm'], labels: { photo: 'none' } }),
  st('st4m-baby-story', 'm4Baby', 'lavender', 'cormorant-vibes', 'Baby announcement story', ['kids'], ['birth announcement', 'baby', 'newborn story'], {
    kicker: 'Hello, little one', name: 'Ava Grace', sub: 'Arrived early, already in charge.', items: ['Born|1 June', 'Time|4:10 am', 'Weight|2.9 kg', 'Length|48 cm'], labels: { photo: 'none' } }),
  fb('fb4m-baby-expecting', 'm4Baby', 'paper', 'playfair-lato', 'Pregnancy announcement post', ['kids', 'celebration'], ['pregnancy announcement', 'baby on the way', 'expecting'], {
    kicker: 'Coming this spring', name: 'Baby Carter', sub: 'Our family is growing by two tiny feet.', items: ['Due|April 2027', 'Big sister|Emma', 'Excitement|100%'], labels: { photo: 'none' } }),
  wa('wa4m-baby-status', 'm4Baby', 'sky', 'fredoka-nunito', 'Baby born WhatsApp status', ['kids'], ['baby born', 'whatsapp status', 'new baby'], {
    kicker: 'He\'s here!', name: 'Ethan', sub: 'Mum and baby doing great.', items: ['Born|Today', 'Weight|3.5 kg'], labels: { photo: 'none' } }),
  // new job
  an('an4m-job-new', 'm4NewJob', 'slate', 'jakarta-jakarta', 'New job announcement', ['business', 'celebration'], ['new job announcement', 'career news', 'new role', 'hired'], {
    kicker: 'New chapter', head: 'I\'m Starting a New Job!', role: 'Product Designer at Northwind Studio', sub: 'Grateful for everyone who helped me get here.', name: 'Ana Lopez' }),
  ig('ig4m-job-first', 'm4NewJob', 'sunshine', 'poppins-dmsans', 'First job announcement post', ['business', 'education'], ['first job', 'new job', 'graduate job', 'career'], {
    kicker: 'First day', head: 'Officially Employed!', role: 'Junior Accountant at Bright Ledger', sub: 'Coffee mug and lanyard: ready.', name: 'Kofi Mensah' }),
  igp('ig4m-job-retire', 'm4NewJob', 'forest', 'dmserif-dmsans', 'Retirement announcement post', ['business', 'celebration'], ['retirement', 'retired', 'new chapter', 'farewell'], {
    kicker: 'Retired!', head: '35 Years Later, Time for the Garden', role: 'Head Librarian, Elm Street Library', sub: 'Thank you for every story we shared.', name: 'Margaret Doyle' }),
  st('st4m-job-promo', 'm4NewJob', 'royal', 'montserrat-opensans', 'Promotion announcement story', ['business'], ['promotion', 'career news', 'new role'], {
    kicker: 'Career news', head: 'Promoted!', role: 'Senior Nurse, Children\'s Ward', sub: 'Same hospital, new badge, same heart.', name: 'Grace Kim' }),
  fb('fb4m-job-business', 'm4NewJob', 'coral', 'alfa-worksans', 'Started my own business post', ['business'], ['new business', 'small business', 'launch', 'entrepreneur'], {
    kicker: 'Big leap', head: 'I Started My Own Business', role: 'Fern & Thread — handmade cushions', sub: 'Shop opens online this Friday.', name: 'Rosa Diaz' }),
  wa('wa4m-job-status', 'm4NewJob', 'lime', 'anton-roboto', 'New job WhatsApp status', ['business'], ['new job', 'whatsapp status', 'first day'], {
    kicker: 'Day one', head: 'New Job, Who Dis?', role: 'Starting at Harbor Logistics', sub: 'Wish me luck!' }),
  // moved
  an('an4m-moved-family', 'm4Moved', 'mint', 'poppins-dmsans', 'We have moved announcement', ['real-estate', 'lifestyle'], ['moving announcement', 'new address', 'we moved', 'change of address'], {
    kicker: 'Change of address', head: 'We\'ve Moved!', sub: 'Come visit — the kettle is always on.', items: ['The Patel Family', '14 Willow Lane', 'Brookfield, BR4 2LT'], date: 'From 1 September' }),
  anp('an4m-moved-new', 'm4Moved', 'terracotta', 'dmserif-dmsans', 'New home announcement portrait', ['real-estate', 'celebration'], ['new home', 'moving announcement', 'housewarming', 'first home'], {
    kicker: 'First home', head: 'We Got the Keys', sub: 'Housewarming soon — bring snacks.', items: ['Jess & Nate', '7 Harbour View, Flat 3', 'Seaford, SF1 9QA'], labels: { addr: 'New address' } }),
  ig('ig4m-moved-city', 'm4Moved', 'midnight', 'grotesk-plex', 'Moved to a new city post', ['real-estate', 'travel'], ['moving', 'new city', 'relocation', 'new address'], {
    kicker: 'New city, who dis', head: 'Moved Across the Country', sub: 'Same me, new postcode.', items: ['Leo Brandt', '88 Market Street, Apt 12', 'Northport, NP2 7HD'] }),
  st('st4m-moved-story', 'm4Moved', 'sky', 'fredoka-nunito', 'We have moved story', ['real-estate'], ['moving', 'new home', 'change of address'], {
    kicker: 'Update your contacts', head: 'New Home!', sub: 'Boxes everywhere, hearts full.', items: ['The Nguyens', '22 Maple Close', 'Ashford, AF3 1PQ'], date: 'Moving day: 15 August' }),
  fb('fb4m-moved-business', 'm4Moved', 'slate', 'jakarta-jakarta', 'Studio has moved post', ['business', 'real-estate'], ['we have moved', 'new location', 'studio move'], {
    kicker: 'Same studio, new door', head: 'We\'ve Moved Next Door', sub: 'Find us two doors down from the bakery.', items: ['Clay Corner Pottery', 'Unit 4, Mill Yard', 'Kingsbridge, KB1 5RS'], labels: { addr: 'New location' } }),
  wa('wa4m-moved-status', 'm4Moved', 'coral', 'poppins-dmsans', 'Moving day WhatsApp status', ['real-estate'], ['moving day', 'whatsapp status', 'new home'], {
    kicker: 'Moving day', head: 'Bye Old Flat, Hi New Home', items: ['New address on request', 'Message me!'] }),
  // weekday
  ig('ig4m-day-friday', 'm4Weekday', 'coral', 'poppins-dmsans', 'Happy Friday post', ['lifestyle', 'humor'], ['happy friday', 'weekend', 'tgif', 'weekday greeting'], {
    kicker: 'Happy', head: 'Friday', sub: 'The weekend called. It said it\'s on its way.' }),
  wa('wa4m-day-monday', 'm4Weekday', 'sky', 'poppins-dmsans', 'Happy Monday WhatsApp status', ['motivation'], ['happy monday', 'monday motivation', 'whatsapp status'], {
    kicker: 'Happy', head: 'Monday', sub: 'Fresh week, fresh start. You\'ve got this.' }),
  st('st4m-day-weekend', 'm4Weekday', 'lime', 'bebas-inter', 'Weekend vibes story', ['lifestyle', 'bold'], ['weekend', 'saturday', 'weekend vibes'], {
    kicker: 'Hello', head: 'Weekend', sub: 'Phone on silent. Snacks on standby.' }),
  fb('fb4m-day-sunday', 'm4Weekday', 'lavender', 'cormorant-vibes', 'Happy Sunday post', ['lifestyle'], ['happy sunday', 'sunday', 'rest day'], {
    kicker: 'Lazy', head: 'Sunday', sub: 'Pancakes, pyjamas and zero plans.' }),
  wa('wa4m-day-wednesday', 'm4Weekday', 'sunshine', 'anton-roboto', 'Wednesday WhatsApp status', ['humor', 'motivation'], ['wednesday', 'midweek', 'hump day'], {
    kicker: 'Halfway there', head: 'Wednesday', sub: 'Keep going — the weekend can see you.' }),
  igp('ig4m-day-thursday', 'm4Weekday', 'crimson', 'oswald-sourcesans', 'Throwback Thursday post', ['lifestyle', 'retro'], ['throwback thursday', 'tbt', 'memories'], {
    kicker: 'Throwback', head: 'Thursday', sub: 'Digging up our favourite old photos — share yours!' }),
  // wish (WhatsApp)
  wa('wa4m-wish-getwell', 'm4Wish', 'mint', 'cormorant-vibes', 'Get well soon WhatsApp status', ['health', 'love'], ['get well soon', 'feel better', 'recovery wishes'], {
    kicker: 'Sending hugs', head: 'Get Well Soon', sub: 'Rest up, drink your tea and let us spoil you.', name: '— Your neighbours' }),
  wa('wa4m-wish-luck', 'm4Wish', 'sunshine', 'cormorant-vibes', 'Good luck WhatsApp status', ['motivation', 'education'], ['good luck', 'best of luck', 'exam wishes', 'you got this'], {
    kicker: 'Big day tomorrow', head: 'Good Luck!', sub: 'You prepared for this. Go show them.', name: '— Mum' }),
  wa('wa4m-wish-miss', 'm4Wish', 'lavender', 'cormorant-vibes', 'Miss you WhatsApp status', ['love'], ['miss you', 'thinking of you', 'long distance'], {
    head: 'Miss You', sub: 'Counting the days until our next coffee.', name: '— Jess' }),
  wa('wa4m-wish-anniv', 'm4Wish', 'blush', 'cormorant-vibes', 'Happy anniversary WhatsApp status', ['love', 'celebration'], ['happy anniversary', 'anniversary wishes', 'couple'], {
    kicker: '10 years together', head: 'Happy Anniversary', sub: 'Still my favourite person.', name: '— Love, S.' }),
  st('st4m-wish-proud', 'm4Wish', 'sky', 'playfair-lato', 'So proud of you story', ['motivation', 'kids'], ['proud of you', 'well done', 'congratulations'], {
    head: 'So Proud of You', sub: 'Today you showed everyone what we always knew.', name: '— Dad' }),
  wa('wa4m-wish-weekend', 'm4Wish', 'coral', 'cormorant-vibes', 'Happy weekend WhatsApp status', ['lifestyle'], ['happy weekend', 'weekend wishes', 'relax'], {
    kicker: 'Finally', head: 'Happy Weekend', sub: 'Rest, laugh, repeat.', name: 'Enjoy it!' }),
  // countdown
  ig('ig4m-count-wedding', 'm4Countdown', 'ivory', 'cinzel-garamond', 'Wedding countdown post', ['love', 'celebration'], ['countdown', 'days to go', 'wedding countdown'], {
    kicker: 'The countdown is on', head: 'Until We Say I Do', date: '14 September 2026', sub: 'See you on the dance floor.', labels: { days: '30', frac: '0.82' } }),
  st('st4m-count-holiday', 'm4Countdown', 'ocean', 'jakarta-jakarta', 'Holiday countdown story', ['travel'], ['countdown', 'vacation countdown', 'days to go', 'holiday'], {
    kicker: 'Nearly there', head: 'Days Until Holiday', date: '2 August', place: 'Sunny Coast', labels: { days: '5', frac: '0.92', unit: 'sleeps to go' } }),
  wa('wa4m-count-bday', 'm4Countdown', 'candy', 'fredoka-nunito', 'Birthday countdown WhatsApp status', ['celebration'], ['birthday countdown', 'days to go', 'whatsapp status'], {
    kicker: 'Birthday loading', head: 'Days Till My Birthday', sub: 'Accepting gifts and cake.', labels: { days: '3', frac: '0.9' } }),
  fb('fb4m-count-baby', 'm4Countdown', 'mint', 'poppins-dmsans', 'Baby due date countdown post', ['kids'], ['countdown', 'due date', 'baby on the way'], {
    kicker: 'Baby watch', head: 'Weeks Until We Meet You', date: 'Due 20 March', labels: { days: '6', frac: '0.85', unit: 'weeks to go' } }),
  igp('ig4m-count-race', 'm4Countdown', 'lime', 'anton-roboto', 'Race day countdown post', ['fitness'], ['countdown', 'race day', 'training', 'marathon'], {
    kicker: 'Training update', head: 'Days to Race Day', date: 'City Half Marathon', sub: 'Long run done. Legs are... present.', labels: { days: '21', frac: '0.65' } }),
  pin('pin4m-count-exam', 'm4Countdown', 'royal', 'grotesk-plex', 'Exam countdown pin', ['education'], ['countdown', 'exam countdown', 'study plan'], {
    kicker: 'Study mode', head: 'Days Until Finals', sub: 'One topic a day keeps the panic away.', labels: { days: '14', frac: '0.5' } }),
  // announce
  an('an4m-news-grad', 'm4Announce', 'royal', 'montserrat-opensans', 'Graduation announcement', ['education', 'celebration'], ['graduation announcement', 'graduated', 'degree'], {
    kicker: 'Graduated!', head: 'Bachelor of Science, Done.', date: 'June 2026', sub: 'Four years, three flats, two laptops and one degree. Thank you all.', name: 'Aisha Rahman', labels: { photo: 'school' } }),
  anp('an4m-news-adopt', 'm4Announce', 'terracotta', 'fredoka-nunito', 'Pet adoption announcement', ['kids', 'lifestyle'], ['adoption', 'new puppy', 'pet announcement', 'family'], {
    kicker: 'New family member', head: 'Meet Biscuit, Our Rescue Pup', date: 'Gotcha day: 4 May', sub: 'Two years old, loves socks, already runs the house.', labels: { photo: 'none' } }),
  ig('ig4m-news-sober', 'm4Announce', 'mint', 'jakarta-jakarta', 'Personal milestone announcement post', ['health', 'motivation'], ['milestone', 'personal goal', 'one year'], {
    kicker: 'Milestone', head: 'One Year of Morning Runs', date: '365 days', sub: 'From one slow kilometre to my first 10K. Thanks for cheering me on.', labels: { photo: 'fitness' } }),
  fb('fb4m-news-book', 'm4Announce', 'paper', 'dmserif-dmsans', 'I wrote a book announcement', ['education', 'celebration'], ['book announcement', 'author', 'launch'], {
    kicker: 'It\'s real!', head: 'My First Book Is Out', date: 'Out 10 October', sub: 'A small book of garden stories. Signed copies at the library launch.', name: 'Elena Moss', labels: { photo: 'books' } }),
  st('st4m-news-reveal', 'm4Announce', 'blush', 'poppins-dmsans', 'Gender reveal announcement story', ['kids', 'celebration'], ['gender reveal', 'baby announcement', 'it\'s a boy'], {
    kicker: 'The results are in', head: 'It\'s a Boy!', date: 'Arriving in spring', sub: 'Big brother Max is already practising lullabies.', labels: { photo: 'none' } }),
  wa('wa4m-news-status', 'm4Announce', 'sunshine', 'poppins-dmsans', 'Big news WhatsApp status', ['celebration'], ['big news', 'whatsapp status', 'announcement'], {
    kicker: 'Big news', head: 'I Passed My Driving Test!', date: 'First try', sub: 'Watch out, roads.', labels: { photo: 'none' } }),
];
