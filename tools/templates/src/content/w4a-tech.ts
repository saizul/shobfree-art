/**
 * W4-A: technology + science social templates (English). Products, brands, apps and studies are fictional;
 * science facts are general knowledge. Chart data is illustrative sample data and labelled as such.
 */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const fb = def('facebook-post');
const ig = def('instagram-post');
const st = def('story');
const li = def('linkedin-post');
const xp = def('x-post');
const pin = def('pinterest-pin');
const T = ['topic:technology', 'tech', 'english'];
const S = ['topic:science', 'science', 'english'];

export const W4A_TECH: Entry[] = [
  /* ---- laptop launch ---- */
  fb('fb4a-laptop-launch', 'w4aLaptop', 'midnight', 'grotesk-plex', ['Laptop product launch post', 'ল্যাপটপ লঞ্চ পোস্ট'], [...T, 'launch', 'product', 'topic:ecommerce'], 'en', {
    kicker: 'Just launched', head: 'Light enough to forget. *Fast enough to notice.*', sub: '1.1 kg, 18-hour battery and a screen you can use in the sun.', items: ['18 h battery', '1.1 kg', 'Matte 14" display'], cta: 'Pre-order now', brand: 'Nimbus Labs', web: 'nimbuslabs.example',
  }),
  ig('ig4a-laptop-saas', 'w4aLaptop', 'lavender', 'jakarta-jakarta', ['SaaS dashboard promo', 'সাস ড্যাশবোর্ড প্রোমো'], [...T, 'saas', 'software', 'topic:business'], 'en', {
    kicker: 'New dashboard', head: 'All your numbers on *one calm screen*', sub: 'Sales, stock and support in one place. Set up in ten minutes.', items: ['Free for 14 days', 'No card needed'], cta: 'Start free', brand: 'Tally Board', web: 'tallyboard.example',
  }, 'ig-portrait'),
  st('st4a-laptop-course', 'w4aLaptop', 'sky', 'poppins-dmsans', ['Online coding course story', 'অনলাইন কোডিং কোর্স স্টোরি'], [...T, 'course', 'coding', 'topic:education'], 'en', {
    kicker: 'Enrolment open', head: 'Learn web development in *12 weeks*', sub: 'Live classes twice a week, real projects and a mentor who reviews your code.', items: ['Beginner friendly', 'Evening classes', 'Certificate'], cta: 'Book a free trial class', brand: 'CodeHarbor Academy', web: 'codeharbor.example',
  }),
  li('li4a-laptop-release', 'w4aLaptop', 'slate', 'grotesk-plex', ['Software release announcement', 'সফটওয়্যার রিলিজ ঘোষণা'], [...T, 'release', 'software', 'topic:business'], 'en', {
    kicker: 'Product update', head: 'Version 5 is here: reports that write themselves', sub: 'Schedule weekly summaries for your team and stop copy-pasting charts.', items: ['Scheduled reports', 'PDF export', 'Team sharing'], brand: 'Tally Board', web: 'tallyboard.example',
  }),
  xp('xp4a-laptop-deal', 'w4aLaptop', 'lime', 'grotesk-plex', ['Tech deal X post', 'টেক ডিল এক্স পোস্ট'], [...T, 'deal', 'sale', 'topic:marketing'], 'en', {
    kicker: 'Student deal', head: 'Save *$150* on the Nimbus 14', sub: 'Show a valid student ID in store or verify online. Ends 30 September.', cta: 'Get the deal', brand: 'Nimbus Labs', web: 'nimbuslabs.example',
  }),
  pin('pin4a-laptop-setup', 'w4aLaptop', 'paper', 'dmserif-dmsans', ['Desk setup ideas pin', 'ডেস্ক সেটআপ আইডিয়া পিন'], [...T, 'workspace', 'productivity', 'topic:lifestyle'], 'en', {
    kicker: 'Desk setup guide', head: 'A tidy desk for *deep work*', sub: 'Screen at eye level, one cable tray and a lamp that faces the wall.', items: ['Laptop stand', 'Warm desk lamp', 'Cable tray'], cta: 'Save for later', brand: 'Calm Desk', web: 'calmdesk.example',
  }),

  /* ---- code card ---- */
  fb('fb4a-code-js', 'w4aCodeCard', 'paper', 'grotesk-plex', ['JavaScript tip post', 'জাভাস্ক্রিপ্ট টিপ পোস্ট'], [...T, 'coding', 'javascript', 'tips', 'topic:education'], 'en', {
    kicker: 'JS tip #12', head: 'Remove empty values in one line', items: ['const tags = ["ui", "", "api", null];', '', '// keep only truthy values', 'const clean = tags.filter(Boolean);', '', 'console.log(clean); // ["ui", "api"]'], note: 'filter(Boolean) drops "", 0, null and undefined.', labels: { file: 'tags.js' }, brand: 'Dev Daily',
  }),
  ig('ig4a-code-python', 'w4aCodeCard', 'mint', 'grotesk-plex', ['Python tip post', 'পাইথন টিপ পোস্ট'], [...T, 'coding', 'python', 'tips'], 'en', {
    kicker: 'Python in 60 seconds', head: 'Count words with a Counter', sub: 'No loops, no if-statements.', items: ['from collections import Counter', '', 'text = "red blue red green red"', 'counts = Counter(text.split())', '', 'print(counts.most_common(1))', '# [("red", 3)]'], note: 'Save this for your next project.', labels: { file: 'count.py' },
  }, 'ig-portrait'),
  st('st4a-code-css', 'w4aCodeCard', 'midnight', 'grotesk-plex', ['CSS tip story', 'সিএসএস টিপ স্টোরি'], [...T, 'coding', 'css', 'web-design'], 'en', {
    kicker: 'CSS trick', head: 'Centre anything in three lines', sub: 'Works for text, images and whole cards.', items: ['.box {', '  display: grid;', '  place-items: center;', '  min-height: 100vh;', '}', '', '/* that is it */'], note: 'Swipe up for ten more layout tricks.', labels: { file: 'styles.css' },
  }),
  li('li4a-code-sql', 'w4aCodeCard', 'sky', 'grotesk-plex', ['SQL tip for LinkedIn', 'এসকিউএল টিপ'], [...T, 'coding', 'sql', 'data', 'topic:business'], 'en', {
    kicker: 'Data tip', head: 'Find your top 5 customers by revenue', items: ['SELECT customer, SUM(total) AS revenue', 'FROM orders', 'WHERE year = 2025', 'GROUP BY customer', 'ORDER BY revenue DESC', 'LIMIT 5;'], note: 'Swap SUM for COUNT to find your most frequent buyers.', labels: { file: 'report.sql' },
  }),
  xp('xp4a-code-git', 'w4aCodeCard', 'lime', 'grotesk-plex', ['Coding tip X post', 'কোডিং টিপ এক্স পোস্ট'], [...T, 'coding', 'developer', 'tips'], 'en', {
    kicker: 'Dev tip', head: 'Undo your last commit, keep the changes', sub: 'Your files stay exactly as they are; only the commit is undone.', items: ['# oops, committed too early', 'git reset --soft HEAD~1', '', '# fix things, then', 'git commit -m "Add search filters"'], labels: { file: 'terminal' }, brand: 'Dev Daily',
  }),
  pin('pin4a-code-html', 'w4aCodeCard', 'blush', 'grotesk-plex', ['HTML cheat sheet pin', 'এইচটিএমএল চিট শিট পিন'], [...T, 'coding', 'html', 'cheat-sheet', 'topic:education'], 'en', {
    kicker: 'Beginner cheat sheet', head: 'Your first web page', sub: 'Copy, paste, open in a browser.', items: ['<!doctype html>', '<html lang="en">', '  <head>', '    <title>Hello</title>', '  </head>', '  <body>', '    <h1>Hello, world</h1>', '  </body>', '</html>'], note: 'Pin it for your next lesson.', labels: { file: 'index.html' },
  }),

  /* ---- specs ---- */
  fb('fb4a-specs-phone', 'w4aSpecs', 'midnight', 'jakarta-jakarta', ['Smartphone specs post', 'স্মার্টফোনের স্পেসিফিকেশন'], [...T, 'phone', 'specs', 'product', 'topic:ecommerce'], 'en', {
    kicker: 'Meet the Aero 7', head: 'Big battery. *Small price.*', stats: [{ v: '5,000 mAh', l: 'Two-day battery' }, { v: '50 MP', l: 'Main camera' }, { v: '8 GB', l: 'RAM' }, { v: '6.5"', l: '120 Hz display' }], brand: 'Aero Mobile', web: 'aeromobile.example',
  }),
  ig('ig4a-specs-watch', 'w4aSpecs', 'lavender', 'poppins-dmsans', ['Smartwatch features post', 'স্মার্টওয়াচ ফিচার পোস্ট'], [...T, 'wearable', 'specs', 'topic:fitness'], 'en', {
    kicker: 'Pulse Band 2', head: 'Everything on your wrist', stats: [{ v: '10 days', l: 'Battery life' }, { v: '50 m', l: 'Water resistant' }, { v: '24/7', l: 'Heart-rate tracking' }, { v: '100+', l: 'Workout modes' }], icons: ['lucide:battery-full', 'lucide:droplets', 'lucide:heart-pulse', 'lucide:dumbbell'], brand: 'Pulse Wear', web: 'pulsewear.example', labels: { clock: '07:30' },
  }, 'ig-portrait'),
  st('st4a-specs-phone', 'w4aSpecs', 'sky', 'jakarta-jakarta', ['Phone comparison story', 'ফোন স্পেস স্টোরি'], [...T, 'phone', 'specs'], 'en', {
    kicker: 'Spec sheet', head: 'Aero 7 at a glance', sub: 'The numbers that matter.', stats: [{ v: '5,000 mAh', l: 'Battery' }, { v: '33 W', l: 'Fast charging' }, { v: '128 GB', l: 'Storage, expandable' }, { v: '6.5"', l: 'Smooth 120 Hz screen' }], icons: ['lucide:battery-full', 'lucide:zap', 'lucide:database', 'lucide:smartphone'], brand: 'Aero Mobile', web: 'aeromobile.example',
  }),
  li('li4a-specs-router', 'w4aSpecs', 'slate', 'grotesk-plex', ['Network product specs', 'নেটওয়ার্ক পণ্যের স্পেস'], [...T, 'networking', 'specs', 'topic:business'], 'en', {
    kicker: 'For small offices', head: 'Office Wi-Fi that just works', stats: [{ v: '3 Gbps', l: 'Combined speed' }, { v: '80+', l: 'Devices at once' }, { v: '2,500 ft²', l: 'Coverage' }, { v: '5 min', l: 'Set-up with the app' }], icons: ['lucide:wifi', 'lucide:users', 'lucide:radar', 'lucide:timer'], brand: 'Meshly', web: 'meshly.example', labels: { clock: 'Wi-Fi' },
  }),
  xp('xp4a-specs-earbuds', 'w4aSpecs', 'lime', 'grotesk-plex', ['Earbuds launch X post', 'ইয়ারবাড লঞ্চ'], [...T, 'audio', 'product', 'launch'], 'en', {
    kicker: 'New: Hush Buds', head: 'Quiet when you want it', stats: [{ v: '36 h', l: 'With the case' }, { v: '-40 dB', l: 'Noise cancelling' }, { v: 'IPX5', l: 'Sweat resistant' }], icons: ['lucide:battery-full', 'lucide:ear', 'lucide:droplets'], brand: 'Hush Audio', web: 'hushaudio.example', labels: { clock: '♪' },
  }),
  pin('pin4a-specs-tablet', 'w4aSpecs', 'paper', 'dmserif-dmsans', ['Tablet for students pin', 'শিক্ষার্থীদের ট্যাবলেট পিন'], [...T, 'tablet', 'students', 'topic:education'], 'en', {
    kicker: 'Back to school', head: 'The note-taking tablet', sub: 'Light, tough and ready for every class.', stats: [{ v: '12 h', l: 'Battery' }, { v: '480 g', l: 'Weight' }, { v: 'Stylus', l: 'Included in the box' }, { v: '64 GB', l: 'Storage' }], icons: ['lucide:battery-full', 'lucide:feather', 'lucide:pen-tool', 'lucide:database'], brand: 'Leaf Tab', web: 'leaftab.example',
  }),

  /* ---- release notes ---- */
  fb('fb4a-release-app', 'w4aRelease', 'paper', 'grotesk-plex', ['App update release notes', 'অ্যাপ আপডেট রিলিজ নোট'], [...T, 'release-notes', 'app', 'update'], 'en', {
    kicker: "What's new", head: 'Budget Buddy 3.2', sub: 'Out now on all phones', items: ['New|Shared budgets for couples and roommates', 'New|Dark mode that follows your system', 'Improved|Charts load twice as fast', 'Fixed|Recurring bills no longer duplicate'], brand: 'Budget Buddy', web: 'budgetbuddy.example', labels: { version: 'v3.2' },
  }),
  ig('ig4a-release-game', 'w4aRelease', 'dusk', 'grotesk-plex', ['Game patch notes post', 'গেম প্যাচ নোট'], [...T, 'patch-notes', 'topic:gaming', 'gaming'], 'en', {
    kicker: 'Patch notes', head: 'Skyforge 1.8: Harbour Update', items: ['New|Harbour map with night races', 'New|Co-op mode for up to four friends', 'Improved|Faster matchmaking in every region', 'Fixed|Rare crash when switching boats', 'Beta|Custom paint editor'], brand: 'Ember Peak Games', web: 'emberpeak.example', labels: { version: '1.8' },
  }, 'ig-portrait'),
  st('st4a-release-web', 'w4aRelease', 'mint', 'grotesk-plex', ['Website update story', 'ওয়েবসাইট আপডেট স্টোরি'], [...T, 'release-notes', 'website'], 'en', {
    kicker: 'This month', head: 'What we shipped in May', items: ['New|Book appointments online', 'New|Pay by card or bank transfer', 'Improved|Pages load in under a second', 'Improved|Bigger text for easier reading', 'Fixed|Calendar time zones', 'Removed|Old contact form'], brand: 'Smile Line Dental', web: 'smileline.example', labels: { version: 'May' },
  }),
  li('li4a-release-api', 'w4aRelease', 'slate', 'grotesk-plex', ['API changelog for LinkedIn', 'এপিআই চেঞ্জলগ'], [...T, 'changelog', 'api', 'developer', 'topic:business'], 'en', {
    kicker: 'Changelog', head: 'Payments API v4', sub: 'Upgrade guide in our docs', items: ['New|Webhooks retry with backoff', 'New|Idempotency keys on every endpoint', 'Improved|99.99% uptime target', 'Fixed|Currency rounding on refunds'], brand: 'Paylane', web: 'paylane.example', labels: { version: 'v4.0' },
  }),
  xp('xp4a-release-tool', 'w4aRelease', 'midnight', 'grotesk-plex', ['Product changelog X post', 'প্রোডাক্ট চেঞ্জলগ'], [...T, 'changelog', 'saas'], 'en', {
    kicker: 'Release 2.6', head: 'Faster, friendlier, fewer clicks', items: ['New|Keyboard shortcuts everywhere', 'Improved|Search finds typos too', 'Fixed|Export of large tables', 'Beta|AI summaries for long notes'], brand: 'Notewell', web: 'notewell.example', labels: { version: '2.6' },
  }),
  pin('pin4a-release-roadmap', 'w4aRelease', 'lavender', 'jakarta-jakarta', ['Product roadmap pin', 'প্রোডাক্ট রোডম্যাপ পিন'], [...T, 'roadmap', 'product'], 'en', {
    kicker: 'Coming this year', head: 'Our public roadmap', items: ['New|Offline mode for travellers', 'New|Shared folders', 'Improved|Faster sync on slow networks', 'Beta|Voice notes with transcripts', 'Improved|Accessibility on every screen'], brand: 'Notewell', web: 'notewell.example', labels: { version: '2026' },
  }),

  /* ---- app promo ---- */
  fb('fb4a-app-budget', 'w4aAppPromo', 'ocean', 'poppins-dmsans', ['Mobile app promotion', 'মোবাইল অ্যাপ প্রচার'], [...T, 'app', 'finance', 'topic:finance'], 'en', {
    kicker: 'Free app', head: 'Know where your money goes', sub: 'Track spending, set goals and get a gentle nudge before payday.', cta: 'Download free', note: '4.8 · 12k reviews', brand: 'Budget Buddy',
  }),
  ig('ig4a-app-fitness', 'w4aAppPromo', 'candy', 'fredoka-nunito', ['Fitness app promo', 'ফিটনেস অ্যাপ প্রোমো'], [...T, 'app', 'fitness', 'topic:fitness'], 'en', {
    kicker: 'New on your phone', head: '10-minute workouts that fit any day', sub: 'No equipment, no gym, just you and a timer.', cta: 'Try it free', note: '4.9 · 30k reviews',
  }, 'ig-portrait'),
  st('st4a-app-language', 'w4aAppPromo', 'royal', 'poppins-dmsans', ['Language app story', 'ভাষা শেখার অ্যাপ স্টোরি'], [...T, 'app', 'language', 'topic:education'], 'en', {
    kicker: 'Learn on the go', head: 'Five minutes a day. *A new language a year.*', sub: 'Bite-size lessons, real conversations and streaks that keep you going.', cta: 'Start learning', note: '4.7 · 50k reviews',
  }),
  li('li4a-app-team', 'w4aAppPromo', 'sky', 'jakarta-jakarta', ['Team app announcement', 'টিম অ্যাপ ঘোষণা'], [...T, 'app', 'productivity', 'topic:business'], 'en', {
    kicker: 'Now on mobile', head: 'Your team chat, *now in your pocket*', sub: 'Approve requests, reply to threads and join calls from anywhere.', cta: 'Get the app', note: '4.6 · trusted by 2,000 teams',
  }),
  xp('xp4a-app-recipes', 'w4aAppPromo', 'coral', 'fredoka-nunito', ['Recipe app X post', 'রেসিপি অ্যাপ'], [...T, 'app', 'food', 'topic:food'], 'en', {
    kicker: 'Dinner sorted', head: 'Tell us what is in the fridge', sub: 'Get three recipes you can cook tonight.', cta: 'Download free', note: '4.8 · 8k reviews',
  }),
  pin('pin4a-app-habits', 'w4aAppPromo', 'lavender', 'poppins-dmsans', ['Habit tracker app pin', 'হ্যাবিট ট্র্যাকার অ্যাপ পিন'], [...T, 'app', 'habits', 'topic:lifestyle'], 'en', {
    kicker: 'Habit tracker', head: 'Small habits, *big year*', sub: 'Tick a box, grow a streak, see your progress in one tap.', cta: 'Start today', note: '4.9 · 20k reviews',
  }),

  /* ---- circuit ---- */
  fb('fb4a-circuit-security', 'w4aCircuit', 'midnight', 'grotesk-plex', ['Cybersecurity tips post', 'সাইবার নিরাপত্তা টিপস'], [...T, 'cybersecurity', 'tips', 'security'], 'en', {
    kicker: 'Stay safe online', head: 'Four habits that stop *most* hacks', items: ['Turn on two-step login', 'Use a password manager', 'Update apps every week', 'Never share one-time codes'], brand: 'SafeNet Club', handle: '@safenet.example',
  }),
  ig('ig4a-circuit-ai', 'w4aCircuit', 'royal', 'grotesk-plex', ['AI tips post', 'এআই টিপস পোস্ট'], [...T, 'ai', 'tips', 'productivity'], 'en', {
    kicker: 'Using AI at work', head: 'Get better answers from *AI tools*', items: ['Give context: who, what and why', 'Ask for a format: list, table or email', 'Check facts before you share', 'Never paste private data'], icon: 'lucide:bot', brand: 'Future Skills Hub',
  }, 'ig-portrait'),
  st('st4a-circuit-phishing', 'w4aCircuit', 'lime', 'grotesk-plex', ['Phishing warning story', 'ফিশিং সতর্কতা স্টোরি'], [...T, 'cybersecurity', 'phishing', 'awareness'], 'en', {
    kicker: 'Scam alert', head: 'Spot a *fake* message', items: ['It asks you to act fast', 'The link looks almost right', 'It wants a code or password', 'It offers a prize you never entered'], icon: 'lucide:mail-open', brand: 'SafeNet Club', handle: 'safenet.example',
  }),
  li('li4a-circuit-cloud', 'w4aCircuit', 'midnight', 'grotesk-plex', ['Cloud migration post', 'ক্লাউড মাইগ্রেশন পোস্ট'], [...T, 'cloud', 'it', 'topic:business'], 'en', {
    kicker: 'IT services', head: 'Move to the cloud *without downtime*', items: ['Free audit of your current setup', 'Weekend migration plan', 'Daily backups from day one', '24/7 support line'], icon: 'lucide:cloud', brand: 'Stratus IT', handle: 'stratus-it.example',
  }),
  xp('xp4a-circuit-passwords', 'w4aCircuit', 'royal', 'grotesk-plex', ['Password tips X post', 'পাসওয়ার্ড টিপস'], [...T, 'cybersecurity', 'passwords'], 'en', {
    kicker: 'World Password Day', head: 'Long beats clever', items: ['Use 4 random words', 'One password per site', 'Store them in a manager'], icon: 'lucide:key', brand: 'SafeNet Club', handle: '@safenet.example',
  }),
  pin('pin4a-circuit-kids', 'w4aCircuit', 'ocean', 'fredoka-nunito', ['Online safety for kids pin', 'শিশুদের অনলাইন নিরাপত্তা'], [...T, 'online-safety', 'topic:kids', 'parents'], 'en', {
    kicker: 'For parents', head: 'Online safety rules for kids', items: ['Keep devices in shared rooms', 'Never share your address', 'Tell a grown-up if something feels wrong', 'Be kind in comments'], icon: 'lucide:shield', brand: 'SafeNet Club', handle: 'safenet.example',
  }),
];

export const W4A_SCIENCE: Entry[] = [
  /* ---- atom fact ---- */
  fb('fb4a-atom-fact', 'w4aAtom', 'midnight', 'grotesk-plex', ['Science fact post (atom)', 'বিজ্ঞানের তথ্য পোস্ট'], [...S, 'fact', 'physics'], 'en', {
    kicker: 'Did you know?', price: '99.9%', head: 'of an atom is empty space', sub: 'If the nucleus were a marble, the electrons would be a football field away.', brand: 'Curious Lab', handle: '@curiouslab.example',
  }),
  ig('ig4a-atom-light', 'w4aAtom', 'royal', 'poppins-dmsans', ['Physics fact post', 'পদার্থবিজ্ঞানের তথ্য'], [...S, 'fact', 'physics', 'light'], 'en', {
    kicker: 'Fact of the day', price: '8 min', head: 'for sunlight to reach Earth', sub: 'The sunshine on your face left the Sun about eight minutes and twenty seconds ago.', brand: 'Curious Lab', handle: '@curiouslab.example',
  }, 'ig-portrait'),
  st('st4a-atom-water', 'w4aAtom', 'ocean', 'jakarta-jakarta', ['Chemistry fact story', 'রসায়নের তথ্য স্টোরি'], [...S, 'fact', 'chemistry', 'water'], 'en', {
    kicker: 'Chemistry corner', price: '4°C', head: 'is where water is at its densest', sub: 'Water expands as it freezes, which is why ice floats and lakes freeze from the top down.', brand: 'Curious Lab', handle: 'curiouslab.example',
  }),
  li('li4a-atom-energy', 'w4aAtom', 'slate', 'grotesk-plex', ['Energy research fact', 'জ্বালানি গবেষণার তথ্য'], [...S, 'energy', 'research', 'topic:business'], 'en', {
    kicker: 'Research note', price: '1 gram', head: 'of matter holds a city’s worth of energy', sub: 'E = mc² in practice: why fusion research gets so much attention. Join our open lecture on 12 March.', brand: 'Harbour Institute of Physics',
  }),
  xp('xp4a-atom-fact', 'w4aAtom', 'lime', 'grotesk-plex', ['Science fact X post', 'বিজ্ঞান তথ্য এক্স পোস্ট'], [...S, 'fact', 'physics'], 'en', {
    kicker: 'Science in one line', price: '7 octillion', head: 'atoms make up the human body', sub: 'That is a 7 followed by 27 zeros.', brand: 'Curious Lab', handle: '@curiouslab.example',
  }),
  pin('pin4a-atom-kids', 'w4aAtom', 'sunshine', 'fredoka-nunito', ['Kids science fact pin', 'শিশুদের বিজ্ঞান তথ্য'], [...S, 'kids', 'fact', 'topic:kids', 'topic:education'], 'en', {
    kicker: 'Science for kids', price: '118', head: 'known elements build everything', sub: 'From your toothbrush to the stars, it is all made of the same 118 building blocks.', brand: 'Little Labs', handle: 'littlelabs.example',
  }),

  /* ---- element tile ---- */
  fb('fb4a-element-iron', 'w4aElement', 'terracotta', 'grotesk-plex', ['Element of the week: iron', 'সপ্তাহের মৌল: লোহা'], [...S, 'chemistry', 'element'], 'en', {
    kicker: 'Element of the week', head: 'Iron: the metal in your blood', sub: 'It carries oxygen around your body.', items: ['Most common element by mass on Earth', 'Rust is iron plus oxygen and water', 'Found in spinach, lentils and red meat'], labels: { num: '26', sym: 'Fe', name: 'Iron', mass: '55.85', row: 'Mn|Fe|Co' }, brand: 'Curious Lab',
  }),
  ig('ig4a-element-helium', 'w4aElement', 'sky', 'jakarta-jakarta', ['Element fact: helium', 'মৌলের তথ্য: হিলিয়াম'], [...S, 'chemistry', 'element'], 'en', {
    kicker: 'Element of the week', head: 'Helium: lighter than air, found in the Sun first', items: ['Named after Helios, the Greek word for Sun', 'Second most common element in the universe', 'Used to cool MRI magnets'], labels: { num: '2', sym: 'He', name: 'Helium', mass: '4.003', row: 'H|He|Li' }, brand: 'Curious Lab',
  }, 'ig-portrait'),
  st('st4a-element-carbon', 'w4aElement', 'mint', 'poppins-dmsans', ['Element story: carbon', 'মৌল স্টোরি: কার্বন'], [...S, 'chemistry', 'element'], 'en', {
    kicker: 'Element of the week', head: 'Carbon: pencils and diamonds', sub: 'Same atoms, different arrangement.', items: ['Basis of all known life', 'Graphite is soft, diamond is the hardest natural material', 'Your body is about 18% carbon'], labels: { num: '6', sym: 'C', name: 'Carbon', mass: '12.011', row: 'B|C|N' }, brand: 'Curious Lab',
  }),
  li('li4a-element-silicon', 'w4aElement', 'slate', 'grotesk-plex', ['Element fact: silicon (tech)', 'মৌলের তথ্য: সিলিকন'], [...S, 'element', 'topic:technology', 'semiconductors'], 'en', {
    kicker: 'Materials explained', head: 'Silicon: from sand to chips', items: ['Second most common element in Earth’s crust', 'Purified to 99.9999999% for computer chips', 'Also used in solar panels and glass'], labels: { num: '14', sym: 'Si', name: 'Silicon', mass: '28.085', row: 'Al|Si|P' }, brand: 'Harbour Institute of Physics',
  }),
  xp('xp4a-element-oxygen', 'w4aElement', 'ocean', 'jakarta-jakarta', ['Element X post: oxygen', 'মৌল: অক্সিজেন'], [...S, 'chemistry', 'element'], 'en', {
    kicker: 'Element of the week', head: 'Oxygen: one breath at a time', items: ['About 21% of the air you breathe', 'Most of it made by ocean plankton', 'Liquid oxygen is pale blue'], labels: { num: '8', sym: 'O', name: 'Oxygen', mass: '15.999', row: 'N|O|F' }, brand: 'Curious Lab',
  }),
  pin('pin4a-element-gold', 'w4aElement', 'ivory', 'cinzel-garamond', ['Element pin: gold', 'মৌল পিন: সোনা'], [...S, 'element', 'chemistry', 'topic:elegant'], 'en', {
    kicker: 'Element of the week', head: 'Gold: soft, rare and never rusts', items: ['One gram can be beaten into a sheet of 1 m²', 'All gold ever mined would fit in four pools', 'Used in every smartphone'], labels: { num: '79', sym: 'Au', name: 'Gold', mass: '196.97', row: 'Pt|Au|Hg' }, brand: 'Curious Lab',
  }),

  /* ---- space ---- */
  fb('fb4a-space-meteors', 'w4aSpace', 'royal', 'grotesk-plex', ['Meteor shower event post', 'উল্কাবৃষ্টি ইভেন্ট পোস্ট'], [...S, 'astronomy', 'space', 'event'], 'en', {
    kicker: 'Sky tonight', head: 'Meteor shower peaks *tonight*', sub: 'Up to 60 shooting stars an hour. No telescope needed.', items: ['Best time|2 AM – 4 AM', 'Look|North-east', 'Moon|Thin crescent'], brand: 'Stargazers Club', handle: '@stargazers.example',
  }),
  ig('ig4a-space-planets', 'w4aSpace', 'dusk', 'poppins-dmsans', ['Planet viewing post', 'গ্রহ দেখার পোস্ট'], [...S, 'astronomy', 'planets'], 'en', {
    kicker: 'This week', head: 'Saturn is at its brightest', sub: 'Even small binoculars show the rings on a clear night.', items: ['Rises|8:40 PM', 'Highest|1:15 AM', 'Direction|South'], brand: 'Stargazers Club', handle: '@stargazers.example',
  }, 'ig-portrait'),
  st('st4a-space-night', 'w4aSpace', 'midnight', 'jakarta-jakarta', ['Stargazing night story', 'তারা দেখার রাত স্টোরি'], [...S, 'astronomy', 'event', 'community'], 'en', {
    kicker: 'Free event', head: 'Stargazing at the observatory', sub: 'Telescopes, warm drinks and a guided tour of the night sky.', items: ['Date|Saturday 14 Sept', 'Doors|7:30 PM', 'Place|Hilltop Observatory', 'Bring|A warm jacket'], brand: 'Stargazers Club', handle: 'stargazers.example',
  }),
  li('li4a-space-satellite', 'w4aSpace', 'royal', 'grotesk-plex', ['Satellite launch announcement', 'স্যাটেলাইট উৎক্ষেপণ ঘোষণা'], [...S, 'space', 'launch', 'topic:technology'], 'en', {
    kicker: 'Mission update', head: 'Our student satellite is in orbit', sub: 'Built by 24 students in 18 months, now circling Earth every 94 minutes.', items: ['Altitude|520 km', 'Speed|7.6 km/s', 'Mission|Weather imaging'], brand: 'Riverton Space Society',
  }),
  xp('xp4a-space-eclipse', 'w4aSpace', 'dusk', 'grotesk-plex', ['Eclipse event X post', 'গ্রহণ ইভেন্ট'], [...S, 'astronomy', 'eclipse'], 'en', {
    kicker: 'Partial solar eclipse', head: 'Watch safely on Sunday', sub: 'Use eclipse glasses or a pinhole viewer. Never look at the Sun directly.', items: ['Starts|10:12 AM', 'Maximum|11:31 AM', 'Ends|12:54 PM'], brand: 'Stargazers Club', handle: '@stargazers.example',
  }),
  pin('pin4a-space-kids', 'w4aSpace', 'midnight', 'fredoka-nunito', ['Space facts for kids pin', 'শিশুদের মহাকাশ তথ্য'], [...S, 'space', 'topic:kids', 'fact'], 'en', {
    kicker: 'Space for kids', head: 'Our solar system', sub: 'Eight planets, one Sun and a lot of empty space.', items: ['Biggest|Jupiter', 'Hottest|Venus', 'Most rings|Saturn', 'Home|Earth'], brand: 'Little Labs', handle: 'littlelabs.example',
  }),

  /* ---- lab ---- */
  fb('fb4a-lab-volcano', 'w4aLab', 'paper', 'fredoka-nunito', ['Kids science experiment post', 'শিশুদের বিজ্ঞান পরীক্ষা'], [...S, 'experiment', 'topic:kids', 'topic:education'], 'en', {
    kicker: 'Try at home', head: 'Make a fizzing volcano', items: ['Put 2 spoons of baking soda in a cup', 'Add a drop of food colouring', 'Pour in half a cup of vinegar', 'Watch it fizz and talk about why'], note: 'Do this with an adult and wash hands afterwards.', brand: 'Little Labs',
  }),
  ig('ig4a-lab-rainbow', 'w4aLab', 'lavender', 'fredoka-nunito', ['Science experiment post', 'বিজ্ঞান পরীক্ষার পোস্ট'], [...S, 'experiment', 'topic:kids'], 'en', {
    kicker: 'Weekend experiment', head: 'Walking water rainbow', sub: 'Watch colours climb paper towels and mix.', items: ['Fill every other cup with coloured water', 'Bridge the cups with folded paper towel', 'Wait one hour', 'See new colours appear in the empty cups'], note: 'Use food colouring only. Adult help recommended.',
  }, 'ig-portrait'),
  st('st4a-lab-crystals', 'w4aLab', 'mint', 'poppins-dmsans', ['Crystal growing experiment story', 'ক্রিস্টাল তৈরির পরীক্ষা'], [...S, 'experiment', 'chemistry'], 'en', {
    kicker: 'Science club', head: 'Grow salt crystals in a week', items: ['Stir salt into warm water until no more dissolves', 'Pour into a clean jar', 'Hang a string from a pencil into the jar', 'Leave somewhere still and check daily'], note: 'Ask an adult to handle the warm water.', brand: 'Riverton Science Club',
  }),
  li('li4a-lab-research', 'w4aLab', 'sky', 'grotesk-plex', ['Lab research recruitment', 'ল্যাব গবেষণা নিয়োগ'], [...S, 'research', 'hiring', 'topic:business'], 'en', {
    kicker: 'Join our lab', head: 'We are hiring two research assistants', items: ['Run experiments on biodegradable plastics', 'Analyse data with Python', 'Present findings to industry partners', 'Apply by 30 April'], note: 'Full-time, 2-year contract · Coral Bay Institute (fictional)',
  }),
  xp('xp4a-lab-method', 'w4aLab', 'paper', 'grotesk-plex', ['Scientific method X post', 'বৈজ্ঞানিক পদ্ধতি'], [...S, 'education', 'method', 'topic:education'], 'en', {
    kicker: 'Science basics', head: 'The scientific method in 4 steps', items: ['Ask a question', 'Make a guess you can test', 'Run a fair experiment', 'Share what you found'], note: 'Repeat it. Good science is repeated science.',
  }),
  pin('pin4a-lab-slime', 'w4aLab', 'candy', 'fredoka-nunito', ['Kids slime experiment pin', 'শিশুদের স্লাইম পরীক্ষা'], [...S, 'experiment', 'topic:kids', 'crafts'], 'en', {
    kicker: 'Rainy day science', head: 'Stretchy cornflour goo', sub: 'Is it a solid or a liquid? Both!', items: ['Mix 2 cups cornflour with 1 cup water', 'Add colour if you like', 'Squeeze it fast, then let it drip', 'Talk about what changed'], note: 'Non-toxic, but not for eating. Supervise little ones.',
  }),

  /* ---- helix ---- */
  fb('fb4a-helix-dna', 'w4aHelix', 'paper', 'dmserif-dmsans', ['DNA facts post', 'ডিএনএ তথ্য পোস্ট'], [...S, 'biology', 'dna', 'fact'], 'en', {
    kicker: 'Biology basics', head: 'Your DNA, *in three facts*', items: ['Unwound, the DNA in one cell is about 2 m long', 'Humans share about 60% of genes with bananas', 'You have about 20,000 protein-coding genes'], brand: 'Curious Lab', handle: '@curiouslab.example',
  }),
  ig('ig4a-helix-genetics', 'w4aHelix', 'lavender', 'jakarta-jakarta', ['Genetics lecture post', 'জেনেটিক্স লেকচার পোস্ট'], [...S, 'genetics', 'lecture', 'event'], 'en', {
    kicker: 'Public lecture', head: 'Reading the *code of life*', sub: 'How genetic testing works and what it can and cannot tell you.', items: ['Thursday, 6 PM', 'Main Hall, Coral Bay Institute', 'Free entry, all welcome'], icons: ['lucide:calendar', 'lucide:map-pin', 'lucide:ticket'], brand: 'Coral Bay Institute',
  }, 'ig-portrait'),
  st('st4a-helix-health', 'w4aHelix', 'mint', 'poppins-dmsans', ['Health science story', 'স্বাস্থ্য বিজ্ঞান স্টোরি'], [...S, 'health', 'topic:health', 'biology'], 'en', {
    kicker: 'Health science', head: 'Why your sleep matters *at the cell level*', items: ['Cells repair damage while you sleep', 'Your brain clears waste overnight', 'Adults need 7 to 9 hours'], icons: ['lucide:moon', 'lucide:brain', 'lucide:clock'], brand: 'Well Lab', handle: 'welllab.example',
  }),
  li('li4a-helix-biotech', 'w4aHelix', 'slate', 'grotesk-plex', ['Biotech company milestone', 'বায়োটেক মাইলস্টোন'], [...S, 'biotech', 'milestone', 'topic:business'], 'en', {
    kicker: 'Milestone', head: 'Our rapid test is approved for clinics', sub: 'Results in 15 minutes from a simple swab.', items: ['Tested in 4 hospitals', '97% agreement with lab tests', 'Shipping from June'], icons: ['lucide:flask-conical', 'lucide:badge-check', 'lucide:truck'], brand: 'Helix Diagnostics (fictional)',
  }),
  xp('xp4a-helix-fact', 'w4aHelix', 'midnight', 'grotesk-plex', ['Biology fact X post', 'জীববিজ্ঞান তথ্য'], [...S, 'biology', 'fact'], 'en', {
    kicker: 'Biology in a minute', head: 'You replace most of your skin every month', items: ['Around 40,000 skin cells fall off every hour', 'Much of household dust is old skin', 'New cells move up from below'], icons: ['lucide:hand', 'lucide:wind', 'lucide:layers'], brand: 'Curious Lab',
  }),
  pin('pin4a-helix-study', 'w4aHelix', 'blush', 'dmserif-dmsans', ['Biology study notes pin', 'জীববিজ্ঞান নোট পিন'], [...S, 'study', 'biology', 'topic:education'], 'en', {
    kicker: 'Study notes', head: 'DNA vs RNA', sub: 'The quick version for your exam.', items: ['DNA: double strand, stores the code', 'RNA: single strand, carries the message', 'DNA uses T; RNA uses U instead'], brand: 'Study Sprout', handle: 'studysprout.example',
  }),

  /* ---- chart ---- */
  fb('fb4a-chart-solar', 'w4aChart', 'paper', 'grotesk-plex', ['Science data chart post', 'বিজ্ঞান ডেটা চার্ট'], [...S, 'data', 'energy', 'topic:nature'], 'en', {
    kicker: 'Data story', head: 'Rooftop solar in Riverton keeps climbing', sub: 'Homes with panels, 2018–2025', price: '4,100 homes', labels: { values: '0.08,0.12,0.18,0.26,0.37,0.5,0.66,0.86', x: '2018|2020|2022|2025' }, note: 'Illustrative sample data for this template.',
  }),
  ig('ig4a-chart-temperature', 'w4aChart', 'ivory', 'dmserif-dmsans', ['Climate data chart post', 'জলবায়ু ডেটা চার্ট'], [...S, 'climate', 'data', 'topic:nature'], 'en', {
    kicker: 'Our city’s summers', head: 'Hot days are getting more common', sub: 'Days above 35°C per year', price: '21 days', labels: { values: '0.2,0.18,0.3,0.28,0.42,0.5,0.48,0.7', x: '1990|2000|2010|2020' }, note: 'Sample data for illustration only.',
  }, 'ig-portrait'),
  st('st4a-chart-sleep', 'w4aChart', 'lavender', 'poppins-dmsans', ['Study results chart story', 'গবেষণার ফলাফল চার্ট'], [...S, 'study', 'health', 'data'], 'en', {
    kicker: 'Student study', head: 'Screens off, sleep on', sub: 'Minutes of sleep gained after a no-phone hour', price: '+42 min', labels: { values: '0.1,0.22,0.3,0.42,0.5,0.58,0.62,0.7', x: 'Wk 1|Wk 3|Wk 5|Wk 8' }, note: 'Class project with 30 volunteers · sample data.',
  }),
  li('li4a-chart-growth', 'w4aChart', 'sky', 'jakarta-jakarta', ['Business growth chart', 'ব্যবসার প্রবৃদ্ধি চার্ট'], ['topic:business', 'topic:science', 'data', 'growth', 'english'], 'en', {
    kicker: 'Year in review', head: 'Monthly active users passed 50,000', sub: 'Thank you for growing with us.', price: '52,300', labels: { values: '0.1,0.16,0.21,0.3,0.38,0.47,0.6,0.72,0.88', x: 'Jan|Apr|Jul|Oct|Dec' }, note: 'Company figures, sample template.',
  }),
  xp('xp4a-chart-air', 'w4aChart', 'mint', 'grotesk-plex', ['Air quality data X post', 'বায়ুর মান ডেটা'], [...S, 'air-quality', 'data', 'topic:nature'], 'en', {
    kicker: 'Clean air report', head: 'Air got cleaner after the car-free Sundays', sub: 'Average fine dust (lower is better)', price: '-31%', labels: { values: '0.82,0.78,0.7,0.62,0.55,0.5,0.48,0.44', x: 'Jan|Mar|May|Aug' }, note: 'Illustrative sample data for this template.',
  }),
  pin('pin4a-chart-plants', 'w4aChart', 'mint', 'fredoka-nunito', ['Plant growth experiment chart', 'গাছের বৃদ্ধি পরীক্ষা'], [...S, 'experiment', 'plants', 'topic:kids'], 'en', {
    kicker: 'Class experiment', head: 'Bean plant growth in 3 weeks', sub: 'Height in cm, near a sunny window', price: '18 cm', labels: { values: '0,0.05,0.12,0.22,0.35,0.5,0.66,0.8', x: 'Day 1|Day 7|Day 14|Day 21' }, note: 'Our class results · sample data.',
  }),
];
