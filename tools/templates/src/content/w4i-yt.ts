/**
 * W4-I YouTube thumbnails (creator content). Titles use "|" for line breaks and a leading "*" for a highlighted line.
 * Channels are fictional; photos are CC0 objects / places (no faces).
 */
import type { Entry } from '../catalog.ts';
import { mk, F_YT } from './w4i-tags.ts';

const yt = mk('youtube-thumbnail', F_YT);

export const W4I_YT: Entry[] = [
  // i4YtArrow
  yt('yt4i-arrow-desk', 'i4YtArrow', 'sunshine', 'anton-roboto', 'Desk setup thumbnail with arrow', ['technology', 'lifestyle'], ['desk setup', 'workspace tour', 'arrow', 'reveal', 'tech'], { kicker: 'SETUP TOUR', head: 'The one thing|*I changed', labels: { photo: 'workspace' } }),
  yt('yt4i-arrow-plant', 'i4YtArrow', 'mint', 'bebas-inter', 'Plant care mistake thumbnail', ['nature', 'lifestyle'], ['plant care', 'houseplants', 'mistake', 'arrow', 'gardening'], { kicker: 'PLANT CARE', head: 'Stop doing|*this to your|plants', labels: { photo: 'plants' } }),
  yt('yt4i-arrow-food', 'i4YtArrow', 'coral', 'anton-roboto', 'Recipe secret thumbnail', ['food', 'lifestyle'], ['recipe', 'cooking tip', 'secret ingredient', 'arrow'], { kicker: '10-MIN RECIPE', head: 'The secret is|*in the sauce', labels: { photo: 'food' } }),
  yt('yt4i-arrow-travel', 'i4YtArrow', 'sky', 'oswald-sourcesans', 'Hidden travel spot thumbnail', ['travel', 'nature'], ['travel vlog', 'hidden gem', 'mountains', 'arrow'], { kicker: 'TRAVEL VLOG', head: 'Nobody goes|*here', labels: { photo: 'mountain' } }),
  yt('yt4i-arrow-home', 'i4YtArrow', 'paper', 'alfa-worksans', 'Room makeover detail thumbnail', ['real-estate', 'lifestyle'], ['room makeover', 'interior', 'home decor', 'diy'], { kicker: 'ROOM MAKEOVER', head: '$50 trick|*that changed|the room', labels: { photo: 'interior' } }),

  // i4YtTier
  yt('yt4i-tier-snacks', 'i4YtTier', 'midnight', 'anton-roboto', 'Snack tier list thumbnail', ['food', 'humor'], ['tier list', 'ranking', 'snacks', 'taste test'], { kicker: 'TASTE TEST', head: 'Ranking every|*snack', items: ['S|Salted pretzels, Dark chocolate', 'A|Popcorn, Trail mix', 'B|Rice cakes', 'C|Plain crackers'] }),
  yt('yt4i-tier-apps', 'i4YtTier', 'lime', 'grotesk-plex', 'Productivity app tier list thumbnail', ['technology', 'business'], ['tier list', 'apps', 'productivity', 'ranking'], { kicker: '2027', head: 'Note apps|*tier list', items: ['S|Plain text, Paper', 'A|Outliner, Boards', 'B|Mind maps', 'C|Sticky notes app'] }),
  yt('yt4i-tier-cities', 'i4YtTier', 'sky', 'oswald-sourcesans', 'City break tier list thumbnail', ['travel', 'lifestyle'], ['tier list', 'travel ranking', 'city breaks', 'europe trip'], { kicker: 'TRAVEL', head: 'City breaks|*ranked', items: ['S|Old harbour towns, Mountain villages', 'A|River cities', 'B|Big capitals', 'C|Airport hotels'] }),
  yt('yt4i-tier-games', 'i4YtTier', 'dusk', 'bebas-inter', 'Board game tier list thumbnail', ['gaming', 'humor'], ['tier list', 'board games', 'game night', 'ranking'], { kicker: 'GAME NIGHT', head: 'Board games|*tier list', items: ['S|Co-op quests, Word games', 'A|Trading games', 'B|Party games', 'C|Roll and move'] }),
  yt('yt4i-tier-coffee', 'i4YtTier', 'terracotta', 'alfa-worksans', 'Coffee method tier list thumbnail', ['food', 'lifestyle'], ['tier list', 'coffee', 'brewing methods', 'ranking'], { kicker: 'BREW GUIDE', head: 'Every coffee maker|*ranked', items: ['S|Pour over, Moka pot', 'A|French press', 'B|Cold brew jar', 'C|Instant'] }),

  // i4YtRank
  yt('yt4i-rank-laptops', 'i4YtRank', 'midnight', 'grotesk-plex', 'Best laptops ranking thumbnail', ['technology', 'ecommerce'], ['top 3', 'ranking', 'best laptops', 'buying guide'], { kicker: 'BUYING GUIDE', labels: { rank: '#1', photo: 'tech' }, head: 'Best laptop|*for students' }),
  yt('yt4i-rank-hikes', 'i4YtRank', 'forest', 'oswald-sourcesans', 'Top hikes ranking thumbnail', ['travel', 'fitness'], ['top 3', 'best hikes', 'hiking', 'ranking'], { kicker: 'HIKING', labels: { rank: 'TOP 3', photo: 'mountain' }, head: 'Day hikes|*worth the drive' }),
  yt('yt4i-rank-bakery', 'i4YtRank', 'blush', 'alfa-worksans', 'Best bakery ranking thumbnail', ['food', 'travel'], ['best bakery', 'food ranking', 'pastry tour', 'top 3'], { kicker: 'FOOD TOUR', labels: { rank: '#1', photo: 'bakery' }, head: 'Best croissant|*in town?' }),
  yt('yt4i-rank-books', 'i4YtRank', 'paper', 'dmserif-dmsans', 'Top books ranking thumbnail', ['education', 'lifestyle'], ['book ranking', 'top books', 'reading', 'booktube'], { kicker: 'READING', labels: { rank: 'TOP 3', photo: 'books' }, head: 'Books I|*could not|put down' }),
  yt('yt4i-rank-beaches', 'i4YtRank', 'ocean', 'anton-roboto', 'Best beaches ranking thumbnail', ['travel', 'nature'], ['best beaches', 'travel ranking', 'top 3', 'summer'], { kicker: 'SUMMER', labels: { rank: '#1', photo: 'beach' }, head: 'Quietest beach|*on the coast' }),

  // i4YtClock
  yt('yt4i-clock-24h', 'i4YtClock', 'crimson', 'anton-roboto', '24 hour challenge thumbnail', ['humor', 'lifestyle'], ['24 hour challenge', 'challenge video', 'clock', 'vlog'], { labels: { big: '24 HOURS' }, head: 'Only eating|*street food' }),
  yt('yt4i-clock-5am', 'i4YtClock', 'royal', 'oswald-sourcesans', '5 am routine thumbnail', ['motivation', 'lifestyle'], ['morning routine', '5am', 'productivity', 'routine'], { labels: { big: '5 AM' }, head: 'I tried waking|*up early|for a month' }),
  yt('yt4i-clock-speed', 'i4YtClock', 'sky', 'bebas-inter', 'Speed build thumbnail', ['technology', 'education'], ['speed build', 'timelapse', 'challenge', 'coding'], { labels: { big: '60 MIN' }, head: 'Build an app|*in one hour' }),
  yt('yt4i-clock-meal', 'i4YtClock', 'mint', 'alfa-worksans', 'Meal prep clock thumbnail', ['food', 'health'], ['meal prep', 'quick meals', 'cooking', 'time saving'], { labels: { big: '1 HOUR' }, head: 'A week of|*lunches' }),
  yt('yt4i-clock-clean', 'i4YtClock', 'lavender', 'fredoka-nunito', 'Speed clean thumbnail', ['lifestyle', 'kids'], ['cleaning', 'speed clean', 'home routine', 'motivation'], { labels: { big: '15 MIN' }, head: 'Clean the|*whole house' }),

  // i4YtScreen
  yt('yt4i-screen-site', 'i4YtScreen', 'sky', 'jakarta-jakarta', 'Website tutorial thumbnail', ['technology', 'education'], ['tutorial', 'how to', 'website', 'beginner', 'web design'], { kicker: 'HOW TO', head: 'Build a|*website|from zero', brand: 'Code After Dark', labels: { photo: 'workspace' } }),
  yt('yt4i-screen-photo', 'i4YtScreen', 'sunshine', 'anton-roboto', 'Photo editing tutorial thumbnail', ['technology', 'lifestyle'], ['photo editing', 'tutorial', 'how to', 'free tools'], { kicker: 'EASY', head: 'Edit photos|*like a pro|for free', labels: { photo: 'city' } }),
  yt('yt4i-screen-sheet', 'i4YtScreen', 'mint', 'grotesk-plex', 'Spreadsheet budget tutorial thumbnail', ['finance', 'education'], ['spreadsheet', 'budget template', 'tutorial', 'money'], { kicker: 'STEP BY STEP', head: 'Budget sheet|*in 10 min', brand: 'Plain Money', labels: { photo: 'workspace' } }),
  yt('yt4i-screen-shop', 'i4YtScreen', 'coral', 'poppins-dmsans', 'Online shop setup tutorial thumbnail', ['ecommerce', 'business'], ['online store', 'how to', 'small business', 'tutorial'], { kicker: 'HOW TO', head: 'Open your|*online shop', labels: { photo: 'bags' } }),
  yt('yt4i-screen-design', 'i4YtScreen', 'lavender', 'montserrat-opensans', 'Design tutorial thumbnail', ['marketing', 'education'], ['design tutorial', 'canva alternative', 'graphic design', 'beginner'], { kicker: 'BEGINNER', head: 'Design a|*poster|in 5 steps', labels: { photo: 'books' } }),

  // i4YtMyth
  yt('yt4i-myth-coffee', 'i4YtMyth', 'paper', 'anton-roboto', 'Coffee myth vs fact thumbnail', ['food', 'science'], ['myth vs fact', 'coffee facts', 'explainer', 'debunk'], { head: 'Coffee *myths', items: ['Dark roast has more caffeine', 'Light roast is usually a bit stronger'] }),
  yt('yt4i-myth-plants', 'i4YtMyth', 'mint', 'oswald-sourcesans', 'Plant care myth vs fact thumbnail', ['nature', 'education'], ['myth vs fact', 'plant care', 'gardening tips', 'debunk'], { head: 'Plant care: *myth or fact?', items: ['Water every day', 'Water when the top soil is dry'] }),
  yt('yt4i-myth-money', 'i4YtMyth', 'slate', 'grotesk-plex', 'Money myth vs fact thumbnail', ['finance', 'education'], ['myth vs fact', 'money myths', 'budgeting', 'personal finance'], { head: 'Money *myths', items: ['Budgets are only for low income', 'A budget is a plan for any income'] }),
  yt('yt4i-myth-sleep', 'i4YtMyth', 'royal', 'bebas-inter', 'Sleep myth vs fact thumbnail', ['health', 'science'], ['myth vs fact', 'sleep', 'health tips', 'explainer'], { head: 'Sleep *myths busted', items: ['You can catch up on the weekend', 'Regular sleep times matter most'] }),
  yt('yt4i-myth-space', 'i4YtMyth', 'midnight', 'jakarta-jakarta', 'Space myth vs fact thumbnail', ['science', 'education'], ['myth vs fact', 'space', 'astronomy', 'science explainer'], { head: 'Space *myth vs fact', items: ['There is no gravity in orbit', 'Astronauts are falling around Earth'] }),

  // i4YtDays
  yt('yt4i-days-read', 'i4YtDays', 'paper', 'alfa-worksans', '30 day reading challenge thumbnail', ['education', 'motivation'], ['30 day challenge', 'reading habit', 'books', 'habit tracker'], { labels: { big: '30 DAYS', done: '30/30' }, head: 'Reading every|*single day', off: '12 BOOKS' }),
  yt('yt4i-days-run', 'i4YtDays', 'lime', 'anton-roboto', '30 day running challenge thumbnail', ['fitness', 'motivation'], ['30 day challenge', 'running', 'habit', 'fitness journey'], { labels: { big: '30 DAYS', done: '26/30' }, head: 'Running|*every morning', off: '120 KM' }),
  yt('yt4i-days-code', 'i4YtDays', 'midnight', 'grotesk-plex', '100 days of code thumbnail', ['technology', 'education'], ['100 days of code', 'learn to code', 'habit', 'progress'], { labels: { big: '100 DAYS', done: '27/30' }, head: 'Learning to|*code', off: 'MONTH 1' }),
  yt('yt4i-days-draw', 'i4YtDays', 'candy', 'fredoka-nunito', 'Daily drawing challenge thumbnail', ['lifestyle', 'education'], ['drawing challenge', 'art habit', '30 days', 'sketchbook'], { labels: { big: '30 DAYS', done: '29/30' }, head: 'Drawing|*every day', off: 'BEFORE / AFTER' }),
  yt('yt4i-days-save', 'i4YtDays', 'mint', 'oswald-sourcesans', 'No spend month thumbnail', ['finance', 'motivation'], ['no spend challenge', 'saving money', '30 days', 'budget'], { labels: { big: 'NO SPEND', done: '24/30' }, head: 'A month of|*no spending', off: 'SAVED $640' }),

  // i4YtTrio
  yt('yt4i-trio-trip', 'i4YtTrio', 'sunshine', 'anton-roboto', 'Three places travel thumbnail', ['travel', 'nature'], ['travel', 'three places', 'itinerary', 'weekend trip'], { head: '3 days, *3 places', items: ['Coast', 'Mountains', 'Old town'], labels: { photo1: 'beach', photo2: 'mountain', photo3: 'city' } }),
  yt('yt4i-trio-recipes', 'i4YtTrio', 'crimson', 'alfa-worksans', 'Three recipes thumbnail', ['food', 'lifestyle'], ['three recipes', 'easy dinners', 'cooking', 'meal ideas'], { head: '*3 dinners under $10', items: ['Noodles', 'Curry', 'Bake'], labels: { photo1: 'food', photo2: 'food', photo3: 'produce' } }),
  yt('yt4i-trio-rooms', 'i4YtTrio', 'paper', 'dmserif-dmsans', 'Three room makeovers thumbnail', ['real-estate', 'lifestyle'], ['room makeover', 'interior design', 'before after', 'home'], { head: 'Three rooms, *one weekend', items: ['Living', 'Bedroom', 'Office'], labels: { photo1: 'interior', photo2: 'rooms', photo3: 'workspace' } }),
  yt('yt4i-trio-cafes', 'i4YtTrio', 'terracotta', 'oswald-sourcesans', 'Three cafes thumbnail', ['food', 'travel'], ['cafe hopping', 'coffee shops', 'city guide', 'three'], { head: '*Cafe hopping: 3 spots', items: ['Espresso', 'Pastries', 'Tea'], labels: { photo1: 'coffee', photo2: 'bakery', photo3: 'tea' } }),
  yt('yt4i-trio-gadgets', 'i4YtTrio', 'midnight', 'grotesk-plex', 'Three gadgets thumbnail', ['technology', 'ecommerce'], ['gadgets', 'tech under $50', 'review', 'three'], { head: 'Gadgets *under $50', items: ['Audio', 'Desk', 'Travel'], labels: { photo1: 'tech', photo2: 'workspace', photo3: 'tech' } }),
];
