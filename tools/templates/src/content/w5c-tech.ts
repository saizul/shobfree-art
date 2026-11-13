/** W5-C animated posts: technology (18) + science (17). Fictional products, labs and events; science facts are general knowledge. */
import type { Entry } from '../catalog.ts';
import { ap } from './w5c-tags.ts';

const TECH = ['technology', 'tech', 'software', 'digital'];
const SCI = ['science', 'stem', 'education', 'facts'];

export const W5C_TECH: Entry[] = [
  /* ---------- terminal ---------- */
  ap('ap5c-term-release', 'p5Terminal', 'midnight', 'grotesk-plex', 'Code Terminal Release Animated Post', 'technology', [...TECH, 'release notes', 'developer', 'coding', 'terminal', 'changelog'], {
    kicker: 'v2.4 shipped', head: 'Faster builds. Fewer bugs. Same coffee.', labels: { cmd: 'npm run deploy', dir: '~/orbit-app' }, items: ['Build time down 38%', 'Dark mode on every screen', 'Offline sync is live', 'Deployed in 41s'], handle: '@orbit.dev' }),
  ap('ap5c-term-hiring', 'p5Terminal', 'forest', 'jakarta-jakarta', 'Developer Hiring Terminal Animated Post', ['technology', 'business'], [...TECH, 'hiring', 'job post', 'developer job', 'we are hiring'], {
    kicker: 'We are hiring', head: 'Looking for a backend engineer who loves clean code', labels: { cmd: 'apply --role backend', dir: '~/careers', hf: 'jakarta' }, items: ['Remote friendly team', 'Go, Postgres, Kubernetes', 'Four-day summer weeks', 'Application received'], handle: 'jobs@fernstack.example' }, 'ig-portrait'),
  ap('ap5c-term-tip', 'p5Terminal', 'slate', 'grotesk-plex', 'Git Tip of the Week Animated Post', ['technology', 'education'], [...TECH, 'coding tip', 'git', 'programming', 'tutorial'], {
    kicker: 'Tip of the week', head: 'Undo your last commit without losing work', sub: 'Keeps your changes staged so you can fix and recommit.', labels: { cmd: 'git reset --soft HEAD~1', dir: '~/repo' }, items: ['HEAD moved back one commit', 'Changes kept in staging', 'Ready to recommit'], handle: '@codecrumbs' }),
  ap('ap5c-term-hack', 'p5Terminal', 'royal', 'grotesk-plex', 'Hackathon Signup Terminal Animated Post', ['technology', 'education'], [...TECH, 'hackathon', 'coding event', 'students', 'sign up'], {
    kicker: 'Riverton Hack Night', head: '48 hours. 30 teams. One big idea.', labels: { cmd: 'register --team', dir: '~/hacknight-2026' }, items: ['March 14 to 16', 'Free food and mentors', 'Prizes for every track', 'Team registered'], handle: 'hacknight.example' }, 'fb-post'),

  /* ---------- circuit ---------- */
  ap('ap5c-chip-ai', 'p5Circuit', 'midnight', 'jakarta-jakarta', 'AI Chip Launch Animated Post', 'technology', [...TECH, 'artificial intelligence', 'ai', 'chip', 'launch', 'product'], {
    kicker: 'Introducing Lumen One', head: 'On-device AI that never leaves your phone', sub: 'Private by design. Twice the speed of last year.', cta: 'Learn more', labels: { chip: 'AI' } }),
  ap('ap5c-chip-iot', 'p5Circuit', 'mint', 'poppins-dmsans', 'Smart Home Hub Animated Post', 'technology', [...TECH, 'smart home', 'iot', 'gadget', 'home automation'], {
    kicker: 'Meet Nestly Hub', head: 'One small box runs your whole home', sub: 'Lights, locks and heating in a single app.', cta: 'Pre-order', labels: { chip: 'HUB', hf: 'poppins' } }, 'ig-portrait'),
  ap('ap5c-chip-security', 'p5Circuit', 'slate', 'grotesk-plex', 'Cyber Security Awareness Animated Post', ['technology', 'education'], [...TECH, 'cyber security', 'security tips', 'passwords', 'awareness'], {
    kicker: 'Security week', head: 'Turn on two-step login today', sub: 'It blocks most account takeovers in under a minute.', cta: 'See how', labels: { chip: '2FA', hf: 'grotesk' } }),
  ap('ap5c-chip-cloud', 'p5Circuit', 'sky', 'jakarta-jakarta', 'Cloud Storage Upgrade Animated Post', 'technology', [...TECH, 'cloud', 'storage', 'saas', 'upgrade'], {
    kicker: 'Skyvault Pro', head: '2 TB of space, zero clutter', sub: 'Auto-sorted photos, docs and backups.', cta: 'Upgrade', labels: { chip: '2TB' } }, 'fb-post'),

  /* ---------- notifications ---------- */
  ap('ap5c-notif-app', 'p5Notify', 'lavender', 'jakarta-jakarta', 'App Update Notifications Animated Post', 'technology', [...TECH, 'app update', 'mobile app', 'notification', 'new features'], {
    kicker: 'Planwise 3.0', head: 'Your week, sorted before Monday', sub: 'The new update plans around you.', items: ['Smart schedule ready|Your week is planned', 'Focus time protected|No meetings 9 to 11', 'Habit streak: 12 days|Keep it going'], icons: ['lucide:calendar-check', 'lucide:shield-check', 'lucide:flame'], handle: 'planwise.example' }),
  ap('ap5c-notif-bank', 'p5Notify', 'emerald', 'poppins-dmsans', 'Banking App Alerts Animated Post', ['technology', 'finance'], [...TECH, 'fintech', 'banking app', 'alerts', 'money app'], {
    kicker: 'Coinly app', head: 'Know where every dollar goes', items: ['Salary received|+ $3,240.00', 'Saved to vacation fund|$150 auto transfer', 'Bill paid on time|Electricity, $62.10'], icons: ['lucide:wallet', 'lucide:piggy-bank', 'lucide:receipt'], labels: { times: 'now,1h,3h' }, handle: 'coinly.example' }, 'ig-portrait'),
  ap('ap5c-notif-delivery', 'p5Notify', 'coral', 'poppins-dmsans', 'Delivery Tracking App Animated Post', ['technology', 'ecommerce'], [...TECH, 'delivery app', 'order tracking', 'logistics', 'ecommerce'], {
    kicker: 'Parcelpath', head: 'Watch your order come home', items: ['Order packed|Ready at the warehouse', 'Out for delivery|Driver is 4 stops away', 'Delivered|Left at your front door'], icons: ['lucide:package', 'lucide:truck', 'lucide:house'], labels: { times: '8:02,11:40,now' }, handle: 'parcelpath.example' }),
  ap('ap5c-notif-study', 'p5Notify', 'sky', 'jakarta-jakarta', 'Study App Reminders Animated Post', ['technology', 'education'], [...TECH, 'study app', 'edtech', 'students', 'reminders'], {
    kicker: 'Brightnote', head: 'Gentle nudges that get homework done', items: ['Biology quiz tomorrow|Review 12 flashcards', '25 minute focus done|Take a short break', 'Goal reached|5 days in a row'], icons: ['lucide:book-open', 'lucide:timer', 'lucide:trophy'], handle: '@brightnote.app' }, 'fb-post'),

  /* ---------- pixels ---------- */
  ap('ap5c-pixel-beta', 'p5Pixel', 'paper', 'grotesk-plex', 'Pixel Art Beta Launch Animated Post', 'technology', [...TECH, 'beta', 'launch', 'pixel art', 'retro tech', 'early access'], {
    kicker: 'Early access', head: 'Pixelpad is now in open beta', sub: 'Draw, animate and share tiny art from any browser.', cta: 'Join the beta', handle: 'pixelpad.example' }),
  ap('ap5c-pixel-404', 'p5Pixel', 'lime', 'grotesk-plex', 'Website Maintenance Pixel Animated Post', 'technology', [...TECH, 'maintenance', 'website update', 'downtime', 'pixel art'], {
    kicker: 'Heads up', head: 'Our site naps Sunday 2 to 4 AM', sub: 'We are moving to faster servers. Orders placed before then are safe.', cta: 'Status page', handle: 'status.makerloft.example', labels: { mask: '011111110|100000001|101101101|100000001|100111001|100000001|011111110' } }, 'ig-portrait'),
  ap('ap5c-pixel-code', 'p5Pixel', 'midnight', 'grotesk-plex', 'Kids Coding Club Pixel Animated Post', ['technology', 'kids', 'education'], [...TECH, 'coding club', 'kids coding', 'after school', 'pixel art'], {
    kicker: 'Ages 9 to 13', head: 'Code your first game this term', sub: 'Thursday coding club at Maple Street Library.', cta: 'Save a seat', handle: 'maplelibrary.example', labels: { mask: '000010000|000111000|001111100|011111110|000111000|000111000|000101000' } }),

  /* ---------- laptop ---------- */
  ap('ap5c-device-feature', 'p5Device', 'stone', 'jakarta-jakarta', 'New Feature Laptop Animated Post', 'technology', [...TECH, 'new feature', 'saas', 'product update', 'laptop'], {
    kicker: 'New in Draftly', head: 'Write together in real time', items: ['Live cursors', 'Comments', 'Version history'], handle: 'draftly.example', labels: { photo: 'workspace' } }),
  ap('ap5c-device-webinar', 'p5Device', 'ocean', 'poppins-dmsans', 'Tech Webinar Laptop Animated Post', ['technology', 'business'], [...TECH, 'webinar', 'online class', 'workshop', 'laptop'], {
    kicker: 'Free online workshop', head: 'Automate your inbox in one hour', items: ['Thu 6 PM', 'Live Q&A', 'Free'], handle: 'flowdesk.example', labels: { photo: 'tech' } }, 'ig-portrait'),
  ap('ap5c-device-course', 'p5Device', 'blush', 'dmserif-dmsans', 'Online Design Course Laptop Animated Post', ['technology', 'education'], [...TECH, 'online course', 'e-learning', 'design course', 'laptop'], {
    kicker: 'Enrolment open', head: 'Learn UI design from scratch', items: ['8 weeks', 'Real projects', 'Certificate'], handle: 'studiolearn.example', labels: { photo: 'workspace', hf: 'dm' } }, 'fb-post'),

  /* ---------- atom ---------- */
  ap('ap5c-atom-water', 'p5Atom', 'midnight', 'dmserif-dmsans', 'Water Freezing Science Fact Animated Post', 'science', [...SCI, 'science fact', 'chemistry', 'water', 'did you know'], {
    kicker: 'Science fact #12', head: 'Water expands by about 9% when it freezes.', sub: 'That is why ice floats and frozen pipes can burst.', note: 'Share with a curious friend', handle: '@tinylabnotes' }),
  ap('ap5c-atom-banana', 'p5Atom', 'sunshine', 'jakarta-jakarta', 'Banana Radioactivity Fact Animated Post', 'science', [...SCI, 'science fact', 'physics', 'fun fact', 'food science'], {
    kicker: 'Weird but true', head: 'Bananas are very slightly radioactive.', sub: 'They contain potassium-40. You would need millions to notice.', handle: '@tinylabnotes', labels: { hf: 'jakarta' } }, 'ig-portrait'),
  ap('ap5c-atom-lightning', 'p5Atom', 'royal', 'dmserif-dmsans', 'Lightning Temperature Fact Animated Post', ['science', 'nature'], [...SCI, 'science fact', 'weather', 'lightning', 'physics'], {
    kicker: 'Science fact #19', head: 'A lightning bolt can be hotter than the surface of the Sun.', sub: 'For a split second it reaches around 30,000 kelvin.', handle: '@skyscience.club' }),
  ap('ap5c-atom-chem', 'p5Atom', 'mint', 'grotesk-plex', 'Chemistry Club Meetup Animated Post', ['science', 'education'], [...SCI, 'chemistry club', 'school club', 'students', 'meetup'], {
    kicker: 'Chem Club', head: 'Fridays are for fizz, foam and fire safety', sub: 'Room 204, 3:30 PM. Goggles provided.', note: 'Open to all Year 9 to 12 students', handle: 'Lakeview High Science', labels: { hf: 'grotesk' } }, 'fb-post'),

  /* ---------- flask ---------- */
  ap('ap5c-flask-octopus', 'p5Flask', 'ocean', 'jakarta-jakarta', 'Octopus Hearts Did You Know Animated Post', ['science', 'nature'], [...SCI, 'did you know', 'biology', 'ocean animals', 'fun fact'], {
    head: 'An octopus has three hearts and blue blood.', sub: 'Two hearts pump blood to the gills, one to the rest of the body.', handle: '@deepbluefacts' }),
  ap('ap5c-flask-honey', 'p5Flask', 'paper', 'playfair-lato', 'Honey Never Spoils Fact Animated Post', ['science', 'food'], [...SCI, 'did you know', 'food science', 'honey', 'fun fact'], {
    head: 'Sealed honey can stay edible for centuries.', sub: 'Low water and natural acids keep bacteria out.', handle: '@kitchenlab', labels: { hf: 'play' } }, 'ig-portrait'),
  ap('ap5c-flask-fair', 'p5Flask', 'lime', 'poppins-dmsans', 'Science Fair Call for Projects Animated Post', ['science', 'education', 'kids'], [...SCI, 'science fair', 'school event', 'students', 'projects'], {
    kicker: 'Science fair 2026', head: 'Bring your boldest experiment', sub: 'Entries close April 30. Every entrant gets a lab badge.', handle: 'Cedar Grove Primary', labels: { kf: 'marker', hf: 'poppins' } }),
  ap('ap5c-flask-sound', 'p5Flask', 'sky', 'jakarta-jakarta', 'Sound in Water Fact Animated Post', 'science', [...SCI, 'did you know', 'physics', 'sound waves', 'fun fact'], {
    head: 'Sound travels about four times faster in water than in air.', sub: 'Whales use this to call each other across huge distances.', handle: '@wavelab.notes' }, 'fb-post'),

  /* ---------- space ---------- */
  ap('ap5c-space-meteor', 'p5Space', 'royal', 'playfair-lato', 'Meteor Shower Night Animated Post', ['science', 'nature'], [...SCI, 'astronomy', 'meteor shower', 'stargazing', 'night sky', 'event'], {
    kicker: 'Lakeview Observatory', head: 'Meteor Shower Watch Night', sub: 'Bring a blanket. We bring the telescopes and hot cocoa.', date: 'Aug 12', time: '10 PM', place: 'North Lawn', handle: 'lakeviewobs.example' }),
  ap('ap5c-space-venus', 'p5Space', 'dusk', 'dmserif-dmsans', 'Venus Day Length Fact Animated Post', 'science', [...SCI, 'astronomy', 'space fact', 'planets', 'did you know'], {
    kicker: 'Space fact', head: 'A day on Venus is longer than its year.', sub: 'It spins so slowly that one turn takes 243 Earth days.', handle: '@orbitdaily', labels: { hf: 'dm' } }, 'ig-portrait'),
  ap('ap5c-space-light', 'p5Space', 'midnight', 'jakarta-jakarta', 'Sunlight Travel Time Fact Animated Post', 'science', [...SCI, 'astronomy', 'space fact', 'sun', 'light'], {
    kicker: 'Look up', head: 'Sunlight takes about 8 minutes to reach you.', sub: 'You always see the Sun as it was a few minutes ago.', handle: '@orbitdaily', labels: { hf: 'jakarta' } }),

  /* ---------- chart ---------- */
  ap('ap5c-chart-plants', 'p5Chart', 'mint', 'grotesk-plex', 'Plant Growth Experiment Chart Animated Post', ['science', 'education'], [...SCI, 'experiment', 'chart', 'bar chart', 'school project', 'data'], {
    kicker: 'Class 6B experiment', head: 'Bean plants with music grew taller', labels: { bars: '4,7,11,15,19' }, items: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5'], stats: [{ v: '19 cm', l: 'Tallest plant after five weeks' }], note: 'Sample data from our classroom trial' }),
  ap('ap5c-chart-speed', 'p5Chart', 'midnight', 'grotesk-plex', 'App Speed Improvement Chart Animated Post', 'technology', [...TECH, 'performance', 'chart', 'bar chart', 'product update', 'data'], {
    kicker: 'Release 5.2', head: 'Pages now load in under a second', labels: { bars: '3.1,2.4,1.8,1.2,0.8' }, items: ['Jan', 'Feb', 'Mar', 'Apr', 'May'], stats: [{ v: '0.8s', l: 'Average page load in May' }], note: 'Measured across all Nimbo web users' }, 'ig-portrait'),
  ap('ap5c-chart-recycle', 'p5Chart', 'forest', 'jakarta-jakarta', 'School Recycling Results Chart Animated Post', ['science', 'nature', 'education'], [...SCI, 'recycling', 'environment', 'chart', 'school', 'sustainability'], {
    kicker: 'Green team update', head: 'We recycled more every term', labels: { bars: '120,180,240,310' }, items: ['T1', 'T2', 'T3', 'T4'], stats: [{ v: '310 kg', l: 'Paper and plastic saved this term' }], note: 'Northfield School eco club' }, 'fb-post'),

  /* ---------- helix ---------- */
  ap('ap5c-helix-dna', 'p5Helix', 'lavender', 'dmserif-dmsans', 'DNA Fact Helix Animated Post', 'science', [...SCI, 'dna', 'biology', 'genetics', 'science fact'], {
    kicker: 'Biology bite', head: 'Any two people share about 99.9% of their DNA.', sub: 'The tiny 0.1% makes each of us one of a kind.', cta: 'More bites', handle: '@cellstories' }),
  ap('ap5c-helix-openday', 'p5Helix', 'slate', 'jakarta-jakarta', 'Genetics Lab Open Day Animated Post', ['science', 'education'], [...SCI, 'open day', 'lab tour', 'university', 'genetics'], {
    kicker: 'Open lab day', head: 'Step inside a real genetics lab', sub: 'Saturday May 9, 10 AM to 3 PM. Free for families.', cta: 'Book a tour', handle: 'Hartwell Institute', labels: { hf: 'jakarta' } }, 'ig-portrait'),
  ap('ap5c-helix-health', 'p5Helix', 'blush', 'dmserif-dmsans', 'Genetic Health Talk Animated Post', ['science', 'health'], [...SCI, 'health talk', 'genetics', 'seminar', 'family health'], {
    kicker: 'Free public talk', head: 'What your family history can tell you', sub: 'With Dr. Lena Ortiz, genetic counsellor.', cta: 'Reserve a seat', handle: 'Brookside Library, June 3' }),
];
