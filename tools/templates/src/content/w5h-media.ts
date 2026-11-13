/** W5-H media kits & rate cards. Fictional creators and brands; numbers are samples. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { mk, F_MEDIA } from './w5h-tags.ts';

const a4 = mk('media-kit', F_MEDIA, 'a4', ['creator', 'influencer', 'brand partnerships']);
const sl = mk('media-kit', [...F_MEDIA, 'media kit presentation'], 'presentation', ['creator', 'influencer', 'brand partnerships']);

interface D { name: string; role: string; handle: string; body: string; stats: string; demo: string; split?: string; top?: string; rates: string; partners: string; photo: string; email: string; web?: string; phone?: string; cta?: string; l?: Record<string, string> }
const K = (f: typeof a4, id: string, layout: string, pal: string, fonts: string, title: string, topics: string[], extra: string[], d: D): Entry => {
  const k: Copy = {
    name: d.name, role: d.role, handle: d.handle, body: d.body, email: d.email, ...(d.web ? { web: d.web } : {}), ...(d.phone ? { phone: d.phone } : {}), ...(d.cta ? { cta: d.cta } : {}),
    labels: { stats: d.stats, demo: d.demo, split: d.split ?? 'Women|62;Men|36;Other|2', top: d.top ?? 'Riverton|24;Port Ellery|18;Lakeview|12;Bayport|9', rates: d.rates, partners: d.partners, photo: d.photo, ...(d.l ?? {}) },
  };
  return f(`mk5h-${id}`, layout, pal, fonts, title, topics, extra, k);
};
const DEMO = ['18–24|28;25–34|44;35–44|18;45+|10', '18–24|41;25–34|35;35–44|15;45+|9', '18–24|15;25–34|38;35–44|30;45+|17', '18–24|22;25–34|40;35–44|24;45+|14', '18–24|10;25–34|29;35–44|36;45+|25'];

export const W5H_MEDIA: Entry[] = [
  // ---- A4 profile (3 pages)
  K(a4, 'food-blogger', 'h5MkProfile', 'coral', 'poppins-dmsans', 'Food Blogger Media Kit', ['food', 'marketing'], ['food blogger', 'recipe creator', 'multi-page'], {
    name: 'Lena Marsh', role: 'Home cooking & easy weeknight recipes', handle: '@lenacooks', photo: 'food,bakery', email: 'hello@lenacooks.example', web: 'lenacooks.example',
    body: 'I share quick, colourful recipes for busy people who still want to eat well. My audience cooks along every week and loves honest product tips.\nI have partnered with kitchen brands, grocers and cafés on recipe series, reels and live cook-alongs.',
    stats: '182k|Instagram followers;64k|Newsletter readers;7.8%|Average engagement;1.2M|Monthly views;45k|Recipe saves a month;3×|Weekly posts', demo: DEMO[0]!,
    rates: 'Instagram reel|$1,800|Concept, filming and one revision;Recipe carousel|$1,200|Six slides with full recipe;Newsletter feature|$900|Dedicated section to 64k readers;Monthly ambassador|$4,500|Two reels, two stories, one email', partners: 'Greenleaf;Crumb & Co.;Oakhaus;Rolling Bean', l: { kitLbl: 'Media kit 2027' } }),
  K(a4, 'travel-creator', 'h5MkProfile', 'ocean', 'jakarta-jakarta', 'Travel Creator Media Kit', ['travel'], ['travel blogger', 'travel influencer', 'multi-page'], {
    name: 'Nico Alvarez', role: 'Slow travel, coastlines and small towns', handle: '@nicowanders', photo: 'travel,beach', email: 'nico@wanders.example', web: 'nicowanders.example',
    body: 'I tell stories about places you can reach by train, ferry and bike. My readers plan real trips from my guides and come back to share their own.\nI work with tourism boards, small hotels and outdoor brands on honest, beautifully shot campaigns.',
    stats: '96k|Instagram followers;210k|Monthly blog readers;5.6%|Engagement rate;38|Countries covered;12k|Guide downloads;4.9★|Partner rating', demo: DEMO[2]!,
    rates: 'Destination campaign|$6,500|Three days, reels, photos and blog guide;Hotel feature|$2,400|Stay, reel and story set;Blog guide|$1,500|SEO guide with photos;Photo licence|$900|Ten images, 12-month use', partners: 'Wayfarer;Lumen Bikes;Harbor Outfitters;Coastline Mag', top: 'Lakeview|21;Port Ellery|17;Northgate|13;Abroad|30' }),
  K(a4, 'fitness-coach', 'h5MkProfile', 'lime', 'grotesk-plex', 'Fitness Influencer Media Kit', ['fitness', 'health'], ['fitness influencer', 'personal trainer', 'multi-page'], {
    name: 'Jade Okoro', role: 'Strength training for real life', handle: '@jadelifts', photo: 'fitness,sports', email: 'team@jadelifts.example',
    body: 'I help everyday people get strong, one simple workout at a time. My community is supportive, motivated and loves honest gear reviews.\nI create workout series, product tests and live classes for sports and wellness brands.',
    stats: '240k|Instagram followers;88k|YouTube subscribers;9.1%|Engagement rate;3.4M|Monthly video views;15k|App programme users;5|Live classes a month', demo: DEMO[1]!, split: 'Women|71;Men|27;Other|2',
    rates: 'Workout reel|$2,200|Branded workout with product use;YouTube integration|$3,500|90-second segment in a full video;Live class|$1,600|45-minute sponsored session;Ambassador (3 months)|$15,000|Monthly content package', partners: 'Pulse Fitness;Kiteworks;Greenleaf;Stride Co.' }),
  K(a4, 'home-decor', 'h5MkProfile', 'terracotta', 'playfair-lato', 'Interior Influencer Media Kit', ['lifestyle', 'real-estate'], ['home decor', 'interior design', 'multi-page'], {
    name: 'Rowan Hale', role: 'Cosy homes on a real budget', handle: '@rowanathome', photo: 'interior,plants', email: 'collab@rowanathome.example', web: 'rowanathome.example',
    body: 'I share small-space makeovers, thrift finds and calm, earthy styling. My followers are renters and first-time buyers looking for ideas they can actually afford.\nBrand partners love my before-and-after reels and room tours.',
    stats: '134k|Instagram followers;52k|Pinterest monthly views;6.4%|Engagement rate;800k|Reel views a month;22k|Saved posts a month;4|Room makeovers a year', demo: DEMO[3]!, split: 'Women|78;Men|20;Other|2',
    rates: 'Room makeover series|$5,800|Four reels and a blog tour;Product styling reel|$1,500|One reel, two stories;Pinterest pin set|$700|Five styled pins;Blog feature|$1,100|Long-form post with links', partners: 'Oakhaus;Atelier Rowan;Fernwood;Clay & Kiln' }),
  K(a4, 'podcaster', 'h5MkProfile', 'dusk', 'poppins-dmsans', 'Podcast Media Kit', ['music', 'technology'], ['podcast media kit', 'podcast sponsorship', 'multi-page'], {
    name: 'The Curious Hour', role: 'A weekly podcast about science and big ideas', handle: '@curioushour', photo: 'music,books', email: 'sponsor@curioushour.example', web: 'curioushour.example',
    body: 'Each week we sit down with a scientist, maker or thinker and ask the questions listeners actually want answered. Warm, funny and full of “wait, really?” moments.\nOur audience is curious, highly educated and loyal — most listen to every episode.',
    stats: '45k|Downloads per episode;180|Episodes published;82%|Listen to the end;4.8★|Average rating;30k|Newsletter readers;12|Live shows a year', demo: DEMO[2]!, split: 'Women|48;Men|50;Other|2',
    rates: 'Host-read ad (60 sec)|$1,100|Pre-roll or mid-roll;Episode sponsor|$2,600|Two reads and show notes;Season sponsor|$19,000|20 episodes and bonus content;Live show partner|$3,500|Stage mention and booth', partners: 'Brightpath Labs;Northgate Uni;Copperline;Pocketbank', l: { hello: 'Hello from the studio' } }),
  // ---- A4 one-page
  K(a4, 'beauty-one', 'h5MkOnePage', 'blush', 'playfair-lato', 'Beauty Creator One-Page Media Kit', ['beauty'], ['beauty influencer', 'makeup creator', 'one page'], {
    name: 'Bella Romano', role: 'Skincare & everyday makeup', handle: '@bellabeauty', photo: 'beauty,flowers', email: 'bella@romano.example', phone: '+1 555 0179',
    body: 'Honest skincare reviews and five-minute makeup for busy mornings. My audience trusts my picks and buys what I recommend.',
    stats: '310k|Followers;8.2%|Engagement;2.1M|Monthly views;64%|Audience aged 18–34', demo: DEMO[1]!,
    rates: 'Reel review|$2,400|Honest 60-second review;Story set|$900|Five stories with link;Tutorial video|$3,200|Full-length on YouTube', partners: 'Glow Theory;Stillwater;Velvet;Petal & Co.' }),
  K(a4, 'tech-one', 'h5MkOnePage', 'midnight', 'grotesk-plex', 'Tech Reviewer Media Kit', ['technology'], ['tech reviewer', 'gadget reviews', 'youtube creator', 'one page'], {
    name: 'Sam Rivers', role: 'Gadgets, apps & home tech', handle: '@samreviews', photo: 'tech,workspace', email: 'sam@rivers.example', web: 'samreviews.example',
    body: 'Clear, no-hype reviews of the tech people actually use. My viewers watch before they buy, and they watch to the end.',
    stats: '420k|YouTube subscribers;68%|Average view duration;5.2M|Monthly views;76%|Audience in buying age', demo: DEMO[0]!, split: 'Men|64;Women|34;Other|2',
    rates: 'Dedicated review|$6,000|8–12 minute video;Integration|$3,000|60-second segment;Short video|$1,400|Vertical review clip', partners: 'Copperline;Helpwise;Pocketbank;Brightpath' }),
  K(a4, 'kids-one', 'h5MkOnePage', 'sunshine', 'fredoka-nunito', 'Parenting Blogger Media Kit', ['kids', 'lifestyle'], ['parenting blogger', 'family influencer', 'one page'], {
    name: 'Poppy Adams', role: 'Playful parenting & family days out', handle: '@poppyplays', photo: 'kids,nature', email: 'hello@poppyplays.example',
    body: 'Rainy-day crafts, budget days out and honest chat about raising little ones. Parents come for ideas and stay for the community.',
    stats: '128k|Followers;7.4%|Engagement;90k|Monthly blog readers;81%|Parents of under-10s', demo: DEMO[3]!, split: 'Women|86;Men|13;Other|1',
    rates: 'Family day-out reel|$1,600|Visit, reel and stories;Craft tutorial|$1,100|Step-by-step carousel;Blog review|$800|Detailed post and pins', partners: 'Little Acorns;Explorer Trips;Kiteworks;Tidy' }),
  K(a4, 'fashion-one', 'h5MkOnePage', 'mono', 'dmserif-dmsans', 'Fashion Influencer Media Kit', ['fashion'], ['fashion influencer', 'style creator', 'one page', 'minimal'], {
    name: 'Ines Duval', role: 'Capsule wardrobes & slow fashion', handle: '@inesstyle', photo: 'fashion,shoes', email: 'ines@duval.example', web: 'inesstyle.example',
    body: 'Fewer, better clothes, styled ten ways. My followers want timeless pieces and brands with a conscience.',
    stats: '205k|Followers;6.9%|Engagement;1.6M|Monthly reach;58%|Aged 25–34', demo: DEMO[0]!, split: 'Women|82;Men|16;Other|2',
    rates: 'Styling reel|$2,600|One piece, five outfits;Lookbook shoot|$4,800|Ten edited photos;Story takeover|$1,200|One day on your account', partners: 'Atelier Nord;Harbor Outfitters;Linen Lab;Stride Co.' }),
  K(a4, 'garden-one', 'h5MkOnePage', 'forest', 'poppins-dmsans', 'Gardening Creator Media Kit', ['nature', 'lifestyle'], ['gardening', 'plant influencer', 'one page'], {
    name: 'Tom Ashby', role: 'Grow-your-own & small gardens', handle: '@tomgrows', photo: 'plants,flowers', email: 'tom@grows.example',
    body: 'From balcony pots to allotments, I show how anyone can grow food and flowers. My audience is hands-on and loves trying new tools.',
    stats: '88k|Followers;9.6%|Engagement;640k|Monthly views;44k|YouTube subscribers', demo: DEMO[4]!, split: 'Women|55;Men|43;Other|2',
    rates: 'Garden project reel|$1,300|Seed to harvest series;Tool review|$900|Reel and stories;Workshop host|$1,500|Live or in-store session', partners: 'Fern & Stone;Green Streets;Wild Bloom;Greenleaf' }),
  // ---- A4 magazine (2 pages)
  K(a4, 'mag-musician', 'h5MkMagazine', 'crimson', 'anton-roboto', 'Musician Press Kit', ['music'], ['press kit', 'epk', 'band', 'musician'], {
    name: 'NOVA LANE', role: 'Indie pop from Bayport', handle: '@novalanemusic', photo: 'music,night', email: 'booking@novalane.example', web: 'novalane.example',
    body: 'Nova Lane write bright, bittersweet pop songs about small towns and big feelings. Their debut album reached the regional charts and their live shows sell out fast.',
    stats: '2.4M|Monthly streams;48|Shows in 2026;120k|Social followers', demo: DEMO[1]!, top: 'Bayport|26;Riverton|19;Lakeview|14;Abroad|22',
    rates: 'Headline show|$4,500|75-minute set, full band;Festival slot|$3,000|45-minute set;Acoustic set|$1,200|Duo, 40 minutes;Brand collab|$2,500|Song feature and social content', partners: 'Harbour Lights;Night Owl Sound;Orbit Studio;Curious Hour', l: { kitLbl: 'Press kit 2027', ratesLbl: 'Bookings & rates', partnersLbl: 'Played at' } }),
  K(a4, 'mag-chef', 'h5MkMagazine', 'paper', 'playfair-lato', 'Chef Media Kit', ['food'], ['chef', 'press kit', 'food creator'], {
    name: 'Rafael Moreno', role: 'Chef, writer & TV cook', handle: '@chefrafa', photo: 'food', email: 'press@chefrafa.example', web: 'chefrafa.example',
    body: 'Rafael cooks big-flavoured, seasonal food and teaches people to cook without fuss. He runs The Copper Pot and hosts a weekly cooking segment.',
    stats: '156k|Followers;2|Cookbooks;35k|Newsletter readers', demo: DEMO[4]!,
    rates: 'Recipe development|$2,800|Three tested recipes;Cooking demo|$3,500|Live event or store;Brand video|$2,200|One cooking reel;Menu consultancy|$1,500|Per day', partners: 'Olive & Thyme;Rolling Bean;Greenleaf;Coastline Mag' }),
  K(a4, 'mag-photographer', 'h5MkMagazine', 'stone', 'cinzel-garamond', 'Photographer Media Kit', ['lifestyle'], ['photographer', 'portfolio', 'press kit'], {
    name: 'Kai Anders', role: 'Travel & product photographer', handle: '@kaianders', photo: 'mountain,travel', email: 'studio@kaianders.example', web: 'kaianders.example',
    body: 'Kai photographs quiet landscapes and the products that belong in them. His work appears in travel magazines, outdoor catalogues and campaigns.',
    stats: '74k|Followers;9|Magazine covers;30+|Brand clients', demo: DEMO[2]!,
    rates: 'Campaign day|$3,800|Shoot, edit and licence;Product set|$1,900|Twenty studio images;Photo licence|$600|Per image, 12 months;Workshop|$1,200|Half-day group', partners: 'Coastline Mag;Harbor Outfitters;Wayfarer;Oakhaus' }),
  K(a4, 'mag-gamer', 'h5MkMagazine', 'lime', 'grotesk-plex', 'Streamer Media Kit', ['gaming', 'technology'], ['streamer', 'gaming creator', 'press kit'], {
    name: 'PIXELFOX', role: 'Cosy games & community streams', handle: '@pixelfoxlive', photo: 'tech,night', email: 'biz@pixelfox.example',
    body: 'PixelFox streams cosy and indie games five nights a week to a friendly, chatty community. Viewers stay for hours and love discovering new games.',
    stats: '62k|Followers;3.1k|Average live viewers;14 hrs|Weekly stream time', demo: DEMO[1]!, split: 'Women|46;Men|50;Other|4',
    rates: 'Sponsored stream|$2,000|Two-hour play session;Game launch|$3,500|Stream, clips and giveaway;Overlay banner|$600|Per month;Short clips|$800|Three vertical edits', partners: 'Copperline;Orbit Studio;Night Owl;Brightpath' }),
  K(a4, 'mag-wellness', 'h5MkMagazine', 'mint', 'cormorant-vibes', 'Wellness Coach Media Kit', ['health', 'motivation'], ['wellness coach', 'yoga', 'press kit'], {
    name: 'Amara Lowe', role: 'Yoga, breath & gentle living', handle: '@amaralowe', photo: 'nature,plants', email: 'hello@amaralowe.example', web: 'amaralowe.example',
    body: 'Amara teaches simple yoga and breathing for stressed, busy people. Her online classes and retreats are gentle, warm and very well loved.',
    stats: '118k|Followers;20k|Class members;6|Retreats a year', demo: DEMO[3]!, split: 'Women|80;Men|18;Other|2',
    rates: 'Guided class video|$1,800|30-minute session;Retreat partner|$4,000|Product in every room;Story series|$900|Five-day routine;Talk|$1,500|Event or workplace', partners: 'Stillwater Spa;Pulse Fitness;Greenleaf;The Linden' }),
  // ---- 16:9 deck (3 slides)
  K(sl, 'deck-lifestyle', 'h5MkDeck', 'blush', 'poppins-dmsans', 'Lifestyle Creator Media Kit Deck', ['lifestyle'], ['lifestyle influencer', 'slides', 'multi-page'], {
    name: 'Chloe Bennett', role: 'Everyday joy: food, home and weekends', handle: '@chloeeveryday', photo: 'coffee,interior', email: 'chloe@everyday.example', web: 'chloeeveryday.example',
    body: 'Cosy routines, easy recipes and weekend ideas.', stats: '226k|Instagram followers;7.1%|Engagement;1.9M|Monthly reach;72%|Aged 25–44', demo: DEMO[3]!,
    rates: 'Instagram reel|$2,100|Concept, film, edit;Carousel post|$1,300|Up to ten slides;Story set|$800|Five frames with link;Monthly bundle|$5,500|Two reels, two posts, stories', partners: 'Oakhaus;Little Fern;Glow Theory' }),
  K(sl, 'deck-outdoor', 'h5MkDeck', 'forest', 'grotesk-plex', 'Outdoor Adventure Media Kit Deck', ['travel', 'fitness'], ['outdoor creator', 'adventure', 'slides', 'multi-page'], {
    name: 'Erik Dahl', role: 'Hiking, camping & wild swims', handle: '@erikoutside', photo: 'mountain,nature', email: 'erik@outside.example',
    body: 'Trail guides and gear tests.', stats: '143k|Followers;94k|YouTube subscribers;8.3%|Engagement;2.7M|Monthly views', demo: DEMO[2]!, split: 'Men|58;Women|40;Other|2',
    rates: 'Gear test video|$3,000|Real-trail review;Trip series|$7,500|Three-day adventure;Reel|$1,500|Short-form clip;Photo licence|$800|Ten images', partners: 'Harbor Outfitters;Wayfarer;Kiteworks' }),
  K(sl, 'deck-baker', 'h5MkDeck', 'candy', 'fredoka-nunito', 'Baking Creator Media Kit Deck', ['food'], ['baking', 'recipe creator', 'slides', 'multi-page'], {
    name: 'Maisie Bloom', role: 'Bakes that make people smile', handle: '@maisiebakes', photo: 'bakery', email: 'hello@maisiebakes.example',
    body: 'Cakes, cookies and tutorials.', stats: '312k|Followers;10.2%|Engagement;4.4M|Monthly views;55k|Recipe saves', demo: DEMO[0]!, split: 'Women|74;Men|24;Other|2',
    rates: 'Baking reel|$2,500|Recipe and video;Live bake-along|$2,000|45 minutes;Recipe pack|$1,800|Three recipes, photos;Ambassador|$9,000|Three months', partners: 'Crumb & Co.;Greenleaf;Oakhaus' }),
  K(sl, 'deck-finance', 'h5MkDeck', 'slate', 'jakarta-jakarta', 'Finance Creator Media Kit Deck', ['finance', 'education'], ['money tips', 'finance educator', 'slides', 'multi-page'], {
    name: 'Victor Lang', role: 'Money basics without the jargon', handle: '@moneywithvic', photo: 'workspace,city', email: 'vic@money.example', web: 'moneywithvic.example',
    body: 'Budgeting, saving and first-time investing explained.', stats: '188k|Followers;66k|Newsletter readers;6.2%|Engagement;1.3M|Monthly views', demo: DEMO[4]!, split: 'Men|52;Women|46;Other|2',
    rates: 'Explainer video|$3,200|Educational, compliant script;Newsletter sponsor|$1,600|Dedicated section;Carousel|$1,200|Tips with your product;Webinar|$2,800|Live Q&A session', partners: 'Pocketbank;Harbor Trust;Linden Group', l: { ratesSub: 'All content is educational. Not financial advice.' } }),
  K(sl, 'deck-pets', 'h5MkDeck', 'sky', 'poppins-dmsans', 'Pet Influencer Media Kit Deck', ['lifestyle', 'kids'], ['pet influencer', 'dog account', 'slides', 'multi-page'], {
    name: 'Biscuit the Beagle', role: 'One curious beagle, lots of adventures', handle: '@biscuitbeagle', photo: 'nature,beach', email: 'woof@biscuit.example',
    body: 'Daily walks, treats and silly moments.', stats: '402k|Followers;11.4%|Engagement;6.1M|Monthly views;83%|Pet owners', demo: DEMO[3]!,
    rates: 'Treat review reel|$2,200|Honest (tail-wagging) review;Day-out reel|$2,800|Visit and stories;Story set|$900|Five frames;Calendar shoot|$3,500|Twelve photos', partners: 'Meadow Vets;Kiteworks;Harbor Outfitters' }),
  // ---- 16:9 rate cards
  K(sl, 'rate-ugc', 'h5MkRateCard', 'lavender', 'poppins-dmsans', 'UGC Creator Rate Card', ['marketing'], ['ugc creator', 'rate card', 'pricing', 'packages'], {
    name: 'Zoe Patel', role: 'UGC creator', handle: '@zoemakes', photo: '', email: 'zoe@makes.example', web: 'zoemakes.example', body: '',
    stats: '', demo: DEMO[0]!, rates: 'Starter|$450|1 video,Raw footage,1 revision;Growth|$1,100|3 videos,Hooks & captions,2 revisions,Usage 3 months;Pro|$2,400|6 videos,Photo set,Unlimited revisions,Usage 12 months', partners: '' }),
  K(sl, 'rate-photo', 'h5MkRateCard', 'paper', 'dmserif-dmsans', 'Photographer Rate Card', ['lifestyle'], ['photography rates', 'rate card', 'pricing', 'packages'], {
    name: 'Juniper Lane', role: 'Photographer', handle: '@juniperlanephoto', photo: '', email: 'hello@juniperlane.example', body: '',
    stats: '', demo: DEMO[0]!, rates: 'Mini session|$250|30 minutes,15 edited photos,Online gallery;Classic|$550|90 minutes,40 edited photos,Two locations,Print credit;Full day|$1,800|8 hours,300+ photos,Second shooter,Album', partners: '' }),
  K(sl, 'rate-studio', 'h5MkRateCard', 'midnight', 'grotesk-plex', 'Agency Rate Card', ['marketing', 'business'], ['agency rates', 'rate card', 'social media packages', 'pricing'], {
    name: 'Pop Social', role: 'Social media studio', handle: '@popsocial', photo: '', email: 'hi@popsocial.example', web: 'popsocial.example', body: '',
    stats: '', demo: DEMO[0]!, rates: 'Essentials|$900/mo|8 posts,Captions,Monthly report;Growth|$2,200/mo|12 posts,8 reels,Community care,Ad support;Full studio|$4,800/mo|Daily content,Creator collabs,Paid ads,Strategy calls', partners: '' }),
  K(sl, 'rate-coach', 'h5MkRateCard', 'mint', 'jakarta-jakarta', 'Coaching Packages Rate Card', ['fitness', 'health'], ['coaching packages', 'rate card', 'personal training prices'], {
    name: 'Jake Morrison', role: 'Personal trainer', handle: '@jaketrains', photo: '', email: 'jake@trains.example', body: '',
    stats: '', demo: DEMO[0]!, rates: 'Kick-start|$120|2 sessions,Fitness check,Home plan;Monthly|$380|8 sessions,Nutrition guide,App tracking;Transform|$990|24 sessions,Weekly check-ins,Meal plans,Progress photos', partners: '' }),
  K(sl, 'rate-music', 'h5MkRateCard', 'dusk', 'anton-roboto', 'Musician Booking Rate Card', ['music'], ['booking rates', 'band rates', 'rate card', 'event music'], {
    name: 'Nova Lane', role: 'Indie pop band', handle: '@novalanemusic', photo: '', email: 'booking@novalane.example', body: '',
    stats: '', demo: DEMO[0]!, rates: 'Acoustic duo|$1,200|40-minute set,Own sound kit,Two musicians;Full band|$3,000|Two 45-minute sets,Lights included,Five musicians;Festival|$4,500|Headline slot,Crew of three,Merch stand', partners: '' }),
  // ---- 16:9 stats board (2 slides)
  K(sl, 'stats-skater', 'h5MkStats', 'sunshine', 'anton-roboto', 'Sports Creator Media Kit', ['fitness', 'gaming'], ['sports creator', 'skateboarding', 'slides', 'multi-page'], {
    name: 'Rio Santos', role: 'Skate tricks & city spots', handle: '@riorolls', photo: 'sports,city', email: 'rio@rolls.example',
    body: 'I film tricks, tutorials and the best skate spots in the city. Brands love the energy and the loyal young audience.', stats: '275k|Followers;12%|Engagement;5.8M|Monthly views;9k|Avg. comments / week;68%|Aged 16–24;40|Videos a month', demo: '16–17|21;18–24|47;25–34|24;35+|8', split: 'Men|70;Women|28;Other|2',
    rates: 'Trick video|$2,000;Tutorial series|$4,500;Event appearance|$1,800;Product test|$1,200', partners: '' }),
  K(sl, 'stats-books', 'h5MkStats', 'ivory', 'cormorant-vibes', 'Book Reviewer Media Kit', ['education', 'lifestyle'], ['book reviewer', 'booktok', 'reading creator', 'multi-page'], {
    name: 'Margaret Quill', role: 'Book reviews & cosy reads', handle: '@quillreads', photo: 'books', email: 'margaret@quill.example',
    body: 'I review two or three books a week and run a monthly online book club. Publishers send me early copies because my readers buy.', stats: '164k|Followers;9.4%|Engagement;12k|Book club members;3|Reviews a week;48k|Newsletter;2.2M|Monthly views', demo: DEMO[2]!, split: 'Women|76;Men|22;Other|2',
    rates: 'Book review video|$900;Book club pick|$1,600;Author interview|$1,200;Newsletter feature|$700', partners: '' }),
  K(sl, 'stats-coffee', 'h5MkStats', 'terracotta', 'dmserif-dmsans', 'Coffee Creator Media Kit', ['food'], ['coffee creator', 'barista', 'cafe influencer', 'multi-page'], {
    name: 'Leo Martins', role: 'Home coffee & latte art', handle: '@leobrews', photo: 'coffee', email: 'leo@brews.example',
    body: 'Brewing guides, latte art and honest gear reviews for coffee lovers at home.', stats: '119k|Followers;8.7%|Engagement;1.4M|Monthly views;33k|YouTube;4|Videos a week;61%|Buy gear yearly', demo: DEMO[0]!, split: 'Men|54;Women|44;Other|2',
    rates: 'Brew guide reel|$1,400;Gear review|$1,800;Café feature|$1,100;Live latte art class|$1,500', partners: '' }),
  K(sl, 'stats-art', 'h5MkStats', 'lavender', 'fredoka-nunito', 'Artist Creator Media Kit', ['lifestyle', 'education'], ['artist', 'illustrator', 'art creator', 'multi-page'], {
    name: 'Mara Quinn', role: 'Watercolour & sketchbook art', handle: '@marapaints', photo: 'flowers,nature', email: 'studio@maraquinn.example',
    body: 'Relaxing painting videos and simple tutorials for beginners. My community paints along every Sunday.', stats: '198k|Followers;10.8%|Engagement;3.2M|Monthly views;8k|Course students;52|Sunday paint-alongs;4.9★|Course rating', demo: DEMO[3]!, split: 'Women|69;Men|29;Other|2',
    rates: 'Paint-along video|$1,700;Supply review|$1,200;Workshop|$2,200;Licensed artwork|$900', partners: '' }),
  K(sl, 'stats-dance', 'h5MkStats', 'candy', 'poppins-dmsans', 'Dance Creator Media Kit', ['music', 'fitness'], ['dance creator', 'choreographer', 'tiktok', 'multi-page'], {
    name: 'Aisha Bello', role: 'Dance tutorials & choreography', handle: '@aishamoves', photo: 'music,festival', email: 'aisha@moves.example',
    body: 'Step-by-step dance tutorials and trending routines. My community learns a new dance with me every week.', stats: '356k|Followers;13.2%|Engagement;7.4M|Monthly views;22k|Class sign-ups;3|Tutorials a week;74%|Aged 16–29', demo: DEMO[1]!, split: 'Women|72;Men|26;Other|2',
    rates: 'Dance challenge|$2,600;Tutorial series|$4,200;Live class|$1,500;Event performance|$2,000', partners: '' }),
];
