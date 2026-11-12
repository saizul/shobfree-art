/** W4-G bold & vibrant set on the w4g-bold layouts. English, original copy, fictional names. */
import type { Entry } from '../catalog.ts';
import { gg } from './w4g-def.ts';

const ig = gg('instagram-post'), fb = gg('facebook-post'), st = gg('story'), pin = gg('pinterest-pin'), li = gg('linkedin-post'), xp = gg('x-post'), qu = gg('quote');

export const W4G_BOLD: Entry[] = [
  /* g4Stripes */
  fb('fb4g-stripes-flash', 'g4Stripes', 'crimson', 'anton-roboto', 'Flash sale post (diagonal stripes)', ['topic:ecommerce', 'flash sale', 'discount', 'weekend sale', 'shop now'], {
    kicker: 'This weekend only', head: 'Flash sale on everything', sub: 'Shoes, bags and basics. Free returns for 30 days.', cta: 'Shop at lumen.example', brand: 'Lumen Store', handle: '@lumenstore.example', labels: { badge: '40% off' },
  }),
  ig('ig4g-stripes-hiit', 'g4Stripes', 'lime', 'bebas-inter', 'New fitness class announcement', ['topic:fitness', 'hiit', 'new class', 'gym', 'workout'], {
    kicker: 'Starts Monday', head: 'HIIT at sunrise', sub: '30 minutes, no equipment, all levels. 6:30 AM in the park.', cta: 'Book a spot', brand: 'Ironside Gym', handle: '@ironside.example', labels: { badge: 'New' },
  }, 'ig-portrait'),
  st('st4g-stripes-lineup', 'g4Stripes', 'dusk', 'anton-roboto', 'Festival lineup announcement story', ['topic:music', 'festival', 'lineup', 'tickets', 'summer'], {
    kicker: 'Saltmarsh Festival', head: 'Lineup drops Friday', sub: 'Three stages, two nights, forty acts. Early-bird tickets go first.', cta: 'Get reminded', brand: 'Saltmarsh Festival', handle: '@saltmarsh.example', labels: { badge: 'Fri 9 AM' },
  }, 'story'),
  pin('pin4g-stripes-camp', 'g4Stripes', 'sunshine', 'fredoka-nunito', 'Kids summer camp sign-up pin', ['topic:kids', 'summer camp', 'sign up', 'activities', 'school holidays'], {
    kicker: 'Sign-ups open', head: 'Summer camp is back', sub: 'Art, swimming, science and a talent show. Weekly or daily places.', cta: 'Reserve a place', brand: 'Maple Grove Camps', handle: 'maplegrove.example', labels: { badge: 'Ages 6–12' },
  }),
  li('li4g-stripes-webinar', 'g4Stripes', 'royal', 'montserrat-opensans', 'Live webinar announcement', ['topic:marketing', 'webinar', 'live event', 'online event', 'registration'], {
    kicker: 'Free webinar · Thu 4 PM', head: 'Email that people open', sub: 'Subject lines, timing and the one metric that matters. 45 minutes plus Q&A.', cta: 'Register free', brand: 'Clearpath', handle: 'clearpath.example', labels: { badge: 'Live' },
  }),
  xp('xp4g-stripes-update', 'g4Stripes', 'sunshine', 'anton-roboto', 'Breaking local update (16:9)', ['topic:news', 'breaking news', 'local update', 'traffic', 'city'], {
    kicker: 'City update · 11:05 AM', head: 'North Bridge reopens today', sub: 'Both lanes open from noon after six weeks of repairs. Buses return to normal routes Monday.', brand: 'Harbor Herald', handle: '@harborherald.example', labels: { badge: 'Update' },
  }),

  /* g4Stamp */
  ig('ig4g-stamp-half', 'g4Stamp', 'sunshine', 'anton-roboto', 'Half price sale post (stamp)', ['topic:ecommerce', 'sale', 'half price', 'discount', 'promo'], {
    kicker: 'End of season', head: 'Half price, all week', sub: 'Last chance on summer stock. While sizes last.', cta: 'Shop the sale', brand: 'Lumen Store', handle: '@lumenstore.example', labels: { badge: '50%|off' },
  }),
  fb('fb4g-stamp-tacos', 'g4Stamp', 'coral', 'bebas-inter', 'Two-for-one tacos promo', ['topic:food', 'taco tuesday', 'restaurant deal', 'two for one', 'street food'], {
    kicker: 'Every Tuesday', head: 'Taco Tuesday is on', sub: 'Buy one, get one on all street tacos from 5 to 9 PM.', cta: 'Order at elfuego.example', brand: 'El Fuego Cantina', handle: '@elfuego.example', labels: { badge: '2 for 1|tacos', hf: 'luckiest-guy' },
  }, 'fb-portrait'),
  st('st4g-stamp-launch', 'g4Stamp', 'candy', 'poppins-dmsans', 'Beauty product launch story', ['topic:beauty', 'product launch', 'new lipstick', 'makeup', 'new arrival'], {
    kicker: 'Just landed', head: 'Velvet lip, twelve shades', sub: 'Weightless matte that lasts through coffee. Vegan and fragrance free.', cta: 'Find your shade', brand: 'Velour Lab', handle: '@velourlab.example', labels: { badge: 'New|launch' },
  }, 'story'),
  pin('pin4g-stamp-fees', 'g4Stamp', 'mint', 'montserrat-opensans', 'No-fee bank account pin', ['topic:finance', 'bank account', 'no fees', 'banking app', 'money'], {
    kicker: 'Brightpath account', head: 'No monthly fees. Ever.', sub: 'Free transfers, instant spending alerts and a savings pot that rounds up.', cta: 'Open in 5 minutes', brand: 'Brightpath', handle: 'brightpath.example', labels: { badge: '£0|monthly fee' },
  }),
  xp('xp4g-stamp-xp', 'g4Stamp', 'lime', 'grotesk-plex', 'Double XP weekend (16:9)', ['topic:gaming', 'double xp', 'weekend event', 'online game', 'gamers'], {
    kicker: 'Fri 6 PM – Mon 6 AM', head: 'Double XP weekend', sub: 'Every match, every mode. Squad up and level faster.', brand: 'Skyforge', handle: '@skyforge.example', labels: { badge: '2×|XP' },
  }),
  li('li4g-stamp-rated', 'g4Stamp', 'ocean', 'jakarta-jakarta', 'Top rated company announcement', ['topic:business', 'award', 'customer rating', 'achievement', 'thank you'], {
    kicker: 'Thank you, customers', head: 'Rated #1 for support, two years running', sub: 'Based on 4,800 independent reviews. Credit goes to our 14-person support team.', brand: 'Tally Notes', handle: 'tallynotes.example', labels: { badge: '#1|rated' },
  }),

  /* g4Burst */
  ig('ig4g-burst-twist', 'g4Burst', 'sunshine', 'bebas-inter', 'Funny plot twist post (comic burst)', ['topic:humor', 'plot twist', 'comic', 'relatable', 'funny post'], {
    kicker: 'Plot twist', head: 'Leftovers!', sub: 'You opened the fridge expecting nothing and found last night’s pizza.', note: 'Best day of the week, officially.', handle: '@deskweather.example', labels: { hf: 'bangers' },
  }),
  fb('fb4g-burst-party', 'g4Burst', 'candy', 'baloo-fredoka', 'Kids birthday party post (comic)', ['topic:kids', 'topic:celebration', 'kids party', 'birthday', 'invite'], {
    kicker: 'You are invited', head: 'Party time!', sub: 'Leo is turning 7! Bouncy castle, pizza and a superhero cape for everyone.', note: 'Sat 14 Dec · 2–5 PM · 12 Oak Lane', cta: 'RSVP to Mia', labels: { hf: 'luckiest-guy' },
  }),
  xp('xp4g-burst-levelup', 'g4Burst', 'lavender', 'grotesk-plex', 'Level up gaming post (16:9)', ['topic:gaming', 'level up', 'milestone', 'streamer', 'followers'], {
    kicker: 'Channel milestone', head: 'Level up!', sub: 'We just hit 10,000 followers. Celebration stream tonight at 8.', cta: 'Join the stream', brand: 'NovaPlays', handle: '@novaplays.example', labels: { hf: 'bangers' },
  }),
  st('st4g-burst-oops', 'g4Burst', 'sky', 'fredoka-nunito', 'Oops! funny apology story', ['topic:humor', 'oops', 'apology', 'shop update', 'relatable'], {
    kicker: 'Small announcement', head: 'Oops!', sub: 'Yesterday’s newsletter said 70% off. It is 20%. Our designer has been given a coffee and a stern look.', cta: 'Real deals inside', brand: 'Lumen Store', handle: '@lumenstore.example', labels: { hf: 'luckiest-guy' },
  }, 'story'),
  pin('pin4g-burst-fact', 'g4Burst', 'mint', 'baloo-fredoka', 'Fun fact for kids pin', ['topic:education', 'topic:science', 'fun fact', 'kids learning', 'animals'], {
    kicker: 'Fun fact', head: 'Wow!', sub: 'An octopus has three hearts and blue blood.', note: 'Two hearts pump blood to the gills, one to the rest of the body.', cta: 'More facts for curious kids', brand: 'Curious Lab', handle: 'curiouslab.example', labels: { hf: 'luckiest-guy' },
  }),
  ig('ig4g-burst-didit', 'g4Burst', 'coral', 'anton-roboto', 'We did it celebration post', ['topic:celebration', 'milestone', 'goal reached', 'thank you', 'community'], {
    kicker: 'Goal reached', head: 'We did it!', sub: '1,000 trees planted by 300 volunteers in one weekend.', note: 'Thank you, Riverton.', brand: 'Green Corner', handle: '@greencorner.example', labels: { hf: 'bangers' },
  }, 'ig-portrait'),

  /* g4Blocks */
  ig('ig4g-blocks-growth', 'g4Blocks', 'lavender', 'montserrat-opensans', 'Marketing results colour-block post', ['topic:marketing', 'case study', 'results', 'social media growth', 'agency'], {
    kicker: 'Client result', head: 'Three months, one plan', sub: 'Consistent posting and a clear voice for a small candle shop.', stats: [{ v: '+212%', l: 'reach in 90 days' }], cta: 'See the case study', brand: 'Grow Kit Agency', icon: 'lucide:trending-up', labels: { photo: 'workspace' },
  }),
  fb('fb4g-blocks-listing', 'g4Blocks', 'terracotta', 'dmserif-dmsans', 'Real estate listing colour-block post', ['topic:real-estate', 'new listing', 'house for sale', 'open house', 'realtor'], {
    kicker: 'Just listed', head: 'Garden house on Birch Street', sub: '3 bed · 2 bath · south-facing garden.', price: '$685,000', note: 'Open house Sun 1–4 PM', cta: 'keystone.example', brand: 'Keystone Realty', icon: 'lucide:house', labels: { photo: 'homes' },
  }),
  li('li4g-blocks-launch', 'g4Blocks', 'midnight', 'grotesk-plex', 'Tech product launch colour-block post', ['topic:technology', 'product launch', 'startup', 'saas', 'announcement'], {
    kicker: 'Now available', head: 'Tally Notes 5', sub: 'Offline mode, shared folders and search in under 100 ms.', stats: [{ v: '5.0', l: 'our biggest release yet' }], cta: 'tallynotes.example', brand: 'Tally Notes', icon: 'lucide:rocket', labels: { photo: 'tech' },
  }),
  pin('pin4g-blocks-denim', 'g4Blocks', 'sky', 'bebas-inter', 'Fashion new arrivals colour-block pin', ['topic:fashion', 'denim', 'new arrivals', 'style guide', 'outfit'], {
    kicker: 'New arrivals', head: 'Denim, done four ways', sub: 'Wide leg, straight, barrel and the jacket that goes with all of them.', price: 'from $79', note: 'In store and online', cta: 'atelierjuno.example', brand: 'Atelier Juno', icon: 'lucide:shirt', labels: { photo: 'fashion', upper: '1' },
  }),
  st('st4g-blocks-gym', 'g4Blocks', 'lime', 'anton-roboto', 'Gym membership offer story', ['topic:fitness', 'gym membership', 'offer', 'new members', 'training'], {
    kicker: 'New member offer', head: 'First month on us', sub: 'Classes, open gym and a free session with a coach.', stats: [{ v: '$0', l: 'joining fee this month' }], cta: 'Join at ironside.example', brand: 'Ironside Gym', icon: 'lucide:dumbbell', labels: { photo: 'fitness', upper: '1' },
  }, 'story'),
  xp('xp4g-blocks-report', 'g4Blocks', 'coral', 'montserrat-opensans', 'Annual report headline (16:9)', ['topic:business', 'annual report', 'growth', 'results', 'company'], {
    kicker: 'Annual report · sample data', head: 'A year of steady growth', sub: 'Revenue, team and customers all up. Full report inside.', stats: [{ v: '+38%', l: 'revenue year on year' }], cta: 'Read the report', brand: 'Northline', icon: 'lucide:chart-column-increasing', labels: { photo: 'city' },
  }),

  /* g4Marquee */
  ig('ig4g-marquee-drop', 'g4Marquee', 'mono', 'anton-roboto', 'New drop announcement (ticker)', ['topic:ecommerce', 'new drop', 'streetwear', 'launch', 'limited edition'], {
    head: 'The winter drop lands Friday 10 AM', sub: 'Twelve pieces, small runs, no restocks.', brand: 'Northloop', handle: '@northloop.example', labels: { word: 'New drop' },
  }),
  fb('fb4g-marquee-live', 'g4Marquee', 'dusk', 'bebas-inter', 'Live music tonight post (ticker)', ['topic:music', 'live music', 'gig', 'bar', 'tonight'], {
    head: 'The Night Ferries, live at the Anchor', sub: 'Doors 8 PM · free entry before 9 · late bar.', brand: 'The Anchor', handle: '@theanchor.example', labels: { word: 'Live tonight' },
  }),
  st('st4g-marquee-party', 'g4Marquee', 'candy', 'anton-roboto', 'Party night story (ticker bands)', ['topic:celebration', 'party', 'night out', 'dance', 'weekend'], {
    head: 'Saturday we dance till late', sub: 'Disco, pop and two hours of requests. Dress code: glitter.', brand: 'Club Comet', handle: '@clubcomet.example', labels: { word: 'Party' },
  }, 'story'),
  xp('xp4g-marquee-results', 'g4Marquee', 'slate', 'oswald-sourcesans', 'Election night live coverage (16:9)', ['topic:politics', 'topic:news', 'election night', 'live coverage', 'results'], {
    head: 'Election night: live results from 8 PM', sub: 'Every county, every seat, explained without the shouting.', brand: 'Harbor Herald', handle: '@harborherald.example', labels: { word: 'Live results' },
  }),
  li('li4g-marquee-hiring', 'g4Marquee', 'sky', 'montserrat-opensans', 'We are hiring post (ticker)', ['topic:business', 'hiring', 'jobs', 'careers', 'recruitment'], {
    head: 'Designers, engineers and one great office manager', sub: 'Remote-friendly, four-day summer weeks, real lunch breaks.', brand: 'Northline', handle: 'northline.example/jobs', labels: { word: 'We are hiring' },
  }),
  pin('pin4g-marquee-taco', 'g4Marquee', 'sunshine', 'anton-roboto', 'Taco night pin (ticker bands)', ['topic:food', 'taco night', 'recipe', 'family dinner', 'mexican food'], {
    head: 'Build-your-own taco night', sub: 'Six fillings, three salsas and a lime crema everyone fights over.', brand: 'Sunday Pantry', handle: 'sundaypantry.example', labels: { word: 'Tacos' },
  }),

  /* g4Arrow */
  ig('ig4g-arrow-audience', 'g4Arrow', 'coral', 'montserrat-opensans', 'Grow your audience in 3 steps', ['topic:marketing', 'social media tips', 'growth', 'content strategy', 'steps'], {
    kicker: 'Marketing 101', head: 'Grow in three moves', items: ['Pick a lane|Three topics you can post about forever', 'Show up|Same days, same times, for 90 days', 'Talk back|Reply to every comment in the first hour'], brand: 'Grow Kit Agency', handle: '@growkit.example',
  }),
  li('li4g-arrow-onboarding', 'g4Arrow', 'sky', 'jakarta-jakarta', 'Customer onboarding steps post', ['topic:business', 'onboarding', 'customer success', 'process', 'how it works'], {
    kicker: 'How it works', head: 'Live in a week', items: ['Kick-off call|30 minutes to map your workflow', 'Import|We move your data for you', 'Train|One session for the whole team'], cta: 'Book a demo at tallynotes.example', brand: 'Tally Notes', handle: 'tallynotes.example',
  }),
  st('st4g-arrow-order', 'g4Arrow', 'crimson', 'anton-roboto', 'How to order story', ['topic:ecommerce', 'how to order', 'online shop', 'custom order', 'steps'], {
    kicker: 'Custom cakes', head: 'How to order', items: ['Choose|Pick a size and flavour online', 'Design|Send us your theme or photo', 'Collect|Pick up fresh on the day'], cta: 'Order 3 days ahead', brand: 'Crumb & Co.', handle: '@crumbandco.example',
  }, 'story'),
  fb('fb4g-arrow-donate', 'g4Arrow', 'forest', 'montserrat-opensans', 'How to donate steps post', ['topic:nonprofit', 'how to donate', 'charity', 'winter appeal', 'giving'], {
    kicker: 'Winter coat drive', head: 'Give warmth in three steps', items: ['Gather|Clean coats in any size', 'Drop off|Library or town hall, 9–5', 'Done|We deliver to shelters weekly'], brand: 'Open Door Network', handle: 'opendoor.example',
  }),
  xp('xp4g-arrow-setup', 'g4Arrow', 'midnight', 'grotesk-plex', 'App setup steps (16:9)', ['topic:technology', 'app setup', 'tutorial', 'getting started', 'smart home'], {
    kicker: 'Getting started', head: 'Set up in three minutes', items: ['Plug in|Connect the hub to power', 'Pair|Scan the code in the app', 'Relax|Lights follow your routine'], brand: 'Glow Home', handle: '@glowhome.example',
  }),
  pin('pin4g-arrow-posture', 'g4Arrow', 'ocean', 'poppins-dmsans', 'Better posture steps pin', ['topic:health', 'posture', 'desk exercises', 'back pain', 'wellness'], {
    kicker: 'Desk health', head: 'Three fixes for desk posture', items: ['Screen up|Top of screen at eye level', 'Feet flat|Knees level with hips', 'Move hourly|Stand and stretch for 2 minutes'], brand: 'Harbour Health Clinic', handle: 'harbourhealth.example',
  }),

  /* g4Stickers */
  ig('ig4g-stickers-weekend', 'g4Stickers', 'sunshine', 'fredoka-nunito', 'Weekend plans sticker post', ['topic:lifestyle', 'weekend plans', 'fun', 'stickers', 'friday'], {
    kicker: 'Friday mood', head: 'Weekend loading', items: ['Brunch', 'Long walk', 'Nap', 'New book'], brand: 'Homeward', handle: '@homeward.example', labels: { hf: 'titan-one' },
  }),
  fb('fb4g-stickers-school', 'g4Stickers', 'sky', 'baloo-fredoka', 'Back to school sticker post', ['topic:kids', 'topic:education', 'back to school', 'school supplies', 'first day'], {
    kicker: 'First day: 3 Sept', head: 'Back to school!', items: ['Pencils', 'Lunchbox', 'New shoes', 'Big smile'], brand: 'Maple Grove Primary', handle: 'maplegrove.example', labels: { hf: 'chewy' },
  }),
  st('st4g-stickers-todo', 'g4Stickers', 'candy', 'fredoka-nunito', 'Funny to-do list story (stickers)', ['topic:humor', 'to do list', 'relatable', 'procrastination', 'funny'], {
    kicker: 'Today’s plan', head: 'Things I said I would do', sub: 'Status: thinking about it.', items: ['Gym', 'Laundry', 'Reply to mum', 'Sleep early'], handle: '@deskweather.example', labels: { hf: 'luckiest-guy' },
  }, 'story'),
  pin('pin4g-stickers-pack', 'g4Stickers', 'mint', 'fredoka-nunito', 'Packing checklist pin (stickers)', ['topic:travel', 'packing list', 'travel tips', 'carry on', 'checklist'], {
    kicker: 'Carry-on only', head: 'Pack light, travel happy', sub: 'Our five non-negotiables for a week away with one bag.', items: ['Passport', 'Charger', 'Scarf', 'Snacks'], brand: 'Wayfarer Trips', handle: 'wayfarer.example', labels: { hf: 'titan-one' },
  }),
  xp('xp4g-stickers-gamenight', 'g4Stickers', 'lavender', 'baloo-fredoka', 'Board game night (16:9)', ['topic:gaming', 'board games', 'game night', 'friends', 'cafe'], {
    kicker: 'Every Thursday', head: 'Game night at Meeple Café', items: ['200 games', 'Snacks', 'Teams of 4', 'Prizes'], brand: 'Meeple Café', handle: '@meeplecafe.example', labels: { hf: 'chewy' },
  }),
  li('li4g-stickers-values', 'g4Stickers', 'coral', 'montserrat-opensans', 'Company values sticker post', ['topic:marketing', 'topic:business', 'company values', 'culture', 'team'], {
    kicker: 'What we believe', head: 'Our four values', items: ['Be kind', 'Ship it', 'Ask why', 'Own it'], brand: 'Grow Kit Agency', handle: 'growkit.example', labels: { hf: 'archivo-black' },
  }),

  /* g4Pixel */
  ig('ig4g-pixel-heart', 'g4Pixel', 'midnight', 'grotesk-plex', 'Retro gaming extra life post (pixel heart)', ['topic:gaming', 'pixel art', '8-bit', 'retro games', 'arcade'], {
    kicker: 'Save point', head: 'Extra life unlocked', sub: 'Thanks for 5,000 follows. Weekly retro streams every Sunday.', brand: 'Pixel Harbor', handle: '@pixelharbor.example', labels: { pix: 'heart' },
  }),
  xp('xp4g-pixel-signups', 'g4Pixel', 'lime', 'grotesk-plex', 'Tournament sign-ups (pixel, 16:9)', ['topic:gaming', 'tournament', 'sign up', 'esports', 'community'], {
    kicker: 'Sign-ups open', head: 'Press start for the winter cup', sub: '64 players, single elimination, prizes for the top 8.', cta: 'Sign up free', brand: 'Pixel Harbor League', handle: '@pixelharbor.example', labels: { pix: 'pad' },
  }),
  st('st4g-pixel-coins', 'g4Pixel', 'royal', 'grotesk-plex', 'In-game coin bonus story', ['topic:gaming', 'bonus', 'coins', 'mobile game', 'reward'], {
    kicker: 'Daily reward', head: '500 coins waiting', sub: 'Log in before midnight to claim your streak bonus.', cta: 'Claim now', brand: 'Skyforge', handle: '@skyforge.example', labels: { pix: 'coin' },
  }, 'story'),
  fb('fb4g-pixel-coding', 'g4Pixel', 'sky', 'fredoka-nunito', 'Kids coding club post (pixel star)', ['topic:kids', 'topic:technology', 'coding club', 'stem', 'after school'], {
    kicker: 'After-school club', head: 'Make your own game', sub: 'Ages 8–12 learn to code a real arcade game in six weeks. Laptops provided.', cta: 'Sign up at maplegrove.example', brand: 'Maple Grove Primary', handle: 'maplegrove.example', labels: { pix: 'star' },
  }),
  pin('pin4g-pixel-arcade', 'g4Pixel', 'dusk', 'grotesk-plex', 'Retro arcade night pin', ['topic:retro', 'topic:gaming', 'arcade', 'retro night', 'bar'], {
    kicker: 'Fridays · 18+', head: 'Retro arcade night', sub: 'Forty classic cabinets on free play, synth DJ and high-score prizes.', cta: 'Book a lane', brand: 'Bitbar', handle: 'bitbar.example', labels: { pix: 'bolt' },
  }),
  li('li4g-pixel-gamedev', 'g4Pixel', 'slate', 'grotesk-plex', 'Game developer hiring post', ['topic:gaming', 'topic:business', 'hiring', 'game developer', 'jobs'], {
    kicker: 'Now hiring', head: 'Player two has entered', sub: 'We are hiring a gameplay engineer to build co-op worlds. Remote in Europe.', cta: 'Apply at skyforge.example/jobs', brand: 'Skyforge', handle: 'skyforge.example', labels: { pix: 'pad' },
  }),

  /* g4Score */
  fb('fb4g-score-rovers', 'g4Score', 'forest', 'bebas-inter', 'Football full-time score post', ['topic:fitness', 'football', 'match result', 'sports club', 'full time'], {
    kicker: 'Full time', head: 'Derby day win', sub: 'Goals from Ade (2) and Kim. Next home game Saturday 3 PM.', items: ['Riverton Rovers|3', 'Lakeview United|1'], cta: 'Match report', brand: 'Riverton Rovers FC', handle: '@rovers.example', labels: { period: 'FULL TIME' },
  }),
  ig('ig4g-score-nova', 'g4Score', 'lime', 'grotesk-plex', 'Esports match result post', ['topic:gaming', 'esports', 'match result', 'team', 'victory'], {
    kicker: 'Grand final', head: 'Champions!', sub: 'What a series. Thank you for screaming with us all night.', items: ['Team Nova|3', 'Iron Owls|2'], brand: 'Team Nova', handle: '@teamnova.example', labels: { period: 'BEST OF 5' },
  }),
  st('st4g-score-hoops', 'g4Score', 'crimson', 'anton-roboto', 'Basketball game result story', ['topic:fitness', 'basketball', 'game day', 'school sports', 'result'], {
    kicker: 'Game day', head: 'Hornets win at home', sub: 'Season record now 9–2. Playoffs start next week.', items: ['Westfield Hornets|78', 'Port Ellery Seals|71'], cta: 'Highlights in bio', brand: 'Westfield High Athletics', handle: '@westfieldhornets.example', labels: { period: 'FINAL' },
  }, 'story'),
  xp('xp4g-score-cup', 'g4Score', 'midnight', 'oswald-sourcesans', 'Sports news final score (16:9)', ['topic:news', 'topic:fitness', 'sports news', 'cup final', 'score'], {
    kicker: 'County Cup final', head: 'Seals lift the cup', sub: 'Late winner in extra time sends 4,000 fans home happy.', items: ['Port Ellery|2', 'Northgate|1'], brand: 'Harbor Herald Sport', handle: '@harborherald.example', labels: { period: 'AFTER EXTRA TIME' },
  }),
  li('li4g-score-quiz', 'g4Score', 'sunshine', 'montserrat-opensans', 'Office quiz league result (fun)', ['topic:humor', 'topic:business', 'office quiz', 'team building', 'friendly rivalry'], {
    kicker: 'Office quiz league', head: 'Design beats Finance', sub: 'Finance have demanded a recount. The recount was also 14–11.', items: ['Design|14', 'Finance|11'], brand: 'Northline', handle: 'northline.example', labels: { period: 'ROUND 6' },
  }),
  pin('pin4g-score-junior', 'g4Score', 'sky', 'fredoka-nunito', 'Junior league match pin', ['topic:kids', 'topic:fitness', 'junior football', 'kids sports', 'weekend match'], {
    kicker: 'Under-9s league', head: 'Great game, Tigers!', sub: 'Everyone played, everyone passed, and the orange slices were excellent.', items: ['Tigers|4', 'Hawks|4'], brand: 'Riverton Juniors', handle: 'riverton-juniors.example', labels: { period: 'HALF TIME ORANGES' },
  }),

  /* g4Leaders */
  ig('ig4g-leaders-season', 'g4Leaders', 'royal', 'grotesk-plex', 'Gaming leaderboard post', ['topic:gaming', 'leaderboard', 'rankings', 'season', 'top players'], {
    kicker: 'Season 4 · week 6', head: 'Top of the ladder', items: ['NovaKai|2,480', 'BlueLynx|2,315', 'Pixelpip|2,190', 'Owlbear|2,055', 'Mintjam|1,980'], brand: 'Pixel Harbor League', handle: '@pixelharbor.example',
  }),
  fb('fb4g-leaders-steps', 'g4Leaders', 'lime', 'bebas-inter', 'Step challenge leaderboard', ['topic:fitness', 'step challenge', 'leaderboard', 'workplace wellness', 'walking'], {
    kicker: 'October step challenge', head: 'Who walked furthest?', items: ['Priya S.|412k', 'Tom H.|398k', 'Ana L.|377k', 'Ben K.|351k', 'Lea M.|340k'], cta: 'Final week starts Monday', brand: 'Pulse Coaching', handle: '@pulsecoach.example',
  }, 'fb-portrait'),
  li('li4g-leaders-regions', 'g4Leaders', 'sky', 'jakarta-jakarta', 'Sales team leaderboard (sample data)', ['topic:business', 'sales', 'leaderboard', 'team performance', 'quarter'], {
    kicker: 'Q3 · sample data', head: 'Regions by new accounts', items: ['North|186', 'Coast|171', 'Central|158', 'East|132', 'West|127'], brand: 'Northline', handle: 'northline.example',
  }),
  st('st4g-leaders-house', 'g4Leaders', 'candy', 'fredoka-nunito', 'School house points story', ['topic:education', 'topic:kids', 'house points', 'school', 'competition'], {
    kicker: 'House points', head: 'The race for the cup', items: ['Oak|1,240', 'Willow|1,195', 'Cedar|1,130', 'Birch|1,080'], cta: 'Final count Friday', brand: 'Maple Grove Primary', handle: '@maplegrove.example',
  }, 'story'),
  xp('xp4g-leaders-speed', 'g4Leaders', 'lime', 'grotesk-plex', 'Speedrun records (16:9)', ['topic:gaming', 'speedrun', 'world record', 'community', 'rankings'], {
    kicker: 'Community records', head: 'Fastest runs this month', items: ['Owlbear|41:07', 'Mintjam|41:52', 'BlueLynx|42:10', 'Pixelpip|43:28'], brand: 'Pixel Harbor', handle: '@pixelharbor.example',
  }),
  pin('pin4g-leaders-fundraise', 'g4Leaders', 'mint', 'montserrat-opensans', 'Charity fun run fundraising teams', ['topic:nonprofit', 'fun run', 'fundraising', 'teams', 'charity'], {
    kicker: 'Riverton fun run', head: 'Top fundraising teams', items: ['Harbour Nurses|$6,420', 'Bramble Books|$5,180', 'Ironside Gym|$4,900', 'Class 4B|$3,350', 'Café crew|$2,940'], cta: 'Every dollar counts', brand: 'Open Door Network', handle: 'opendoor.example',
  }),

  /* g4Poll */
  ig('ig4g-poll-pizza', 'g4Poll', 'sunshine', 'baloo-fredoka', 'Pizza or tacos poll post', ['topic:food', 'poll', 'this or that', 'engagement', 'friday dinner'], {
    kicker: 'Friday debate', head: 'Pizza or tacos?', items: ['Pizza|54', 'Tacos|46'], icons: ['lucide:pizza', 'lucide:sandwich'], cta: 'Vote in the comments', brand: 'Sunday Pantry', handle: '@sundaypantry.example',
  }),
  st('st4g-poll-coffee', 'g4Poll', 'paper', 'dmserif-dmsans', 'Coffee or tea poll story', ['topic:lifestyle', 'poll', 'coffee', 'tea', 'morning'], {
    kicker: 'Morning poll', head: 'Coffee or tea?', items: ['Coffee|62', 'Tea|38'], cta: 'Tap to vote', brand: 'Bloom Café', handle: '@bloomcafe.example', labels: { photoA: 'coffee', photoB: 'tea' },
  }, 'story'),
  xp('xp4g-poll-mode', 'g4Poll', 'midnight', 'grotesk-plex', 'Dark or light mode poll (16:9)', ['topic:technology', 'poll', 'dark mode', 'ui', 'developers'], {
    kicker: 'Settle it', head: 'Dark mode or light mode?', items: ['Dark|71', 'Light|29'], icons: ['lucide:moon', 'lucide:sun'], brand: 'Tally Notes', handle: '@tallynotes.example',
  }),
  fb('fb4g-poll-beach', 'g4Poll', 'ocean', 'poppins-dmsans', 'Beach or mountains travel poll', ['topic:travel', 'poll', 'beach', 'mountains', 'holiday'], {
    kicker: 'Next trip', head: 'Beach or mountains?', items: ['Beach|48', 'Mountains|52'], cta: 'Comment your pick', brand: 'Wayfarer Trips', handle: '@wayfarer.example', labels: { photoA: 'beach', photoB: 'mountain' },
  }, 'fb-portrait'),
  li('li4g-poll-office', 'g4Poll', 'slate', 'jakarta-jakarta', 'Office or remote work poll', ['topic:business', 'poll', 'remote work', 'hybrid', 'workplace'], {
    kicker: 'Quick poll · sample data', head: 'Where do you do your best work?', items: ['Office|37', 'Home|63'], icons: ['lucide:building', 'lucide:house'], brand: 'Northline', handle: 'northline.example',
  }),
  pin('pin4g-poll-finish', 'g4Poll', 'blush', 'playfair-lato', 'Matte or gloss beauty poll pin', ['topic:beauty', 'poll', 'lipstick', 'matte', 'gloss'], {
    kicker: 'Team matte or team gloss?', head: 'Pick your finish', items: ['Matte|58', 'Gloss|42'], icons: ['lucide:circle', 'lucide:sparkles'], cta: 'Shop both', brand: 'Velour Lab', handle: 'velourlab.example',
  }),

  /* g4Echo */
  ig('ig4g-echo-excuses', 'g4Echo', 'crimson', 'anton-roboto', 'No excuses fitness post (echo type)', ['topic:fitness', 'topic:motivation', 'no excuses', 'gym motivation', 'training'], {
    kicker: 'Monday 6 AM', head: 'No excuses', sub: 'Your future self is already at the gym. Go meet them.', cta: 'Book a class', brand: 'Ironside Gym', handle: '@ironside.example',
  }),
  fb('fb4g-echo-launch', 'g4Echo', 'royal', 'montserrat-opensans', 'Big launch announcement (echo type)', ['topic:marketing', 'launch', 'announcement', 'coming soon', 'brand'], {
    kicker: 'Coming 1 December', head: 'Something big', sub: 'A new way to plan your week, built with 2,000 beta testers.', cta: 'Join the waitlist', brand: 'Tally Notes', handle: '@tallynotes.example',
  }),
  st('st4g-echo-turnup', 'g4Echo', 'dusk', 'bebas-inter', 'New single release story', ['topic:music', 'new single', 'release', 'stream now', 'artist'], {
    kicker: 'New single · out now', head: 'Turn it up', sub: '“Glass Houses” by The Night Ferries. Streaming everywhere.', cta: 'Listen now', brand: 'The Night Ferries', handle: '@nightferries.example',
  }, 'story'),
  xp('xp4g-echo-bignews', 'g4Echo', 'sunshine', 'anton-roboto', 'Big news announcement (16:9)', ['topic:news', 'announcement', 'big news', 'update', 'press'], {
    kicker: 'Press release', head: 'Big news', sub: 'Harbor Herald goes free to read for every student in the county.', cta: 'Read the announcement', brand: 'Harbor Herald', handle: '@harborherald.example',
  }),
  pin('pin4g-echo-keepgoing', 'g4Echo', 'forest', 'oswald-sourcesans', 'Keep going motivational pin', ['topic:motivation', 'keep going', 'perseverance', 'quote', 'encouragement'], {
    kicker: 'Note to self', head: 'Keep going', sub: 'The view gets better with every step you almost did not take.', brand: 'Daily Nudge', handle: 'dailynudge.example',
  }),
  li('li4g-echo-showup', 'g4Echo', 'coral', 'montserrat-opensans', 'Volunteer day call (echo type)', ['topic:nonprofit', 'volunteer day', 'community service', 'corporate volunteering', 'team'], {
    kicker: 'Volunteer day · 6 Dec', head: 'Show up', sub: 'Thirty of us are painting the Riverton youth centre. Bring old clothes; we bring lunch.', cta: 'Sign up internally by Friday', brand: 'Northline', handle: 'northline.example',
  }),
];
void qu;
