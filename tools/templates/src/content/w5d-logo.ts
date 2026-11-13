/** W5-D logo animations (16:9 + square). Every brand is fictional; marks are built from simple original geometry. */
import type { Entry } from '../catalog.ts';
import { mk } from './w5d-tags.ts';

const l = mk('logo-animation', ['logo motion', 'brand intro', 'logo animation template', 'animated brand mark']);
const SQ = 'logo';

export const W5D_LOGO: Entry[] = [
  // ---- d5LogoRing
  l('la5d-ring-studio', 'd5LogoRing', 'midnight', 'grotesk-plex', 'Spinning Arcs Monogram Logo Reveal', ['business', 'technology'], ['monogram', 'tech brand', 'studio'], { head: 'Northwind Studio', sub: 'Digital products', labels: { mono: 'NW' } }),
  l('la5d-ring-cafe', 'd5LogoRing', 'terracotta', 'dmserif-dmsans', 'Cafe Monogram Ring Logo Animation', 'food', ['cafe logo', 'coffee brand', 'monogram'], { head: 'Copper Kettle', sub: 'Coffee and bakes since 2019', labels: { mono: 'CK' } }),
  l('la5d-ring-law', 'd5LogoRing', 'ivory', 'cinzel-garamond', 'Elegant Monogram Ring Logo Intro', ['business', 'elegant'], ['law firm', 'consulting', 'professional'], { head: 'Hale & Moreno', sub: 'Advisors', labels: { mono: 'HM' } }),
  l('la5d-ring-yoga', 'd5LogoRing', 'lavender', 'playfair-lato', 'Yoga Studio Ring Logo Animation', 'health', ['yoga studio', 'wellness brand'], { head: 'Still Water Yoga', sub: 'Breathe, move, rest', labels: { mono: 'SW' } }, SQ),
  l('la5d-ring-podcast', 'd5LogoRing', 'royal', 'poppins-dmsans', 'Podcast Monogram Ring Logo Sting', 'music', ['podcast logo', 'show intro'], { head: 'Kitchen Table Talks', sub: 'A conversation show', labels: { mono: 'KT' } }, SQ),
  l('la5d-ring-build', 'd5LogoRing', 'sunshine', 'oswald-sourcesans', 'Construction Company Ring Logo Reveal', ['business', 'real-estate'], ['construction', 'builder', 'contractor'], { head: 'Ridgeline Builders', sub: 'Homes built to last', labels: { mono: 'RB' } }),
  // ---- d5LogoLetters
  l('la5d-letters-bold', 'd5LogoLetters', 'lime', 'anton-roboto', 'Letter Drop Bold Logo Animation', ['fitness', 'bold'], ['letter animation', 'sports brand', 'gym'], { head: 'IRONSIDE', sub: 'Strength club', icon: 'lucide:dumbbell' }),
  l('la5d-letters-kids', 'd5LogoLetters', 'candy', 'fredoka-nunito', 'Playful Letter Bounce Kids Logo', 'kids', ['kids brand', 'toy shop', 'playful'], { head: 'Bubblebee', sub: 'Toys and games for little ones', icon: 'lucide:star', labels: { hf: 'luckiest-guy', hw: '400' } }),
  l('la5d-letters-fashion', 'd5LogoLetters', 'mono', 'cinzel-garamond', 'Fashion Label Letter Reveal Logo', ['fashion', 'elegant'], ['fashion label', 'boutique', 'luxury'], { head: 'MAISON ARLO', sub: 'Paris inspired, made locally', icon: 'lucide:gem' }),
  l('la5d-letters-tech', 'd5LogoLetters', 'sky', 'grotesk-plex', 'Tech Startup Letter Drop Logo', 'technology', ['startup logo', 'saas brand'], { head: 'Flowdesk', sub: 'Client work, sorted', icon: 'lucide:zap' }, SQ),
  l('la5d-letters-bakery', 'd5LogoLetters', 'blush', 'dmserif-dmsans', 'Bakery Letter Drop Logo Animation', 'food', ['bakery logo', 'pastry shop'], { head: 'Crumb & Co.', sub: 'Baked fresh daily', icon: 'lucide:croissant' }, SQ),
  l('la5d-letters-music', 'd5LogoLetters', 'dusk', 'bebas-inter', 'Band Name Letter Drop Animation', 'music', ['band logo', 'music brand'], { head: 'THE LOW TIDES', sub: 'New album out now', icon: 'lucide:disc-3' }),
  // ---- d5LogoSplit
  l('la5d-split-eco', 'd5LogoSplit', 'forest', 'jakarta-jakarta', 'Eco Brand Split Tile Logo Reveal', ['nature', 'business'], ['eco brand', 'sustainable', 'green'], { head: 'Greenroots', sub: 'Planting a greener county', icon: 'lucide:sprout' }),
  l('la5d-split-finance', 'd5LogoSplit', 'slate', 'montserrat-opensans', 'Finance App Split Logo Animation', 'finance', ['fintech', 'banking app', 'finance brand'], { head: 'Tally', sub: 'Money, made calm', icon: 'lucide:wallet' }),
  l('la5d-split-travel', 'd5LogoSplit', 'ocean', 'poppins-dmsans', 'Travel Agency Split Tile Logo', 'travel', ['travel agency', 'tour brand'], { head: 'Bluewave Tours', sub: 'Small group trips', icon: 'lucide:plane' }),
  l('la5d-split-pets', 'd5LogoSplit', 'coral', 'fredoka-nunito', 'Pet Shop Split Logo Animation', 'lifestyle', ['pet shop', 'pet brand'], { head: 'Paws & Tails', sub: 'Pet care and supplies', icon: 'lucide:paw-print' }, SQ),
  l('la5d-split-health', 'd5LogoSplit', 'mint', 'jakarta-jakarta', 'Clinic Split Tile Logo Reveal', 'health', ['clinic logo', 'healthcare', 'medical'], { head: 'Brightside Clinic', sub: 'Family health care', icon: 'lucide:heart-pulse' }, SQ),
  l('la5d-split-books', 'd5LogoSplit', 'paper', 'dmserif-dmsans', 'Bookshop Split Logo Animation', 'education', ['bookshop', 'publisher'], { head: 'Margins Books', sub: 'Independent since 2012', icon: 'lucide:book-open' }),
  // ---- d5LogoBurst
  l('la5d-burst-burger', 'd5LogoBurst', 'sunshine', 'alfa-worksans', 'Burger Joint Badge Burst Logo', 'food', ['restaurant logo', 'burger', 'badge'], { head: 'Big Bun Burgers', sub: 'Smash burgers and shakes', labels: { est: 'EST 2021' } }),
  l('la5d-burst-brewery', 'd5LogoBurst', 'terracotta', 'oswald-sourcesans', 'Brewery Seal Burst Logo Animation', ['food', 'retro'], ['badge logo', 'craft drinks', 'seal'], { head: 'Old Mill Soda Co.', sub: 'Small-batch sodas', labels: { est: 'SINCE 1998' } }),
  l('la5d-burst-sale', 'd5LogoBurst', 'crimson', 'anton-roboto', 'Retail Brand Starburst Logo Reveal', ['ecommerce', 'bold'], ['retail brand', 'shop logo', 'starburst'], { head: 'DEAL DEPOT', sub: 'Big savings every day', labels: { est: 'OPEN DAILY' } }),
  l('la5d-burst-camp', 'd5LogoBurst', 'forest', 'bebas-inter', 'Summer Camp Badge Logo Animation', ['kids', 'nature'], ['camp logo', 'outdoor', 'badge'], { head: 'Camp Pinecrest', sub: 'Summer adventures', labels: { est: 'EST 1985' } }, SQ),
  l('la5d-burst-icecream', 'd5LogoBurst', 'candy', 'fredoka-nunito', 'Ice Cream Shop Burst Badge Logo', 'food', ['ice cream', 'dessert shop'], { head: 'Scoop Club', sub: 'Small-batch ice cream', labels: { est: 'SINCE 2016' } }, SQ),
  l('la5d-burst-garage', 'd5LogoBurst', 'midnight', 'alfa-worksans', 'Auto Garage Badge Burst Logo', ['business', 'retro'], ['garage logo', 'auto repair', 'badge'], { head: 'Route 9 Garage', sub: 'Repairs and service', labels: { est: 'EST 2004' } }),
  // ---- d5LogoBlocks
  l('la5d-blocks-analytics', 'd5LogoBlocks', 'royal', 'jakarta-jakarta', 'Analytics Bars Logo Animation', ['technology', 'business'], ['analytics', 'data brand', 'chart logo'], { head: 'Metricly', sub: 'Numbers that make sense' }),
  l('la5d-blocks-consult', 'd5LogoBlocks', 'stone', 'montserrat-opensans', 'Consulting Firm Growth Bars Logo', ['business', 'finance'], ['consulting', 'growth', 'firm'], { head: 'Upward Partners', sub: 'Growth strategy' }),
  l('la5d-blocks-school', 'd5LogoBlocks', 'sky', 'poppins-dmsans', 'Learning Platform Steps Logo Reveal', 'education', ['learning platform', 'school', 'steps'], { head: 'Brightpath Academy', sub: 'Learn step by step' }),
  l('la5d-blocks-fitness', 'd5LogoBlocks', 'lime', 'oswald-sourcesans', 'Fitness App Rising Bars Logo', 'fitness', ['fitness app', 'progress'], { head: 'LEVEL UP FIT', sub: 'Train a little more each day' }, SQ),
  l('la5d-blocks-energy', 'd5LogoBlocks', 'emerald', 'grotesk-plex', 'Energy Company Bars Logo Animation', ['science', 'nature'], ['energy brand', 'solar', 'utility'], { head: 'Brookfield Solar', sub: 'Community power' }, SQ),
  l('la5d-blocks-media', 'd5LogoBlocks', 'coral', 'jakarta-jakarta', 'Media Agency Bars Logo Intro', ['marketing', 'business'], ['marketing agency', 'media'], { head: 'Loudline Media', sub: 'Campaigns people remember' }),
  // ---- d5LogoGlitch
  l('la5d-glitch-gaming', 'd5LogoGlitch', 'royal', 'grotesk-plex', 'Gaming Channel Glitch Logo Reveal', 'gaming', ['glitch logo', 'gamer', 'esports'], { head: 'PIXEL PATH', sub: 'Cozy gaming channel', labels: { hf: 'bungee', hw: '400' } }),
  l('la5d-glitch-tech', 'd5LogoGlitch', 'midnight', 'grotesk-plex', 'Tech Brand Glitch Logo Animation', 'technology', ['glitch effect', 'cyber', 'tech brand'], { head: 'BYTE BENCH', sub: 'Honest tech reviews', labels: { hf: 'orbitron', hw: '900' } }),
  l('la5d-glitch-music', 'd5LogoGlitch', 'dusk', 'bebas-inter', 'Electronic Music Glitch Logo', 'music', ['dj logo', 'electronic music', 'glitch'], { head: 'NIGHT SIGNAL', sub: 'Live sets every Friday' }),
  l('la5d-glitch-studio', 'd5LogoGlitch', 'crimson', 'anton-roboto', 'Film Studio Glitch Logo Sting', ['business', 'bold'], ['film studio', 'production company'], { head: 'REDLINE FILMS', sub: 'Stories in motion' }, SQ),
  l('la5d-glitch-code', 'd5LogoGlitch', 'lime', 'grotesk-plex', 'Coding Channel Glitch Logo Intro', 'technology', ['coding', 'developer brand'], { head: 'commit_daily', sub: 'Learn to code, one lesson a day', labels: { hf: 'jetbrains-mono', hw: '800' } }, SQ),
  l('la5d-glitch-news', 'd5LogoGlitch', 'slate', 'oswald-sourcesans', 'News Channel Glitch Logo Animation', 'news', ['news channel', 'media brand'], { head: 'THE WEEK', sub: 'Local stories in ten minutes' }),
  // ---- d5LogoShield
  l('la5d-shield-outdoor', 'd5LogoShield', 'forest', 'cinzel-garamond', 'Outdoor Club Shield Emblem Logo', ['nature', 'travel'], ['emblem logo', 'hiking club', 'shield'], { head: 'Summit Club', icon: 'lucide:mountain', labels: { est: 'Established 1972' } }),
  l('la5d-shield-academy', 'd5LogoShield', 'royal', 'cinzel-garamond', 'Academy Crest Shield Logo Animation', 'education', ['school crest', 'academy', 'university'], { head: 'Westbrook Academy', icon: 'lucide:graduation-cap', labels: { est: 'Learning since 1950' } }),
  l('la5d-shield-security', 'd5LogoShield', 'midnight', 'montserrat-opensans', 'Security Company Shield Logo Reveal', ['technology', 'business'], ['security', 'cyber security', 'protection'], { head: 'Safeguard', icon: 'lucide:lock', labels: { est: 'Data protection' } }),
  l('la5d-shield-team', 'd5LogoShield', 'crimson', 'oswald-sourcesans', 'Sports Team Shield Logo Animation', ['fitness', 'bold'], ['sports team', 'club crest', 'league'], { head: 'Brookfield FC', icon: 'lucide:trophy', labels: { est: 'County champions' } }, SQ),
  l('la5d-shield-coffee', 'd5LogoShield', 'terracotta', 'alfa-worksans', 'Coffee Roaster Shield Emblem Logo', 'food', ['coffee roaster', 'emblem'], { head: 'Ember Roasters', icon: 'lucide:coffee', labels: { est: 'Roasted in small batches' } }, SQ),
  l('la5d-shield-farm', 'd5LogoShield', 'paper', 'alfa-worksans', 'Farm Shop Shield Emblem Animation', ['food', 'nature'], ['farm shop', 'organic', 'local produce'], { head: 'Hollow Farm', icon: 'lucide:wheat', labels: { est: 'Family farm since 1931' } }),
  // ---- d5LogoDots
  l('la5d-dots-agency', 'd5LogoDots', 'midnight', 'jakarta-jakarta', 'Creative Agency Dot Ring Logo', ['marketing', 'business'], ['creative agency', 'hexagon'], { head: 'Hexa Creative', sub: 'Brand and motion design', labels: { mono: 'HX' } }),
  l('la5d-dots-lab', 'd5LogoDots', 'sky', 'grotesk-plex', 'Science Lab Dot Orbit Logo Animation', 'science', ['lab logo', 'research', 'biotech'], { head: 'Corelab', sub: 'Research made clear', labels: { mono: 'C' } }),
  l('la5d-dots-network', 'd5LogoDots', 'royal', 'poppins-dmsans', 'Community Network Dots Logo Reveal', ['nonprofit', 'business'], ['community', 'network', 'association'], { head: 'Makers Network', sub: 'Local makers, together', labels: { mono: 'MN' } }),
  l('la5d-dots-jewel', 'd5LogoDots', 'blush', 'cormorant-vibes', 'Jewellery Brand Dots Logo Animation', ['fashion', 'elegant'], ['jewellery', 'luxury brand'], { head: 'Lumi Jewels', sub: 'Handmade in small batches', labels: { mono: 'L' } }, SQ),
  l('la5d-dots-space', 'd5LogoDots', 'dusk', 'jakarta-jakarta', 'Space Brand Orbit Dots Logo', ['science', 'technology'], ['space brand', 'aerospace', 'orbit'], { head: 'Orbitly', sub: 'Satellite data', labels: { mono: 'O', hf: 'orbitron', hw: '900' } }, SQ),
  l('la5d-dots-event', 'd5LogoDots', 'coral', 'montserrat-opensans', 'Event Company Dot Ring Logo Intro', ['celebration', 'business'], ['event company', 'planner'], { head: 'Gather Events', sub: 'Weddings and gatherings', labels: { mono: 'GE' } }),
  // ---- d5LogoLine
  l('la5d-line-architect', 'd5LogoLine', 'mono', 'grotesk-plex', 'Minimal Line Architect Logo Reveal', ['business', 'minimal'], ['architecture', 'minimal logo', 'studio'], { head: 'Atelier Form', sub: 'Architecture and interiors' }),
  l('la5d-line-wedding', 'd5LogoLine', 'ivory', 'cormorant-vibes', 'Wedding Photographer Line Logo', ['love', 'elegant'], ['photographer logo', 'wedding brand'], { head: 'Ivy & Lane', sub: 'Wedding photography' }),
  l('la5d-line-hotel', 'd5LogoLine', 'emerald', 'cinzel-garamond', 'Boutique Hotel Line Logo Animation', ['travel', 'elegant'], ['hotel logo', 'hospitality', 'luxury'], { head: 'The Linden', sub: 'Boutique hotel and garden' }),
  l('la5d-line-skincare', 'd5LogoLine', 'blush', 'playfair-lato', 'Skincare Brand Minimal Line Logo', 'beauty', ['skincare brand', 'cosmetics'], { head: 'Dew Drop', sub: 'Gentle skincare' }, SQ),
  l('la5d-line-wine', 'd5LogoLine', 'crimson', 'cinzel-garamond', 'Wine Bar Elegant Line Logo', ['food', 'elegant'], ['wine bar', 'restaurant', 'elegant'], { head: 'Vine & Oak', sub: 'Wine bar and kitchen' }, SQ),
  l('la5d-line-author', 'd5LogoLine', 'stone', 'dmserif-dmsans', 'Author Name Line Logo Animation', 'education', ['author brand', 'writer', 'personal brand'], { head: 'Ren Calloway', sub: 'Novelist' }),
  // ---- d5LogoTile
  l('la5d-tile-florist', 'd5LogoTile', 'lavender', 'dmserif-dmsans', 'Florist Blossom Tile Logo Animation', ['nature', 'ecommerce'], ['florist logo', 'flower shop', 'blossom'], { head: 'Petal & Stem', sub: 'Florist' }),
  l('la5d-tile-design', 'd5LogoTile', 'sunshine', 'grotesk-plex', 'Design Studio Tile Mark Logo', ['business', 'marketing'], ['design studio', 'geometric logo'], { head: 'Quadrant', sub: 'Design studio' }),
  l('la5d-tile-kids', 'd5LogoTile', 'candy', 'fredoka-nunito', 'Kids Club Tile Logo Reveal', 'kids', ['kids club', 'nursery', 'daycare'], { head: 'Little Sprouts', sub: 'Nursery and play' }),
  l('la5d-tile-tea', 'd5LogoTile', 'mint', 'playfair-lato', 'Tea Brand Blossom Logo Animation', 'food', ['tea brand', 'organic'], { head: 'Greenhill Tea', sub: 'Grown on the hills' }, SQ),
  l('la5d-tile-app', 'd5LogoTile', 'ocean', 'jakarta-jakarta', 'Productivity App Tile Logo Sting', 'technology', ['app icon', 'productivity'], { head: 'Notewise', sub: 'Notes that find themselves' }, SQ),
  l('la5d-tile-salon', 'd5LogoTile', 'coral', 'poppins-dmsans', 'Hair Salon Tile Logo Animation', 'beauty', ['salon logo', 'hair studio'], { head: 'Willow Hair', sub: 'Cuts, colour and care' }),
];
