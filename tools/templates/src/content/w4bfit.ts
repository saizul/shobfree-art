/** W4-B fitness templates (English). Gyms, coaches, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const ig = def('instagram-post'), fb = def('facebook-post'), st = def('story'), pin = def('pinterest-pin');
const sa = def('sale'), bn = def('banner'), fl = def('flyer'), po = def('poster'), cp = def('coupon'), pl = def('price-list');
const T = (...t: string[]) => ['topic:fitness', ...t];

export const W4B_FIT: Entry[] = [
  ig('ig4b-workout-legs', 'b4Workout', 'lime', 'bebas-inter', ['Leg day workout post', 'লেগ ডে ওয়ার্কআউট পোস্ট'], T('workout', 'gym', 'strength'), 'en', {
    kicker: 'Workout of the day', head: 'Leg day, no excuses', items: ['Goblet squats|4 × 12|60s', 'Romanian deadlifts|4 × 10|60s', 'Walking lunges|3 × 20|45s', 'Glute bridges|3 × 15|45s', 'Calf raises|3 × 25|30s'], note: 'Warm up for 8 minutes first. Scale the weight, not the form.', brand: 'Iron Harbor Gym', labels: { photo: 'fitness-02' },
  }),
  ig('ig4b-workout-core', 'b4Workout', 'sky', 'oswald-sourcesans', ['Core workout post', 'কোর ওয়ার্কআউট পোস্ট'], T('workout', 'home workout', 'core'), 'en', {
    kicker: '15 minutes, no equipment', head: 'Core at home', items: ['Plank|3 × 45s', 'Dead bugs|3 × 12', 'Side plank|3 × 30s each', 'Bicycle crunches|3 × 20', 'Hollow hold|3 × 20s'], note: 'Rest 30 seconds between sets.', brand: 'Pulse Coaching', labels: { photo: 'fitness-05' },
  }, 'ig-portrait'),
  ig('ig4b-timetable-gym', 'b4Timetable', 'midnight', 'oswald-sourcesans', ['Gym class timetable post', 'জিম ক্লাসের সময়সূচি'], T('schedule', 'gym', 'classes'), 'en', {
    kicker: 'Iron Harbor Gym', head: 'Weekly class timetable', sub: 'All classes 45 minutes. Book in the app.',
    items: ['Mon|HIIT 6:30|Yoga 18:00', 'Tue|Spin 7:00|Boxing 19:00', 'Wed|Pilates 9:30|HIIT 18:30', 'Thu|Spin 7:00|Strength 19:00', 'Fri|Yoga 7:00|Bootcamp 18:00', 'Sat|Bootcamp 9:00|-'], place: '12 Dock Road', web: 'ironharbor.example',
  }),
  ig('ig4b-perks-gym', 'b4Perks', 'lime', 'oswald-sourcesans', ['Gym membership perks post', 'জিম মেম্বারশিপ পোস্ট'], T('gym', 'membership'), 'en', {
    kicker: 'Why members stay', head: 'More than a gym', items: ['Open 24/7|Train on your schedule', 'Free intro session|With a qualified coach', 'Recovery zone|Sauna and stretch area', 'No joining fee|This month only'], icons: ['lucide:clock', 'lucide:dumbbell', 'lucide:flame', 'lucide:badge-check'], brand: 'Iron Harbor Gym', web: 'ironharbor.example',
  }),
  ig('ig4b-stat-steps', 'b4StatDonut', 'mint', 'jakarta-jakarta', ['Daily steps fact post', 'হাঁটার তথ্য পোস্ট'], T('health', 'walking', 'education', 'topic:health'), 'en', {
    brand: 'Pulse Coaching', kicker: 'Move more', stats: [{ v: '70%', l: 'of your daily goal' }], head: 'A 20-minute walk covers about 70% of a 3,000-step goal', sub: 'Split it into two short walks after meals if that is easier to fit in.', note: 'Talk to your doctor before starting a new exercise plan.',
  }),
  ig('ig4b-review-coach', 'b4Review', 'forest', 'oswald-sourcesans', ['Personal trainer review post', 'ট্রেইনার রিভিউ পোস্ট'], T('review', 'personal trainer', 'testimonial'), 'en', {
    quote: 'Twelve weeks in, I can do my first pull-up and I actually look forward to Mondays.', author: 'Daniel P.', role: '12-week strength programme', brand: 'Pulse Coaching', labels: { photo: 'fitness-03' },
  }),
  fb('fb4b-steps-run', 'b4Steps', 'coral', 'oswald-sourcesans', ['Couch to 5K plan post', 'রানিং প্ল্যান পোস্ট'], T('running', 'plan', 'beginner'), 'en', {
    kicker: 'Couch to 5K', head: 'Your first month of running', items: ['Week 1|Run 1 min, walk 2 min, eight times', 'Week 2|Run 2 min, walk 2 min, six times', 'Week 3|Run 4 min, walk 2 min, four times', 'Week 4|Run 8 min, walk 2 min, three times'], brand: 'Harbour Run Club', web: 'harbourrun.example', labels: { photo: 'fitness-07' },
  }),
  fb('fb4b-compare-cardio', 'b4Compare', 'sky', 'oswald-sourcesans', ['Cardio comparison post', 'কার্ডিও তুলনা পোস্ট'], T('education', 'cardio', 'training'), 'en', {
    kicker: 'Training 101', head: 'HIIT or steady cardio?', labels: { left: 'HIIT', right: 'Steady state' },
    items: ['Time|20–30 minutes|40–60 minutes', 'Effort|Very hard bursts|Comfortable pace', 'Recovery|48 hours between|Easy to repeat', 'Great for|Busy weeks|Building a base'], note: 'The best cardio is the one you will actually do.', brand: 'Pulse Coaching',
  }, 'fb-portrait'),
  fb('fb4b-countdown-race', 'b4Countdown', 'crimson', 'oswald-sourcesans', ['Race countdown post', 'রেস কাউন্টডাউন পোস্ট'], T('running', 'race', 'event'), 'en', {
    kicker: 'Harbour 10K', head: 'Race day is almost here', date: 'Sunday 6 April · start 8:00 AM, Pier 4', cta: 'Collect your bib', brand: 'Harbour Run Club', labels: { days: '10', unit: 'days to go', photo: 'fitness-07' },
  }),
  fb('fb4b-hero-dumbbells', 'b4ProductHero', 'ocean', 'jakarta-jakarta', ['Dumbbell product post', 'ডাম্বেল প্রোডাক্ট পোস্ট'], T('product', 'gear', 'topic:ecommerce'), 'en', {
    brand: 'Pulse Gear', kicker: 'New', head: 'Small weights, big habit', sub: 'Hex dumbbells with a soft-touch grip, sold in pairs', price: '$39', cta: 'Shop gear', web: 'pulsegear.example', labels: { photo: 'fitness-01' },
  }),
  st('st4b-workout-hiit', 'b4Workout', 'crimson', 'anton-roboto', ['HIIT workout story', 'HIIT ওয়ার্কআউট স্টোরি'], T('story', 'workout', 'hiit'), 'en', {
    kicker: '20-minute burner', head: 'HIIT circuit', items: ['Jump squats|40s on|20s off', 'Push-ups|40s on|20s off', 'Mountain climbers|40s on|20s off', 'Burpees|40s on|20s off', 'Skater hops|40s on|20s off'], note: 'Repeat the circuit four times.', brand: 'Iron Harbor Gym', labels: { photo: 'fitness-01' },
  }, 'story'),
  st('st4b-vote-class', 'b4StoryVote', 'lime', 'oswald-sourcesans', ['Workout poll story', 'ওয়ার্কআউট ভোট স্টোরি'], T('story', 'poll', 'gym'), 'en', {
    kicker: 'Saturday class', head: 'Weights or yoga?', items: ['Strength hour|Barbells and kettlebells', 'Slow flow yoga|Mobility and breath'], brand: 'Iron Harbor Gym', labels: { photo: 'fitness-02', photo2: 'fitness-05' },
  }, 'story'),
  st('st4b-steps-stretch', 'b4Steps', 'mint', 'jakarta-jakarta', ['Stretch routine story', 'স্ট্রেচিং রুটিন স্টোরি'], T('story', 'stretching', 'mobility'), 'en', {
    kicker: 'Desk break', head: 'Five-minute stretch', items: ['Neck rolls|Slow, five each way', 'Chest opener|Hands behind, lift and hold', 'Seated twist|30 seconds each side', 'Hip flexor lunge|30 seconds each side'], brand: 'Pulse Coaching', web: 'pulsecoaching.example', labels: { photo: 'fitness-05' },
  }, 'story'),
  st('st4b-shop-shoes', 'b4StoryShop', 'midnight', 'oswald-sourcesans', ['Running shoe shop story', 'রানিং শু স্টোরি'], T('story', 'running', 'shoes', 'topic:ecommerce'), 'en', {
    brand: 'Pulse Gear', kicker: 'Run club pick', head: 'Tempo Trainer 3', sub: 'Light, bouncy and made for faster days', price: '$125', old: '$140', cta: 'Tap to shop', labels: { photo: 'shoes-01' },
  }, 'story'),
  st('st4b-quote-fit', 'b4PhotoQuote', 'lime', 'anton-roboto', ['Fitness motivation story', 'ফিটনেস মোটিভেশন স্টোরি'], T('story', 'quote', 'topic:motivation'), 'en', {
    kicker: 'Monday reminder', quote: 'Slow progress is still progress. Show up anyway.', author: 'Coach Mara', handle: '@pulsecoaching.example', labels: { photo: 'fitness-08' },
  }, 'story'),
  pin('pin4b-steps-mobility', 'b4Steps', 'paper', 'oswald-sourcesans', ['Morning mobility pin', 'সকালের মোবিলিটি পিন'], T('pinterest', 'mobility', 'routine'), 'en', {
    kicker: 'Before coffee', head: 'A 10-minute morning mobility flow', items: ["Cat-cow|Ten slow rounds", "World's greatest stretch|Five each side", 'Deep squat hold|Sixty seconds', 'Arm circles|Twenty forward, twenty back'], brand: 'Pulse Coaching', web: 'pulsecoaching.example', labels: { photo: 'fitness-05' },
  }, 'pinterest'),
  pin('pin4b-list-gym', 'b4PinList', 'midnight', 'oswald-sourcesans', ['Gym beginner tips pin', 'জিম বিগিনার টিপস পিন'], T('pinterest', 'gym', 'tips'), 'en', {
    kicker: 'New to the gym?', head: '3 rules for your first month', items: ['Learn the movement before adding weight', 'Two or three sessions a week is plenty', 'Sleep is part of the programme'], web: 'ironharbor.example', labels: { photo1: 'fitness-01', photo2: 'fitness-04', photo3: 'night-03' },
  }, 'pinterest'),
  sa('sa4b-echo-gym', 'b4SaleEcho', 'lime', 'anton-roboto', ['Gym membership sale post', 'জিম মেম্বারশিপ অফার'], T('sale', 'gym', 'membership'), 'en', {
    brand: 'Iron Harbor Gym', off: '$0 JOIN', kicker: 'New year, no fee', head: 'Join this month, skip the joining fee', date: 'Offer ends 31 January', cta: 'Join now',
  }),
  sa('sa4b-tag-gear', 'b4SaleTag', 'ocean', 'jakarta-jakarta', ['Fitness gear sale post', 'ফিটনেস গিয়ার সেল'], T('sale', 'gear', 'topic:ecommerce'), 'en', {
    brand: 'Pulse Gear', kicker: 'Gear sale', off: '35%', sub: 'off mats & bands', head: 'Build your home gym for less', date: 'This week only', cta: 'Shop gear',
  }, 'fb-portrait'),
  sa('sa4b-sun-summer-fit', 'b4SaleSun', 'sunshine', 'oswald-sourcesans', ['Summer bootcamp offer story', 'সামার বুটক্যাম্প অফার'], T('sale', 'bootcamp', 'summer'), 'en', {
    brand: 'Iron Harbor Gym', kicker: 'Summer bootcamp', off: '6 WEEKS $99', head: 'Outdoor sessions, three mornings a week', date: 'Starts 2 June · 20 places', cta: 'Book a place',
  }, 'story'),
  bn('bn4b-bold-gym', 'b4BannerBold', 'lime', 'anton-roboto', ['Gym offer web banner', 'জিম অফার ব্যানার'], T('banner', 'gym', 'web'), 'en', {
    kicker: 'Limited time', off: '1st MONTH FREE', head: 'Train anytime, anywhere in the city', sub: 'Five locations, one membership', cta: 'Claim offer', brand: 'Iron Harbor Gym', web: 'ironharbor.example',
  }, 'web-banner'),
  bn('bn4b-photo-yoga', 'b4BannerPhoto', 'mint', 'cormorant-vibes', ['Yoga studio cover banner', 'যোগা স্টুডিও কভার'], T('banner', 'yoga', 'wellness'), 'en', {
    brand: 'Still Water Yoga', kicker: 'All levels welcome', head: 'Breathe in. Slow down.', sub: 'Morning flow, evening yin, weekend workshops', cta: 'See classes', labels: { photo: 'fitness-05' },
  }, 'fb-cover'),
  fl('fl4b-classes-yoga', 'b4FlyerClasses', 'mint', 'cormorant-vibes', ['Yoga class flyer', 'যোগা ক্লাস ফ্লায়ার'], T('flyer', 'yoga', 'wellness'), 'en', {
    brand: 'Still Water Yoga', kicker: 'Mats provided', head: 'Yoga for every body', sub: 'Gentle, friendly classes for complete beginners and seasoned yogis.',
    items: ['Mon|7:00 AM|Sunrise flow', 'Tue|6:30 PM|Yin and restore', 'Thu|6:30 PM|Vinyasa', 'Sat|9:00 AM|Beginners welcome', 'Sun|5:00 PM|Candlelit yin'], stats: [{ v: '$15', l: 'Drop-in' }, { v: '$120', l: '10-class card' }, { v: '$89', l: 'Unlimited, monthly' }],
    place: '5 Lantern Lane', phone: '+1 555 0193', web: 'stillwater.example', labels: { photo: 'fitness-05' },
  }, 'a5'),
  fl('fl4b-opening-gym', 'b4FlyerOpening', 'midnight', 'oswald-sourcesans', ['Gym opening flyer', 'জিম উদ্বোধন ফ্লায়ার'], T('flyer', 'gym', 'grand opening'), 'en', {
    kicker: 'Now open 24/7', head: 'Iron Harbor Gym, Dock Road', sub: '1,200 square metres of free weights, rigs and recovery space.', items: ['Free week pass', 'Body scan on day one', 'Opening day classes all free', 'No joining fee in May'], icons: ['lucide:ticket', 'lucide:activity', 'lucide:dumbbell', 'lucide:badge-check'], date: 'Opening 1 May', time: 'Doors 6 AM', place: '12 Dock Road', labels: { day: '01', month: 'May', week: 'Thursday', photo: 'fitness-02' },
  }, 'a4'),
  po('po4b-swiss-run', 'b4PosterSwiss', 'crimson', 'anton-roboto', ['Fun run poster', 'ফান রান পোস্টার'], T('poster', 'running', 'event', 'topic:nonprofit'), 'en', {
    kicker: 'Charity fun run', head: 'Run the harbour for the hospice', sub: 'A flat, friendly route for walkers, runners and pushchairs. Medals for everyone, cake at the finish.', date: 'Sunday 14 September', time: '9 AM start', place: 'Pier 4 to the lighthouse', brand: 'Harbour Run Club', labels: { word: '5K', photo: 'fitness-07' },
  }, 'a3'),
  po('po4b-frame-boxing', 'b4PosterFrame', 'lime', 'anton-roboto', ['Boxing class poster', 'বক্সিং ক্লাস পোস্টার'], T('poster', 'boxing', 'class'), 'en', {
    brand: 'Iron Harbor Gym', kicker: 'New class', head: 'Boxing Fundamentals', sub: 'Pads, footwork and conditioning. Gloves provided.', date: 'Tuesdays 7 PM', place: 'Studio 2', cta: 'First class free', labels: { photo: 'fitness-08' },
  }, 'a4'),
  pl('pl4b-tiers-gym', 'b4PriceTiers', 'lime', 'oswald-sourcesans', ['Gym membership pricing', 'জিম মেম্বারশিপ প্রাইসিং'], T('price list', 'gym', 'membership'), 'en', {
    kicker: 'Iron Harbor Gym', head: 'Choose your membership', sub: 'No contracts. Freeze up to two months a year.',
    stats: [{ v: '$29', l: 'Off-peak' }, { v: '$45', l: 'Anytime' }, { v: '$69', l: 'All access' }], labels: { per: '/month', badge: 'Best value' },
    items: ['Gym floor|1|1|1', '24/7 access|0|1|1', 'Unlimited classes|0|1|1', 'Sauna and recovery|0|0|1', 'Guest passes|0|0|1', 'Free coach session|1|1|1'], note: 'Student discount 15%', web: 'ironharbor.example',
  }, 'a4'),
  pl('pl4b-board-pt', 'b4PriceBoard', 'midnight', 'oswald-sourcesans', ['Personal training price board', 'পার্সোনাল ট্রেনিং প্রাইস'], T('price list', 'personal trainer'), 'en', {
    brand: 'Pulse Coaching', head: 'Personal training', sub: 'All sessions include a programme in the app', items: ['Single session|$60|60 minutes, one-to-one', 'Pack of 10|$540|Save $60', 'Partner session|$80|Train with a friend', 'Online coaching|$99|Per month, weekly check-ins'], note: 'Free 20-minute consultation',
  }, 'fb-post'),
  cp('cp4b-ticket-gym', 'b4CouponTicket', 'lime', 'anton-roboto', ['Gym free pass coupon', 'জিম ফ্রি পাস কুপন'], T('coupon', 'gym', 'free pass'), 'en', {
    brand: 'Iron Harbor Gym', off: '7 DAYS', head: 'Free guest pass for a friend', date: 'Show at reception · new members only', cta: 'GUEST7',
  }, 'envelope-dl'),
  cp('cp4b-cut-yoga', 'b4CouponCut', 'mint', 'cormorant-vibes', ['Yoga class coupon', 'যোগা ক্লাস কুপন'], T('coupon', 'yoga', 'wellness'), 'en', {
    brand: 'Still Water Yoga', off: '2 FREE', kicker: 'Classes', head: 'Your first two classes are on us', date: 'New students · valid for one month', cta: 'NAMASTE2',
  }, 'postcard'),
];
