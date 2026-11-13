/** W5-G video-call backgrounds (40, all animated, calm centre for the face). Fictional people and brands. */
import type { Entry } from '../catalog.ts';
import { vbg } from './w5g-tags.ts';

export const W5G_VBG: Entry[] = [
  /* ---------- illustrated office ---------- */
  vbg('vb5g-office-warm', 'v5Office', 'paper', 'jakarta-jakarta', 'Cozy Bookshelf Office Video Call Background', ['business', 'lifestyle'], ['home office', 'bookshelf', 'office background', 'illustrated', 'cozy'], { name: 'Maya Chen', role: 'Product designer' }),
  vbg('vb5g-office-sage', 'v5Office', 'mint', 'poppins-dmsans', 'Sage Green Home Office Video Call Background', ['business', 'nature'], ['home office', 'bookshelf', 'plants', 'illustrated', 'calm'], { brand: 'Leafline', name: 'Omar Haddad', role: 'Customer success', labels: { mark: '0' } }),
  vbg('vb5g-office-navy', 'v5Office', 'midnight', 'grotesk-plex', 'Navy Study Room Video Call Background', ['business', 'education'], ['study room', 'bookshelf', 'office background', 'illustrated', 'dark'], { name: 'Dr. Lena Ortiz', role: 'Lecturer, Riverton College' }),
  vbg('vb5g-office-blush', 'v5Office', 'blush', 'playfair-lato', 'Blush Pink Home Office Video Call Background', ['lifestyle', 'business'], ['home office', 'bookshelf', 'pink', 'illustrated', 'soft'], { name: 'Ava Brooks', role: 'Coach & writer', labels: { hf: 'play' } }),
  vbg('vb5g-office-clean', 'v5Office', 'slate', 'jakarta-jakarta', 'Clean Corporate Office Video Call Background', 'business', ['corporate', 'bookshelf', 'office background', 'professional', 'illustrated'], { brand: 'Northbeam', labels: { mark: '2' } }),

  /* ---------- studio ---------- */
  vbg('vb5g-studio-onair', 'v5Studio', 'dusk', 'jakarta-jakarta', 'Podcast Studio On Air Video Call Background', ['music', 'technology'], ['podcast studio', 'neon sign', 'on air', 'streaming', 'creator'], { head: 'On Air', name: 'The Small Talk Show', role: 'Episode recording' }),
  vbg('vb5g-studio-live', 'v5Studio', 'crimson', 'anton-roboto', 'Live Stream Studio Video Call Background', ['music', 'technology'], ['studio', 'neon sign', 'live', 'streaming', 'webinar'], { head: 'Live', name: 'Jo Rivera', role: 'Host', labels: { hf: 'monoton' } }),
  vbg('vb5g-studio-hello', 'v5Studio', 'royal', 'fredoka-nunito', 'Hello Neon Studio Video Call Background', ['lifestyle', 'music'], ['studio', 'neon sign', 'hello', 'creator', 'cozy'], { head: 'hello', name: 'Kai Morgan' }),
  vbg('vb5g-studio-teach', 'v5Studio', 'forest', 'poppins-dmsans', 'Online Teaching Studio Video Call Background', ['education', 'music'], ['online class', 'studio', 'neon sign', 'teacher', 'tutoring'], { head: 'Class is on', name: 'Ms. Patel', role: 'Music lessons', labels: { hf: 'yellowtail' } }),
  vbg('vb5g-studio-focus', 'v5Studio', 'lime', 'grotesk-plex', 'Focus Mode Studio Video Call Background', ['technology', 'business'], ['studio', 'neon sign', 'focus', 'developer', 'dark'], { head: 'focus mode', name: 'Sam Okafor', role: 'Developer', labels: { hf: 'righteous' } }),

  /* ---------- gradient ---------- */
  vbg('vb5g-grad-peach', 'v5Gradient', 'coral', 'jakarta-jakarta', 'Peach Gradient Video Call Background', ['minimal', 'lifestyle'], ['gradient', 'abstract', 'soft glow', 'peach', 'minimal'], { name: 'Nina Park', role: 'Marketing lead' }),
  vbg('vb5g-grad-ocean', 'v5Gradient', 'ocean', 'jakarta-jakarta', 'Ocean Blue Gradient Video Call Background', ['minimal', 'nature'], ['gradient', 'abstract', 'soft glow', 'blue', 'calm'], {}),
  vbg('vb5g-grad-aurora', 'v5Gradient', 'midnight', 'grotesk-plex', 'Aurora Night Gradient Video Call Background', ['minimal', 'bold'], ['gradient', 'abstract', 'aurora', 'dark', 'glow'], { name: 'Leo Grant', role: 'Engineering manager', labels: { a: '#22d3ee', b: '#a855f7' } }),
  vbg('vb5g-grad-lilac', 'v5Gradient', 'lavender', 'poppins-dmsans', 'Lilac Dream Gradient Video Call Background', ['minimal', 'lifestyle'], ['gradient', 'abstract', 'lilac', 'pastel', 'soft'], { brand: 'Brightnote', labels: { mark: '0' } }),
  vbg('vb5g-grad-sun', 'v5Gradient', 'sunshine', 'jakarta-jakarta', 'Sunny Yellow Gradient Video Call Background', ['minimal', 'bold'], ['gradient', 'abstract', 'yellow', 'bright', 'cheerful'], { name: 'Ruby Adams', role: 'Community manager', labels: { a: '#ff7a00', b: '#ffffff' } }),

  /* ---------- brand wall ---------- */
  vbg('vb5g-brand-teal', 'v5Brand', 'ocean', 'jakarta-jakarta', 'Teal Company Brand Video Call Background', 'business', ['branded', 'company background', 'logo', 'corporate', 'team'], { brand: 'Fernstack', head: 'Build calm software', name: 'Ines Duarte', role: 'Head of People', labels: { mark: '0' } }),
  vbg('vb5g-brand-violet', 'v5Brand', 'lavender', 'grotesk-plex', 'Violet Startup Brand Video Call Background', ['business', 'technology'], ['branded', 'startup', 'logo', 'team background', 'tech'], { brand: 'Planwise', head: 'Your week, sorted', labels: { mark: '1', hf: 'grotesk' } }),
  vbg('vb5g-brand-ink', 'v5Brand', 'mono', 'dmserif-dmsans', 'Black Minimal Brand Video Call Background', ['business', 'minimal'], ['branded', 'minimal', 'logo', 'law firm', 'professional'], { brand: 'Hartwell & Co.', head: 'Advisers since 1976', name: 'James Hartwell', role: 'Partner', labels: { mark: '2', hf: 'dm' } }),
  vbg('vb5g-brand-coral', 'v5Brand', 'coral', 'poppins-dmsans', 'Coral Agency Brand Video Call Background', ['marketing', 'business'], ['branded', 'agency', 'logo', 'creative', 'team'], { brand: 'Northlight Studio', head: 'Brands people remember', labels: { mark: '0' } }),
  vbg('vb5g-brand-green', 'v5Brand', 'emerald', 'jakarta-jakarta', 'Green Nonprofit Brand Video Call Background', ['nonprofit', 'business'], ['branded', 'nonprofit', 'charity', 'logo', 'team'], { brand: 'Wellspring Trust', head: 'Clean water for every village', name: 'Grace Mensah', role: 'Programme director', labels: { mark: '1', bg: '#047857' } }),

  /* ---------- photo ---------- */
  vbg('vb5g-photo-interior', 'v5Photo', 'stone', 'jakarta-jakarta', 'Bright Living Room Photo Video Call Background', ['lifestyle', 'real-estate'], ['photo background', 'living room', 'interior', 'home', 'blurred'], { name: 'Elena Russo', role: 'Interior consultant', labels: { photo: 'interior' } }),
  vbg('vb5g-photo-work', 'v5Photo', 'slate', 'jakarta-jakarta', 'Modern Workspace Photo Video Call Background', 'business', ['photo background', 'workspace', 'office', 'desk', 'blurred'], { brand: 'Draftly', name: 'Theo Lambert', role: 'Product manager', labels: { photo: 'workspace' } }),
  vbg('vb5g-photo-plants', 'v5Photo', 'forest', 'poppins-dmsans', 'Green Plants Photo Video Call Background', ['nature', 'lifestyle'], ['photo background', 'plants', 'greenery', 'calm', 'blurred'], { labels: { photo: 'plants' } }),
  vbg('vb5g-photo-books', 'v5Photo', 'paper', 'playfair-lato', 'Library Books Photo Video Call Background', ['education', 'lifestyle'], ['photo background', 'library', 'books', 'study', 'blurred'], { name: 'Prof. Alan Reid', role: 'History department', labels: { photo: 'books', hf: 'play' } }),
  vbg('vb5g-photo-city', 'v5Photo', 'midnight', 'grotesk-plex', 'City View Photo Video Call Background', ['travel', 'business'], ['photo background', 'city', 'skyline', 'urban', 'blurred'], { brand: 'Ledgerly', labels: { photo: 'city', blur: '0.1' } }),

  /* ---------- window ---------- */
  vbg('vb5g-window-day', 'v5Window', 'paper', 'jakarta-jakarta', 'Sunny Window Mountain View Video Call Background', ['nature', 'lifestyle'], ['window view', 'mountains', 'home', 'illustrated', 'sunny'], { name: 'Chris Novak', role: 'Account manager' }),
  vbg('vb5g-window-night', 'v5Window', 'royal', 'grotesk-plex', 'Night Window Video Call Background', ['nature', 'lifestyle'], ['window view', 'night sky', 'moon', 'illustrated', 'late meeting'], { name: 'Aiko Tan', role: 'Night shift lead', labels: { night: '1' } }),
  vbg('vb5g-window-mint', 'v5Window', 'mint', 'poppins-dmsans', 'Fresh Mint Room Window Video Call Background', ['nature', 'minimal'], ['window view', 'hills', 'fresh', 'illustrated', 'calm'], {}),
  vbg('vb5g-window-terra', 'v5Window', 'terracotta', 'dmserif-dmsans', 'Terracotta Room Window Video Call Background', ['nature', 'lifestyle'], ['window view', 'earthy', 'boho', 'illustrated', 'warm'], { name: 'Rosa Lima', role: 'Therapist', labels: { hf: 'dm' } }),
  vbg('vb5g-window-blue', 'v5Window', 'sky', 'jakarta-jakarta', 'Blue Room Window Video Call Background', ['nature', 'business'], ['window view', 'blue', 'office', 'illustrated', 'bright'], { brand: 'Skyvault', labels: { mark: '1' } }),

  /* ---------- geometric ---------- */
  vbg('vb5g-geo-primary', 'v5Geo', 'paper', 'grotesk-plex', 'Geometric Shapes Video Call Background', ['minimal', 'bold'], ['geometric', 'abstract', 'shapes', 'modern', 'memphis'], { name: 'Ben Cole', role: 'Art director', labels: { a: '#e63b2e', b: '#1e4bd2' } }),
  vbg('vb5g-geo-night', 'v5Geo', 'midnight', 'grotesk-plex', 'Dark Geometric Video Call Background', ['minimal', 'technology'], ['geometric', 'abstract', 'dark', 'tech', 'modern'], { brand: 'Orbit Labs', labels: { mark: '0' } }),
  vbg('vb5g-geo-pastel', 'v5Geo', 'candy', 'fredoka-nunito', 'Pastel Geometric Video Call Background', ['minimal', 'kids'], ['geometric', 'abstract', 'pastel', 'playful', 'teacher'], { name: 'Mr. Lopez', role: 'Year 4 teacher', labels: { a: '#f472b6', b: '#60a5fa' } }),
  vbg('vb5g-geo-earth', 'v5Geo', 'terracotta', 'dmserif-dmsans', 'Earthy Geometric Video Call Background', ['minimal', 'nature'], ['geometric', 'abstract', 'earthy', 'boho', 'warm'], {}),
  vbg('vb5g-geo-mono', 'v5Geo', 'mono', 'grotesk-plex', 'Black and White Geometric Video Call Background', 'minimal', ['geometric', 'abstract', 'monochrome', 'minimal', 'professional'], { name: 'Dana Kim', role: 'Architect', labels: { a: '#111111', b: '#d4d4d8' } }),

  /* ---------- hills ---------- */
  vbg('vb5g-hills-day', 'v5Hills', 'mint', 'fredoka-nunito', 'Green Hills Sunny Video Call Background', ['nature', 'kids'], ['landscape', 'hills', 'sky', 'illustrated', 'cheerful'], { name: 'Story Time with Ellie' }),
  vbg('vb5g-hills-dusk', 'v5Hills', 'dusk', 'jakarta-jakarta', 'Dusk Hills Video Call Background', 'nature', ['landscape', 'hills', 'sunset', 'illustrated', 'calm'], { name: 'Marco Bellini', role: 'Mindfulness teacher', labels: { dusk: '1' } }),
  vbg('vb5g-hills-spring', 'v5Hills', 'sky', 'poppins-dmsans', 'Spring Meadow Video Call Background', 'nature', ['landscape', 'meadow', 'spring', 'illustrated', 'fresh'], {}),
  vbg('vb5g-hills-calm', 'v5Hills', 'ocean', 'jakarta-jakarta', 'Calm Valley Video Call Background', ['nature', 'health'], ['landscape', 'valley', 'calm', 'illustrated', 'wellness'], { brand: 'Restwell', labels: { mark: '0' } }),
  vbg('vb5g-hills-violet', 'v5Hills', 'lavender', 'fredoka-nunito', 'Lavender Evening Hills Video Call Background', ['nature', 'minimal'], ['landscape', 'hills', 'evening', 'illustrated', 'soft'], { name: 'Ivy Chen', role: 'Online tutor', labels: { dusk: '1', bg: '#4b3b7a' } }),
];
