/** W5-P YouTube thumbnails II (layouts p5ThWarning … p5ThFan). Channels, people and handles are fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w5p-tags.ts';

const t = mk('youtube-thumbnail', ['high contrast', 'bold title', 'click worthy']);

export const W5P_THUMB2: Entry[] = [
  // ---- p5ThWarning
  t('yt5p-warn-gadget', 'p5ThWarning', 'mono', 'grotesk-plex', 'Do Not Buy Gadget Warning Thumbnail', ['technology', 'ecommerce'], ['do not buy', 'warning', 'gadget review', 'buyer beware'], { kicker: 'Honest review', head: 'Don\'t buy|this *yet*', labels: { photo: 'tech', tapeText: 'Read first' } }),
  t('yt5p-warn-skincare', 'p5ThWarning', 'blush', 'grotesk-plex', 'Skincare Mistakes Warning Thumbnail', 'beauty', ['skincare mistakes', 'warning', 'beauty tips'], { kicker: 'Skin tips', head: 'Stop doing|*this* to|your skin', labels: { photo: 'beauty', tapeText: 'Stop' } }),
  t('yt5p-warn-plants', 'p5ThWarning', 'mint', 'grotesk-plex', 'Plant Care Mistakes Warning Thumbnail', 'nature', ['plant care mistakes', 'houseplants', 'warning'], { kicker: 'Plant care', head: 'You\'re|*killing*|your plants', labels: { photo: 'plants', tapeText: 'Caution' } }),
  t('yt5p-warn-coffee', 'p5ThWarning', 'paper', 'grotesk-plex', 'Coffee Brewing Mistakes Thumbnail', 'food', ['coffee mistakes', 'barista tips', 'warning'], { kicker: 'Barista tips', head: '5 coffee|*mistakes*', labels: { photo: 'coffee', tapeText: 'Warning' } }),
  t('yt5p-warn-running', 'p5ThWarning', 'sunshine', 'grotesk-plex', 'Running Injury Warning Thumbnail', ['fitness', 'health'], ['running tips', 'injury prevention', 'warning'], { kicker: 'Runners', head: 'Avoid this|*injury*', labels: { photo: 'shoes', tapeText: 'Slow down', tape: '#ffffff' } }),

  // ---- p5ThTopList
  t('yt5p-top-beaches', 'p5ThTopList', 'ocean', 'anton-roboto', 'Top 10 Beaches Travel Thumbnail', 'travel', ['top 10', 'travel list', 'best beaches', 'ranking'], { head: 'Beaches|you *need*|to see', sub: 'Ranked by our viewers', labels: { num: '10', photos: 'beach' } }),
  t('yt5p-top-books', 'p5ThTopList', 'paper', 'anton-roboto', 'Top 5 Books Ranking Thumbnail', 'education', ['top 5', 'book list', 'booktube', 'ranking'], { head: 'Books|that *changed*|my year', labels: { num: '5', photos: 'books' } }),
  t('yt5p-top-cafes', 'p5ThTopList', 'terracotta', 'anton-roboto', 'Top 7 Cafes City Guide Thumbnail', ['food', 'travel'], ['top 7', 'cafe guide', 'city guide', 'ranking'], { head: 'Cafes|worth the|*queue*', labels: { num: '7', photos: 'coffee' } }),
  t('yt5p-top-hikes', 'p5ThTopList', 'forest', 'anton-roboto', 'Top 10 Hikes Ranking Thumbnail', ['travel', 'nature'], ['top 10', 'hiking', 'trail guide', 'ranking'], { head: 'Day hikes|with *huge*|views', labels: { num: '10', photos: 'mountain' } }),
  t('yt5p-top-gadgets', 'p5ThTopList', 'midnight', 'anton-roboto', 'Top 3 Gadgets Of The Year Thumbnail', 'technology', ['top 3', 'best gadgets', 'tech ranking'], { head: 'Gadgets|I *actually*|used', sub: 'No sponsors in this list', labels: { num: '3', photos: 'tech' } }),

  // ---- p5ThDevice
  t('yt5p-device-phone', 'p5ThDevice', 'midnight', 'jakarta-jakarta', 'Phone Review Mockup Thumbnail', 'technology', ['phone review', 'smartphone', 'device mockup', 'tech review'], { kicker: 'Full review', head: 'The phone|that does|*everything*', items: ['Battery', 'Camera', 'Price'], labels: { photo: 'tech' } }),
  t('yt5p-device-apps', 'p5ThDevice', 'royal', 'jakarta-jakarta', 'Best Apps Phone Mockup Thumbnail', ['technology', 'education'], ['best apps', 'productivity apps', 'phone tips'], { kicker: 'App picks', head: 'Apps I use|*every* day', items: ['Free', 'No ads'], labels: { photo: 'workspace' } }),
  t('yt5p-device-photo', 'p5ThDevice', 'dusk', 'jakarta-jakarta', 'Phone Photography Tips Thumbnail', ['technology', 'lifestyle'], ['phone photography', 'photo tips', 'camera tricks'], { kicker: 'Photo tricks', head: 'Pro photos|on your|*phone*', items: ['No editing', 'Any phone'], labels: { photo: 'city' } }),
  t('yt5p-device-fitness', 'p5ThDevice', 'lime', 'jakarta-jakarta', 'Fitness App Review Thumbnail', ['fitness', 'technology'], ['fitness app', 'workout tracker', 'app review'], { kicker: 'App review', head: 'Can an app|get you|*fit*?', items: ['30 days', 'Free plan'], labels: { photo: 'fitness' } }),
  t('yt5p-device-budget', 'p5ThDevice', 'emerald', 'jakarta-jakarta', 'Budget App Setup Thumbnail', ['finance', 'technology'], ['budget app', 'money app', 'tutorial'], { kicker: 'Setup guide', head: 'Budget in|*10 minutes*', items: ['Step by step', 'Free'], labels: { photo: 'workspace' } }),

  // ---- p5ThRoute
  t('yt5p-route-europe', 'p5ThRoute', 'sky', 'fredoka-nunito', 'Travel Route Map Thumbnail', 'travel', ['travel route', 'itinerary', 'road trip', 'map'], { kicker: 'Itinerary', head: '3 countries|in *7 days*', price: 'UNDER $900', place: 'Old town, day 4', labels: { photo: 'city' } }),
  t('yt5p-route-roadtrip', 'p5ThRoute', 'coral', 'fredoka-nunito', 'Road Trip Map Thumbnail', 'travel', ['road trip', 'route planner', 'travel vlog', 'map'], { kicker: 'Road trip', head: 'Coast to|coast by|*car*', price: '2,400 KM', place: 'Mile 900', labels: { photo: 'mountain', pin: '#0f766e' } }),
  t('yt5p-route-islands', 'p5ThRoute', 'ocean', 'fredoka-nunito', 'Island Hopping Route Thumbnail', 'travel', ['island hopping', 'beach travel', 'ferry route', 'map'], { kicker: 'Island hopping', head: '5 islands,|*one* ferry pass', price: '$40 A DAY', place: 'Island three', labels: { photo: 'beach' } }),
  t('yt5p-route-food', 'p5ThRoute', 'terracotta', 'fredoka-nunito', 'Food Tour Route Map Thumbnail', ['food', 'travel'], ['food tour', 'street food', 'city walk', 'map'], { kicker: 'Food tour', head: '12 bites,|*one* street', price: '$25 TOTAL', place: 'Stop 7', labels: { photo: 'food' } }),
  t('yt5p-route-trail', 'p5ThRoute', 'mint', 'fredoka-nunito', 'Hiking Trail Route Thumbnail', ['travel', 'fitness'], ['hiking trail', 'trek', 'outdoor', 'map'], { kicker: 'Trail guide', head: 'A 3-day|*hut* trek', price: '42 KM', place: 'Hut 2', labels: { photo: 'nature' } }),

  // ---- p5ThTalk
  t('yt5p-talk-founder', 'p5ThTalk', 'sunshine', 'anton-roboto', 'Podcast Interview Founder Thumbnail', ['business', 'music'], ['podcast episode', 'interview', 'founder story', 'photo frame'], { head: 'From garage|to *500 staff*', labels: { ep: 'EP 42', n1: 'Host', n2: 'Guest', q1: '“How did it start?”', q2: '“By accident.”' } }),
  t('yt5p-talk-health', 'p5ThTalk', 'mint', 'anton-roboto', 'Health Podcast Episode Thumbnail', ['health', 'music'], ['health podcast', 'doctor interview', 'wellness talk', 'photo frame'], { head: 'Sleep myths|a doctor *hates*', labels: { ep: 'EP 17', n1: 'Host', n2: 'Doctor', q1: '“Is 6 hours enough?”', q2: '“For most, no.”' } }),
  t('yt5p-talk-money', 'p5ThTalk', 'emerald', 'anton-roboto', 'Money Podcast Interview Thumbnail', ['finance', 'music'], ['money podcast', 'interview', 'personal finance', 'photo frame'], { head: 'Retired at 40|on a *teacher* salary', labels: { ep: 'EP 63', n1: 'Host', n2: 'Guest', q1: '“What did you cut?”', q2: '“Almost nothing.”' } }),
  t('yt5p-talk-creative', 'p5ThTalk', 'candy', 'anton-roboto', 'Creative Podcast Conversation Thumbnail', ['lifestyle', 'music'], ['creative podcast', 'artist interview', 'conversation', 'photo frame'], { head: 'Making art|*full time*', labels: { ep: 'EP 08', n1: 'Host', n2: 'Artist', q1: '“Scary at first?”', q2: '“Every day.”' } }),
  t('yt5p-talk-science', 'p5ThTalk', 'sky', 'anton-roboto', 'Science Podcast Thumbnail', ['science', 'education'], ['science podcast', 'expert interview', 'explainer', 'photo frame'], { head: 'What bees|know about *maths*', labels: { ep: 'EP 31', n1: 'Host', n2: 'Researcher', q1: '“Wait, bees count?”', q2: '“Up to four.”' } }),

  // ---- p5ThGauge
  t('yt5p-gauge-ev', 'p5ThGauge', 'midnight', 'oswald-sourcesans', 'Electric Car Speed Test Thumbnail', 'technology', ['car review', 'electric car', 'speed test', 'acceleration'], { kicker: 'Road test', head: 'Faster than|*it looks*', labels: { reading: '0–100 · 4.1 s', value: '0.88', photo: 'city' } }),
  t('yt5p-gauge-wifi', 'p5ThGauge', 'royal', 'oswald-sourcesans', 'Internet Speed Test Thumbnail', 'technology', ['internet speed', 'wifi test', 'router review'], { kicker: 'Speed test', head: 'Fix slow|*wifi* today', labels: { reading: '940 Mbps', value: '0.92', photo: 'tech', accent: '#22d3ee' } }),
  t('yt5p-gauge-laptop', 'p5ThGauge', 'slate', 'oswald-sourcesans', 'Laptop Benchmark Test Thumbnail', 'technology', ['benchmark', 'laptop test', 'performance'], { kicker: 'Benchmark', head: 'Is the|cheap one|*enough*?', labels: { reading: '7,820', unit: 'Benchmark score', value: '0.64', photo: 'workspace' } }),
  t('yt5p-gauge-sprint', 'p5ThGauge', 'lime', 'oswald-sourcesans', 'Sprint Speed Training Thumbnail', ['fitness', 'health'], ['sprint training', 'speed workout', 'athlete'], { kicker: 'Training', head: 'Run *faster*|in 4 weeks', labels: { reading: '28 km/h', value: '0.78', photo: 'sports', accent: '#a3e635' } }),
  t('yt5p-gauge-typing', 'p5ThGauge', 'crimson', 'oswald-sourcesans', 'Typing Speed Challenge Thumbnail', ['education', 'technology'], ['typing speed', 'productivity', 'challenge'], { kicker: 'Challenge', head: 'Type 100|*words* a minute', labels: { reading: '100 WPM', value: '0.82', photo: 'workspace', accent: '#f87171' } }),

  // ---- p5ThMega
  t('yt5p-mega-stop', 'p5ThMega', 'sunshine', 'anton-roboto', 'Giant Word Stop Thumbnail', 'motivation', ['big text', 'typography', 'habits', 'self improvement'], { head: 'Stop scrolling, *start* reading', labels: { word: 'STOP', badge: '5 MIN', accent: '#111111', strip: '#c81e4a', accent2: '#ffffff' } }),
  t('yt5p-mega-why', 'p5ThMega', 'midnight', 'anton-roboto', 'Giant Why Word Thumbnail', ['education', 'science'], ['big text', 'typography', 'explainer'], { head: 'Why the sky turns *orange*', labels: { word: 'WHY?', badge: 'SCIENCE', accent: '#38bdf8' } }),
  t('yt5p-mega-free', 'p5ThMega', 'lime', 'anton-roboto', 'Giant Free Word Thumbnail', ['education', 'technology'], ['big text', 'free tools', 'resources'], { head: 'Design tools that cost *nothing*', labels: { word: 'FREE', badge: '12 TOOLS', accent: '#a3e635', strip: '#ffffff', accent2: '#a3e635' } }),
  t('yt5p-mega-easy', 'p5ThMega', 'coral', 'anton-roboto', 'Giant Easy Word Recipe Thumbnail', 'food', ['big text', 'easy recipes', 'beginner cooking'], { head: 'Dinners for people who *hate* cooking', labels: { word: 'EASY', badge: '10 MIN', accent: '#c4401b', accent2: '#ffd23f' } }),
  t('yt5p-mega-wow', 'p5ThMega', 'royal', 'anton-roboto', 'Giant Wow Word Vlog Thumbnail', ['lifestyle', 'travel'], ['big text', 'vlog', 'reaction'], { head: 'The view from the *top*', labels: { word: 'WOW', badge: 'DAY 3', accent: '#fbbf24' } }),

  // ---- p5ThCalendar
  t('yt5p-cal-newyear', 'p5ThCalendar', 'paper', 'grotesk-plex', 'New Year Plan Calendar Thumbnail', ['motivation', 'lifestyle'], ['new year plan', 'goal setting', 'planning', 'productivity'], { kicker: 'Planning', head: 'Plan your|*best* year', items: ['Pick 3 goals', 'Weekly review', 'One habit'], labels: { month: 'JAN', day: '1', weekday: 'NEW YEAR' } }),
  t('yt5p-cal-week', 'p5ThCalendar', 'sky', 'grotesk-plex', 'Weekly Routine Planning Thumbnail', ['education', 'lifestyle'], ['weekly plan', 'routine', 'productivity', 'time blocking'], { kicker: 'Routine', head: 'My *Sunday*|reset', items: ['Clean desk', 'Plan meals', 'Block time'], labels: { month: 'SUN', day: '7', weekday: 'RESET DAY' } }),
  t('yt5p-cal-exam', 'p5ThCalendar', 'lavender', 'grotesk-plex', 'Exam Study Plan Thumbnail', 'education', ['study plan', 'exam prep', 'revision', 'student'], { kicker: 'Exam prep', head: '14 days|to *exam* day', items: ['Past papers', 'Short sessions', 'Sleep 8 hours'], labels: { month: 'MAY', day: '14', weekday: 'COUNTDOWN' } }),
  t('yt5p-cal-budget', 'p5ThCalendar', 'emerald', 'grotesk-plex', 'Monthly Budget Reset Thumbnail', 'finance', ['budget reset', 'payday routine', 'money plan'], { kicker: 'Payday', head: 'My payday|*routine*', items: ['Pay bills first', 'Move savings', 'Set fun money'], labels: { month: 'PAY', day: '25', weekday: 'EVERY MONTH' } }),
  t('yt5p-cal-garden', 'p5ThCalendar', 'mint', 'grotesk-plex', 'Garden Planting Calendar Thumbnail', 'nature', ['planting calendar', 'gardening', 'seed sowing'], { kicker: 'Sow now', head: 'What to plant|in *spring*', items: ['Peas', 'Lettuce', 'Herbs'], labels: { month: 'MAR', day: '20', weekday: 'FIRST DAY OF SPRING' } }),

  // ---- p5ThLoupe
  t('yt5p-loupe-detail', 'p5ThLoupe', 'paper', 'jakarta-jakarta', 'Hidden Detail Magnifier Thumbnail', ['lifestyle', 'real-estate'], ['hidden details', 'look closer', 'magnifier', 'interior'], { kicker: 'Look closer', head: 'Details|you *missed*', sub: 'Room tour, part 2', labels: { photo: 'interior' } }),
  t('yt5p-loupe-food', 'p5ThLoupe', 'coral', 'jakarta-jakarta', 'Food Close-up Magnifier Thumbnail', 'food', ['food science', 'close up', 'magnifier'], { kicker: 'Up close', head: 'The *secret*|is the|crust', labels: { photo: 'bakery' } }),
  t('yt5p-loupe-tech', 'p5ThLoupe', 'midnight', 'jakarta-jakarta', 'Tech Teardown Magnifier Thumbnail', 'technology', ['teardown', 'inside look', 'magnifier'], { kicker: 'Teardown', head: 'What\'s|*inside*?', labels: { photo: 'tech' } }),
  t('yt5p-loupe-city', 'p5ThLoupe', 'stone', 'jakarta-jakarta', 'City Secrets Magnifier Thumbnail', ['travel', 'news'], ['city secrets', 'hidden history', 'magnifier'], { kicker: 'City secrets', head: 'Hidden|in *plain*|sight', labels: { photo: 'city' } }),
  t('yt5p-loupe-nature', 'p5ThLoupe', 'forest', 'jakarta-jakarta', 'Nature Close-up Magnifier Thumbnail', ['nature', 'science'], ['nature close up', 'macro', 'magnifier'], { kicker: 'Macro', head: 'Tiny|*worlds*', sub: 'A backyard safari', labels: { photo: 'flowers' } }),

  // ---- p5ThFan
  t('yt5p-fan-design', 'p5ThFan', 'lavender', 'grotesk-plex', 'Design Tutorial Steps Thumbnail', ['education', 'business'], ['tutorial', 'beginner guide', 'step by step', 'design'], { head: 'Design a|poster in|*3 steps*', labels: { ribbon: 'Beginner', photos: 'workspace' } }),
  t('yt5p-fan-plant', 'p5ThFan', 'mint', 'grotesk-plex', 'Plant Propagation Steps Thumbnail', 'nature', ['tutorial', 'plant propagation', 'how to', 'step by step'], { head: '*Free* plants|from cuttings', labels: { ribbon: 'Easy', photos: 'plants' } }),
  t('yt5p-fan-coffee', 'p5ThFan', 'terracotta', 'grotesk-plex', 'Coffee Brewing Steps Thumbnail', 'food', ['tutorial', 'pour over', 'how to', 'step by step'], { head: 'Pour-over|in *3 steps*', labels: { ribbon: 'Beginner', photos: 'coffee' } }),
  t('yt5p-fan-code', 'p5ThFan', 'midnight', 'grotesk-plex', 'Coding Tutorial Steps Thumbnail', ['technology', 'education'], ['coding tutorial', 'build a website', 'step by step'], { head: 'Your first|*website*', sub: 'No experience needed', labels: { ribbon: 'Part 1', photos: 'tech' } }),
  t('yt5p-fan-room', 'p5ThFan', 'paper', 'grotesk-plex', 'Room Styling Steps Thumbnail', ['lifestyle', 'real-estate'], ['tutorial', 'room styling', 'interior tips', 'step by step'], { head: 'Style a shelf|like a *pro*', labels: { ribbon: 'Quick tips', photos: 'interior' } }),
];
