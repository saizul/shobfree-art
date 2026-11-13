/** W5-Q web banners (1200 × 628) and Facebook covers (1640 × 624). Fictional brands, *.example sites. */
import type { Entry } from '../catalog.ts';
import { mk, F_BN } from './w5q-tags.ts';

const bn = mk('banner', F_BN, 'web-banner');
const FB = 'fb-cover';

export const W5Q_BN: Entry[] = [
  // ---- 1. Slash
  bn('bn5q-slash-coffee', 'q5BnSlash', 'terracotta', 'dmserif-dmsans', 'Coffee Shop Slanted Photo Web Banner', ['food', 'lifestyle'], ['coffee banner', 'cafe website', 'hero image', 'brown', 'photo banner', 'new menu'], {
    brand: 'Elm Street Roasters', kicker: 'New autumn menu', head: 'Spiced lattes are back', sub: 'Cinnamon, cardamom and our house espresso.', cta: 'See the menu', labels: { photo: 'coffee' } }),
  bn('bn5q-slash-gym', 'q5BnSlash', 'lime', 'anton-roboto', 'Gym Slanted Photo Facebook Cover', ['fitness', 'bold'], ['gym cover', 'fitness page', 'facebook header', 'neon', 'dark', 'photo banner'], {
    brand: 'Pulse Yard', kicker: 'Strength & conditioning', head: 'Stronger every week', sub: 'Coaching, classes and a 24/7 open floor.', cta: 'Free trial week', labels: { photo: 'fitness' } }, FB),
  bn('bn5q-slash-travel', 'q5BnSlash', 'ocean', 'jakarta-jakarta', 'Travel Deals Slanted Web Banner', ['travel', 'nature'], ['travel banner', 'holiday deals', 'website header', 'teal', 'photo banner', 'tour operator'], {
    brand: 'Bluefin Journeys', kicker: 'Spring departures', head: 'Island hopping from $890', sub: 'Small groups, local guides, all ferries included.', cta: 'View trips', labels: { photo: 'beach' } }),
  bn('bn5q-slash-realty', 'q5BnSlash', 'slate', 'poppins-dmsans', 'Real Estate Slanted Facebook Cover', ['real-estate', 'business'], ['estate agent cover', 'realtor facebook', 'property header', 'teal', 'photo banner', 'homes'], {
    brand: 'Keystone Homes', kicker: 'Independent estate agents', head: 'Sell with people who know your street', cta: 'Free valuation', labels: { photo: 'homes' } }, FB),
  bn('bn5q-slash-florist', 'q5BnSlash', 'blush', 'playfair-lato', 'Florist Slanted Photo Web Banner', ['nature', 'love'], ['florist banner', 'flower delivery', 'website hero', 'pink', 'photo banner', 'bouquets'], {
    brand: 'Bloom & Bramble', kicker: 'Same-day delivery', head: 'Seasonal bouquets, hand-tied', sub: 'Order by 2 pm for delivery today.', cta: 'Shop flowers', labels: { photo: 'flowers' } }),
  // ---- 2. Float
  bn('bn5q-float-launch', 'q5BnFloat', 'lavender', 'jakarta-jakarta', 'Product Launch Floating Shapes Banner', ['technology', 'celebration'], ['launch banner', 'announcement', 'geometric', 'purple', 'website header', 'new feature'], {
    kicker: 'Introducing', head: 'Ledgerly 3.0 is here', sub: 'Faster invoices, smarter reports and a brand-new mobile app.', cta: 'See what’s new' }),
  bn('bn5q-float-sale', 'q5BnFloat', 'candy', 'fredoka-nunito', 'Spring Sale Floating Confetti Banner', ['ecommerce', 'celebration'], ['sale banner', 'spring sale', 'confetti', 'pink', 'shop header', 'promotion'], {
    kicker: 'This weekend only', head: 'Spring sale up to 50% off', sub: 'Dresses, shoes and homeware from Halden & Co.', cta: 'Shop the sale' }),
  bn('bn5q-float-event', 'q5BnFloat', 'sunshine', 'grotesk-plex', 'Event Announcement Floating Facebook Cover', ['music', 'celebration'], ['event cover', 'festival header', 'facebook cover', 'yellow', 'geometric', 'save the date'], {
    kicker: '25 to 27 July · Sunfield Park', head: 'Sunfield Festival 2027', sub: 'Forty acts, three stages, one summer weekend.', cta: 'Get tickets' }, FB),
  bn('bn5q-float-community', 'q5BnFloat', 'mint', 'poppins-dmsans', 'Community Group Floating Facebook Cover', ['nonprofit', 'lifestyle'], ['community group', 'facebook group cover', 'neighbourhood', 'green', 'friendly', 'club header'], {
    kicker: 'Elm Street neighbours', head: 'Good things happen here', sub: 'Swaps, clean-ups, street parties and help when you need it.', cta: 'Join the group' }, FB),
  bn('bn5q-float-webinar', 'q5BnFloat', 'midnight', 'grotesk-plex', 'Dark Floating Shapes Course Banner', ['education', 'technology'], ['online course', 'course banner', 'learning platform', 'dark blue', 'geometric', 'enrol now'], {
    kicker: 'New online course', head: 'Data skills for beginners', sub: 'Six weeks, one hour a week, no maths degree needed.', cta: 'Enrol free' }),
  // ---- 3. Webinar
  bn('bn5q-web-marketing', 'q5BnWebinar', 'sky', 'jakarta-jakarta', 'Marketing Webinar Speakers Banner', ['marketing', 'business'], ['webinar banner', 'online event', 'speakers', 'blue', 'registration', 'live session'], {
    kicker: 'Free live webinar', head: 'Email that people actually open', sub: 'Subject lines, timing and tiny tests that add up.', date: 'Thu 21 May', time: '1 pm EST', cta: 'Save my seat', labels: { day: '21', month: 'May', speakers: 'Ana Rivera|Head of Growth;Tom Okafor|Email Lead' } }),
  bn('bn5q-web-finance', 'q5BnWebinar', 'emerald', 'dmserif-dmsans', 'Finance Webinar Facebook Cover', ['finance', 'education'], ['webinar cover', 'money talk', 'facebook event', 'green', 'gold', 'speakers'], {
    kicker: 'Money matters live', head: 'Your first home: a plain-English guide', sub: 'Deposits, mortgages and the costs nobody mentions.', date: 'Tue 9 Sept', time: '7 pm', cta: 'Register free', labels: { day: '09', month: 'Sept', speakers: 'Grace Lin|Mortgage adviser;Omar Reyes|Estate agent' } }, FB),
  bn('bn5q-web-design', 'q5BnWebinar', 'coral', 'grotesk-plex', 'Design Talk Webinar Banner', ['business', 'technology'], ['design webinar', 'creative talk', 'online event', 'coral', 'speakers', 'live q&a'], {
    kicker: 'Studio talks', head: 'Building a brand on a small budget', sub: 'Two designers share what really matters.', date: 'Wed 4 June', time: '6 pm', cta: 'Join live', labels: { day: '04', month: 'June', speakers: 'Mira Kova|Studio Nine;Leo Park|Pixel Pier' } }),
  bn('bn5q-web-health', 'q5BnWebinar', 'mint', 'poppins-dmsans', 'Health Webinar Banner', ['health', 'education'], ['health webinar', 'wellbeing talk', 'online session', 'green', 'clinic event', 'speakers'], {
    kicker: 'Wellbeing hour', head: 'Sleep better in 30 days', sub: 'Simple habits backed by research.', date: 'Mon 12 Jan', time: '12:30 pm', cta: 'Book your place', labels: { day: '12', month: 'Jan', speakers: 'Dr. Ruth Abara|Sleep clinic' } }),
  bn('bn5q-web-tech', 'q5BnWebinar', 'lime', 'grotesk-plex', 'Developer Livestream Facebook Cover', ['technology', 'bold'], ['livestream cover', 'developer event', 'tech talk', 'neon', 'dark', 'speakers'], {
    kicker: 'Harbour Devs live', head: 'Ship small, ship often', sub: 'Feature flags, tiny releases and calm deploys.', date: 'Tue 18 Feb', time: '6:30 pm', cta: 'Set a reminder', labels: { day: '18', month: 'Feb', speakers: 'Priya Raman|CTO, Ledgerly;Sam Ortiz|Bytewise' } }, FB),
  // ---- 4. Percent
  bn('bn5q-pct-fashion', 'q5BnPercent', 'crimson', 'anton-roboto', 'Fashion Sale Percent Off Banner', ['fashion', 'ecommerce'], ['sale banner', 'percent off', 'discount', 'red', 'clothing sale', 'promo code'], {
    kicker: 'End of season', head: 'Everything must go', sub: 'Coats, knits and boots from last season.', cta: 'Shop now', price: '$39', old: '$89', labels: { offer: '40%|OFF', code: 'LAST40', photo: 'fashion' } }),
  bn('bn5q-pct-shoes', 'q5BnPercent', 'sunshine', 'bebas-inter', 'Sneaker Sale Percent Banner', ['fashion', 'bold'], ['shoe sale', 'sneakers', 'discount banner', 'yellow', 'promo', 'online store'], {
    kicker: 'Weekend drop', head: 'Fresh kicks, lower prices', sub: 'Running, court and everyday styles.', cta: 'Grab a pair', labels: { offer: '30%|OFF', code: 'KICKS30', photo: 'shoes' } }),
  bn('bn5q-pct-beauty', 'q5BnPercent', 'blush', 'playfair-lato', 'Skincare Discount Facebook Cover', ['beauty', 'ecommerce'], ['skincare sale', 'beauty discount', 'facebook cover', 'pink', 'cosmetics', 'promo code'], {
    kicker: 'Glow week', head: 'Your skin deserves a treat', sub: 'Serums, masks and gift sets.', cta: 'Shop skincare', price: '$24', labels: { offer: '25%|OFF', code: 'GLOW25', photo: 'beauty' } }, FB),
  bn('bn5q-pct-food', 'q5BnPercent', 'coral', 'fredoka-nunito', 'Food Delivery Discount Banner', ['food', 'ecommerce'], ['food delivery', 'first order discount', 'app promo', 'orange', 'restaurant', 'promo code'], {
    kicker: 'First order offer', head: 'Dinner, delivered for less', sub: 'From fifty local kitchens.', cta: 'Order now', labels: { offer: '50%|OFF', code: 'HELLO50', photo: 'food' } }),
  bn('bn5q-pct-home', 'q5BnPercent', 'paper', 'dmserif-dmsans', 'Homeware Sale Percent Banner', ['lifestyle', 'ecommerce'], ['homeware sale', 'interior decor', 'discount banner', 'cream', 'furniture', 'online shop'], {
    kicker: 'Home refresh', head: 'Cosy corners, smaller prices', sub: 'Lamps, throws and ceramics.', cta: 'Explore the edit', price: '$45', old: '$65', labels: { offer: '20%|OFF', code: 'COSY20', photo: 'interior' } }),
  // ---- 5. Timer
  bn('bn5q-timer-flash', 'q5BnTimer', 'boishakh', 'anton-roboto', 'Flash Sale Countdown Web Banner', ['ecommerce', 'bold'], ['flash sale', 'countdown', 'timer banner', 'red', 'limited time', 'urgency'], {
    kicker: 'Flash sale', head: 'Half price on bestsellers', sub: 'Thousands of items, while the clock runs.', cta: 'Shop the sale', labels: { timer: '00|11|42|07' } }),
  bn('bn5q-timer-launch', 'q5BnTimer', 'midnight', 'grotesk-plex', 'Product Launch Countdown Banner', ['technology', 'business'], ['launch countdown', 'coming soon', 'timer', 'dark blue', 'product reveal', 'waitlist'], {
    kicker: 'Coming soon', head: 'Something new is landing', sub: 'Join the waitlist for early access.', cta: 'Join the waitlist', labels: { timer: '06|18|30|00', ends: 'Launching in' } }),
  bn('bn5q-timer-event', 'q5BnTimer', 'royal', 'dmserif-dmsans', 'Event Countdown Facebook Cover', ['music', 'celebration'], ['event countdown', 'festival timer', 'facebook cover', 'purple', 'gold', 'tickets'], {
    kicker: 'Quayside Jazz · 9 & 10 Aug', head: 'The countdown is on', sub: 'Early-bird tickets end when the timer does.', cta: 'Get tickets', labels: { timer: '12|04|15|30', ends: 'Early bird ends in' } }, FB),
  bn('bn5q-timer-course', 'q5BnTimer', 'ocean', 'jakarta-jakarta', 'Course Enrolment Countdown Banner', ['education', 'business'], ['enrolment deadline', 'course countdown', 'timer banner', 'teal', 'last chance', 'online learning'], {
    kicker: 'Harbour Code School', head: 'Applications close soon', sub: 'Our March cohort has eight seats left.', cta: 'Apply now', labels: { timer: '03|09|21|45', ends: 'Applications close in' } }),
  bn('bn5q-timer-black', 'q5BnTimer', 'mono', 'bebas-inter', 'Weekend Deal Countdown Facebook Cover', ['ecommerce', 'minimal'], ['weekend deal', 'countdown', 'black and white', 'facebook cover', 'sale timer', 'limited offer'], {
    kicker: 'Weekend deal', head: 'Free shipping on everything', sub: 'No minimum spend until Sunday midnight.', cta: 'Start shopping', labels: { timer: '01|22|10|05' } }, FB),
  // ---- 6. Device
  bn('bn5q-device-saas', 'q5BnDevice', 'sky', 'jakarta-jakarta', 'SaaS Dashboard Mockup Web Banner', ['technology', 'business'], ['saas banner', 'app mockup', 'dashboard', 'blue', 'software', 'free trial'], {
    kicker: 'Accounting for small teams', head: 'Your books, done in minutes', sub: 'Invoices, payroll and tax in one place.', items: ['Bank feeds', 'Payroll', 'Tax ready'], cta: 'Start free trial' }),
  bn('bn5q-device-analytics', 'q5BnDevice', 'lime', 'grotesk-plex', 'Analytics Tool Dark Web Banner', ['technology', 'marketing'], ['analytics banner', 'dashboard mockup', 'marketing tool', 'dark', 'neon', 'data'], {
    kicker: 'Privacy-friendly analytics', head: 'See what matters, skip the rest', sub: 'Simple charts, no cookies needed.', items: ['No cookies', 'Live view', 'Weekly email'], cta: 'Try it free' }),
  bn('bn5q-device-shop', 'q5BnDevice', 'coral', 'poppins-dmsans', 'Online Store Builder Facebook Cover', ['ecommerce', 'technology'], ['store builder', 'ecommerce platform', 'facebook cover', 'coral', 'browser mockup', 'small business'], {
    kicker: 'Sell online in an afternoon', head: 'Launch your shop today', sub: 'Beautiful themes, payments built in.', items: ['No code', 'Payments', 'Shipping labels'], cta: 'Build your store' }, FB),
  bn('bn5q-device-booking', 'q5BnDevice', 'mint', 'poppins-dmsans', 'Booking Software Web Banner', ['business', 'health'], ['booking software', 'appointment app', 'salon software', 'green', 'browser mockup', 'scheduling'], {
    kicker: 'For salons, clinics and studios', head: 'Bookings that run themselves', sub: 'Online booking, reminders and payments.', items: ['24/7 booking', 'SMS reminders', 'Deposits'], cta: 'Book a demo' }),
  bn('bn5q-device-learn', 'q5BnDevice', 'lavender', 'jakarta-jakarta', 'Learning Platform Web Banner', ['education', 'technology'], ['e-learning', 'course platform', 'browser mockup', 'purple', 'online school', 'lms'], {
    kicker: 'Teach online', head: 'Your course, your way', sub: 'Videos, quizzes and certificates in one tidy place.', items: ['Video lessons', 'Quizzes', 'Certificates'], cta: 'Create a course' }),
  // ---- 7. Subscribe
  bn('bn5q-sub-recipes', 'q5BnSubscribe', 'paper', 'dmserif-dmsans', 'Recipe Newsletter Signup Banner', ['food', 'lifestyle'], ['newsletter signup', 'email subscribe', 'recipe blog', 'cream', 'envelope', 'mailing list'], {
    kicker: 'Sunday supper club', head: 'One great recipe every Sunday', sub: 'Seasonal, simple and tested in a tiny kitchen.', cta: 'Subscribe', labels: { field: 'Your email address' } }),
  bn('bn5q-sub-tech', 'q5BnSubscribe', 'midnight', 'grotesk-plex', 'Tech Newsletter Subscribe Banner', ['technology', 'news'], ['tech newsletter', 'subscribe banner', 'email list', 'dark blue', 'envelope', 'weekly digest'], {
    kicker: 'The Friday Diff', head: 'Five links worth your time', sub: 'A short weekly digest for curious developers.', cta: 'Get it free' }),
  bn('bn5q-sub-shop', 'q5BnSubscribe', 'candy', 'fredoka-nunito', 'Shop Newsletter Discount Facebook Cover', ['ecommerce', 'fashion'], ['newsletter offer', 'email discount', 'facebook cover', 'pink', 'envelope', 'join the list'], {
    kicker: 'Join the list', head: 'Get 15% off your first order', sub: 'Plus early access to every new drop.', cta: 'Sign me up' }, FB),
  bn('bn5q-sub-travel', 'q5BnSubscribe', 'ocean', 'jakarta-jakarta', 'Travel Newsletter Signup Banner', ['travel', 'nature'], ['travel newsletter', 'deals email', 'subscribe', 'teal', 'envelope', 'holiday ideas'], {
    kicker: 'Wanderlust weekly', head: 'Trip ideas in your inbox', sub: 'Hidden places, honest tips and the odd flash deal.', cta: 'Subscribe' }),
  bn('bn5q-sub-nonprofit', 'q5BnSubscribe', 'emerald', 'playfair-lato', 'Charity Newsletter Signup Banner', ['nonprofit', 'nature'], ['charity newsletter', 'supporter updates', 'subscribe', 'green', 'gold', 'envelope'], {
    kicker: 'Greenway Trust', head: 'Follow the woodland grow', sub: 'Seasonal updates from the river valley, four times a year.', cta: 'Keep me posted' }),
  // ---- 8. Polaroids
  bn('bn5q-pol-travel', 'q5BnPolaroid', 'sunshine', 'grotesk-plex', 'Travel Blog Polaroid Facebook Cover', ['travel', 'lifestyle'], ['travel blog cover', 'photo collage', 'facebook cover', 'yellow', 'polaroids', 'adventure'], {
    kicker: 'Notes from the road', head: 'Two backpacks, one big year', sub: 'Stories, maps and photos from 14 countries.', cta: 'Read the blog', labels: { photo: 'travel,mountain,beach' } }, FB),
  bn('bn5q-pol-bakery', 'q5BnPolaroid', 'terracotta', 'dmserif-dmsans', 'Bakery Polaroid Web Banner', ['food', 'lifestyle'], ['bakery banner', 'photo collage', 'website header', 'terracotta', 'polaroids', 'artisan'], {
    kicker: 'Golden Crumb Bakery', head: 'Baked by hand, every morning', sub: 'Sourdough, pastries and celebration cakes.', cta: 'Pre-order now', labels: { photo: 'bakery,coffee,bakery' } }),
  bn('bn5q-pol-wedding', 'q5BnPolaroid', 'blush', 'cormorant-vibes', 'Wedding Photographer Polaroid Cover', ['love', 'elegant'], ['wedding photographer', 'photo collage', 'facebook cover', 'pink', 'polaroids', 'portfolio'], {
    kicker: 'Wedding photography', head: 'Moments you will want to keep', sub: 'Relaxed, natural photos of your day.', cta: 'Check dates', labels: { photo: 'wedding,flowers,wedding' } }, FB),
  bn('bn5q-pol-garden', 'q5BnPolaroid', 'forest', 'oswald-sourcesans', 'Garden Club Polaroid Web Banner', ['nature', 'lifestyle'], ['garden club', 'plant swap', 'photo collage', 'green', 'polaroids', 'community'], {
    kicker: 'Fernhill Garden Club', head: 'Grow, swap and share', sub: 'Monthly meet-ups, seed swaps and open gardens.', cta: 'Join the club', labels: { photo: 'plants,flowers,nature' } }),
  bn('bn5q-pol-school', 'q5BnPolaroid', 'sky', 'fredoka-nunito', 'School Memories Polaroid Web Banner', ['education', 'kids'], ['school banner', 'yearbook', 'photo collage', 'blue', 'polaroids', 'class memories'], {
    kicker: 'Brookside Academy', head: 'What a year it has been', sub: 'Trips, plays, sports days and a lot of glitter.', cta: 'View the gallery', labels: { photo: 'school,nature,books' } }),
];
