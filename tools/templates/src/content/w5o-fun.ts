/** W5-O humor posts and stories: original wholesome jokes as Venn diagrams, flowcharts, mood forecasts, caution signs and tick-grids (no meme images, no real people). */
import type { Entry } from '../catalog.ts';
import { o } from './w5o-tags.ts';

const H = ['meme', 'funny post', 'relatable', 'humor', 'joke', 'lol', 'shareable'];

export const W5O_FUN: Entry[] = [
  /* ---------- venn ---------- */
  o('instagram-post', 'venn-coffee', 'o5Venn', 'paper', 'poppins-dmsans', 'Coffee Venn Diagram Meme Post', ['humor', 'food'], [...H, 'venn diagram', 'coffee', 'morning', 'chart meme'], {
    kicker: 'Science, probably', head: 'My personality, explained', items: ['Needs coffee', 'Has opinions'], labels: { mid: 'Before 9 AM' }, sub: 'Please speak softly until the second cup.', handle: '@dailybrew.jokes' }, 'ig-post', true),
  o('instagram-post', 'venn-weekend', 'o5Venn', 'lavender', 'fredoka-nunito', 'Weekend Plans Venn Meme Post', ['humor', 'lifestyle'], [...H, 'weekend', 'plans', 'introvert', 'venn'], {
    head: 'My weekend plans', items: ['Big plans', 'Staying in', 'Snacks'], labels: { mid: 'Couch' }, sub: 'Every single weekend.', handle: '@cozyhumor' }, 'ig-portrait'),
  o('facebook-post', 'venn-office', 'o5Venn', 'sky', 'jakarta-jakarta', 'Office Meeting Venn Diagram Post', ['humor', 'business'], [...H, 'office humor', 'work memes', 'meetings', 'corporate'], {
    kicker: 'Workplace research', head: 'The perfect meeting', items: ['Could be an email', 'Runs 30 min over'], labels: { mid: 'Monday 9 AM' }, sub: 'Tag the colleague who books it.', handle: '@deskjokes' }),
  o('facebook-post', 'venn-parents', 'o5Venn', 'coral', 'poppins-dmsans', 'Parenting Venn Meme Facebook Post', ['humor', 'kids'], [...H, 'parenting', 'mom life', 'dad life', 'family humor'], {
    head: 'Parenting in one chart', items: ['Tired', 'Proud', 'Out of snacks'], labels: { mid: 'Every day' }, handle: '@tinyhumans.home' }, 'fb-portrait'),
  o('story', 'venn-student', 'o5Venn', 'mint', 'fredoka-nunito', 'Student Life Venn Meme Story', ['humor', 'education'], [...H, 'student life', 'exams', 'study memes', 'school humor'], {
    kicker: 'Exam season', head: 'Student life, accurately', items: ['Deadline tonight', 'Fresh motivation'], labels: { mid: 'Starts at 11 PM' }, sub: 'Who else works best in panic mode?', handle: '@campus.giggles' }, 'story', true),

  /* ---------- flow ---------- */
  o('instagram-post', 'flow-nap', 'o5Flow', 'paper', 'grotesk-plex', 'Should I Nap Flowchart Meme Post', 'humor', [...H, 'flowchart', 'nap', 'decision chart', 'lazy day'], {
    head: 'Should I take a nap?', items: ['Is it daytime?', 'Yes. Nap.', 'Still yes.', 'Nap achieved'], handle: '@sleepyfacts' }),
  o('instagram-post', 'flow-email', 'o5Flow', 'mono', 'jakarta-jakarta', 'Reply to Email Flowchart Meme Post', ['humor', 'business'], [...H, 'flowchart', 'email', 'office humor', 'procrastination'], {
    head: 'Should I answer this email?', items: ['Is it urgent?', 'Reply tomorrow', 'Reply next week', 'Mark as unread'], labels: { yes: 'Yes', no: 'No' }, handle: '@inboxzero.not' }, 'ig-portrait', true),
  o('facebook-post', 'flow-snack', 'o5Flow', 'sunshine', 'poppins-dmsans', 'Midnight Snack Flowchart Facebook Post', ['humor', 'food'], [...H, 'flowchart', 'snacks', 'midnight snack', 'food humor'], {
    head: 'Midnight snack decision chart', items: ['Are you hungry?', 'Snack', 'Snack anyway', 'Kitchen at 12:01 AM'], handle: '@snackthoughts' }),
  o('facebook-post', 'flow-gym', 'o5Flow', 'lime', 'grotesk-plex', 'Go to the Gym Flowchart Meme Post', ['humor', 'fitness'], [...H, 'gym humor', 'fitness memes', 'flowchart', 'motivation'], {
    head: 'Should I go to the gym today?', items: ['Is it raining?', 'Maybe tomorrow', 'Wait, maybe it will', 'Stretch on the couch'], handle: '@liftlaughs' }, 'fb-portrait'),
  o('story', 'flow-plants', 'o5Flow', 'forest', 'poppins-dmsans', 'Plant Parent Flowchart Story', ['humor', 'nature'], [...H, 'plant parent', 'houseplants', 'flowchart', 'plant memes'], {
    head: 'Does my plant need water?', items: ['Did you water it today?', 'Water it again', 'Water it twice', 'Buy another plant'], handle: '@leafylaughs' }, 'story'),

  /* ---------- forecast ---------- */
  o('instagram-post', 'forecast-snacks', 'o5Forecast', 'sky', 'jakarta-jakarta', 'Snack Forecast Weather Meme Post', ['humor', 'food'], [...H, 'weather meme', 'forecast', 'snacks', 'weekly'], {
    kicker: 'My kitchen, today', price: '98%', head: 'Chance of snacks', sub: 'High pressure from the cookie jar.', items: ['Mon|lucide:cookie|Cookies', 'Tue|lucide:pizza|Pizza front', 'Wed|lucide:cup-soda|Soda showers', 'Thu|lucide:candy|Sugar storm'], icon: 'lucide:cloud-sun', handle: '@snackweather' }),
  o('instagram-post', 'forecast-work', 'o5Forecast', 'midnight', 'grotesk-plex', 'Work Week Mood Forecast Post', ['humor', 'business'], [...H, 'work week', 'mood forecast', 'office humor', 'monday'], {
    kicker: 'Office, this week', price: '12%', head: 'Chance of motivation', sub: 'Improving slowly toward Friday.', items: ['Mon|lucide:cloud-rain|Heavy emails', 'Tue|lucide:cloud|Foggy', 'Wed|lucide:cloud-sun|Hump day', 'Fri|lucide:sun|Clear skies'], icon: 'lucide:cloud-drizzle', handle: '@deskjokes' }, 'ig-portrait', true),
  o('facebook-post', 'forecast-kids', 'o5Forecast', 'candy', 'fredoka-nunito', 'Toddler Mood Forecast Facebook Post', ['humor', 'kids'], [...H, 'toddler', 'parenting humor', 'mood forecast', 'family'], {
    kicker: 'Living room, today', price: '100%', head: 'Chance of toy storms', items: ['7 AM|lucide:sun|Sunny smiles', 'Noon|lucide:cloud-lightning|Nap protest', '4 PM|lucide:wind|Zoomies', '8 PM|lucide:moon|Calm, maybe'], icon: 'lucide:cloud-lightning', handle: '@tinyhumans.home' }),
  o('facebook-post', 'forecast-cat', 'o5Forecast', 'terracotta', 'poppins-dmsans', 'Cat Mood Forecast Facebook Post', ['humor', 'lifestyle'], [...H, 'cat humor', 'pets', 'cat memes', 'forecast'], {
    kicker: 'Sofa, this week', price: '87%', head: 'Chance of naps in sunbeams', sub: 'Brief zoomies expected at 3 AM.', items: ['Mon|lucide:sun|Sunbeam', 'Tue|lucide:moon|Zoomies', 'Wed|lucide:cloud|Box day', 'Thu|lucide:sun|More sunbeam'], icon: 'lucide:sun', handle: '@whiskerweather' }, 'fb-portrait'),
  o('story', 'forecast-exams', 'o5Forecast', 'royal', 'jakarta-jakarta', 'Exam Week Mood Forecast Story', ['humor', 'education'], [...H, 'exam week', 'students', 'study memes', 'forecast'], {
    kicker: 'Library, exam week', price: '4 AM', head: 'Bedtime forecast', sub: 'Strong winds of panic, clearing on Friday.', items: ['Mon|lucide:book-open|Light reading', 'Tue|lucide:coffee|Coffee showers', 'Wed|lucide:cloud-lightning|Panic storm', 'Thu|lucide:cloud-rain|Flashcard drizzle', 'Fri|lucide:sun|Freedom'], icon: 'lucide:cloud-moon', handle: '@campus.giggles' }, 'story'),

  /* ---------- caution ---------- */
  o('instagram-post', 'caution-monday', 'o5Caution', 'paper', 'anton-roboto', 'Caution Monday Ahead Meme Post', 'humor', [...H, 'caution sign', 'monday', 'warning meme', 'office humor'], {
    kicker: 'Caution', head: 'Monday ahead', sub: 'Proceed slowly. Coffee recommended.', handle: '@deskjokes' }, 'ig-post', true),
  o('instagram-post', 'caution-hangry', 'o5Caution', 'mono', 'anton-roboto', 'Hangry Zone Warning Meme Post', ['humor', 'food'], [...H, 'hangry', 'warning sign', 'food humor', 'lunch'], {
    kicker: 'Warning', head: 'Hangry zone', sub: 'Do not talk to me before lunch.', handle: '@snackthoughts', labels: { sign: '#ff8a1f' } }, 'ig-portrait'),
  o('facebook-post', 'caution-wifi', 'o5Caution', 'stone', 'oswald-sourcesans', 'Wi-Fi Down Caution Facebook Post', ['humor', 'technology'], [...H, 'wifi', 'tech humor', 'warning sign', 'internet down'], {
    kicker: 'Attention', head: 'Wi-Fi is down. Family is talking.', sub: 'Remain calm. This may last several minutes.', handle: '@homehumor.daily' }),
  o('story', 'caution-teen', 'o5Caution', 'paper', 'anton-roboto', 'Teenager Sleeping Caution Story', ['humor', 'kids'], [...H, 'teenagers', 'parenting humor', 'do not disturb', 'warning'], {
    kicker: 'Caution', head: 'Teenager sleeping. Do not open.', sub: 'Expected to wake up around lunch.', handle: '@tinyhumans.home', labels: { sign: '#ffd23f' } }, 'story'),
  o('story', 'caution-diet', 'o5Caution', 'blush', 'oswald-sourcesans', 'Diet Starts Monday Warning Story', ['humor', 'fitness'], [...H, 'diet humor', 'fitness memes', 'warning sign', 'cake'], {
    kicker: 'Notice', head: 'Diet starts Monday', sub: 'Which Monday is still being discussed.', handle: '@liftlaughs', labels: { sign: '#ffb4c2' } }, 'story', true),

  /* ---------- grid ---------- */
  o('instagram-post', 'grid-meeting', 'o5Grid', 'sky', 'jakarta-jakarta', 'Video Meeting Moments Grid Meme Post', ['humor', 'business'], [...H, 'video call', 'remote work', 'office humor', 'checklist meme'], {
    head: 'Video call card', sub: 'Tick what happened today.', items: ['You are on mute', 'Dog joins the call', 'Frozen face', 'Can you see my screen?', 'Free: coffee', 'Echo, echo', 'Someone is eating', 'Wrong background', 'Let us take this offline'], labels: { marked: '0,2,5,7' }, handle: '@deskjokes' }),
  o('instagram-post', 'grid-holiday', 'o5Grid', 'emerald', 'poppins-dmsans', 'Family Dinner Moments Grid Post', ['humor', 'celebration'], [...H, 'family dinner', 'holidays', 'family humor', 'checklist'], {
    head: 'Family dinner card', items: ['Someone is late', 'Burnt rolls', 'Too much food', 'Old story again', 'Free: dessert', 'Who took my seat?', 'Nap on sofa', 'Leftovers for days', 'Group photo chaos'], labels: { marked: '0,2,6,8', hf: 'chewy' }, handle: '@homehumor.daily' }, 'ig-portrait'),
  o('facebook-post', 'grid-parents', 'o5Grid', 'lavender', 'fredoka-nunito', 'School Morning Moments Grid Facebook Post', ['humor', 'kids'], [...H, 'school run', 'parenting', 'mornings', 'family humor'], {
    head: 'School morning card', sub: 'How many did you get before 8 AM?', items: ['One shoe missing', 'Forgot lunch', 'Hair emergency', 'Five more minutes', 'Free: deep breath', 'Permission slip!', 'Car keys hunt', 'Spilled cereal', 'Made it on time'], labels: { marked: '0,3,6' }, handle: '@tinyhumans.home' }),
  o('story', 'grid-wfh', 'o5Grid', 'sunshine', 'jakarta-jakarta', 'Work From Home Moments Story', ['humor', 'business'], [...H, 'work from home', 'remote work', 'wfh', 'checklist meme'], {
    head: 'Work from home card', items: ['Pajama pants', 'Cat on keyboard', 'Snack number six', 'Laundry break', 'Fridge visit', 'Free: no commute', 'Camera off', 'Couch office', 'Lunch at 3 PM', 'Neighbor drilling', 'Forgot to eat', 'Done at 5:01'], labels: { marked: '0,1,4,8,11' }, handle: '@remote.giggles' }, 'story'),
  o('story', 'grid-trip', 'o5Grid', 'ocean', 'poppins-dmsans', 'Road Trip Moments Grid Story', ['humor', 'travel'], [...H, 'road trip', 'travel humor', 'family trip', 'checklist'], {
    head: 'Road trip card', sub: 'Screenshot and tick yours.', items: ['Are we there yet?', 'Wrong turn', 'Snack fight', 'Song on repeat', 'Free: window seat', 'Bathroom stop', 'Car nap', 'Lost signal', 'Tiny souvenir', 'Map argument', 'Scenic view', 'Home at last'], labels: { marked: '0,2,6,9' }, handle: '@roadjokes' }, 'story'),
];
