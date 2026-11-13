/** W6-L logo animations (layouts in layouts/w6l-logo.ts). Fictional brands only; no real marks. */
import type { Entry } from '../catalog.ts';
import { l6 } from './w6l-tags.ts';

const LA = 'logo-animation' as const;
const SQ = 'logo';

export const W6L_LOGO: Entry[] = [
  // monoline monogram
  l6(LA, 'mono-law-firm', 'l6Monoline', 'navy', 'forum', 'Monoline Monogram Law Firm Logo Animation', ['business', 'elegant'], 'premium', ['law firm logo', 'monogram', 'initials logo', 'legal'], { brand: 'Hale & Moreno', sub: 'Advisors at law', labels: { ini: 'HM' } }),
  l6(LA, 'mono-hotel', 'l6Monoline', 'emerald', 'caslon', 'Monoline Monogram Boutique Hotel Logo Animation', ['travel', 'elegant'], 'premium', ['hotel logo', 'monogram', 'boutique hotel', 'hospitality'], { brand: 'The Linden', sub: 'Boutique hotel & garden', labels: { ini: 'L' } }, { preset: SQ }),
  l6(LA, 'mono-jeweller', 'l6Monoline', 'noir', 'italiana', 'Monoline Monogram Jeweller Logo Animation', ['fashion', 'elegant'], 'premium', ['jewellery logo', 'monogram', 'luxury brand'], { brand: 'Vell & Co', sub: 'Fine jewellery', labels: { ini: 'V' } }, { mv: 'dreamy' }),
  l6(LA, 'mono-wedding-planner', 'l6Monoline', 'champagne', 'bellefair', 'Monoline Monogram Wedding Planner Logo Animation', ['love', 'business'], 'premium', ['wedding planner logo', 'monogram', 'event planner'], { brand: 'Ivy & Lane', sub: 'Weddings and gatherings', labels: { ini: 'IL' } }, { preset: SQ }),
  l6(LA, 'mono-architect', 'l6Monoline', 'white', 'gilda', 'Monoline Monogram Architecture Studio Logo Animation', ['real-estate', 'minimal'], 'professional', ['architecture logo', 'monogram', 'studio'], { brand: 'Atelier Form', sub: 'Architecture and interiors', labels: { ini: 'AF' } }, { mv: 'cinematic' }),
  // petals
  l6(LA, 'petal-spa', 'l6Petals', 'sage', 'fraunces', 'Petal Bloom Spa Logo Animation', ['beauty', 'health'], 'premium', ['spa logo', 'flower logo', 'wellness brand'], { brand: 'Fern House Spa', sub: 'Rest, steam, repeat' }),
  l6(LA, 'petal-florist', 'l6Petals', 'rose', 'gilda', 'Petal Bloom Florist Logo Animation', ['nature', 'business'], 'premium', ['florist logo', 'flower shop logo', 'bloom'], { brand: 'Petal & Pine', sub: 'Flowers, delivered Fridays', labels: { n: '8' } }, { preset: SQ }),
  l6(LA, 'petal-skincare', 'l6Petals', 'peach', 'italiana', 'Petal Bloom Skincare Logo Animation', ['beauty', 'elegant'], 'premium', ['skincare logo', 'beauty brand', 'bloom'], { brand: 'Maison Elsy', sub: 'Small-batch skincare', labels: { n: '5' } }, { mv: 'luxe' }),
  l6(LA, 'petal-yoga', 'l6Petals', 'lilac', 'rounded', 'Petal Bloom Yoga Studio Logo Animation', ['fitness', 'health'], 'premium', ['yoga studio logo', 'lotus', 'wellness'], { brand: 'Still Water Yoga', sub: 'Breathe, move, rest', labels: { n: '7' } }, { preset: SQ }),
  l6(LA, 'petal-tea', 'l6Petals', 'butter', 'young', 'Petal Bloom Tea Shop Logo Animation', ['food', 'nature'], 'professional', ['tea shop logo', 'cafe logo', 'flower mark'], { brand: 'Hollow Leaf Tea', sub: 'Loose leaf, slow cups' }, { mv: 'swing' }),
  // facet gem
  l6(LA, 'facet-jewels', 'l6Facet', 'plum', 'marcellus', 'Faceted Gem Jewellery Logo Animation', ['fashion', 'elegant'], 'premium', ['gem logo', 'jewellery brand', 'diamond'], { brand: 'Lumen Atelier', sub: 'Lab-grown stones' }),
  l6(LA, 'facet-wealth', 'l6Facet', 'ink', 'newsreader', 'Faceted Gem Wealth Advisor Logo Animation', ['finance', 'business'], 'professional', ['finance logo', 'wealth management', 'gem mark'], { brand: 'Keystone Wealth', sub: 'Long-term planning' }, { preset: SQ }),
  l6(LA, 'facet-studio', 'l6Facet', 'chrome', 'syne', 'Faceted Gem Creative Studio Logo Animation', ['business', 'bold'], 'premium', ['creative studio logo', 'gem mark', 'agency'], { brand: 'Prism Works', sub: 'Brand and motion design' }, { mv: 'glitch' }),
  l6(LA, 'facet-events', 'l6Facet', 'wine', 'limelight', 'Faceted Gem Event Venue Logo Animation', ['celebration', 'elegant'], 'premium', ['event venue logo', 'gala', 'gem mark'], { brand: 'Harbourlight Hall', sub: 'Events since 1924' }, { mv: 'luxe' }),
  l6(LA, 'facet-crystal-shop', 'l6Facet', 'frost', 'bellefair', 'Faceted Gem Glassware Logo Animation', ['lifestyle', 'minimal'], 'professional', ['glassware logo', 'home goods', 'gem mark'], { brand: 'Clearwater Glass', sub: 'Hand-blown glassware' }, { preset: SQ, mv: 'dreamy' }),
  // stacked wordmark
  l6(LA, 'stack-agency', 'l6Stack', 'swiss', 'tight', 'Stacked Wordmark Agency Logo Animation', ['marketing', 'bold'], 'professional', ['agency logo', 'wordmark', 'typography logo'], { brand: 'Studio Parallel Lab', sub: 'Brand · Web · Motion' }),
  l6(LA, 'stack-fashion', 'l6Stack', 'white', 'italiana', 'Stacked Wordmark Fashion Label Logo Animation', ['fashion', 'minimal'], 'premium', ['fashion label logo', 'wordmark', 'clothing brand'], { brand: 'Linea Studio', sub: 'Made in small runs' }, { mv: 'luxe' }),
  l6(LA, 'stack-gym', 'l6Stack', 'acid', 'shoulders', 'Stacked Wordmark Gym Logo Animation', ['fitness', 'bold'], 'modern', ['gym logo', 'fitness brand', 'wordmark'], { brand: 'Ironside Strength Club', sub: 'Lift heavy, rest well' }, { preset: SQ, mv: 'energetic' }),
  l6(LA, 'stack-magazine', 'l6Stack', 'stone', 'caslon', 'Stacked Wordmark Magazine Logo Animation', ['news', 'elegant'], 'professional', ['magazine logo', 'publication', 'wordmark'], { brand: 'Field Notes Quarterly', sub: 'Travel writing' }),
  l6(LA, 'stack-records', 'l6Stack', 'neon', 'smooch', 'Stacked Wordmark Record Label Logo Animation', ['music', 'bold'], 'modern', ['record label logo', 'music brand', 'wordmark'], { brand: 'Night Signal Records', sub: 'Independent since 2019' }, { preset: SQ, mv: 'glitch' }),
  // wave
  l6(LA, 'wave-podcast', 'l6Wave', 'ink', 'unbounded', 'Equaliser Wave Podcast Logo Animation', ['music', 'business'], 'professional', ['podcast logo', 'audio brand', 'sound wave'], { brand: 'The Long Lunch', sub: 'A podcast about small brands' }),
  l6(LA, 'wave-radio', 'l6Wave', 'tangerine', 'antonio', 'Equaliser Wave Radio Station Logo Animation', ['music', 'news'], 'professional', ['radio logo', 'station ident', 'sound wave'], { brand: 'Riverton FM', sub: 'Local voices, all day' }, { preset: SQ }),
  l6(LA, 'wave-studio', 'l6Wave', 'graphite', 'michroma', 'Equaliser Wave Recording Studio Logo Animation', ['music', 'technology'], 'professional', ['recording studio logo', 'audio', 'sound wave'], { brand: 'Low Tide Studio', sub: 'Recording and mixing' }, { mv: 'flip' }),
  l6(LA, 'wave-dj', 'l6Wave', 'berry', 'syne', 'Equaliser Wave DJ Logo Animation', ['music', 'celebration'], 'modern', ['dj logo', 'event dj', 'sound wave'], { brand: 'DJ Soft Focus', sub: 'House, disco, sunsets' }, { preset: SQ, mv: 'party' }),
  l6(LA, 'wave-meditation', 'l6Wave', 'pastel', 'rounded', 'Equaliser Wave Meditation App Logo Animation', ['health', 'technology'], 'professional', ['meditation app logo', 'calm audio', 'sound wave'], { brand: 'Stillwater', sub: 'Guided pauses' }, { mv: 'calm' }),
  // pixel
  l6(LA, 'pixel-gaming', 'l6Pixel', 'neon', 'pixel', 'Pixel Initial Gaming Channel Logo Animation', ['gaming', 'bold'], 'modern', ['gaming logo', 'pixel art', 'streamer logo', 'retro game'], { brand: 'Pixel Path', sub: 'Cosy games, every Friday' }),
  l6(LA, 'pixel-dev', 'l6Pixel', 'graphite', 'pixel', 'Pixel Initial Dev Studio Logo Animation', ['technology', 'retro'], 'professional', ['developer logo', 'pixel', 'tech studio'], { brand: 'Byte Bench', sub: 'Honest tech reviews' }, { preset: SQ }),
  l6(LA, 'pixel-arcade', 'l6Pixel', 'berry', 'pixel', 'Pixel Initial Arcade Bar Logo Animation', ['gaming', 'food'], 'modern', ['arcade logo', 'retro bar', 'pixel'], { brand: 'Quest Arcade', sub: 'Retro games and snacks' }, { mv: 'party' }),
  l6(LA, 'pixel-kids-code', 'l6Pixel', 'sky', 'pixel', 'Pixel Initial Kids Coding Club Logo Animation', ['education', 'kids'], 'professional', ['coding club logo', 'kids tech', 'pixel'], { brand: 'Code Sprouts', sub: 'Coding club for ages 8–12' }, { preset: SQ, mv: 'flip' }),
  l6(LA, 'pixel-app', 'l6Pixel', 'acid', 'michroma', 'Pixel Initial App Logo Animation', ['technology', 'bold'], 'modern', ['app logo', 'startup', 'pixel mark'], { brand: 'Zap Notes', sub: 'Notes at the speed of thought' }, { mv: 'energetic' }),
  // badge
  l6(LA, 'badge-coffee', 'l6Badge', 'mocha', 'rye', 'Retro Ribbon Badge Coffee Roaster Logo Animation', ['food', 'retro'], 'premium', ['coffee logo', 'badge logo', 'vintage emblem', 'roastery'], { brand: 'Ember Roasters', sub: 'Roasted in small batches', date: 'Est. 2016|Riverton' }),
  l6(LA, 'badge-barber', 'l6Badge', 'navy', 'patua', 'Retro Ribbon Badge Barber Logo Animation', ['fashion', 'retro'], 'premium', ['barber logo', 'badge logo', 'vintage emblem'], { brand: 'Sharp & Co', sub: 'Cuts and shaves', date: 'Since 1998|Old Town' }, { preset: SQ }),
  l6(LA, 'badge-brewery', 'l6Badge', 'olive', 'rye', 'Retro Ribbon Badge Brewery Logo Animation', ['food', 'retro'], 'premium', ['brewery logo', 'badge logo', 'craft drinks', 'vintage emblem'], { brand: 'Old Mill Soda', sub: 'Small-batch sodas', date: 'Est. 1985|Bayport' }, { mv: 'swing' }),
  l6(LA, 'badge-camp', 'l6Badge', 'forest', 'lobster', 'Retro Ribbon Badge Summer Camp Logo Animation', ['kids', 'nature'], 'premium', ['camp logo', 'outdoor badge', 'vintage emblem'], { brand: 'Camp Pinecrest', sub: 'Summer camp', date: 'Est. 1965|Lake Ardine' }, { preset: SQ }),
  l6(LA, 'badge-bakery', 'l6Badge', 'butter', 'young', 'Retro Ribbon Badge Bakery Logo Animation', ['food', 'retro'], 'professional', ['bakery logo', 'badge logo', 'vintage emblem'], { brand: 'Rise & Crumb', sub: 'Sourdough daily', date: 'Est. 2017|Elm Street' }, { mv: 'dreamy' }),
  // leaf
  l6(LA, 'leaf-farm', 'l6Leaf', 'linen', 'young', 'Twin Leaf Farm Logo Animation', ['nature', 'food'], 'professional', ['farm logo', 'organic', 'leaf mark'], { brand: 'Hollow Farm', sub: 'Organic since 1991' }),
  l6(LA, 'leaf-clinic', 'l6Leaf', 'mint', 'funnel', 'Twin Leaf Health Clinic Logo Animation', ['health', 'business'], 'professional', ['clinic logo', 'healthcare', 'leaf mark'], { brand: 'Brightside Clinic', sub: 'Family health care' }, { preset: SQ }),
  l6(LA, 'leaf-charity', 'l6Leaf', 'forest', 'fraunces', 'Twin Leaf Charity Logo Animation', ['nonprofit', 'nature'], 'professional', ['charity logo', 'tree planting', 'leaf mark'], { brand: 'Greenroots', sub: 'Planting a greener county' }, { mv: 'party' }),
  l6(LA, 'leaf-cafe', 'l6Leaf', 'sage', 'gilda', 'Twin Leaf Vegan Cafe Logo Animation', ['food', 'nature'], 'premium', ['vegan cafe logo', 'plant based', 'leaf mark'], { brand: 'Sprout Kitchen', sub: 'Plants, mostly' }, { preset: SQ, mv: 'dreamy' }),
  l6(LA, 'leaf-skincare', 'l6Leaf', 'peach', 'bellefair', 'Twin Leaf Natural Skincare Logo Animation', ['beauty', 'nature'], 'premium', ['natural skincare logo', 'botanical', 'leaf mark'], { brand: 'Dew Drop', sub: 'Botanical skincare' }, { mv: 'luxe' }),
  // duo (2 pages)
  l6(LA, 'duo-startup', 'l6Duo', 'white', 'tight', 'Symbol To Lockup Startup Logo Animation', ['technology', 'business'], 'professional', ['startup logo', 'symbol reveal', 'two scenes', 'logo intro'], { brand: 'Quadrant', sub: 'Design systems studio' }),
  l6(LA, 'duo-fintech', 'l6Duo', 'ink', 'unbounded', 'Symbol To Lockup Fintech Logo Animation', ['finance', 'technology'], 'professional', ['fintech logo', 'symbol reveal', 'logo intro'], { brand: 'Tally', sub: 'Money, made calm', labels: { tr: 'iris' } }, { preset: SQ }),
  l6(LA, 'duo-school', 'l6Duo', 'sky', 'rounded', 'Symbol To Lockup School Logo Animation', ['education', 'kids'], 'professional', ['school logo', 'academy', 'symbol reveal'], { brand: 'Brightpath Academy', sub: 'Learn step by step', labels: { tr: 'split' } }, { mv: 'party' }),
  l6(LA, 'duo-agency', 'l6Duo', 'citrus', 'bricolage', 'Symbol To Lockup Agency Logo Animation', ['marketing', 'bold'], 'professional', ['agency logo', 'symbol reveal', 'two scenes'], { brand: 'Loudline Media', sub: 'Campaigns people remember', labels: { tr: 'blinds' } }, { preset: SQ }),
  l6(LA, 'duo-realty', 'l6Duo', 'linen', 'aleo', 'Symbol To Lockup Realty Logo Animation', ['real-estate', 'business'], 'professional', ['real estate logo', 'realtor', 'symbol reveal'], { brand: 'Keystone Homes', sub: 'Homes built to last', labels: { tr: 'wipe-down' } }, { mv: 'flip' }),
  // bracket
  l6(LA, 'bracket-film', 'l6Bracket', 'noir', 'schibsted', 'Bracket Reveal Film Studio Logo Animation', ['music', 'business'], 'premium', ['film studio logo', 'production company', 'bracket frame'], { brand: 'Redline Films', sub: 'Stories in motion' }),
  l6(LA, 'bracket-dev', 'l6Bracket', 'graphite', 'michroma', 'Bracket Reveal Software Logo Animation', ['technology', 'business'], 'professional', ['software logo', 'dev tools', 'bracket frame'], { brand: 'commit_daily', sub: 'Learn to code, one lesson a day' }, { preset: SQ, mv: 'glitch' }),
  l6(LA, 'bracket-photo', 'l6Bracket', 'white', 'iserif', 'Bracket Reveal Photography Logo Animation', ['lifestyle', 'minimal'], 'premium', ['photography logo', 'photographer', 'viewfinder'], { brand: 'Northlight Photo', sub: 'Portraits and places' }, { mv: 'luxe' }),
  l6(LA, 'bracket-news', 'l6Bracket', 'ink', 'newsreader', 'Bracket Reveal News Channel Logo Animation', ['news', 'business'], 'professional', ['news logo', 'channel ident', 'bracket frame'], { brand: 'The Week Brief', sub: 'Local stories in ten minutes' }, { preset: SQ, mv: 'wordplay' }),
  l6(LA, 'bracket-architect', 'l6Bracket', 'stone', 'tight', 'Bracket Reveal Design Office Logo Animation', ['real-estate', 'minimal'], 'professional', ['design office logo', 'architecture', 'bracket frame'], { brand: 'Form/Work', sub: 'Architecture office' }),
];
