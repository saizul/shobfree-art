/** W4-B travel templates (English). Agencies, people, prices and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const ig = def('instagram-post'), fb = def('facebook-post'), st = def('story'), pin = def('pinterest-pin');
const sa = def('sale'), bn = def('banner'), fl = def('flyer'), po = def('poster'), cp = def('coupon'), pl = def('price-list');
const T = (...t: string[]) => ['topic:travel', ...t];

export const W4B_TRAVEL: Entry[] = [
  ig('ig4b-dest-island', 'b4Destination', 'ocean', 'anton-roboto', ['Island destination post', 'দ্বীপ ভ্রমণ পোস্ট'], T('destination', 'beach', 'holiday'), 'en', {
    brand: 'Wayfarer Trips', kicker: '7 nights · flights included', head: 'Turquoise water, zero alarms', price: '$899', off: 'per person', cta: 'Book the escape', web: 'wayfarer.example', labels: { place: 'Islands', photo: 'beach-07' },
  }),
  ig('ig4b-dest-alps', 'b4Destination', 'sky', 'bebas-inter', ['Mountain destination post', 'পাহাড় ভ্রমণ পোস্ট'], T('destination', 'mountain', 'hiking'), 'en', {
    brand: 'Peak & Path', kicker: 'Guided hiking week', head: 'Lakes, ridges and hut dinners', price: '$1,240', off: '6 nights', cta: 'See itinerary', labels: { place: 'Alpine', photo: 'mountain-06' },
  }, 'ig-portrait'),
  ig('ig4b-itin-coast', 'b4Itinerary', 'paper', 'dmserif-dmsans', ['Coastal road trip itinerary', 'রোড ট্রিপ ভ্রমণসূচি'], T('itinerary', 'road trip', 'coast'), 'en', {
    kicker: 'Four-day road trip', head: 'The slow coast route',
    items: ['Day 1|Harbour town & seafood shack|Pick up the car by noon', 'Day 2|Cliff walk to the lighthouse|7 km, easy', 'Day 3|Beach day and sunset kayak|Bring a dry bag', 'Day 4|Vineyard lunch, drive home'], price: 'from $640', cta: 'Plan with us', labels: { photo: 'beach-06' },
  }),
  ig('ig4b-review-hotel', 'b4Review', 'ocean', 'dmserif-dmsans', ['Hotel guest review post', 'হোটেল রিভিউ পোস্ট'], T('review', 'hotel', 'testimonial'), 'en', {
    quote: 'We woke up to the sound of waves and breakfast on the balcony. Already booked next year.', author: 'Lucia & Tom', role: 'Stayed 5 nights, Sea View Suite', brand: 'Saltwind Hotel', labels: { photo: 'beach-11' },
  }),
  ig('ig4b-perks-agency', 'b4Perks', 'sky', 'jakarta-jakarta', ['Travel agency perks post', 'ট্রাভেল এজেন্সি পোস্ট'], T('agency', 'services'), 'en', {
    kicker: 'Travel with Wayfarer', head: 'We sweat the details', items: ['Price match|Found it cheaper? We match it', '24/7 support|A human, any time zone', 'Flexible dates|Change once for free', 'Local guides|Hand-picked, well paid'], icons: ['lucide:badge-check', 'lucide:phone', 'lucide:calendar', 'lucide:map'], brand: 'Wayfarer Trips', web: 'wayfarer.example',
  }),
  ig('ig4b-steps-visa', 'b4Steps', 'slate', 'grotesk-plex', ['Trip planning steps post', 'ট্রিপ প্ল্যানিং পোস্ট'], T('tips', 'planning', 'checklist'), 'en', {
    kicker: 'Before you fly', head: 'Your trip checklist', items: ['Check your passport|Valid six months past return', 'Book insurance|Medical and cancellation', 'Tell your bank|Avoid a frozen card abroad', 'Download offline maps|For the first day at least'], brand: 'Wayfarer Trips', web: 'wayfarer.example', labels: { photo: 'travel-03' },
  }, 'ig-portrait'),
  fb('fb4b-dest-city', 'b4Destination', 'midnight', 'anton-roboto', ['City break post', 'সিটি ব্রেক পোস্ট'], T('city break', 'weekend'), 'en', {
    brand: 'Wayfarer Trips', kicker: '3 nights · hotel + flights', head: 'Bridges, baths and late dinners', price: '$429', off: 'per person', cta: 'Book the city break', labels: { place: 'Budapest', photo: 'city-08' },
  }),
  fb('fb4b-itin-japan', 'b4Itinerary', 'blush', 'dmserif-dmsans', ['Tour itinerary post', 'ট্যুর ভ্রমণসূচি পোস্ট'], T('itinerary', 'tour', 'culture'), 'en', {
    kicker: 'Small group tour', head: 'Ten days of temples, trains and tea', items: ['Days 1–3|Tokyo neighbourhoods|Food tour included', 'Days 4–5|Mountain lake stay|Hot springs', 'Days 6–8|Kyoto mornings|Tea ceremony', 'Days 9–10|Osaka nights|Farewell dinner'], price: '$3,450', cta: 'Reserve a spot', labels: { photo: 'mountain-04' },
  }, 'fb-portrait'),
  fb('fb4b-compare-travel', 'b4Compare', 'ocean', 'jakarta-jakarta', ['Travel options comparison post', 'ভ্রমণ তুলনা পোস্ট'], T('education', 'planning'), 'en', {
    kicker: 'Which trip suits you?', head: 'Package or DIY?', labels: { left: 'Package holiday', right: 'Do it yourself' },
    items: ['Planning time|An hour|A few evenings', 'Cost|Fixed, often cheaper|Flexible, can add up', 'Freedom|Set schedule|Total', 'If things go wrong|One number to call|You sort it'], note: 'Mix both: book the flights and hotel together, plan the days yourself.', brand: 'Wayfarer Trips',
  }),
  fb('fb4b-stat-travel', 'b4StatDonut', 'sunshine', 'grotesk-plex', ['Travel booking tip post', 'ভ্রমণ বুকিং টিপস পোস্ট'], T('tips', 'booking', 'education'), 'en', {
    brand: 'Wayfarer Trips', kicker: 'Booking tip', stats: [{ v: '45%', l: 'of our travellers' }], head: 'Nearly half our travellers book 3 months ahead', sub: 'Early bookers get the best rooms and window seats. Last-minute deals exist, but choice gets thin.', note: 'Based on Wayfarer bookings, sample data.',
  }),
  st('st4b-pass-lisbon', 'b4BoardingPass', 'sky', 'grotesk-plex', ['Boarding pass travel story', 'বোর্ডিং পাস স্টোরি'], T('story', 'flight', 'city break'), 'en', {
    kicker: 'Weekend escape', head: 'Lisbon is calling', brand: 'Wayfarer Trips', price: '$249', off: 'return, per person', cta: 'Book now',
    stats: [{ v: '12 MAY', l: 'Date' }, { v: 'WF 204', l: 'Flight' }, { v: '07:40', l: 'Boarding' }, { v: '14A', l: 'Seat' }], labels: { from: 'LHR', to: 'LIS', fromCity: 'London', toCity: 'Lisbon', photo: 'city-02' },
  }, 'story'),
  st('st4b-pass-bali', 'b4BoardingPass', 'mint', 'jakarta-jakarta', ['Island boarding pass story', 'দ্বীপ বোর্ডিং পাস স্টোরি'], T('story', 'flight', 'beach'), 'en', {
    kicker: 'Winter sun', head: 'Swap snow for sand', brand: 'Saltwind Air', price: '$680', off: 'return from Singapore', cta: 'Grab a seat',
    stats: [{ v: '03 FEB', l: 'Date' }, { v: 'SW 88', l: 'Flight' }, { v: '09:15', l: 'Boarding' }, { v: '22C', l: 'Seat' }], labels: { from: 'SIN', to: 'DPS', fromCity: 'Singapore', toCity: 'Denpasar', photo: 'beach-08' },
  }, 'story'),
  st('st4b-dest-desert', 'b4Destination', 'terracotta', 'bebas-inter', ['Destination story', 'গন্তব্য স্টোরি'], T('story', 'destination', 'adventure'), 'en', {
    brand: 'Peak & Path', kicker: 'Small group · 8 days', head: 'Canyons, stars and slow mornings', price: '$1,890', off: 'all inclusive', cta: 'Swipe for details', labels: { place: 'Canyons', photo: 'mountain-09' },
  }, 'story'),
  st('st4b-vote-trip', 'b4StoryVote', 'ocean', 'bebas-inter', ['Beach or mountain poll story', 'সমুদ্র না পাহাড় ভোট স্টোরি'], T('story', 'poll', 'holiday'), 'en', {
    kicker: 'Next trip', head: 'Beach or mountains?', items: ['Beach|Swim, read, repeat', 'Mountains|Hike, eat, sleep'], brand: 'Wayfarer Trips', labels: { photo: 'beach-03', photo2: 'mountain-08' },
  }, 'story'),
  st('st4b-itin-weekend', 'b4Itinerary', 'paper', 'grotesk-plex', ['Weekend itinerary story', 'উইকেন্ড ভ্রমণসূচি স্টোরি'], T('story', 'itinerary', 'city break'), 'en', {
    kicker: '48 hours in the old town', head: 'A perfect weekend', items: ['Friday|Rooftop dinner|Book ahead', 'Saturday AM|Market and bakery crawl|Bring cash', 'Saturday PM|River cruise at sunset|1 hour', 'Sunday|Museum and long lunch|Free entry before noon'], price: 'from $310', cta: 'Book the weekend', labels: { photo: 'city-09' },
  }, 'story'),
  pin('pin4b-list-packing', 'b4PinList', 'ocean', 'dmserif-dmsans', ['Beach packing pin', 'সৈকত প্যাকিং পিন'], T('pinterest', 'packing', 'beach'), 'en', {
    kicker: 'Beach bag', head: '3 things we never forget', items: ['Reef-safe sunscreen, more than you think', 'A light shirt for the midday sun', 'A dry bag for phones and books'], web: 'wayfarer.example', labels: { photo1: 'beach-12', photo2: 'travel-04', photo3: 'beach-04' },
  }, 'pinterest'),
  pin('pin4b-itin-roadtrip', 'b4Itinerary', 'terracotta', 'dmserif-dmsans', ['Road trip itinerary pin', 'রোড ট্রিপ পিন'], T('pinterest', 'road trip', 'itinerary'), 'en', {
    kicker: 'Save for later', head: '5 days through the lake district', items: ['Day 1|Arrive, lakeside walk', 'Day 2|Boat across to the village', 'Day 3|Summit hike, 12 km', 'Day 4|Rest day: spa and books', 'Day 5|Waterfall loop, drive home'], labels: { photo: 'mountain-10' },
  }, 'pinterest'),
  sa('sa4b-sun-travel', 'b4SaleSun', 'ocean', 'anton-roboto', ['Summer travel sale post', 'সামার ট্রাভেল সেল'], T('sale', 'holiday', 'summer'), 'en', {
    brand: 'Wayfarer Trips', kicker: 'Early summer sale', off: '$200 OFF', head: 'Every beach package for two', date: 'Book by 28 February', cta: 'See deals',
  }),
  sa('sa4b-receipt-trip', 'b4SaleReceipt', 'sky', 'grotesk-plex', ['Trip savings receipt post', 'ট্রিপ সেভিংস পোস্ট'], T('sale', 'package', 'deal'), 'en', {
    brand: 'Wayfarer Trips', head: 'Your bundled trip', items: ['Return flights|$420|$360', 'Hotel, 5 nights|$650|$520', 'Airport transfers|$60|$0', 'Island day tour|$90|$70'], off: '$270', date: 'When you book flight + hotel together', labels: { total: 'You save' },
  }, 'story'),
  sa('sa4b-echo-flights', 'b4SaleEcho', 'midnight', 'bebas-inter', ['Flight sale echo post', 'ফ্লাইট সেল পোস্ট'], T('sale', 'flight'), 'en', {
    brand: 'Saltwind Air', off: '30% OFF', kicker: '48-hour flash sale', head: 'Flights to 40 cities', date: 'Book by Sunday', cta: 'Find a fare',
  }, 'fb-portrait'),
  bn('bn4b-photo-travel', 'b4BannerPhoto', 'ocean', 'jakarta-jakarta', ['Travel web banner', 'ট্রাভেল ওয়েব ব্যানার'], T('banner', 'beach', 'web'), 'en', {
    brand: 'Wayfarer Trips', kicker: 'Last-minute', head: 'Seven nights by the sea', sub: 'Flights, hotel and transfers from $899', cta: 'Book now', off: '-20%', labels: { photo: 'beach-07', badge: 'Deal' },
  }, 'web-banner'),
  bn('bn4b-bold-travel', 'b4BannerBold', 'sunshine', 'anton-roboto', ['Flight sale cover banner', 'ফ্লাইট সেল কভার'], T('banner', 'flight', 'sale'), 'en', {
    kicker: 'Flash sale', off: '$49 FARES', head: 'Short hops, long weekends', sub: 'One-way fares to 18 cities', cta: 'Book by Friday', brand: 'Saltwind Air', web: 'saltwind.example',
  }, 'fb-cover'),
  bn('bn4b-trio-hotels', 'b4BannerTrio', 'paper', 'dmserif-dmsans', ['Hotel deals web banner', 'হোটেল ডিল ব্যানার'], T('banner', 'hotel', 'deal'), 'en', {
    kicker: 'Hotel deals', head: 'Stay longer, pay less', off: '4th night free', cta: 'See hotels', items: ['Sea View Suite|$180', 'Garden Room|$120', 'Loft Studio|$140'], labels: { photo1: 'interior-02', photo2: 'rooms', photo3: 'interior-04' },
  }, 'web-banner'),
  fl('fl4b-packages-beach', 'b4FlyerPackages', 'ocean', 'jakarta-jakarta', ['Beach holiday packages flyer', 'সৈকত হলিডে প্যাকেজ'], T('flyer', 'package', 'beach'), 'en', {
    brand: 'Wayfarer Trips', kicker: 'Summer 2027', head: 'Island holidays',
    stats: [{ v: '$899', l: 'Explorer|5 nights' }, { v: '$1,290', l: 'Classic|7 nights' }, { v: '$1,850', l: 'Deluxe|10 nights' }],
    items: ['Return flights', 'Airport transfers', 'Breakfast daily', 'Snorkel trip', '24/7 support', 'Free date change'], note: 'Prices per person, two sharing. Subject to availability.', phone: '+1 555 0102', web: 'wayfarer.example', labels: { photo: 'beach-07' },
  }, 'a4'),
  fl('fl4b-packages-trek', 'b4FlyerPackages', 'forest', 'grotesk-plex', ['Trekking packages flyer', 'ট্রেকিং প্যাকেজ ফ্লায়ার'], T('flyer', 'trekking', 'mountain', 'topic:nature'), 'en', {
    brand: 'Peak & Path', kicker: 'Guided treks', head: 'Walk the high trails',
    stats: [{ v: '$540', l: 'Lakes loop|3 days' }, { v: '$980', l: 'Ridge route|5 days' }, { v: '$1,640', l: 'Grand traverse|9 days' }],
    items: ['Certified guide', 'Mountain huts', 'All meals on trail', 'Luggage transfer', 'Permits', 'Rescue insurance'], note: 'Moderate fitness needed. Groups of 4 to 10.', phone: '+1 555 0157', web: 'peakandpath.example', labels: { photo: 'mountain-01' },
  }, 'a5'),
  fl('fl4b-opening-agency', 'b4FlyerOpening', 'sky', 'jakarta-jakarta', ['Travel agency opening flyer', 'ট্রাভেল এজেন্সি উদ্বোধন'], T('flyer', 'agency', 'grand opening'), 'en', {
    kicker: 'Open house', head: 'Plan your next trip in person', sub: 'Meet our travel planners, try the coffee, take home a free guidebook.', items: ['Free trip consultation', '$100 off any package', 'Prize draw: weekend for two', 'Visa and passport help'], icons: ['lucide:map', 'lucide:tag', 'lucide:gift', 'lucide:file-text'], date: 'Saturday 18 January', time: '10 AM – 5 PM', place: '88 Harbour Road', labels: { day: '18', month: 'Jan', week: 'Saturday', photo: 'travel-03' },
  }, 'a5'),
  po('po4b-frame-travel', 'b4PosterFrame', 'paper', 'cinzel-garamond', ['Travel poster', 'ভ্রমণ পোস্টার'], T('poster', 'destination', 'topic:retro'), 'en', {
    brand: 'Wayfarer Trips', kicker: 'Visit the lakes', head: 'Still Water Valley', sub: 'Six lakes, two villages and the best sunrise you will ever wake up for.', date: 'Trips run May to October', cta: 'wayfarer.example', labels: { photo: 'mountain-05' },
  }, 'a3'),
  po('po4b-swiss-travel', 'b4PosterSwiss', 'sky', 'grotesk-plex', ['Travel talk poster', 'ভ্রমণ আড্ডা পোস্টার'], T('poster', 'event', 'talk'), 'en', {
    kicker: 'Travel talk night', head: 'Around the world on a budget', sub: 'Three travellers share how they spent a year on the road for less than rent at home. Q&A and snacks after.', date: 'Wednesday 12 March', time: '7 PM', place: 'Wayfarer, 88 Harbour Road', brand: 'Wayfarer Trips', labels: { word: '365', photo: 'travel-05' },
  }, 'a4'),
  pl('pl4b-leaders-tours', 'b4PriceLeaders', 'ocean', 'dmserif-dmsans', ['Tour prices list', 'ট্যুর প্রাইস লিস্ট'], T('price list', 'tours', 'activities'), 'en', {
    brand: 'Saltwind Tours', head: 'Day trips & tours', sub: 'Prices per adult. Children under 12 half price.',
    items: ['# On the water', 'Sunset cruise|$45|2 hours', 'Snorkel reef trip|$65|Gear included', 'Kayak the bay|$35', '# On land', 'Old town walk|$20|With a local guide', 'Waterfall hike|$40|Lunch included', 'Night market food tour|$55', '# Private', 'Driver for a day|$140', 'Photo walk|$90'], phone: '+1 555 0102', web: 'saltwindtours.example', labels: { photo: 'beach-11' },
  }, 'a4'),
  cp('cp4b-ticket-travel', 'b4CouponTicket', 'ocean', 'bebas-inter', ['Travel voucher coupon', 'ট্রাভেল ভাউচার'], T('coupon', 'voucher', 'holiday'), 'en', {
    brand: 'Wayfarer Trips', off: '$100 OFF', head: 'Any package over $800', date: 'Book by 31 March · travel any time this year', cta: 'WANDER100',
  }, 'envelope-dl'),
  cp('cp4b-cut-tour', 'b4CouponCut', 'terracotta', 'dmserif-dmsans', ['Tour discount coupon', 'ট্যুর ডিসকাউন্ট কুপন'], T('coupon', 'tours'), 'en', {
    brand: 'Saltwind Tours', off: '10%', kicker: 'Off any tour', head: 'Explore the bay for less', date: 'Show at the harbour kiosk · valid this season', cta: 'BAY10',
  }, 'postcard'),
];
