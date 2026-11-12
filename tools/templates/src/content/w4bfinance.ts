/** W4-B personal finance & small business money templates (English). General education only; firms, people, figures and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const ig = def('instagram-post'), fb = def('facebook-post'), st = def('story'), pin = def('pinterest-pin');
const sa = def('sale'), bn = def('banner'), fl = def('flyer'), po = def('poster'), cp = def('coupon'), pl = def('price-list');
const T = (...t: string[]) => ['topic:finance', ...t];
const NOTE = 'General education, not financial advice.';

export const W4B_FINANCE: Entry[] = [
  ig('ig4b-stat-savings', 'b4StatDonut', 'forest', 'grotesk-plex', ['Savings rule post', 'সঞ্চয়ের নিয়ম পোস্ট'], T('savings', 'budget', 'education'), 'en', {
    brand: 'Brightpath Money', kicker: 'The 50/30/20 idea', stats: [{ v: '20%', l: 'to savings' }], head: 'Pay yourself first: move 20% to savings on payday', sub: 'Half for needs, 30% for wants, 20% for future you. Adjust it to fit your life.', note: NOTE,
  }),
  ig('ig4b-stat-emergency', 'b4StatDonut', 'sky', 'jakarta-jakarta', ['Emergency fund post', 'ইমার্জেন্সি ফান্ড পোস্ট'], T('emergency fund', 'savings', 'education'), 'en', {
    brand: 'Brightpath Money', kicker: 'Safety net', stats: [{ v: '50%', l: 'of the way there' }], head: 'Halfway to three months of expenses? Keep going.', sub: 'Keep the fund in a separate account you do not see every day.', note: NOTE,
  }, 'ig-portrait'),
  ig('ig4b-compare-cards', 'b4Compare', 'midnight', 'grotesk-plex', ['Debit vs credit post', 'ডেবিট বনাম ক্রেডিট পোস্ট'], T('education', 'cards', 'banking'), 'en', {
    kicker: 'Money basics', head: 'Debit or credit card?', labels: { left: 'Debit card', right: 'Credit card' },
    items: ['Money used|Your own|Borrowed', 'Interest|None|If not paid in full', 'Builds credit|No|Yes, used well', 'Best for|Everyday spending|Planned bigger buys'], note: 'Pay credit cards in full each month to avoid interest.', brand: 'Brightpath Money',
  }),
  ig('ig4b-steps-budget', 'b4Steps', 'mint', 'jakarta-jakarta', ['Budget steps post', 'বাজেট করার ধাপ পোস্ট'], T('budget', 'tips', 'planning'), 'en', {
    kicker: 'Budget in an evening', head: 'Four steps to a budget that sticks', items: ['List your income|After tax, every source', 'Track one month|Every coffee counts', 'Set three limits|Food, fun, shopping', 'Automate savings|On payday, not later'], brand: 'Brightpath Money', web: 'brightpath.example', labels: { photo: 'workspace-06' },
  }),
  ig('ig4b-perks-bank', 'b4Perks', 'royal', 'jakarta-jakarta', ['Banking app features post', 'ব্যাংকিং অ্যাপ ফিচার পোস্ট'], T('banking', 'app', 'features', 'topic:technology'), 'en', {
    kicker: 'Brightpath app', head: 'Money that explains itself', items: ['Smart pots|Save for goals automatically', 'Instant alerts|Know every payment', 'Freeze card|In one tap', 'No monthly fee|Ever'], icons: ['lucide:piggy-bank', 'lucide:zap', 'lucide:lock', 'lucide:badge-check'], brand: 'Brightpath', web: 'brightpath.example',
  }),
  ig('ig4b-review-adviser', 'b4Review', 'forest', 'dmserif-dmsans', ['Financial adviser review post', 'আর্থিক পরামর্শক রিভিউ'], T('review', 'adviser', 'testimonial'), 'en', {
    quote: 'For the first time we have a plan we both understand, and the money conversations are calm.', author: 'Grace & Ade', role: 'Planning clients since 2024', brand: 'Ledgerwood Planning', labels: { photo: 'workspace-02' },
  }),
  fb('fb4b-stat-retire', 'b4StatDonut', 'ivory', 'dmserif-dmsans', ['Retirement saving fact post', 'অবসর সঞ্চয় তথ্য পোস্ট'], T('retirement', 'pension', 'education'), 'en', {
    brand: 'Ledgerwood Planning', kicker: 'Start early', stats: [{ v: '35%', l: 'more at retirement' }], head: 'Starting five years earlier can grow your pot by a third', sub: 'Time does a lot of the work. Even small monthly amounts add up.', note: 'Illustrative only. ' + NOTE,
  }),
  fb('fb4b-compare-tax', 'b4Compare', 'paper', 'grotesk-plex', ['Freelancer tax tips post', 'ফ্রিল্যান্সার ট্যাক্স পোস্ট'], T('tax', 'freelancer', 'small business', 'topic:business'), 'en', {
    kicker: 'For freelancers', head: 'Two habits at tax time', labels: { left: 'Stressful way', right: 'Calm way' },
    items: ['Receipts|In a shoebox|Photo in an app', 'Tax money|Spent by April|Set aside 25% each invoice', 'Deadline|Last night|One month early', 'Help|Panic search|An accountant on call'], note: NOTE, brand: 'Ledgerwood Accounting',
  }, 'fb-portrait'),
  fb('fb4b-steps-credit', 'b4Steps', 'sky', 'grotesk-plex', ['Credit score tips post', 'ক্রেডিট স্কোর টিপস'], T('credit score', 'tips'), 'en', {
    kicker: 'Credit health', head: 'Four ways to build a better credit score', items: ['Pay on time|Set up automatic payments', 'Use less than 30%|Of each card limit', 'Keep old accounts|History helps', 'Check your report|Fix errors once a year'], brand: 'Brightpath Money', web: 'brightpath.example', labels: { photo: 'workspace-04' },
  }),
  fb('fb4b-countdown-tax', 'b4Countdown', 'crimson', 'grotesk-plex', ['Tax deadline countdown post', 'ট্যাক্স ডেডলাইন পোস্ট'], T('tax', 'deadline', 'reminder'), 'en', {
    kicker: 'Reminder', head: 'Tax return deadline', date: 'File by 31 January to avoid a late penalty', cta: 'Book an accountant', brand: 'Ledgerwood Accounting', labels: { days: '14', unit: 'days left', photo: 'workspace-07' },
  }, 'fb-portrait'),
  st('st4b-stat-story', 'b4StatDonut', 'mint', 'jakarta-jakarta', ['Savings goal story', 'সঞ্চয় লক্ষ্য স্টোরি'], T('story', 'savings', 'goal'), 'en', {
    brand: 'Brightpath', kicker: 'Goal tracker', stats: [{ v: '75%', l: 'holiday fund' }], head: 'Three quarters of the way to your trip', sub: 'Round-ups added $42 this month. Keep it up.', note: 'Sample in-app message.',
  }, 'story'),
  st('st4b-steps-invest', 'b4Steps', 'royal', 'jakarta-jakarta', ['Investing basics story', 'বিনিয়োগ বেসিক স্টোরি'], T('story', 'investing', 'education'), 'en', {
    kicker: 'Investing 101', head: 'Before you invest a single dollar', items: ['Clear expensive debt|Cards first', 'Build a cushion|Three months of costs', 'Think long term|Five years or more', 'Spread it out|Do not bet on one thing'], brand: 'Brightpath Money', web: 'brightpath.example', labels: { photo: 'city-15' },
  }, 'story'),
  st('st4b-vote-money', 'b4StoryVote', 'forest', 'grotesk-plex', ['Money habits poll story', 'টাকার অভ্যাস ভোট স্টোরি'], T('story', 'poll', 'savings'), 'en', {
    kicker: 'Money poll', head: 'Cash or card?', items: ['Cash envelopes|See it, spend less', 'Card with alerts|Track it in the app'], brand: 'Brightpath Money', labels: { photo: 'workspace-06', photo2: 'tech-03' },
  }, 'story'),
  st('st4b-countdown-app', 'b4Countdown', 'royal', 'jakarta-jakarta', ['App launch countdown story', 'অ্যাপ লঞ্চ কাউন্টডাউন'], T('story', 'app', 'launch', 'topic:technology'), 'en', {
    kicker: 'Coming soon', head: 'Brightpath 2.0 lands next week', date: 'Shared pots, smarter insights', cta: 'Join the beta', brand: 'Brightpath', labels: { days: '6', unit: 'days to go', photo: 'tech-03' },
  }, 'story'),
  st('st4b-quote-money', 'b4PhotoQuote', 'forest', 'dmserif-dmsans', ['Money quote story', 'টাকা নিয়ে উক্তি স্টোরি'], T('story', 'quote', 'topic:motivation'), 'en', {
    kicker: 'Thought for the week', quote: 'A budget is just telling your money where to go instead of wondering where it went.', author: 'Brightpath Money', handle: '@brightpath.example', labels: { photo: 'city-15' },
  }, 'story'),
  pin('pin4b-list-saving', 'b4PinList', 'mint', 'grotesk-plex', ['Money saving ideas pin', 'টাকা বাঁচানোর আইডিয়া পিন'], T('pinterest', 'savings', 'tips'), 'en', {
    kicker: 'Save without trying', head: '3 tiny habits that add up', items: ['Wait 48 hours before any non-essential buy', 'Cook double and freeze one portion', 'Cancel one subscription you forgot about'], web: 'brightpath.example', labels: { photo1: 'workspace-06', photo2: 'food-12', photo3: 'tech-03' },
  }, 'pinterest'),
  pin('pin4b-compare-pin', 'b4Compare', 'ivory', 'dmserif-dmsans', ['Needs vs wants pin', 'প্রয়োজন বনাম চাহিদা পিন'], T('pinterest', 'budget', 'education'), 'en', {
    kicker: 'Budget basics', head: 'Needs vs wants', labels: { left: 'Needs', right: 'Wants' },
    items: ['Home|Rent or mortgage|A bigger place', 'Food|Groceries|Takeaway', 'Transport|Bus pass|New car', 'Phone|A plan that works|The latest model'], note: 'Cover needs first, then enjoy the wants guilt-free.', brand: 'Brightpath Money',
  }, 'pinterest'),
  sa('sa4b-echo-account', 'b4SaleEcho', 'royal', 'grotesk-plex', ['Bank account offer post', 'ব্যাংক অ্যাকাউন্ট অফার'], T('offer', 'banking', 'savings'), 'en', {
    brand: 'Brightpath', off: '4.1% APY', kicker: 'Easy-access saver', head: 'Earn more on savings you can reach anytime', date: 'Variable rate · sample offer · terms apply', cta: 'Open in minutes',
  }),
  sa('sa4b-receipt-subs', 'b4SaleReceipt', 'mint', 'grotesk-plex', ['Subscription audit receipt post', 'সাবস্ক্রিপশন রিসিট পোস্ট'], T('savings', 'subscriptions', 'tips'), 'en', {
    brand: 'Brightpath Money', head: 'Monthly subscriptions audit', items: ['Streaming bundle|$32|$15', 'Gym you never visit|$45|$0', 'Cloud storage x2|$20|$10', 'Food box|$60|$30'], off: '$102/mo', date: 'Cut what you do not use. Keep what you love.', labels: { total: 'You keep' },
  }, 'fb-portrait'),
  sa('sa4b-tag-accounting', 'b4SaleTag', 'paper', 'grotesk-plex', ['Accounting offer post', 'অ্যাকাউন্টিং অফার পোস্ট'], T('offer', 'accounting', 'small business', 'topic:business'), 'en', {
    brand: 'Ledgerwood Accounting', kicker: 'New clients', off: '3 MONTHS', sub: 'bookkeeping free', head: 'Sign up before the new tax year', date: 'Sole traders and small companies', cta: 'Get a quote',
  }, 'story'),
  bn('bn4b-bold-finance', 'b4BannerBold', 'royal', 'grotesk-plex', ['Savings account web banner', 'সেভিংস অ্যাকাউন্ট ব্যানার'], T('banner', 'banking', 'web'), 'en', {
    kicker: 'Easy-access saver', off: '4.1%', head: 'Your savings, finally working', sub: 'Sample rate · no fees · withdraw any time', cta: 'Open account', brand: 'Brightpath', web: 'brightpath.example',
  }, 'web-banner'),
  bn('bn4b-photo-advice', 'b4BannerPhoto', 'forest', 'dmserif-dmsans', ['Financial planning cover banner', 'আর্থিক পরিকল্পনা কভার'], T('banner', 'planning', 'adviser'), 'en', {
    brand: 'Ledgerwood Planning', kicker: 'Free first meeting', head: 'A plan for every chapter', sub: 'Pensions, savings and big life decisions', cta: 'Book a call', labels: { photo: 'workspace-02' },
  }, 'fb-cover'),
  fl('fl4b-classes-money', 'b4FlyerClasses', 'sky', 'grotesk-plex', ['Money workshop flyer', 'মানি ওয়ার্কশপ ফ্লায়ার'], T('flyer', 'workshop', 'education'), 'en', {
    brand: 'Brightpath Money', kicker: 'Free community workshops', head: 'Money skills nights', sub: 'Friendly sessions with real examples. No selling, no jargon.',
    items: ['Tue|6:30 PM|Budgeting that actually works', 'Tue|7:30 PM|Paying off debt faster', 'Thu|6:30 PM|Credit scores explained', 'Thu|7:30 PM|First steps in investing'], stats: [{ v: 'Free', l: 'All sessions' }, { v: '25', l: 'Places each night' }],
    place: 'Riverside Library', phone: '+1 555 0131', web: 'brightpath.example', labels: { photo: 'workspace-05' },
  }, 'a5'),
  fl('fl4b-opening-office', 'b4FlyerOpening', 'forest', 'dmserif-dmsans', ['Accounting office opening flyer', 'অ্যাকাউন্টিং অফিস উদ্বোধন'], T('flyer', 'accounting', 'grand opening', 'topic:business'), 'en', {
    kicker: 'New office', head: 'Ledgerwood is now on High Street', sub: 'Tax, bookkeeping and planning for families and small businesses.', items: ['Free 30-minute review', 'Tax return from $180', 'Payroll for small teams', 'Evening appointments'], icons: ['lucide:calculator', 'lucide:file-text', 'lucide:users', 'lucide:clock'], date: 'Open from 3 February', time: 'Mon–Fri 9–6', place: '61 High Street', labels: { day: '03', month: 'Feb', week: 'Monday', photo: 'workspace-01' },
  }, 'a4'),
  po('po4b-seminar-invest', 'b4PosterSeminar', 'midnight', 'grotesk-plex', ['Investing seminar poster', 'বিনিয়োগ সেমিনার পোস্টার'], T('poster', 'seminar', 'investing'), 'en', {
    brand: 'Ledgerwood Planning', kicker: 'Evening seminar', head: 'Investing without the noise', sub: 'Index funds, risk and how to stay calm when markets wobble.',
    items: ['Helen Park|Chartered planner', 'Tomás Reyes|Economist', 'Ama Boateng|Pension specialist', 'Kai Morgan|Behavioural coach'], date: 'Wednesday 19 March', time: '6 – 8 PM', place: 'Harbour Business Centre', cta: 'Register free', price: 'Free · limited seats',
  }, 'a3'),
  po('po4b-seminar-smallbiz', 'b4PosterSeminar', 'paper', 'dmserif-dmsans', ['Small business finance poster', 'ছোট ব্যবসার অর্থ পোস্টার'], T('poster', 'small business', 'workshop', 'topic:business'), 'en', {
    brand: 'Ledgerwood Accounting', kicker: 'Breakfast workshop', head: 'Cash flow for small businesses', sub: 'Forecasts, invoices and keeping the lights on in quiet months.',
    items: ['Ruth Ellis|Small business accountant', 'Omar Haddad|Café owner'], date: 'Friday 7 March', time: '8 – 10 AM', place: '61 High Street', cta: 'Book a place', price: '$15 incl. breakfast',
  }, 'a4'),
  po('po4b-swiss-finance', 'b4PosterSwiss', 'mono', 'grotesk-plex', ['Financial literacy poster', 'আর্থিক সাক্ষরতা পোস্টার'], T('poster', 'education', 'topic:minimal'), 'en', {
    kicker: 'Money week', head: 'Talk about money. Out loud.', sub: 'Five days of free talks, clinics and one-to-one check-ups for students and families across the city.', date: '10–14 November', time: 'Daily events', place: 'City Library & online', brand: 'Brightpath Money', labels: { word: '£€$', photo: 'workspace-06' },
  }, 'a3'),
  pl('pl4b-tiers-accounting', 'b4PriceTiers', 'forest', 'dmserif-dmsans', ['Accounting packages pricing', 'অ্যাকাউন্টিং প্যাকেজ প্রাইসিং'], T('price list', 'accounting', 'small business', 'topic:business'), 'en', {
    kicker: 'Ledgerwood Accounting', head: 'Simple, fixed monthly fees', sub: 'No hourly surprises. Cancel anytime.',
    stats: [{ v: '$49', l: 'Sole trader' }, { v: '$129', l: 'Small company' }, { v: '$249', l: 'Growing team' }], labels: { per: '/month', badge: 'Popular' },
    items: ['Annual tax return|1|1|1', 'Bookkeeping app|1|1|1', 'Quarterly VAT|0|1|1', 'Payroll up to 10|0|0|1', 'Dedicated accountant|0|1|1', 'Planning meeting|0|0|1'], note: 'Prices exclude tax', web: 'ledgerwood.example',
  }, 'a4'),
  pl('pl4b-board-tax', 'b4PriceBoard', 'royal', 'grotesk-plex', ['Tax services price board', 'ট্যাক্স সার্ভিস প্রাইস বোর্ড'], T('price list', 'tax', 'services'), 'en', {
    brand: 'Ledgerwood Accounting', head: 'Tax season prices', sub: 'Fixed fees agreed before we start', items: ['Simple tax return|$180|Employment income only', 'Self-employed return|$290|Includes expenses review', 'Rental property add-on|$90|Per property', 'Late filing rescue|$350|Up to three years'], note: 'Free 15-minute call first',
  }, 'fb-post'),
  cp('cp4b-ticket-tax', 'b4CouponTicket', 'royal', 'grotesk-plex', ['Tax filing discount coupon', 'ট্যাক্স ফাইলিং কুপন'], T('coupon', 'tax', 'discount'), 'en', {
    brand: 'Ledgerwood Accounting', off: '$40 OFF', head: 'Your tax return this year', date: 'New clients · book before 15 January', cta: 'EARLY40',
  }, 'envelope-dl'),
  cp('cp4b-cut-review', 'b4CouponCut', 'ivory', 'dmserif-dmsans', ['Free money review coupon', 'ফ্রি মানি রিভিউ কুপন'], T('coupon', 'planning', 'free'), 'en', {
    brand: 'Ledgerwood Planning', off: 'FREE', kicker: '45-minute review', head: 'A calm look at your savings and pension', date: 'No obligation · in person or video call', cta: 'REVIEW45',
  }, 'postcard'),
];
