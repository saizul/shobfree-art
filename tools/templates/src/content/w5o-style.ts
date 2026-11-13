/** W5-O fashion and faith posts / stories. Fictional labels, ateliers and congregations; multi-faith, respectful, no deities or faces, no quoted scripture. */
import type { Entry } from '../catalog.ts';
import { o } from './w5o-tags.ts';

const F = ['fashion post', 'style', 'outfit', 'clothing brand', 'boutique', 'lookbook'];
const R = ['faith community', 'worship', 'spiritual', 'community gathering', 'interfaith'];

export const W5O_FASHION: Entry[] = [
  /* ---------- runway ---------- */
  o('instagram-post', 'runway-fall', 'o5Runway', 'midnight', 'playfair-lato', 'Fashion Show Runway Instagram Post', 'fashion', [...F, 'fashion show', 'runway', 'catwalk', 'fashion week'], {
    kicker: 'Atelier Noor presents', head: 'Fall / Winter Show', sub: 'A collection in wool, velvet and light.', date: 'Sept 18, 7 PM', place: 'The Glasshouse, Pier 4', handle: '@ateliernoor' }, 'ig-post', true),
  o('instagram-post', 'runway-grad', 'o5Runway', 'royal', 'dmserif-dmsans', 'Graduate Fashion Show Runway Post', ['fashion', 'education'], [...F, 'graduate show', 'design school', 'students', 'runway'], {
    kicker: 'Riverton School of Design', head: 'Graduate Runway', sub: '24 designers. One night.', date: 'June 5, 6:30 PM', place: 'Main Hall', handle: '@rsd.fashion' }, 'ig-portrait'),
  o('facebook-post', 'runway-charity', 'o5Runway', 'crimson', 'playfair-lato', 'Charity Fashion Show Facebook Post', ['fashion', 'nonprofit'], [...F, 'charity fashion show', 'fundraiser', 'runway', 'gala'], {
    kicker: 'Style for a cause', head: 'Charity Runway Night', sub: 'All ticket sales support Riverton Youth Arts.', date: 'Oct 10, 7 PM', place: 'Harbor Ballroom', handle: 'styleforacause.example' }),
  o('facebook-post', 'runway-kids', 'o5Runway', 'dusk', 'poppins-dmsans', 'Kids Fashion Show Facebook Post', ['fashion', 'kids'], [...F, 'kids fashion', 'school event', 'runway', 'family'], {
    kicker: 'Hillside Primary PTA', head: 'Upcycled Fashion Show', sub: 'Outfits made from things we would have thrown away.', date: 'Friday, 3 PM', place: 'School gym', handle: 'hillsidepta.example' }, 'fb-portrait'),
  o('story', 'runway-story', 'o5Runway', 'midnight', 'cinzel-garamond', 'Runway Show Countdown Story', 'fashion', [...F, 'fashion show story', 'runway', 'tonight'], {
    kicker: 'Tonight', head: 'Maison Ivo SS27', sub: 'Doors open at 7. Live on our page at 8.', date: 'Thursday 8 PM', place: 'Studio 9, Mill Lane', handle: '@maisonivo' }, 'story', true),

  /* ---------- pattern ---------- */
  o('instagram-post', 'pattern-workshop', 'o5Pattern', 'paper', 'dmserif-dmsans', 'Sewing Workshop Pattern Instagram Post', ['fashion', 'education'], [...F, 'sewing', 'sewing class', 'workshop', 'diy fashion', 'dressmaking'], {
    kicker: 'Beginner friendly', head: 'Sew your first blouse', sub: 'Four Saturday mornings, machines provided.', date: 'Starts May 9', time: '10 AM to 1 PM', place: 'Thread & Co. Studio', cta: 'Book a place', handle: 'threadandco.example' }),
  o('instagram-post', 'pattern-release', 'o5Pattern', 'terracotta', 'playfair-lato', 'New Sewing Pattern Release Post', 'fashion', [...F, 'sewing pattern', 'pdf pattern', 'new release', 'handmade'], {
    kicker: 'New pattern', head: 'The Juniper Dress', sub: 'Sizes 2 to 30, printable at home.', date: 'Available now', cta: 'Get the pattern', handle: '@juniperpatterns', labels: { p1: 'Bodice, cut 2', p2: 'Sleeve, cut 2' } }, 'ig-portrait', true),
  o('facebook-post', 'pattern-repair', 'o5Pattern', 'stone', 'dmserif-dmsans', 'Clothing Repair Cafe Facebook Post', ['fashion', 'nature'], [...F, 'repair cafe', 'mending', 'sustainable fashion', 'community'], {
    kicker: 'Mend, do not spend', head: 'Clothing repair cafe', sub: 'Bring a torn favourite. Volunteers help you fix it.', date: 'Last Sunday monthly', time: '1 to 4 PM', place: 'Elm Street Library', handle: 'Free, all ages' }),
  o('facebook-post', 'pattern-kids', 'o5Pattern', 'blush', 'poppins-dmsans', 'Kids Sewing Camp Facebook Post', ['fashion', 'kids'], [...F, 'kids sewing', 'summer camp', 'crafts'], {
    kicker: 'Ages 9 to 13', head: 'Summer sewing camp', sub: 'Make a tote, a pillow and a bucket hat.', date: 'July 6 to 10', time: '9 AM to noon', place: 'Thread & Co. Studio', cta: 'Sign up', handle: 'threadandco.example' }, 'fb-portrait'),
  o('story', 'pattern-story', 'o5Pattern', 'paper', 'playfair-lato', 'Sew Along Story', 'fashion', [...F, 'sew along', 'sewing story', 'handmade'], {
    kicker: 'Sew-along week 2', head: 'Today: cutting the pieces', sub: 'Follow the grain line arrows and pin before you cut.', date: 'Live at 7 PM', cta: 'Join the sew-along', handle: '@juniperpatterns', labels: { p1: 'Front, cut 1', p2: 'Sleeve, cut 2' } }, 'story'),

  /* ---------- dress form ---------- */
  o('instagram-post', 'form-alter', 'o5DressForm', 'blush', 'playfair-lato', 'Tailoring Alterations Price List Post', ['fashion', 'business'], [...F, 'tailor', 'alterations', 'price list', 'tailoring'], {
    kicker: 'Neat Seams Tailoring', head: 'Alterations, done right', items: ['Hem trousers|$15', 'Take in a dress|$35', 'Replace a zip|$20', 'Shorten sleeves|$25'], cta: 'Walk-ins welcome', handle: '12 Market Row' }),
  o('instagram-post', 'form-bridal', 'o5DressForm', 'ivory', 'cormorant-vibes', 'Bridal Fittings Studio Instagram Post', ['fashion', 'love'], [...F, 'bridal', 'wedding dress', 'fittings', 'alterations'], {
    kicker: 'By appointment', head: 'Bridal fittings', sub: 'Three fittings, steam and press included.', items: ['First fitting|Free', 'Hem and bustle|$140', 'Strap changes|$60', 'Final press|$45', 'Veil trims|$30'], cta: 'Book a fitting', handle: '@ivoryandthread' }, 'ig-portrait'),
  o('facebook-post', 'form-made', 'o5DressForm', 'emerald', 'playfair-lato', 'Made to Measure Suits Facebook Post', ['fashion', 'business'], [...F, 'made to measure', 'suits', 'tailor'], {
    kicker: 'Hartley & Sons', head: 'Made-to-measure suits', items: ['Two-piece suit|$480', 'Shirt|$90', 'Waistcoat|$140', 'Trousers|$160'], cta: 'Book a measure', handle: 'hartleyandsons.example' }),
  o('facebook-post', 'form-upcycle', 'o5DressForm', 'mint', 'poppins-dmsans', 'Upcycling Studio Prices Facebook Post', ['fashion', 'nature'], [...F, 'upcycling', 'sustainable fashion', 'reworked'], {
    kicker: 'Second Stitch Studio', head: 'Give old clothes a new life', items: ['Crop and re-hem|$18', 'Patch and embroider|$25', 'Jeans to skirt|$40', 'Add pockets|$22', 'Resize a jacket|$55'], cta: 'Bring yours in', handle: '@secondstitch' }, 'fb-portrait', true),
  o('story', 'form-story', 'o5DressForm', 'lavender', 'playfair-lato', 'Tailor Services Story', 'fashion', [...F, 'tailor story', 'alterations', 'prices'], {
    kicker: 'Neat Seams Tailoring', head: 'Fits like it was made for you', items: ['Hem trousers|$15', 'Take in a shirt|$25', 'Replace a zip|$20', 'Shorten a coat|$45', 'Taper jeans|$30', 'Rush service|+$10'], handle: 'Open Tue to Sat, 10 to 6' }, 'story'),

  /* ---------- formula ---------- */
  o('instagram-post', 'formula-weekend', 'o5Formula', 'paper', 'montserrat-opensans', 'Outfit Formula Weekend Look Post', 'fashion', [...F, 'outfit formula', 'outfit ideas', 'styling tips', 'capsule wardrobe'], {
    kicker: 'Outfit formula', head: 'Easy weekend look', items: ['Striped tee', 'Canvas tote', 'Round sunglasses'], icons: ['lucide:shirt', 'lucide:shopping-bag', 'lucide:glasses'], sub: 'Coffee-run ready', handle: '@wardrobe.notes' }, 'ig-post', true),
  o('instagram-post', 'formula-office', 'o5Formula', 'slate', 'montserrat-opensans', 'Office Outfit Formula Instagram Post', ['fashion', 'business'], [...F, 'work outfit', 'office style', 'smart casual'], {
    kicker: 'Workwear formula', head: 'Smart casual, sorted', items: ['Crisp shirt', 'Leather bag', 'Classic watch'], icons: ['lucide:shirt', 'lucide:briefcase', 'lucide:watch'], sub: 'Meeting to dinner', handle: '@wardrobe.notes' }, 'ig-portrait'),
  o('facebook-post', 'formula-party', 'o5Formula', 'royal', 'poppins-dmsans', 'Party Outfit Formula Facebook Post', 'fashion', [...F, 'party outfit', 'evening look', 'styling'], {
    kicker: 'Saturday night', head: 'The party formula', items: ['Silk top', 'Statement ring', 'Mini clutch'], icons: ['lucide:shirt', 'lucide:gem', 'lucide:wallet'], sub: 'Effortless evening', handle: 'shoplumen.example' }),
  o('story', 'formula-travel', 'o5Formula', 'ocean', 'montserrat-opensans', 'Travel Outfit Formula Story', ['fashion', 'travel'], [...F, 'travel outfit', 'airport look', 'packing'], {
    kicker: 'Airport formula', head: 'Comfy but put together', items: ['Soft knit', 'Crossbody bag', 'Cap and shades'], icons: ['lucide:shirt', 'lucide:backpack', 'lucide:glasses'], sub: 'Ready for take-off', handle: '@packlight.style' }, 'story'),
  o('story', 'formula-thrift', 'o5Formula', 'terracotta', 'poppins-dmsans', 'Thrift Outfit Formula Story', ['fashion', 'retro'], [...F, 'thrift', 'secondhand', 'vintage finds'], {
    kicker: 'Thrift formula', head: 'Under $30, all secondhand', items: ['Vintage denim jacket', 'Market basket', 'Old school watch'], icons: ['lucide:shirt', 'lucide:shopping-basket', 'lucide:watch'], sub: 'Total: $27', handle: '@secondstitch' }, 'story', true),

  /* ---------- vertical ---------- */
  o('instagram-post', 'vertical-season', 'o5Vertical', 'ivory', 'playfair-lato', 'New Season Editorial Instagram Post', 'fashion', [...F, 'new collection', 'editorial', 'new season', 'magazine style'], {
    head: 'Soft tailoring for long autumn days', sub: 'The new edit is in store and online.', price: 'From $79', handle: 'shoplumen.example', labels: { photo: 'fashion-01', word: 'New season' } }),
  o('instagram-post', 'vertical-drop', 'o5Vertical', 'mono', 'bebas-inter', 'Collection Drop Editorial Post', 'fashion', [...F, 'drop', 'streetwear', 'limited edition'], {
    head: 'Capsule 04 drops Friday at noon', sub: 'Six pieces, small run.', price: 'Fri 12 PM', handle: '@northline.wear', labels: { photo: 'shoes-01', word: 'Drop 04', wf: 'anton' } }, 'ig-portrait'),
  o('facebook-post', 'vertical-sale', 'o5Vertical', 'blush', 'playfair-lato', 'End of Season Sale Editorial Facebook Post', ['fashion', 'ecommerce'], [...F, 'sale', 'end of season', 'discount'], {
    head: 'End of season, up to 40% off', sub: 'Knits, coats and boots while sizes last.', price: 'Up to 40% off', handle: 'shoplumen.example', labels: { photo: 'shoes-02', word: 'Last call' } }),
  o('story', 'vertical-story', 'o5Vertical', 'midnight', 'cinzel-garamond', 'Editorial Lookbook Story', 'fashion', [...F, 'lookbook story', 'editorial', 'new arrivals'], {
    head: 'The evening edit', sub: 'Velvet, satin and a little shine.', price: 'Shop the look', handle: '@maisonivo', labels: { photo: 'fashion-02', word: 'Lookbook' } }, 'story'),
  o('story', 'vertical-local', 'o5Vertical', 'forest', 'playfair-lato', 'Local Designer Market Story', ['fashion', 'business'], [...F, 'local designers', 'pop-up market', 'makers'], {
    head: 'Twenty local designers, one weekend', sub: 'Sat and Sun, 10 to 5 at the Old Mill.', price: 'Free entry', handle: '@makersmill', labels: { photo: 'fashion-04', word: 'Pop-up' } }, 'story', true),
];

export const W5O_FAITH: Entry[] = [
  /* ---------- service ---------- */
  o('instagram-post', 'service-week', 'o5Service', 'ivory', 'cinzel-garamond', 'Weekly Service Times Instagram Post', 'religion', [...R, 'service times', 'church', 'weekly schedule', 'welcome'], {
    kicker: 'All are welcome', head: 'Grace Community Church', items: ['Sunday|9:30 AM|Morning worship', 'Wednesday|7 PM|Midweek prayer', 'Friday|6 PM|Youth night'], place: '44 Linden Avenue, Riverton', handle: 'gracecommunity.example' }),
  o('instagram-post', 'service-masjid', 'o5Service', 'emerald', 'cinzel-garamond', 'Masjid Weekly Programs Instagram Post', 'religion', [...R, 'mosque', 'masjid', 'jumuah', 'weekly programs'], {
    kicker: 'Weekly programs', head: 'Riverton Islamic Center', items: ['Friday|1:15 PM|Jumuah prayer', 'Saturday|10 AM|Weekend school', 'Sunday|5 PM|Community circle', 'Tuesday|7 PM|Sisters study group'], place: '9 Orchard Road, Riverton', handle: 'rivertonic.example' }, 'ig-portrait'),
  o('facebook-post', 'service-temple', 'o5Service', 'puja', 'cinzel-garamond', 'Temple Weekly Schedule Facebook Post', 'religion', [...R, 'temple', 'mandir', 'aarti', 'weekly schedule'], {
    kicker: 'Weekly schedule', head: 'Shanti Community Temple', items: ['Daily|7 AM|Morning aarti', 'Saturday|11 AM|Bhajan circle', 'Sunday|1 PM|Community lunch'], place: '120 River Road, Mapleton', handle: 'shantitemple.example' }),
  o('facebook-post', 'service-synagogue', 'o5Service', 'sky', 'cinzel-garamond', 'Synagogue Shabbat Times Facebook Post', 'religion', [...R, 'synagogue', 'shabbat', 'services'], {
    kicker: 'Shabbat and weekday', head: 'Beth Shalom Riverton', items: ['Friday|6:30 PM|Kabbalat Shabbat', 'Saturday|9:30 AM|Shabbat morning', 'Sunday|10 AM|Hebrew school', 'Thursday|7 PM|Adult learning'], place: '18 Cedar Lane, Riverton', handle: 'bethshalom.example' }, 'fb-portrait', true),
  o('story', 'service-story', 'o5Service', 'lavender', 'cinzel-garamond', 'Service Times Story', 'religion', [...R, 'service times story', 'gurdwara', 'langar'], {
    kicker: 'Everyone welcome', head: 'Mapleton Gurdwara Sahib', items: ['Daily|6 AM|Morning prayers', 'Daily|7 PM|Evening prayers', 'Sunday|11 AM|Kirtan', 'Sunday|1 PM|Langar, free meal', 'Saturday|10 AM|Punjabi class'], place: '61 Mill Street, Mapleton', handle: 'mapletongurdwara.example' }, 'story'),

  /* ---------- candles ---------- */
  o('instagram-post', 'candles-interfaith', 'o5Candles', 'royal', 'cormorant-vibes', 'Interfaith Prayer Evening Candles Post', 'religion', [...R, 'interfaith', 'prayer evening', 'candles', 'peace'], {
    kicker: 'Interfaith evening', head: 'A night of shared prayer', sub: 'Seven communities, one room, many voices.', date: 'Sunday, June 7', time: '7 PM', place: 'Riverton Civic Hall', handle: 'rivertoninterfaith.example' }, 'ig-post', true),
  o('instagram-post', 'candles-advent', 'o5Candles', 'forest', 'cinzel-garamond', 'Candlelight Service Instagram Post', ['religion', 'celebration'], [...R, 'candlelight service', 'carols', 'winter'], {
    kicker: 'Candlelight service', head: 'Carols by candlelight', sub: 'Bring the family. Hot cider after.', date: 'December 20', time: '6 PM', place: 'St. Brigid’s Chapel', handle: 'stbrigids.example', labels: { n: '4' } }, 'ig-portrait'),
  o('facebook-post', 'candles-peace', 'o5Candles', 'midnight', 'cormorant-vibes', 'Peace Vigil Candles Facebook Post', ['religion', 'nonprofit'], [...R, 'peace vigil', 'candlelight', 'community'], {
    kicker: 'Community vigil', head: 'Light a candle for peace', sub: 'Silence, music and short readings from many traditions.', date: 'Friday, 8 PM', place: 'Riverside Park bandstand', handle: 'Open to everyone', labels: { n: '6' } }),
  o('facebook-post', 'candles-diwali', 'o5Candles', 'puja', 'cinzel-garamond', 'Festival of Lights Gathering Facebook Post', ['religion', 'celebration'], [...R, 'festival of lights', 'lamps', 'community celebration'], {
    kicker: 'Festival of lights', head: 'Community lamp lighting', sub: 'Sweets, music and lamps for every family.', date: 'November 8', time: '6:30 PM', place: 'Shanti Community Temple', handle: 'shantitemple.example', labels: { n: '7' } }, 'fb-portrait'),
  o('story', 'candles-story', 'o5Candles', 'royal', 'cormorant-vibes', 'Evening Prayer Candles Story', 'religion', [...R, 'evening prayer', 'candles story', 'quiet'], {
    kicker: 'Evening prayer', head: 'Pause. Breathe. Pray.', sub: 'Twenty quiet minutes every Thursday.', date: 'Thursdays', time: '8 PM', place: 'Grace Community Church', handle: 'gracecommunity.example' }, 'story'),

  /* ---------- window ---------- */
  o('instagram-post', 'window-reflect', 'o5Window', 'ivory', 'cormorant-vibes', 'Daily Reflection Glass Window Post', ['religion', 'motivation'], [...R, 'daily reflection', 'inspiration', 'stained glass', 'quote'], {
    kicker: 'Daily reflection', quote: 'Light passes through many colours and is still one light.', author: 'Reflection for Monday', handle: 'rivertoninterfaith.example' }),
  o('instagram-post', 'window-gratitude', 'o5Window', 'lavender', 'cormorant-vibes', 'Gratitude Reflection Window Instagram Post', ['religion', 'motivation'], [...R, 'gratitude', 'reflection', 'thankful'], {
    kicker: 'A thought for today', quote: 'Begin with thanks, and the day has already given you something.', author: 'Weekly reflection', handle: '@quietchapel' }, 'ig-portrait', true),
  o('facebook-post', 'window-restore', 'o5Window', 'stone', 'cinzel-garamond', 'Window Restoration Appeal Facebook Post', ['religion', 'nonprofit'], [...R, 'restoration', 'appeal', 'heritage', 'fundraising'], {
    kicker: 'Restoration appeal', head: 'Help us restore the west window', author: 'Goal: $18,000 by Easter', handle: 'stbrigids.example' }),
  o('facebook-post', 'window-open', 'o5Window', 'sky', 'cormorant-vibes', 'Open Doors Heritage Day Facebook Post', ['religion', 'education'], [...R, 'open day', 'heritage', 'architecture', 'tours'], {
    kicker: 'Heritage open day', head: 'Come see the windows up close', author: 'Saturday tours at 11 AM and 2 PM', handle: 'stbrigids.example' }, 'fb-portrait'),
  o('story', 'window-story', 'o5Window', 'ivory', 'cormorant-vibes', 'Reflection Window Story', ['religion', 'motivation'], [...R, 'reflection story', 'calm', 'daily thought'], {
    kicker: 'Sunday thought', quote: 'Be the quiet that someone else needs today.', author: 'From our community', handle: '@quietchapel' }, 'story'),

  /* ---------- unity ---------- */
  o('instagram-post', 'unity-week', 'o5Unity', 'paper', 'dmserif-dmsans', 'Interfaith Harmony Week Instagram Post', 'religion', [...R, 'interfaith harmony', 'unity', 'diversity', 'community'], {
    kicker: 'Interfaith harmony week', head: 'Many faiths. One neighborhood.', sub: 'Open houses, shared meals and a walk of friendship.', date: 'Feb 1 to 7', place: 'Across Riverton', handle: 'rivertoninterfaith.example' }, 'ig-post', true),
  o('instagram-post', 'unity-meal', 'o5Unity', 'terracotta', 'playfair-lato', 'Shared Community Meal Instagram Post', ['religion', 'food'], [...R, 'community meal', 'potluck', 'iftar', 'shared table'], {
    kicker: 'Everyone at the table', head: 'Shared community dinner', sub: 'Bring a dish from your tradition, or just bring yourself.', date: 'Saturday, 6 PM', place: 'Riverton Islamic Center', handle: 'rivertonic.example' }, 'ig-portrait'),
  o('facebook-post', 'unity-volunteer', 'o5Unity', 'mint', 'dmserif-dmsans', 'Faith Groups Volunteer Day Facebook Post', ['religion', 'nonprofit'], [...R, 'volunteer day', 'service', 'community service'], {
    kicker: 'Faith in action', head: 'Neighbors serving neighbors', sub: 'Six congregations team up to paint the shelter.', date: 'May 16, 9 AM', place: 'Harbor Family Shelter', handle: 'Sign up at faithinaction.example' }),
  o('story', 'unity-story', 'o5Unity', 'sky', 'dmserif-dmsans', 'Interfaith Walk Story', 'religion', [...R, 'peace walk', 'interfaith', 'unity story'], {
    kicker: 'Walk of friendship', head: 'Walk with us', sub: 'From the temple to the church to the mosque, three stops, one city.', date: 'Sunday 2 PM', place: 'Start: Shanti Temple', handle: 'rivertoninterfaith.example' }, 'story'),
  o('story', 'unity-youth', 'o5Unity', 'lavender', 'poppins-dmsans', 'Interfaith Youth Night Story', ['religion', 'kids'], [...R, 'youth group', 'teens', 'interfaith'], {
    kicker: 'Ages 13 to 18', head: 'Interfaith youth night', sub: 'Games, pizza and real questions.', date: 'Friday 7 PM', place: 'Beth Shalom Hall', handle: 'Free, all welcome' }, 'story'),

  /* ---------- reflect ---------- */
  o('instagram-post', 'reflect-study', 'o5Reflect', 'paper', 'cinzel-garamond', 'Study Circle Open Book Instagram Post', ['religion', 'education'], [...R, 'study group', 'bible study', 'reading circle', 'learning'], {
    kicker: 'Wednesday study circle', quote: 'Read slowly. Ask freely. Listen kindly.', head: 'Study circle', date: 'Wednesdays', time: '7 PM', place: 'Grace Community Church', handle: 'gracecommunity.example' }),
  o('instagram-post', 'reflect-morning', 'o5Reflect', 'blush', 'cinzel-garamond', 'Morning Reflection Open Book Post', ['religion', 'motivation'], [...R, 'morning reflection', 'devotional', 'quiet time'], {
    kicker: 'Morning reflection', quote: 'Today, choose patience before the first word.', head: 'Quiet time', date: 'Daily on our page', handle: '@quietchapel' }, 'ig-portrait', true),
  o('facebook-post', 'reflect-library', 'o5Reflect', 'forest', 'cinzel-garamond', 'Faith Library Book Club Facebook Post', ['religion', 'education'], [...R, 'book club', 'library', 'reading'], {
    kicker: 'Community library', quote: 'Every tradition has a story worth hearing.', head: 'Faiths book club', date: 'First Monday monthly', time: '6:30 PM', place: 'Elm Street Library', handle: 'Free, all welcome' }),
  o('facebook-post', 'reflect-class', 'o5Reflect', 'sky', 'cinzel-garamond', 'Weekend Religious School Facebook Post', ['religion', 'kids'], [...R, 'weekend school', 'kids classes', 'sunday school'], {
    kicker: 'Enrolling now', quote: 'Stories, songs and kindness for growing hearts.', head: 'Weekend school', date: 'Sundays from Sept 13', time: '10 AM', place: 'Beth Shalom Riverton', handle: 'bethshalom.example' }, 'fb-portrait'),
  o('story', 'reflect-story', 'o5Reflect', 'ivory', 'cinzel-garamond', 'Daily Reflection Book Story', ['religion', 'motivation'], [...R, 'reflection story', 'devotional', 'calm'], {
    kicker: 'Thought for the week', quote: 'Make room at your table, and your heart grows to fit it.', head: 'Weekly thought', date: 'Shared every Monday', handle: 'rivertoninterfaith.example' }, 'story'),
];
