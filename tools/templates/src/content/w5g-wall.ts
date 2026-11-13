/** W5-G wallpapers (40; phone + desktop): gradients, 2027 calendars, quotes, peaks, waves, patterns, desktop organizers, CC0 photos, night skies. Quotes are original lines. */
import type { Entry } from '../catalog.ts';
import { wall } from './w5g-tags.ts';

const P = 'phone-wallpaper', D = 'desktop-wallpaper';

export const W5G_WALL: Entry[] = [
  /* ---------- mesh gradient ---------- */
  wall('wp5g-mesh-sunset', 'w5Mesh', 'dusk', 'jakarta-jakarta', 'Sunset Mesh Gradient Phone Wallpaper', ['minimal', 'bold'], ['gradient', 'mesh gradient', 'abstract', 'sunset', 'aesthetic'], { labels: { a: '#ff8a65', b: '#7c3aed' } }, P),
  wall('wp5g-mesh-mint', 'w5Mesh', 'mint', 'jakarta-jakarta', 'Mint Mesh Gradient Desktop Wallpaper', ['minimal', 'nature'], ['gradient', 'mesh gradient', 'abstract', 'mint', 'calm'], { labels: { a: '#34d399', b: '#60a5fa' } }, D),
  wall('wp5g-mesh-candy', 'w5Mesh', 'candy', 'jakarta-jakarta', 'Candy Pastel Gradient Phone Wallpaper', ['minimal', 'lifestyle'], ['gradient', 'pastel', 'abstract', 'pink', 'aesthetic'], { head: 'breathe', labels: { a: '#f9a8d4', b: '#93c5fd', c: '#fde68a' } }, P),
  wall('wp5g-mesh-night', 'w5Mesh', 'midnight', 'grotesk-plex', 'Midnight Aurora Gradient Desktop Wallpaper', ['minimal', 'bold'], ['gradient', 'aurora', 'dark mode', 'abstract', 'glow'], { labels: { a: '#22d3ee', b: '#a855f7', c: '#1e3a8a' } }, D),
  wall('wp5g-mesh-citrus', 'w5Mesh', 'sunshine', 'jakarta-jakarta', 'Citrus Glow Gradient Phone Wallpaper', ['minimal', 'bold'], ['gradient', 'yellow', 'orange', 'abstract', 'bright'], { labels: { bg: '#fff4c2', a: '#ff9f1c', b: '#ff4d6d' } }, P),

  /* ---------- calendar ---------- */
  wall('wp5g-cal-jan', 'w5Calendar', 'sky', 'dmserif-dmsans', 'January 2027 Calendar Desktop Wallpaper', ['minimal', 'business'], ['calendar wallpaper', 'january 2027', 'monthly calendar', '2027 calendar', 'planner'], { head: 'New year, slow start', labels: { month: '2027-01', mark: '1', hf: 'dm' } }, D),
  wall('wp5g-cal-feb', 'w5Calendar', 'blush', 'playfair-lato', 'February 2027 Calendar Phone Wallpaper', ['minimal', 'love'], ['calendar wallpaper', 'february 2027', 'monthly calendar', 'lock screen calendar', '2027 calendar'], { labels: { month: '2027-02', mark: '14', hf: 'play' } }, P),
  wall('wp5g-cal-mar', 'w5Calendar', 'mint', 'jakarta-jakarta', 'March 2027 Spring Calendar Desktop Wallpaper', ['minimal', 'nature'], ['calendar wallpaper', 'march 2027', 'spring', 'monthly calendar', '2027 calendar'], { head: 'Spring is on its way', labels: { month: '2027-03', mark: '20' } }, D),
  wall('wp5g-cal-jun', 'w5Calendar', 'sunshine', 'fredoka-nunito', 'June 2027 Summer Calendar Phone Wallpaper', ['minimal', 'lifestyle'], ['calendar wallpaper', 'june 2027', 'summer', 'monthly calendar', '2027 calendar'], { labels: { month: '2027-06', mark: '21', hf: 'fredoka' } }, P),
  wall('wp5g-cal-oct', 'w5Calendar', 'terracotta', 'notoserif-playfair', 'October 2027 Autumn Calendar Desktop Wallpaper', ['minimal', 'nature'], ['calendar wallpaper', 'october 2027', 'autumn', 'fall', 'monthly calendar'], { head: 'Cozy season', labels: { month: '2027-10', mark: '31' } }, D),

  /* ---------- quote ---------- */
  wall('wp5g-quote-slow', 'w5Quote', 'paper', 'playfair-lato', 'Slow Down Quote Phone Wallpaper', ['motivation', 'minimal'], ['quote wallpaper', 'motivational', 'calm', 'mindful', 'aesthetic'], { quote: 'Slow progress is still progress.', author: 'A note to self' }, P),
  wall('wp5g-quote-focus', 'w5Quote', 'midnight', 'grotesk-plex', 'Focus Quote Desktop Wallpaper', ['motivation', 'business'], ['quote wallpaper', 'focus', 'productivity', 'dark mode', 'work'], { quote: 'Do the one thing that makes everything else easier.', author: 'Daily focus', labels: { hf: 'grotesk' } }, D),
  wall('wp5g-quote-kind', 'w5Quote', 'lavender', 'cormorant-vibes', 'Be Kind Quote Phone Wallpaper', ['motivation', 'love'], ['quote wallpaper', 'kindness', 'positive', 'soft', 'aesthetic'], { quote: 'Be gentle with yourself. You are learning.', author: 'Reminder', labels: { hf: 'garIt' } }, P),
  wall('wp5g-quote-begin', 'w5Quote', 'forest', 'dmserif-dmsans', 'Begin Anywhere Quote Desktop Wallpaper', ['motivation', 'nature'], ['quote wallpaper', 'motivation', 'green', 'start', 'creative'], { quote: 'Begin anywhere. The middle will find you.', author: 'Studio wall', labels: { hf: 'dmIt' } }, D),

  /* ---------- peaks ---------- */
  wall('wp5g-peaks-dusk', 'w5Peaks', 'dusk', 'jakarta-jakarta', 'Dusk Mountains Phone Wallpaper', ['nature', 'minimal'], ['mountains', 'landscape', 'dusk', 'layered', 'illustration'], { labels: { a: '#2b1055' } }, P),
  wall('wp5g-peaks-dawn', 'w5Peaks', 'coral', 'jakarta-jakarta', 'Dawn Mountains Desktop Wallpaper', ['nature', 'minimal'], ['mountains', 'landscape', 'sunrise', 'layered', 'illustration'], { head: 'Granite Ridge', labels: { bg: '#ffe2d6', b: '#ffb4a2', a: '#5b2333' } }, D),
  wall('wp5g-peaks-blue', 'w5Peaks', 'sky', 'jakarta-jakarta', 'Blue Mountains Phone Wallpaper', ['nature', 'minimal'], ['mountains', 'landscape', 'blue', 'layered', 'calm'], { labels: { bg: '#dbeafe', b: '#93c5fd', a: '#0b2545' } }, P),
  wall('wp5g-peaks-forest', 'w5Peaks', 'forest', 'jakarta-jakarta', 'Forest Night Mountains Desktop Wallpaper', ['nature', 'minimal'], ['mountains', 'landscape', 'night', 'forest', 'dark mode'], { labels: { b: '#1d5e4b', a: '#04140f' } }, D),
  wall('wp5g-peaks-desert', 'w5Peaks', 'terracotta', 'jakarta-jakarta', 'Desert Mesa Phone Wallpaper', ['nature', 'retro'], ['mountains', 'desert', 'landscape', 'warm', 'illustration'], { head: 'Mesa Valley', labels: { bg: '#f4e9dc', b: '#f2b880', a: '#5c2a14' } }, P),

  /* ---------- waves ---------- */
  wall('wp5g-wave-ocean', 'w5Waves', 'ocean', 'jakarta-jakarta', 'Ocean Waves Phone Wallpaper', ['nature', 'minimal'], ['waves', 'abstract', 'ocean', 'flowing lines', 'blue'], { labels: { a: '#bfe0da', b: '#06373a' } }, P),
  wall('wp5g-wave-sunset', 'w5Waves', 'dusk', 'jakarta-jakarta', 'Sunset Waves Desktop Wallpaper', ['bold', 'retro'], ['waves', 'abstract', 'sunset', 'flowing lines', 'retro'], { labels: { a: '#feb47b', b: '#4a1a6b' } }, D),
  wall('wp5g-wave-mono', 'w5Waves', 'mono', 'jakarta-jakarta', 'Monochrome Waves Phone Wallpaper', 'minimal', ['waves', 'abstract', 'black and white', 'minimal', 'lines'], { labels: { a: '#e4e4e7', b: '#18181b' } }, P),
  wall('wp5g-wave-candy', 'w5Waves', 'candy', 'jakarta-jakarta', 'Candy Waves Desktop Wallpaper', ['bold', 'minimal'], ['waves', 'abstract', 'pink', 'playful', 'flowing lines'], { labels: { a: '#fecde3', b: '#be185d' } }, D),

  /* ---------- pattern ---------- */
  wall('wp5g-pat-terrazzo', 'w5Pattern', 'paper', 'jakarta-jakarta', 'Terrazzo Pattern Phone Wallpaper', ['minimal', 'retro'], ['pattern', 'terrazzo', 'speckle', 'aesthetic', 'texture'], { labels: { kind: 'terrazzo', a: '#e07a5f', b: '#3d405b', c: '#81b29a' } }, P),
  wall('wp5g-pat-dots', 'w5Pattern', 'midnight', 'jakarta-jakarta', 'Polka Dot Pattern Desktop Wallpaper', ['minimal', 'bold'], ['pattern', 'polka dots', 'dots', 'dark mode', 'geometric'], { labels: { kind: 'dots', a: '#334155', b: '#f472b6' } }, D),
  wall('wp5g-pat-arches', 'w5Pattern', 'terracotta', 'jakarta-jakarta', 'Arches Pattern Phone Wallpaper', ['retro', 'minimal'], ['pattern', 'arches', 'boho', 'geometric', 'earthy'], { labels: { kind: 'arches', a: '#c56b3c', b: '#e8b77d' } }, P),
  wall('wp5g-pat-checks', 'w5Pattern', 'lime', 'jakarta-jakarta', 'Checkerboard Pattern Desktop Wallpaper', ['retro', 'bold'], ['pattern', 'checkerboard', 'checks', 'retro', 'y2k'], { labels: { kind: 'checks', bg: '#f5f0e6', a: '#a3e635', b: '#18181b' } }, D),
  wall('wp5g-pat-dots-pink', 'w5Pattern', 'blush', 'jakarta-jakarta', 'Soft Dots Pattern Phone Wallpaper', ['minimal', 'love'], ['pattern', 'dots', 'pink', 'soft', 'aesthetic'], { labels: { kind: 'dots', a: '#e8c4b8', b: '#9e4f5c' } }, P),

  /* ---------- organizer ---------- */
  wall('wp5g-org-work', 'w5Organizer', 'slate', 'jakarta-jakarta', 'Desktop Organizer Work Zones Wallpaper', ['business', 'minimal'], ['desktop organizer', 'organizer wallpaper', 'productivity', 'folders', 'work from home'], { head: 'Clear desk, clear mind', sub: 'Drag your icons into a zone', labels: { zones: 'Work,Projects,To sort,Archive', a: '#0f766e', b: '#6366f1' } }, D),
  wall('wp5g-org-student', 'w5Organizer', 'sky', 'fredoka-nunito', 'Student Desktop Organizer Wallpaper', ['education', 'minimal'], ['desktop organizer', 'student', 'school', 'productivity', 'study'], { head: 'One class at a time', sub: 'Semester 1', labels: { zones: 'Maths,Science,English,History,Assignments,Notes', a: '#1d4ed8', b: '#f59e0b' } }, D),
  wall('wp5g-org-creative', 'w5Organizer', 'candy', 'poppins-dmsans', 'Creative Desktop Organizer Wallpaper', ['lifestyle', 'minimal'], ['desktop organizer', 'creative', 'design', 'productivity', 'pastel'], { head: 'Make something today', labels: { zones: 'Clients,Ideas,Assets,Done', a: '#be185d', b: '#60a5fa' } }, D),
  wall('wp5g-org-dark', 'w5Organizer', 'midnight', 'grotesk-plex', 'Dark Mode Desktop Organizer Wallpaper', ['technology', 'minimal'], ['desktop organizer', 'dark mode', 'developer', 'productivity', 'folders'], { head: 'ship it', sub: 'Organize your desktop', labels: { zones: 'Code,Docs,Downloads,Screenshots', a: '#38bdf8', b: '#f472b6', hf: 'grotesk' } }, D),

  /* ---------- photo ---------- */
  wall('wp5g-photo-beach', 'w5Photo', 'ocean', 'cormorant-vibes', 'Beach Photo Phone Wallpaper', ['travel', 'nature'], ['photo wallpaper', 'beach', 'ocean', 'summer', 'aesthetic'], { head: 'Driftwood Bay', sub: 'Summer days', labels: { photo: 'beach' } }, P),
  wall('wp5g-photo-mountain', 'w5Photo', 'stone', 'cormorant-vibes', 'Mountain Photo Desktop Wallpaper', ['travel', 'nature'], ['photo wallpaper', 'mountains', 'landscape', 'snow', 'nature'], { head: 'Above the clouds', labels: { photo: 'mountain' } }, D),
  wall('wp5g-photo-flowers', 'w5Photo', 'blush', 'cormorant-vibes', 'Flowers Photo Phone Wallpaper', ['nature', 'love'], ['photo wallpaper', 'flowers', 'floral', 'spring', 'aesthetic'], { labels: { photo: 'flowers' } }, P),
  wall('wp5g-photo-city', 'w5Photo', 'midnight', 'cormorant-vibes', 'City Night Photo Desktop Wallpaper', ['travel', 'lifestyle'], ['photo wallpaper', 'city', 'night', 'lights', 'urban'], { head: 'City lights', sub: 'After dark', labels: { photo: 'night' } }, D),

  /* ---------- space ---------- */
  wall('wp5g-space-violet', 'w5Space', 'dusk', 'grotesk-plex', 'Ringed Planet Night Sky Phone Wallpaper', ['science', 'minimal'], ['space wallpaper', 'planet', 'stars', 'night sky', 'galaxy', 'dark mode'], { labels: { a: '#ff8a65' } }, P),
  wall('wp5g-space-blue', 'w5Space', 'midnight', 'grotesk-plex', 'Blue Planet Space Desktop Wallpaper', ['science', 'minimal'], ['space wallpaper', 'planet', 'stars', 'cosmos', 'dark mode'], { head: 'Somewhere out there', labels: { a: '#38bdf8', b: '#0c1d4a' } }, D),
  wall('wp5g-space-teal', 'w5Space', 'ocean', 'grotesk-plex', 'Teal Planet Phone Wallpaper', ['science', 'nature'], ['space wallpaper', 'planet', 'stars', 'night sky', 'teal'], { labels: { a: '#2dd4bf', b: '#123c44', ring: '#d9f99d' } }, P),
  wall('wp5g-space-gold', 'w5Space', 'royal', 'grotesk-plex', 'Golden Planet Space Desktop Wallpaper', ['science', 'elegant'], ['space wallpaper', 'planet', 'stars', 'gold', 'luxury'], { labels: { a: '#fbbf24', b: '#312e81' } }, D),
];
