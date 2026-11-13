/** W6-B stories, modern tier (Swiss grid, glassmorphism, Y2K window, brutalist, duotone, kinetic rows). Original copy; brands and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { story as s } from './w6b-tags.ts';

const M = 'modern' as const;

export const W6B_STORY_C: Entry[] = [
  /* ---------- Swiss grid ---------- */
  s('st6b-swiss-talk', 's6Swiss', 'mono', 'grotesk-plex', 'Swiss Grid Design Talk Story', ['education', 'technology'], { tier: M, extra: ['swiss style', 'grid', 'typographic', 'design talk', 'lecture', 'international style'], anim: true }, {
    kicker: 'Lecture series', head: 'Form follows the reader', sub: 'An evening on grids, type and why calm layouts feel faster to read.', note: 'Free entry. Seats are first come, first served.', date: 'Thu 21 Nov 18:30', place: 'Hall B, Northgate School of Design', cta: 'Reserve', labels: { num: '07', tone: 'swiss' } }),
  s('st6b-swiss-exhibit', 's6Swiss', 'mono', 'grotesk-plex', 'Swiss Poster Exhibition Story', ['music', 'lifestyle'], { tier: M, extra: ['swiss style', 'exhibition', 'poster show', 'grid', 'typographic'] }, {
    kicker: 'Exhibition', head: 'Posters 1950–1980', sub: 'Two hundred printed posters from a private collection, shown together for the first time.', note: 'Open Tuesday to Sunday, 10–6.', date: '12 Jan – 30 Mar', place: 'Riverton Print Museum', cta: 'Tickets', labels: { num: '50', tone: 'chalk' } }),
  s('st6b-swiss-report', 's6Swiss', 'sky', 'grotesk-plex', 'Swiss Grid Annual Report Story', ['business'], { tier: M, extra: ['swiss style', 'annual report', 'grid', 'corporate', 'typographic'], anim: true }, {
    kicker: 'Annual report', head: 'The year in numbers', sub: 'Revenue, people and progress against the goals we set last spring.', note: 'Full report available online as an accessible PDF.', date: 'Published 2 Feb', place: 'Greystone Works', cta: 'Read', labels: { num: '26', tone: 'cobalt' } }),
  s('st6b-swiss-run', 's6Swiss', 'mono', 'grotesk-plex', 'Swiss Grid Race Day Story', ['fitness'], { tier: M, extra: ['swiss style', 'race', 'running event', 'grid', 'marathon'] }, {
    kicker: 'City run', head: 'Ten kilometres along the river', sub: 'Flat, fast course with water at 3, 6 and 8 km.', note: 'Chip timing. Medal for every finisher.', date: 'Sun 6 Apr 08:00', place: 'Start: Old Bridge', cta: 'Enter', labels: { num: '10', tone: 'swiss', hf: 'inter' } }),
  s('st6b-swiss-menu', 's6Swiss', 'mono', 'grotesk-plex', 'Swiss Grid Menu Launch Story', ['food'], { tier: M, extra: ['swiss style', 'new menu', 'restaurant', 'grid', 'minimal'], anim: true }, {
    kicker: 'New menu', head: 'Spring kitchen', sub: 'Peas, wild garlic, new potatoes and the first strawberries.', note: 'Lunch from 12, dinner from 6.', date: 'From 1 April', place: 'Canteen Nord, Dock Street', cta: 'Book', labels: { num: '04', tone: 'butter' } }),

  /* ---------- glassmorphism ---------- */
  s('st6b-glass-app', 's6Glass', 'royal', 'jakarta-jakarta', 'Glassmorphism App Launch Story', ['technology'], { tier: M, extra: ['glassmorphism', 'frosted glass', 'gradient mesh', 'app launch', 'ui', 'tech'], anim: true }, {
    brand: 'Orbit Notes', kicker: 'Now on iOS & Android', head: 'Your notes, beautifully calm', sub: 'Write, sketch and search everything — even offline.', items: ['Sync', 'Sketch', 'Search'], icons: ['lucide:cloud', 'lucide:pen-tool', 'lucide:sparkles'], cta: 'Download free', labels: { tone: 'plum' } }),
  s('st6b-glass-wellness', 's6Glass', 'lavender', 'poppins-dmsans', 'Glass Card Wellness Story', ['health'], { tier: M, extra: ['glassmorphism', 'wellness', 'meditation', 'gradient', 'soft'] }, {
    brand: 'Stillwater', kicker: '7-day challenge', head: 'Ten calm minutes a day', sub: 'Guided breathing and short walks to start your morning.', items: ['Breathe', 'Walk', 'Rest'], icons: ['lucide:wind', 'lucide:footprints', 'lucide:moon'], cta: 'Start today', labels: { tone: 'lilac' } }),
  s('st6b-glass-music', 's6Glass', 'midnight', 'grotesk-plex', 'Glass Card Music Release Story', ['music'], { tier: M, extra: ['glassmorphism', 'new single', 'music release', 'gradient mesh', 'streaming'], anim: true }, {
    brand: 'Neon Orchard', kicker: 'New single', head: 'Afterglow (Night Mix)', sub: 'Out Friday everywhere you listen.', items: ['Stream', 'Save', 'Share'], icons: ['lucide:play', 'lucide:heart', 'lucide:link'], cta: 'Pre-save', labels: { tone: 'navy' } }),
  s('st6b-glass-bank', 's6Glass', 'sky', 'jakarta-jakarta', 'Glass Card Fintech Story', ['finance', 'technology'], { tier: M, extra: ['glassmorphism', 'fintech', 'banking app', 'card', 'gradient'] }, {
    brand: 'Pennywise', kicker: 'New card', head: 'Spend abroad without the fees', sub: 'Real exchange rate, instant alerts, freeze it in a tap.', items: ['No FX fee', 'Alerts', 'Freeze'], icons: ['lucide:globe', 'lucide:bell', 'lucide:lock'], cta: 'Get the card', labels: { tone: 'glacier' } }),
  s('st6b-glass-event', 's6Glass', 'dusk', 'jakarta-jakarta', 'Glass Card Virtual Event Story', ['technology', 'business'], { tier: M, extra: ['glassmorphism', 'virtual event', 'online summit', 'gradient mesh', 'livestream'], anim: true }, {
    brand: 'Remote Summit', kicker: 'Online · free', head: 'Work from anywhere, well', sub: 'Six talks, two workshops and a community hour.', items: ['Talks', 'Workshops', 'Meetups'], icons: ['lucide:mic', 'lucide:wrench', 'lucide:users'], cta: 'Save a seat', labels: { tone: 'plum' } }),

  /* ---------- Y2K window ---------- */
  s('st6b-y2k-drop', 's6Y2K', 'midnight', 'grotesk-plex', 'Y2K Streetwear Drop Story', ['fashion', 'ecommerce'], { tier: M, extra: ['y2k', 'retro futurist', 'streetwear', 'product drop', 'chrome', 'neon'], anim: true }, {
    head: 'Drop 04 is live', sub: 'Mesh tops, cargo minis and a holo bag.', items: ['limited', 'unisex', 'S–XXL'], cta: 'Shop the drop', labels: { photo: 'fashion', tone: 'acid', file: 'drop_04.jpg' } }),
  s('st6b-y2k-party', 's6Y2K', 'dusk', 'grotesk-plex', 'Y2K Party Night Story', ['music', 'celebration'], { tier: M, extra: ['y2k', 'party', 'club night', 'retro', 'neon', 'dance'] }, {
    head: 'Millennium Bug Party', sub: 'Pop, eurodance and glitter. Dress code: chrome.', items: ['sat 9pm', '18+', 'free b4 10'], cta: 'Get on the list', labels: { photo: 'night', tone: 'plum', file: 'party.gif' } }),
  s('st6b-y2k-game', 's6Y2K', 'lime', 'grotesk-plex', 'Y2K Gaming Stream Story', ['gaming'], { tier: M, extra: ['y2k', 'gaming', 'stream', 'live', 'retro futurist', 'pixel'], anim: true }, {
    head: 'Live tonight', sub: 'Speedrunning the space level until it breaks.', items: ['8 PM', 'chill', 'new pb?'], cta: 'Watch live', labels: { photo: 'tech', tone: 'acid', file: 'stream.exe', hf: 'audiowide' } }),
  s('st6b-y2k-beauty', 's6Y2K', 'candy', 'poppins-dmsans', 'Y2K Lip Gloss Launch Story', ['beauty'], { tier: M, extra: ['y2k', 'beauty launch', 'lip gloss', 'retro', 'glossy', 'pink'] }, {
    head: 'Gloss era', sub: 'Six juicy shades, zero sticky feel.', items: ['vegan', 'shine', 'new'], cta: 'Pick a shade', labels: { photo: 'beauty', tone: 'lilac', file: 'gloss.png', hf: 'shrikhand' } }),
  s('st6b-y2k-tech', 's6Y2K', 'midnight', 'grotesk-plex', 'Y2K Gadget Launch Story', ['technology'], { tier: M, extra: ['y2k', 'gadget', 'retro futurist', 'tech launch', 'chrome'], anim: true }, {
    head: 'Pocket Synth', sub: 'A tiny music machine with 64 retro sounds.', items: ['usb-c', '8 tracks', 'loops'], cta: 'Pre-order', labels: { photo: 'music', tone: 'navy', file: 'synth.mp3', hf: 'orbitron' } }),

  /* ---------- brutalist ---------- */
  s('st6b-brut-sale', 's6Brutal', 'sunshine', 'grotesk-plex', 'Brutalist Sample Sale Story', ['fashion', 'ecommerce'], { tier: M, extra: ['brutalist', 'sample sale', 'bold', 'raw', 'mono', 'sale'], anim: true }, {
    kicker: 'Sample sale', date: 'Sat–Sun', head: 'Everything must go', price: '−70%', old: 'Studio pieces + seconds', sub: 'Cash or card. No holds. Bring a bag.', cta: 'Get directions', note: 'Last day!', labels: { photo: 'fashion', tone: 'butter' } }),
  s('st6b-brut-zine', 's6Brutal', 'mono', 'grotesk-plex', 'Brutalist Zine Launch Story', ['education', 'lifestyle'], { tier: M, extra: ['brutalist', 'zine', 'indie publishing', 'launch', 'raw'] }, {
    kicker: 'Zine launch', date: 'Issue 3', head: 'Concrete Poems', price: '$8', old: '48 pages, riso', sub: 'Launch party with readings and a print table.', cta: 'Pre-order', note: 'Only 300', labels: { photo: 'books', tone: 'chalk' } }),
  s('st6b-brut-gym', 's6Brutal', 'lime', 'grotesk-plex', 'Brutalist Gym Offer Story', ['fitness'], { tier: M, extra: ['brutalist', 'gym offer', 'membership', 'bold', 'training'], anim: true }, {
    kicker: 'New members', date: 'This month', head: 'No excuses January', price: '$0', old: 'Joining fee', sub: 'Unlimited classes, open 5 AM to 11 PM.', cta: 'Join now', note: 'Ends 31st', labels: { photo: 'fitness', tone: 'acid' } }),
  s('st6b-brut-dev', 's6Brutal', 'mono', 'grotesk-plex', 'Brutalist Hackathon Story', ['technology'], { tier: M, extra: ['brutalist', 'hackathon', 'developers', 'coding', 'tech event'] }, {
    kicker: 'Hackathon', date: '48 hrs', head: 'Build something weird', price: '$5k', old: 'In prizes', sub: 'Teams of up to four. Food, desks and Wi-Fi included.', cta: 'Register', note: 'Free entry', labels: { photo: 'tech', tone: 'butter' } }),
  s('st6b-brut-food', 's6Brutal', 'coral', 'grotesk-plex', 'Brutalist Burger Special Story', ['food'], { tier: M, extra: ['brutalist', 'burger', 'food special', 'bold', 'restaurant'], anim: true }, {
    kicker: 'Special', date: 'Fri only', head: 'Double smash', price: '$11', old: 'With fries', sub: 'Two patties, pickles, house sauce. Until sold out.', cta: 'Order ahead', note: 'Fri only', labels: { photo: 'food', tone: 'tangerine' } }),

  /* ---------- duotone ---------- */
  s('st6b-duo-concert', 's6Duotone', 'dusk', 'anton-roboto', 'Duotone Concert Poster Story', ['music'], { tier: M, extra: ['duotone', 'concert', 'gig poster', 'live music', 'bold'], anim: true }, {
    kicker: 'Live', head: 'Saltlight', sub: 'Album tour. Support from Marlowe & the Tide.', cta: 'Tickets', off: 'Sold out soon', labels: { photo: 'music', dark: '#2b0f3a', light: '#ffb46b' } }),
  s('st6b-duo-city', 's6Duotone', 'ocean', 'anton-roboto', 'Duotone City Guide Story', ['travel'], { tier: M, extra: ['duotone', 'city guide', 'travel', 'urban', 'bold'] }, {
    kicker: 'City guide', head: 'Riverton by night', sub: 'Twelve late spots, from noodle bars to rooftop jazz.', cta: 'Read the guide', labels: { photo: 'city', dark: '#062a3f', light: '#7ef0d2' } }),
  s('st6b-duo-sport', 's6Duotone', 'crimson', 'anton-roboto', 'Duotone Match Day Story', ['fitness'], { tier: M, extra: ['duotone', 'match day', 'sports', 'game day', 'team'], anim: true }, {
    kicker: 'Match day', head: 'Harbour FC vs Lakeview', sub: 'Saturday 3 PM at Dockside Ground. Family tickets from $20.', cta: 'Buy tickets', off: 'Home', labels: { photo: 'sports', dark: '#3a0a10', light: '#ffd27a' } }),
  s('st6b-duo-fashion', 's6Duotone', 'candy', 'anton-roboto', 'Duotone Fashion Campaign Story', ['fashion'], { tier: M, extra: ['duotone', 'fashion campaign', 'editorial', 'bold', 'new season'] }, {
    kicker: 'SS27', head: 'New season', sub: 'Bold colour, easy shapes, made to be worn hard.', cta: 'Shop now', off: 'New', labels: { photo: 'fashion', dark: '#3b0d2e', light: '#ff9ccf' } }),
  s('st6b-duo-coffee', 's6Duotone', 'terracotta', 'anton-roboto', 'Duotone Coffee Promo Story', ['food'], { tier: M, extra: ['duotone', 'coffee', 'cafe promo', 'bold', 'iced coffee'], anim: true }, {
    kicker: 'Summer menu', head: 'Iced everything', sub: 'Cold brew, iced oat latte and espresso tonic are back.', cta: 'Order now', off: '2 for $8', labels: { photo: 'coffee', dark: '#2e1608', light: '#ffc98b' } }),

  /* ---------- kinetic rows ---------- */
  s('st6b-kin-new', 's6Kinetic', 'coral', 'anton-roboto', 'Kinetic Type New Collection Story', ['fashion', 'ecommerce'], { tier: M, extra: ['kinetic typography', 'repeated text', 'bold type', 'new collection', 'typographic'], anim: true }, {
    head: 'New', sub: 'The autumn collection is in store and online now.', cta: 'Shop new', labels: { word: 'NEW IN', photo: 'fashion', tone: 'tangerine' } }),
  s('st6b-kin-sale', 's6Kinetic', 'sunshine', 'anton-roboto', 'Kinetic Type Sale Story', ['ecommerce'], { tier: M, extra: ['kinetic typography', 'sale', 'bold type', 'discount', 'typographic'] }, {
    head: 'Sale', sub: 'Up to 50% off. This weekend only.', cta: 'Shop sale', labels: { word: 'SALE', photo: 'shoes', tone: 'butter' } }),
  s('st6b-kin-open', 's6Kinetic', 'mint', 'anton-roboto', 'Kinetic Type Now Open Story', ['food', 'business'], { tier: M, extra: ['kinetic typography', 'now open', 'grand opening', 'bold type'], anim: true }, {
    head: 'Open', sub: 'Our second shop opens on Mill Street this Saturday.', cta: 'Find us', labels: { word: 'OPEN', photo: 'bakery', tone: 'mint' } }),
  s('st6b-kin-live', 's6Kinetic', 'royal', 'anton-roboto', 'Kinetic Type Live Now Story', ['music', 'gaming'], { tier: M, extra: ['kinetic typography', 'live now', 'livestream', 'bold type'] }, {
    head: 'Live', sub: 'Studio session streaming now on our channel.', cta: 'Join live', labels: { word: 'LIVE', photo: 'music', tone: 'plum' } }),
  s('st6b-kin-run', 's6Kinetic', 'lime', 'anton-roboto', 'Kinetic Type Run Club Story', ['fitness'], { tier: M, extra: ['kinetic typography', 'run club', 'bold type', 'running', 'community'], anim: true }, {
    head: 'Run', sub: 'Thursday 6:30 PM from the boathouse. All paces.', cta: 'Join the club', labels: { word: 'RUN CLUB', photo: 'fitness', tone: 'acid' } }),
];
