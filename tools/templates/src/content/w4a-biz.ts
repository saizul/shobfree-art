/**
 * W4-A: business, marketing and motivation social templates (English). All companies, people and figures are
 * fictional; quotes are original to ShobFree Art unless credited to a public-domain author.
 */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const fb = def('facebook-post');
const ig = def('instagram-post');
const st = def('story');
const li = def('linkedin-post');
const xp = def('x-post');
const pin = def('pinterest-pin');
const qu = def('quote');
const B = ['topic:business', 'business', 'english'];
const MK = ['topic:marketing', 'marketing', 'english'];
const MO = ['topic:motivation', 'motivation', 'english'];

export const W4A_BUSINESS: Entry[] = [
  /* ---- KPI ---- */
  fb('fb4a-kpi-quarter', 'w4aKpi', 'paper', 'grotesk-plex', ['Quarterly results post', 'ত্রৈমাসিক ফলাফল পোস্ট'], [...B, 'results', 'kpi', 'report'], 'en', {
    kicker: 'Q3 results', head: 'Our best quarter yet', sub: 'Thank you to 48 people and 3,000 customers.', stats: [{ v: '$1.2M', l: 'Revenue' }, { v: '3,140', l: 'Customers' }, { v: '96%', l: 'Kept their plan' }], labels: { deltas: '+24%|+18%|+3%' }, brand: 'Tally Board', web: 'tallyboard.example',
  }),
  ig('ig4a-kpi-shop', 'w4aKpi', 'blush', 'jakarta-jakarta', ['Small shop year-in-review', 'ছোট দোকানের বছরের হিসাব'], [...B, 'small-business', 'year-in-review'], 'en', {
    kicker: 'Our year in numbers', head: 'Small shop, big year', stats: [{ v: '8,200', l: 'Orders packed by hand' }, { v: '1,900', l: 'Five-star reviews' }, { v: '42', l: 'New products' }], labels: { deltas: '+61%|+40%|+12' }, brand: 'Clay & Co.', web: 'clayandco.example',
  }, 'ig-portrait'),
  st('st4a-kpi-impact', 'w4aKpi', 'mint', 'poppins-dmsans', ['Impact report story', 'প্রভাব প্রতিবেদন স্টোরি'], ['topic:business', 'topic:nonprofit', 'impact', 'report', 'english'], 'en', {
    kicker: 'Impact report', head: 'What your support did this year', stats: [{ v: '62,000', l: 'Meals delivered' }, { v: '1,450', l: 'Volunteer hours' }, { v: '18', l: 'Partner schools' }], labels: { deltas: '+35%|+22%|+6' }, brand: 'Open Table Trust', web: 'opentable-trust.example',
  }),
  li('li4a-kpi-hiring', 'w4aKpi', 'sky', 'grotesk-plex', ['Company metrics for LinkedIn', 'কোম্পানির মেট্রিকস'], [...B, 'kpi', 'growth'], 'en', {
    kicker: 'Half-year update', head: 'Growing steadily, on purpose', stats: [{ v: '54', l: 'Team members' }, { v: '11', l: 'Countries served' }, { v: '4.2 h', l: 'Avg. support reply' }], labels: { deltas: '+14|+3|-38%' }, brand: 'Paylane', web: 'paylane.example',
  }),
  xp('xp4a-kpi-launch', 'w4aKpi', 'midnight', 'grotesk-plex', ['Launch week numbers X post', 'লঞ্চ সপ্তাহের সংখ্যা'], [...B, 'launch', 'kpi', 'topic:technology'], 'en', {
    kicker: 'Launch week', head: 'Seven days, in numbers', stats: [{ v: '21,400', l: 'Sign-ups' }, { v: '#2', l: 'Product of the day' }, { v: '312', l: 'Bug reports, all read' }], labels: { deltas: '+21k|top 3|-40%' }, brand: 'Notewell',
  }),
  pin('pin4a-kpi-blog', 'w4aKpi', 'terracotta', 'dmserif-dmsans', ['Blog income report pin', 'ব্লগ আয়ের রিপোর্ট পিন'], [...B, 'blogging', 'report', 'topic:finance'], 'en', {
    kicker: 'Monthly blog report', head: 'How my food blog grew in March', stats: [{ v: '84k', l: 'Page views' }, { v: '2,310', l: 'Newsletter readers' }, { v: '$1,180', l: 'Income' }], labels: { deltas: '+19%|+9%|+27%' }, brand: 'Pantry Notes', web: 'pantrynotes.example',
  }),

  /* ---- join us ---- */
  fb('fb4a-join-cafe', 'w4aJoinUs', 'coral', 'alfa-worksans', ['We are hiring post (café)', 'নিয়োগ বিজ্ঞপ্তি (ক্যাফে)'], [...B, 'hiring', 'jobs', 'cafe'], 'en', {
    kicker: 'Join the crew', head: 'We need good people and good coffee hands', items: ['Barista|Full time', 'Kitchen assistant|Part time', 'Weekend server|Flexible'], cta: 'Apply in store', brand: 'Corner Cup', handle: '@cornercup.example', labels: { word: 'HIRING' },
  }),
  ig('ig4a-join-studio', 'w4aJoinUs', 'mono', 'grotesk-plex', ['Design studio hiring post', 'ডিজাইন স্টুডিওর নিয়োগ'], [...B, 'hiring', 'design'], 'en', {
    kicker: 'Design studio', head: 'Come make useful things with us', sub: 'Small team, real clients, no all-nighters.', items: ['Brand designer|Full time', 'Motion designer|Contract', 'Design intern|6 months'], cta: 'Send your portfolio', brand: 'Northlight Studio', handle: '@northlight.example', labels: { word: 'JOIN US' },
  }, 'ig-portrait'),
  st('st4a-join-tech', 'w4aJoinUs', 'midnight', 'grotesk-plex', ['Tech hiring story', 'টেক নিয়োগ স্টোরি'], [...B, 'hiring', 'topic:technology', 'engineering'], 'en', {
    kicker: 'Remote-friendly', head: 'Build the tools small teams love', sub: 'Four-day week, home office budget, real ownership.', items: ['Frontend engineer|Remote', 'Backend engineer|Hybrid', 'Product designer|Remote', 'Support lead|On site'], cta: 'See open roles', brand: 'Notewell', handle: 'notewell.example/jobs', labels: { word: 'HIRING' },
  }),
  li('li4a-join-ops', 'w4aJoinUs', 'slate', 'jakarta-jakarta', ['Job openings for LinkedIn', 'লিংকডইনে চাকরির বিজ্ঞপ্তি'], [...B, 'hiring', 'jobs', 'operations'], 'en', {
    kicker: 'Open roles', head: 'Three new roles in our Riverton office', items: ['Operations manager|Full time', 'Finance analyst|Full time', 'Office coordinator|Part time'], cta: 'Apply by 15 May', brand: 'Brightwell Foods', handle: 'brightwell.example/careers', labels: { word: 'CAREERS' },
  }),
  xp('xp4a-join-volunteer', 'w4aJoinUs', 'sunshine', 'alfa-worksans', ['Volunteers wanted X post', 'স্বেচ্ছাসেবক চাই'], ['topic:business', 'topic:nonprofit', 'volunteer', 'english'], 'en', {
    kicker: 'Volunteers wanted', head: 'Give two hours a week', items: ['Food sorting|Sat mornings', 'Delivery driver|Flexible', 'Homework club|Weekdays'], cta: 'Sign up', brand: 'Open Table Trust', labels: { word: 'HELP' },
  }),
  pin('pin4a-join-salon', 'w4aJoinUs', 'blush', 'playfair-lato', ['Salon hiring pin', 'স্যালনের নিয়োগ পিন'], [...B, 'hiring', 'topic:beauty', 'salon'], 'en', {
    kicker: 'Now hiring', head: 'Stylists who love a good conversation', items: ['Senior stylist|Full time', 'Colour specialist|Part time', 'Apprentice|Training paid'], cta: 'Message us', brand: 'Velvet Room Salon', handle: '@velvetroom.example', labels: { word: 'STYLISTS' },
  }),

  /* ---- speaker ---- */
  fb('fb4a-speaker-summit', 'w4aSpeaker', 'sky', 'jakarta-jakarta', ['Conference speaker announcement', 'কনফারেন্স বক্তা ঘোষণা'], [...B, 'conference', 'speaker', 'event'], 'en', {
    kicker: 'Speaker announcement', head: 'Pricing for small teams, without the guesswork', date: '12 March, 10:30 AM', place: 'Harbour Exchange, Hall B', name: 'Amara Cole', role: 'Head of Growth, Tally Board', brand: 'Future of Work Summit', web: 'fowsummit.example',
  }),
  ig('ig4a-speaker-meetup', 'w4aSpeaker', 'lime', 'grotesk-plex', ['Tech meetup speaker post', 'টেক মিটআপ বক্তা'], [...B, 'meetup', 'speaker', 'topic:technology'], 'en', {
    kicker: 'Next meetup', head: 'Shipping accessible apps in a week', date: 'Thu 18 April, 7 PM', place: 'The Loft, Dock Street', name: 'Kai Moreno', role: 'Mobile developer', brand: 'Riverton Devs', web: 'rivertondevs.example', labels: { badge: 'TALK' },
  }, 'ig-portrait'),
  st('st4a-speaker-panel', 'w4aSpeaker', 'lavender', 'poppins-dmsans', ['Panel speaker story', 'প্যানেল বক্তা স্টোরি'], [...B, 'panel', 'speaker', 'women-in-business'], 'en', {
    kicker: 'Panel speaker', head: 'Women building businesses in small towns', date: '8 March, 2 PM', place: 'Riverton Library Hall', name: 'Nadia Shah', role: 'Founder, Clay & Co.', brand: 'Riverton Small Business Association', labels: { badge: 'PANELIST' },
  }),
  li('li4a-speaker-keynote', 'w4aSpeaker', 'midnight', 'grotesk-plex', ['Keynote speaker LinkedIn post', 'কিনোট বক্তা'], [...B, 'keynote', 'conference'], 'en', {
    kicker: 'I am speaking at', head: 'Remote teams that still feel like teams', date: '22 May, 9:00 AM', place: 'Main stage', name: 'Jonah Reyes', role: 'COO, Notewell', brand: 'Future of Work Summit', labels: { badge: 'KEYNOTE' },
  }),
  xp('xp4a-speaker-webinar', 'w4aSpeaker', 'ocean', 'jakarta-jakarta', ['Webinar speaker X post', 'ওয়েবিনার বক্তা'], [...B, 'webinar', 'speaker', 'topic:marketing'], 'en', {
    kicker: 'Free webinar', head: 'Email newsletters people actually open', date: 'Tue 4 June, 3 PM', place: 'Online, 45 minutes', name: 'Lena Hart', role: 'Editor, Pantry Notes', brand: 'Grow Kit', labels: { badge: 'HOST' },
  }),
  pin('pin4a-speaker-workshop', 'w4aSpeaker', 'terracotta', 'dmserif-dmsans', ['Workshop host pin', 'ওয়ার্কশপ হোস্ট পিন'], [...B, 'workshop', 'crafts'], 'en', {
    kicker: 'Weekend workshop', head: 'Pottery for beginners', date: 'Sat 20 July, 11 AM', place: 'Clay & Co. studio', name: 'Ines Park', role: 'Ceramic artist', brand: 'Clay & Co.', labels: { badge: 'TEACHER' },
  }),

  /* ---- roadmap ---- */
  fb('fb4a-roadmap-startup', 'w4aRoadmap', 'paper', 'grotesk-plex', ['Company roadmap post', 'কোম্পানির রোডম্যাপ'], [...B, 'roadmap', 'startup'], 'en', {
    kicker: 'Our story so far', head: 'From a kitchen table to 50 people', items: ['2019|Two friends, one spreadsheet', '2021|First 1,000 customers', '2023|Opened our first office', '2025|50 people, 11 countries'], labels: { done: '4' }, brand: 'Tally Board', web: 'tallyboard.example',
  }),
  ig('ig4a-roadmap-product', 'w4aRoadmap', 'lavender', 'jakarta-jakarta', ['Product roadmap post', 'প্রোডাক্ট রোডম্যাপ পোস্ট'], [...B, 'roadmap', 'product', 'topic:technology'], 'en', {
    kicker: 'Roadmap 2026', head: 'What is coming next', items: ['Q1|Offline mode', 'Q2|Shared folders', 'Q3|Voice notes', 'Q4|Desktop app'], labels: { done: '1' }, brand: 'Notewell', web: 'notewell.example',
  }, 'ig-portrait'),
  st('st4a-roadmap-event', 'w4aRoadmap', 'midnight', 'poppins-dmsans', ['Event schedule story', 'ইভেন্টের সময়সূচি স্টোরি'], [...B, 'agenda', 'event', 'conference'], 'en', {
    kicker: 'Day one agenda', head: 'Future of Work Summit', items: ['09:00|Opening keynote', '10:30|Panel: four-day weeks', '13:00|Lunch and networking', '14:30|Workshops', '17:00|Startup pitches'], labels: { done: '0' }, brand: 'Future of Work Summit',
  }),
  li('li4a-roadmap-career', 'w4aRoadmap', 'slate', 'grotesk-plex', ['Career journey post', 'ক্যারিয়ার যাত্রা পোস্ট'], [...B, 'career', 'personal-brand'], 'en', {
    kicker: 'Ten years in data', head: 'My career, in four stops', items: ['2016|Junior analyst at a bank', '2019|First data team lead role', '2022|Moved into product', '2025|Head of Analytics'], labels: { done: '4' }, brand: 'Ana Ruiz',
  }),
  xp('xp4a-roadmap-build', 'w4aRoadmap', 'mint', 'grotesk-plex', ['Construction milestones X post', 'নির্মাণ মাইলস্টোন'], [...B, 'construction', 'project', 'topic:real-estate'], 'en', {
    kicker: 'Project update', head: 'Riverside Library: build timeline', items: ['Jan|Groundbreaking', 'Apr|Frame complete', 'Aug|Roof and windows', 'Nov|Doors open'], labels: { done: '2' }, brand: 'Riverton Council',
  }),
  pin('pin4a-roadmap-learning', 'w4aRoadmap', 'blush', 'dmserif-dmsans', ['Learning plan pin', 'শেখার পরিকল্পনা পিন'], ['topic:business', 'topic:education', 'learning', 'english'], 'en', {
    kicker: '12-week plan', head: 'Learn bookkeeping for your small business', items: ['Week 1|Set up your accounts', 'Week 3|Track every expense', 'Week 6|Monthly profit and loss', 'Week 9|Plan for tax time', 'Week 12|Review and repeat'], labels: { done: '1' }, brand: 'Grow Kit',
  }),

  /* ---- case study ---- */
  fb('fb4a-case-bakery', 'w4aCaseStudy', 'coral', 'dmserif-dmsans', ['Client case study post', 'ক্লায়েন্ট কেস স্টাডি'], [...B, 'case-study', 'results', 'topic:marketing'], 'en', {
    kicker: 'Case study', price: '+212%', head: 'online orders in six months', quote: '“We stopped guessing what to post. Now our Saturday bread sells out by Friday night.”', author: 'Maria Lopez', role: 'Owner, Crumb & Co.', brand: 'Grow Kit Agency',
  }),
  ig('ig4a-case-gym', 'w4aCaseStudy', 'lime', 'grotesk-plex', ['Fitness client results post', 'ফিটনেস ক্লায়েন্টের ফলাফল'], [...B, 'case-study', 'topic:fitness'], 'en', {
    kicker: 'Client win', price: '3×', head: 'more trial bookings', quote: '“The new booking page and one simple offer did more than a year of flyers.”', author: 'Dev Patel', role: 'Founder, Ironside Gym', brand: 'Grow Kit Agency',
  }, 'ig-portrait'),
  st('st4a-case-school', 'w4aCaseStudy', 'sky', 'jakarta-jakarta', ['Education case study story', 'শিক্ষা কেস স্টাডি'], [...B, 'case-study', 'topic:education'], 'en', {
    kicker: 'Success story', price: '94%', head: 'of parents now use the school app', quote: '“Fewer paper notes, fewer missed messages and much happier teachers.”', author: 'Grace Okoye', role: 'Principal, Hillside Primary', brand: 'ClassLink Lite',
  }),
  li('li4a-case-saas', 'w4aCaseStudy', 'slate', 'grotesk-plex', ['B2B case study for LinkedIn', 'বিটুবি কেস স্টাডি'], [...B, 'case-study', 'b2b', 'saas'], 'en', {
    kicker: 'Customer story', price: '-41%', head: 'time spent on monthly reporting', quote: '“The finance team gets two days back every month. That is the whole review.”', author: 'Tom Becker', role: 'CFO, Harbour Logistics', brand: 'Tally Board',
  }),
  xp('xp4a-case-shop', 'w4aCaseStudy', 'midnight', 'grotesk-plex', ['E-commerce result X post', 'ই-কমার্স ফলাফল'], [...B, 'case-study', 'topic:ecommerce'], 'en', {
    kicker: 'Results', price: '$48k', head: 'extra sales from abandoned-cart emails', quote: '“Three short emails. Set up once. They work while we sleep.”', author: 'Nadia Shah', role: 'Founder, Clay & Co.', brand: 'Grow Kit Agency',
  }),
  pin('pin4a-case-blog', 'w4aCaseStudy', 'mint', 'dmserif-dmsans', ['Blog growth case study pin', 'ব্লগ বৃদ্ধির কেস স্টাডি'], [...B, 'case-study', 'blogging', 'seo'], 'en', {
    kicker: 'How we did it', price: '10×', head: 'search traffic in one year', quote: '“We rewrote our twenty best posts instead of writing two hundred new ones.”', author: 'Lena Hart', role: 'Editor, Pantry Notes', brand: 'Pantry Notes',
  }),

  /* ---- team ---- */
  fb('fb4a-team-clinic', 'w4aTeam', 'mint', 'poppins-dmsans', ['Meet the team post', 'আমাদের টিম পরিচিতি'], [...B, 'team', 'topic:health', 'clinic'], 'en', {
    kicker: 'Meet the team', head: 'The people behind your smile', items: ['Dr. Sara Lin|Dentist', 'Dr. Omar Haddad|Orthodontist', 'Bea Turner|Hygienist', 'Leo Grant|Front desk'], brand: 'Smile Line Dental', web: 'smileline.example',
  }),
  ig('ig4a-team-agency', 'w4aTeam', 'candy', 'jakarta-jakarta', ['Agency team introduction', 'এজেন্সির টিম পরিচিতি'], [...B, 'team', 'agency', 'topic:marketing'], 'en', {
    kicker: 'Say hello', head: 'Four people, a lot of ideas', items: ['Maya Ross|Strategy', 'Jun Park|Design', 'Eli Brooks|Copy', 'Zoe Hart|Social'], brand: 'Grow Kit Agency', handle: '@growkit.example',
  }, 'ig-portrait'),
  st('st4a-team-restaurant', 'w4aTeam', 'terracotta', 'playfair-lato', ['Restaurant team story', 'রেস্টুরেন্ট টিম স্টোরি'], [...B, 'team', 'restaurant', 'topic:food'], 'en', {
    kicker: 'Behind the pass', head: 'Meet our kitchen', items: ['Rosa Diaz|Head chef', 'Ben Cho|Sous chef', 'Ade Ola|Pastry', 'Sam Fox|Front of house'], brand: 'Olive & Ember', handle: '@oliveember.example',
  }),
  li('li4a-team-new', 'w4aTeam', 'sky', 'grotesk-plex', ['New hires welcome post', 'নতুন সহকর্মীদের স্বাগতম'], [...B, 'team', 'welcome', 'hiring'], 'en', {
    kicker: 'Welcome aboard', head: 'Please welcome our newest teammates', items: ['Priya Nair|Data engineer', 'Lucas Ford|Account manager', 'Hana Sato|Product designer'], brand: 'Paylane', web: 'paylane.example',
  }),
  xp('xp4a-team-founders', 'w4aTeam', 'paper', 'dmserif-dmsans', ['Founders introduction X post', 'প্রতিষ্ঠাতাদের পরিচিতি'], [...B, 'team', 'founders', 'startup'], 'en', {
    kicker: 'Who we are', head: 'The founders', sub: 'Three friends who got tired of messy spreadsheets.', items: ['Amara Cole|CEO', 'Kai Moreno|CTO', 'Ines Park|Design'], brand: 'Tally Board',
  }),
  pin('pin4a-team-volunteers', 'w4aTeam', 'sunshine', 'fredoka-nunito', ['Volunteer team pin', 'স্বেচ্ছাসেবক টিম পিন'], ['topic:business', 'topic:nonprofit', 'team', 'volunteers', 'english'], 'en', {
    kicker: 'Volunteer spotlight', head: 'This month’s heroes', items: ['June Ade|Food drive lead', 'Raj Mehta|Driver', 'Lily Chen|Homework club', 'Tom Ruiz|Garden crew'], brand: 'Open Table Trust',
  }),
];

export const W4A_MARKETING: Entry[] = [
  /* ---- funnel ---- */
  fb('fb4a-funnel-sales', 'w4aFunnel', 'paper', 'grotesk-plex', ['Marketing funnel infographic', 'মার্কেটিং ফানেল ইনফোগ্রাফিক'], [...MK, 'funnel', 'infographic', 'sales'], 'en', {
    kicker: 'Marketing 101', head: 'Where your customers come from', stats: [{ v: '10,000', l: 'See your post' }, { v: '1,200', l: 'Visit your site' }, { v: '240', l: 'Add to cart' }, { v: '96', l: 'Buy' }], brand: 'Grow Kit', web: 'growkit.example',
  }),
  ig('ig4a-funnel-email', 'w4aFunnel', 'lavender', 'jakarta-jakarta', ['Email funnel post', 'ইমেইল ফানেল পোস্ট'], [...MK, 'funnel', 'email-marketing'], 'en', {
    kicker: 'Email funnel', head: 'One newsletter, four steps', stats: [{ v: '5,000', l: 'Subscribers' }, { v: '48%', l: 'Open' }, { v: '9%', l: 'Click' }, { v: '2%', l: 'Order' }], brand: 'Pantry Notes', web: 'pantrynotes.example',
  }, 'ig-portrait'),
  st('st4a-funnel-content', 'w4aFunnel', 'midnight', 'grotesk-plex', ['Content funnel story', 'কনটেন্ট ফানেল স্টোরি'], [...MK, 'funnel', 'content'], 'en', {
    kicker: 'Content strategy', head: 'Post for every stage', sub: 'Different posts do different jobs.', stats: [{ v: 'Reels', l: 'Awareness' }, { v: 'Guides', l: 'Interest' }, { v: 'Reviews', l: 'Decision' }, { v: 'Offers', l: 'Action' }], brand: 'Grow Kit', handle: 'growkit.example',
  }),
  li('li4a-funnel-b2b', 'w4aFunnel', 'slate', 'grotesk-plex', ['B2B sales pipeline', 'বিটুবি সেলস পাইপলাইন'], [...MK, 'funnel', 'b2b', 'topic:business'], 'en', {
    kicker: 'Pipeline review', head: 'Q2 pipeline at a glance', stats: [{ v: '820', l: 'Leads' }, { v: '210', l: 'Qualified' }, { v: '64', l: 'Proposals' }, { v: '23', l: 'Won' }], brand: 'Paylane', web: 'paylane.example',
  }),
  xp('xp4a-funnel-app', 'w4aFunnel', 'lime', 'grotesk-plex', ['App onboarding funnel X post', 'অ্যাপ অনবোর্ডিং ফানেল'], [...MK, 'funnel', 'topic:technology', 'product'], 'en', {
    kicker: 'Onboarding data', head: 'Where new users drop off', stats: [{ v: '100%', l: 'Install' }, { v: '71%', l: 'Sign up' }, { v: '44%', l: 'First note' }, { v: '30%', l: 'Day 7' }], brand: 'Notewell',
  }),
  pin('pin4a-funnel-blog', 'w4aFunnel', 'blush', 'dmserif-dmsans', ['Blog to sales funnel pin', 'ব্লগ থেকে বিক্রি ফানেল'], [...MK, 'funnel', 'blogging'], 'en', {
    kicker: 'Blogging tips', head: 'Turn readers into buyers', stats: [{ v: 'Read', l: 'Helpful post' }, { v: 'Join', l: 'Free checklist' }, { v: 'Trust', l: 'Weekly emails' }, { v: 'Buy', l: 'Your product' }], brand: 'Pantry Notes', web: 'pantrynotes.example',
  }),

  /* ---- carousel cover ---- */
  fb('fb4a-carousel-tips', 'w4aCarousel', 'coral', 'alfa-worksans', ['Carousel cover: marketing tips', 'ক্যারোসেল কভার: মার্কেটিং টিপস'], [...MK, 'carousel', 'tips', 'social-media'], 'en', {
    head: 'ways to get more saves on your posts', sub: 'Number 4 surprised us too.', cta: 'Swipe for all 7', brand: 'Grow Kit', handle: '@growkit.example', labels: { num: '7' },
  }),
  ig('ig4a-carousel-mistakes', 'w4aCarousel', 'midnight', 'anton-roboto', ['Carousel cover: common mistakes', 'ক্যারোসেল কভার: সাধারণ ভুল'], [...MK, 'carousel', 'branding'], 'en', {
    head: 'branding mistakes small shops make', sub: 'And the easy fix for each one.', cta: 'Swipe to fix them', brand: 'Northlight Studio', handle: '@northlight.example', labels: { num: '5' },
  }, 'ig-portrait'),
  st('st4a-carousel-hooks', 'w4aCarousel', 'sunshine', 'anton-roboto', ['Story cover: video hooks', 'স্টোরি কভার: ভিডিও হুক'], [...MK, 'video', 'hooks', 'content'], 'en', {
    head: 'opening lines that stop the scroll', sub: 'Steal them for your next video.', cta: 'Tap through', brand: 'Grow Kit', handle: 'growkit.example', labels: { num: '10' },
  }),
  li('li4a-carousel-lessons', 'w4aCarousel', 'sky', 'jakarta-jakarta', ['LinkedIn carousel cover', 'লিংকডইন ক্যারোসেল কভার'], [...MK, 'carousel', 'leadership', 'topic:business'], 'en', {
    head: 'lessons from my first year as a manager', cta: 'Swipe to read', brand: 'Jonah Reyes', labels: { num: '6' },
  }),
  xp('xp4a-carousel-thread', 'w4aCarousel', 'lavender', 'grotesk-plex', ['Thread cover X post', 'থ্রেড কভার এক্স পোস্ট'], [...MK, 'thread', 'copywriting'], 'en', {
    head: 'copywriting rules I wish I knew sooner', cta: 'Read the thread', brand: 'Eli Brooks', labels: { num: '9' },
  }),
  pin('pin4a-carousel-ideas', 'w4aCarousel', 'terracotta', 'alfa-worksans', ['Content ideas pin', 'কনটেন্ট আইডিয়া পিন'], [...MK, 'content-ideas', 'small-business'], 'en', {
    head: 'post ideas for slow weeks', sub: 'Behind the scenes, how-tos, customer stories and more.', cta: 'Save the list', brand: 'Grow Kit', handle: 'growkit.example', labels: { num: '30' },
  }),

  /* ---- before / after ---- */
  fb('fb4a-ba-cleaning', 'w4aBeforeAfter', 'ocean', 'poppins-dmsans', ['Before and after post (service)', 'আগে ও পরে পোস্ট'], [...MK, 'before-after', 'cleaning', 'service'], 'en', {
    kicker: 'Deep clean', head: 'Same room. *Four hours later.*', sub: 'Book a spring clean before 30 April and get the windows free.', cta: 'Book now', brand: 'Sparkle Home Services', handle: '@sparklehome.example', labels: { photo: 'interior', photo2: 'interior' },
  }),
  ig('ig4a-ba-desk', 'w4aBeforeAfter', 'paper', 'dmserif-dmsans', ['Desk makeover before/after', 'ডেস্ক মেকওভার আগে/পরে'], [...MK, 'before-after', 'workspace', 'topic:lifestyle'], 'en', {
    kicker: 'Desk makeover', head: 'Cable chaos to calm', sub: 'One tray, two hooks and a lamp. Full list on our page.', brand: 'Calm Desk', handle: '@calmdesk.example', labels: { photo: 'workspace', photo2: 'workspace' },
  }, 'ig-portrait'),
  st('st4a-ba-garden', 'w4aBeforeAfter', 'mint', 'poppins-dmsans', ['Garden makeover story', 'বাগান মেকওভার স্টোরি'], [...MK, 'before-after', 'garden', 'topic:nature'], 'en', {
    kicker: 'Balcony glow-up', head: 'Bare to blooming in one weekend', sub: 'Pots, soil and plants for under $120.', cta: 'Get the plant list', brand: 'Leaf & Loam', handle: 'leafandloam.example', labels: { photo: 'plants', photo2: 'flowers' },
  }),
  li('li4a-ba-website', 'w4aBeforeAfter', 'slate', 'grotesk-plex', ['Website redesign result', 'ওয়েবসাইট রিডিজাইনের ফলাফল'], [...MK, 'before-after', 'web-design', 'topic:technology'], 'en', {
    kicker: 'Redesign', head: 'Same business, clearer website, 2× enquiries', sub: 'We cut eight menu items to four and moved the phone number to the top.', brand: 'Northlight Studio', labels: { photo: 'tech', photo2: 'workspace' },
  }),
  xp('xp4a-ba-cafe', 'w4aBeforeAfter', 'terracotta', 'dmserif-dmsans', ['Café refit before/after X post', 'ক্যাফে রিফিট আগে/পরে'], [...MK, 'before-after', 'cafe', 'interior'], 'en', {
    kicker: 'We reopened!', head: 'Brighter, warmer, more seats', sub: 'Come see the new corner by the window.', brand: 'Corner Cup', labels: { photo: 'coffee', photo2: 'interior' },
  }),
  pin('pin4a-ba-bedroom', 'w4aBeforeAfter', 'blush', 'playfair-lato', ['Room makeover pin', 'রুম মেকওভার পিন'], [...MK, 'before-after', 'interior', 'topic:lifestyle'], 'en', {
    kicker: 'Room refresh', head: 'A cosy bedroom on a budget', sub: 'Paint, textiles and one second-hand chair.', brand: 'Home Notes', labels: { photo: 'interior', photo2: 'interior' },
  }),

  /* ---- countdown ---- */
  fb('fb4a-count-sale', 'w4aCountdown', 'crimson', 'anton-roboto', ['Sale countdown post', 'সেলের কাউন্টডাউন পোস্ট'], [...MK, 'sale', 'countdown', 'topic:ecommerce'], 'en', {
    kicker: 'Ends Sunday', head: 'Summer sale, last call', sub: 'Everything in store and online.', off: '40%', date: 'Until Sunday midnight', web: 'clayandco.example', cta: 'Shop the sale', brand: 'Clay & Co.', labels: { count: '02|14|36' },
  }),
  ig('ig4a-count-launch', 'w4aCountdown', 'royal', 'grotesk-plex', ['Launch countdown post', 'লঞ্চ কাউন্টডাউন পোস্ট'], [...MK, 'launch', 'countdown'], 'en', {
    kicker: 'Launching soon', head: 'Something new is almost here', sub: 'Join the list to get it first, at the early-bird price.', off: '20%', cta: 'Join the waitlist', web: 'notewell.example', brand: 'Notewell', labels: { count: '05|08|00', off: 'EARLY BIRD' },
  }, 'ig-portrait'),
  st('st4a-count-flash', 'w4aCountdown', 'sunshine', 'anton-roboto', ['Flash sale countdown story', 'ফ্ল্যাশ সেল কাউন্টডাউন'], [...MK, 'flash-sale', 'countdown', 'topic:ecommerce'], 'en', {
    kicker: 'Flash sale', head: 'Six hours only', sub: 'Our bestsellers at the lowest price this year.', off: '50%', cta: 'Swipe up to shop', web: 'footnote.example', brand: 'Footnote Store', labels: { count: '00|05|59', units: 'DAYS|HRS|MIN' },
  }),
  li('li4a-count-early', 'w4aCountdown', 'sky', 'jakarta-jakarta', ['Early-bird ticket countdown', 'আর্লি বার্ড টিকিট কাউন্টডাউন'], [...MK, 'event', 'tickets', 'topic:business'], 'en', {
    kicker: 'Early-bird tickets', head: 'Future of Work Summit', sub: 'Early-bird pricing ends Friday.', off: '30%', date: '22–23 May, Harbour Exchange', cta: 'Get tickets', brand: 'Future of Work Summit', labels: { count: '03|10|45' },
  }),
  xp('xp4a-count-webinar', 'w4aCountdown', 'mint', 'grotesk-plex', ['Webinar starts soon X post', 'ওয়েবিনার শুরু হচ্ছে'], [...MK, 'webinar', 'countdown'], 'en', {
    kicker: 'Starting soon', head: 'Email newsletters that get opened', off: 'FREE', date: 'Tuesday, 3 PM', cta: 'Save my seat', brand: 'Grow Kit', labels: { count: '01|02|30', off: 'WEBINAR' },
  }),
  pin('pin4a-count-holiday', 'w4aCountdown', 'forest', 'playfair-lato', ['Holiday sale countdown pin', 'ছুটির সেল কাউন্টডাউন'], [...MK, 'holiday-sale', 'countdown', 'topic:celebration'], 'en', {
    kicker: 'Holiday gift sale', head: 'Gifts they will actually use', sub: 'Free gift wrap on every order until the 20th.', off: '25%', date: 'Order by 20 December', cta: 'Shop gifts', brand: 'Clay & Co.', labels: { count: '07|00|00' },
  }),

  /* ---- stat grid ---- */
  fb('fb4a-stats-video', 'w4aStatGrid', 'paper', 'grotesk-plex', ['Marketing stats post', 'মার্কেটিং পরিসংখ্যান পোস্ট'], [...MK, 'statistics', 'video'], 'en', {
    kicker: 'Why video?', head: 'Video in numbers', sub: 'From our survey of 600 small shops.', stats: [{ v: '68%', l: 'of buyers watched a video first' }, { v: '2×', l: 'more shares than photos' }, { v: '45 s', l: 'average watch time' }, { v: '1 in 3', l: 'shops post weekly video' }], icons: ['lucide:play', 'lucide:share-2', 'lucide:timer', 'lucide:store'], brand: 'Grow Kit', web: 'growkit.example',
  }),
  ig('ig4a-stats-reviews', 'w4aStatGrid', 'blush', 'jakarta-jakarta', ['Customer reviews stats post', 'গ্রাহক রিভিউ পরিসংখ্যান'], [...MK, 'statistics', 'reviews'], 'en', {
    kicker: 'Reviews matter', head: 'What one review is worth', stats: [{ v: '9 of 10', l: 'read reviews before buying' }, { v: '4.5★', l: 'the rating most people trust' }, { v: '+18%', l: 'sales with photo reviews' }, { v: '48 h', l: 'best time to ask' }], icons: ['lucide:eye', 'lucide:star', 'lucide:camera', 'lucide:clock'], brand: 'Grow Kit', handle: '@growkit.example',
  }, 'ig-portrait'),
  st('st4a-stats-mobile', 'w4aStatGrid', 'midnight', 'grotesk-plex', ['Mobile shopping stats story', 'মোবাইল শপিং পরিসংখ্যান'], [...MK, 'statistics', 'mobile', 'topic:ecommerce'], 'en', {
    kicker: 'Mobile first', head: 'Your customers are on their phones', stats: [{ v: '74%', l: 'of our visitors use a phone' }, { v: '3 s', l: 'before they give up on a slow page' }, { v: '2 taps', l: 'to checkout wins' }, { v: '9 PM', l: 'busiest shopping hour' }], icons: ['lucide:smartphone', 'lucide:hourglass', 'lucide:mouse-pointer-click', 'lucide:moon'], brand: 'Grow Kit',
  }),
  li('li4a-stats-remote', 'w4aStatGrid', 'sky', 'grotesk-plex', ['Workplace survey results', 'কর্মক্ষেত্র জরিপ ফলাফল'], [...MK, 'statistics', 'workplace', 'topic:business'], 'en', {
    kicker: 'Team survey 2025', head: 'How our team likes to work', stats: [{ v: '81%', l: 'prefer hybrid weeks' }, { v: '2 days', l: 'ideal time in the office' }, { v: '92%', l: 'say no-meeting Wednesdays help' }, { v: '4.6/5', l: 'team happiness' }], icons: ['lucide:house', 'lucide:building', 'lucide:calendar-days', 'lucide:heart-handshake'], brand: 'Paylane',
  }),
  xp('xp4a-stats-email', 'w4aStatGrid', 'ocean', 'jakarta-jakarta', ['Email marketing stats X post', 'ইমেইল মার্কেটিং পরিসংখ্যান'], [...MK, 'statistics', 'email-marketing'], 'en', {
    kicker: 'Email still works', head: 'Our newsletter, one year in', stats: [{ v: '48%', l: 'open rate' }, { v: '9%', l: 'click rate' }, { v: '5,000', l: 'subscribers' }, { v: '0.2%', l: 'unsubscribes per send' }], icons: ['lucide:mail-open', 'lucide:mouse-pointer-click', 'lucide:users', 'lucide:trending-down'], brand: 'Pantry Notes',
  }),
  pin('pin4a-stats-instagram', 'w4aStatGrid', 'lavender', 'poppins-dmsans', ['Social media stats pin', 'সোশ্যাল মিডিয়া পরিসংখ্যান'], [...MK, 'statistics', 'social-media'], 'en', {
    kicker: 'Small account, real results', head: 'What 90 days of daily posting did', stats: [{ v: '+3,200', l: 'followers' }, { v: '6.4%', l: 'engagement rate' }, { v: '410', l: 'website clicks' }, { v: '57', l: 'orders from DMs' }], icons: ['lucide:users', 'lucide:heart', 'lucide:link', 'lucide:shopping-cart'], brand: 'Clay & Co.',
  }),

  /* ---- calendar ---- */
  fb('fb4a-cal-week', 'w4aCalendar', 'paper', 'jakarta-jakarta', ['Weekly content calendar', 'সাপ্তাহিক কনটেন্ট ক্যালেন্ডার'], [...MK, 'content-calendar', 'planner'], 'en', {
    kicker: 'Content plan', head: 'One week of posts, sorted', items: ['MON|Tip of the week', 'TUE|Behind the scenes', 'WED|Customer review', 'THU|How-to reel', 'FRI|Product spotlight', 'SAT|Poll or question', 'SUN|Rest day'], brand: 'Grow Kit', web: 'growkit.example',
  }),
  ig('ig4a-cal-month', 'w4aCalendar', 'candy', 'fredoka-nunito', ['Posting schedule post', 'পোস্টিং সময়সূচি'], [...MK, 'content-calendar', 'social-media'], 'en', {
    kicker: 'Save this', head: 'A simple posting rhythm', items: ['MON|Motivation', 'TUE|Teach something', 'WED|Show your work', 'THU|Throwback', 'FRI|Feature a customer', 'SAT|Fun or poll', 'SUN|Plan next week'], brand: 'Grow Kit', handle: '@growkit.example',
  }, 'ig-portrait'),
  st('st4a-cal-launch', 'w4aCalendar', 'midnight', 'grotesk-plex', ['Launch week plan story', 'লঞ্চ সপ্তাহের পরিকল্পনা'], [...MK, 'launch', 'plan'], 'en', {
    kicker: 'Launch week', head: 'Seven days, seven drops', items: ['MON|Teaser video', 'TUE|Meet the maker', 'WED|Sneak peek', 'THU|Waitlist opens', 'FRI|Launch day', 'SAT|First reviews', 'SUN|Thank-you post'], brand: 'Notewell',
  }),
  li('li4a-cal-team', 'w4aCalendar', 'slate', 'grotesk-plex', ['Team rituals calendar', 'টিম রুটিন ক্যালেন্ডার'], [...MK, 'team', 'workplace', 'topic:business'], 'en', {
    kicker: 'How we work', head: 'Our team week', items: ['MON|Planning, 30 min', 'TUE|Deep work', 'WED|No meetings', 'THU|Demos', 'FRI|Retro and wins'], brand: 'Notewell',
  }),
  xp('xp4a-cal-week', 'w4aCalendar', 'sunshine', 'grotesk-plex', ['Weekly schedule X post', 'সাপ্তাহিক সময়সূচি'], [...MK, 'schedule', 'live-streams'], 'en', {
    kicker: 'Live schedule', head: 'This week on our channel', items: ['MON|Q&A', 'TUE|Tutorial', 'WED|Off', 'THU|Guest chat', 'FRI|Live build', 'SAT|Community show', 'SUN|Off'], brand: 'Riverton Devs',
  }),
  pin('pin4a-cal-holidays', 'w4aCalendar', 'forest', 'playfair-lato', ['Holiday marketing calendar pin', 'ছুটির মার্কেটিং ক্যালেন্ডার'], [...MK, 'holiday', 'content-calendar', 'topic:celebration'], 'en', {
    kicker: 'December plan', head: 'Holiday posts, week by week', items: ['WK 1|Gift guide', 'WK 2|Last shipping dates', 'WK 3|Team photo and thanks', 'WK 4|Year-end sale'], brand: 'Clay & Co.',
  }),
];

export const W4A_MOTIVATION: Entry[] = [
  /* ---- big word ---- */
  qu('qu4a-bigword-begin', 'w4aBigWord', 'paper', 'anton-roboto', ['Big word quote: Begin', 'বড় শব্দের উক্তি: শুরু'], [...MO, 'quote', 'typography'], 'en', { quote: 'You do not need a perfect plan. You need a first step.', author: 'ShobFree Art', labels: { word: 'BEGIN' } }),
  qu('qu4a-bigword-rest', 'w4aBigWord', 'mint', 'bebas-inter', ['Big word quote: Rest', 'বড় শব্দের উক্তি: বিশ্রাম'], [...MO, 'quote', 'self-care', 'topic:health'], 'en', { quote: 'Rest is part of the work, not a break from it.', labels: { word: 'REST' } }, 'story'),
  qu('qu4a-bigword-focus', 'w4aBigWord', 'midnight', 'anton-roboto', ['Big word quote: Focus', 'বড় শব্দের উক্তি: মনোযোগ'], [...MO, 'quote', 'productivity'], 'en', { quote: 'One thing at a time, done well, beats ten things done halfway.', labels: { word: 'FOCUS' } }),
  qu('qu4a-bigword-grow', 'w4aBigWord', 'lime', 'bebas-inter', ['Big word quote: Grow', 'বড় শব্দের উক্তি: বৃদ্ধি'], [...MO, 'quote', 'growth'], 'en', { quote: 'Slow growth is still growth.', labels: { word: 'GROW' } }, 'story'),
  fb('fb4a-bigword-try', 'w4aBigWord', 'coral', 'anton-roboto', ['Big word post: Try', 'বড় শব্দ পোস্ট'], [...MO, 'monday', 'typography'], 'en', { quote: 'Monday reminder: you are allowed to be a beginner.', brand: 'Daily Nudge', handle: '@dailynudge.example', labels: { word: 'TRY' } }),
  ig('ig4a-bigword-still', 'w4aBigWord', 'lavender', 'bebas-inter', ['Big word post: Breathe', 'বড় শব্দ পোস্ট: শ্বাস'], [...MO, 'mindfulness', 'topic:health'], 'en', { quote: 'In for four, hold for four, out for four. Again.', brand: 'Quiet Hour', handle: '@quiethour.example', labels: { word: 'BREATHE' } }, 'ig-portrait'),
  st('st4a-bigword-go', 'w4aBigWord', 'sunshine', 'anton-roboto', ['Big word story: Go', 'বড় শব্দ স্টোরি'], [...MO, 'fitness', 'topic:fitness'], 'en', { quote: 'The hardest part of the run is the front door.', brand: 'Ironside Gym', handle: 'ironside.example', labels: { word: 'GO' } }),
  pin('pin4a-bigword-enough', 'w4aBigWord', 'blush', 'bebas-inter', ['Big word pin: Enough', 'বড় শব্দ পিন'], [...MO, 'self-care', 'affirmation'], 'en', { quote: 'You have done enough today. Close the laptop.', brand: 'Quiet Hour', labels: { word: 'ENOUGH' } }),

  /* ---- peaks ---- */
  qu('qu4a-peaks-climb', 'w4aPeaks', 'sky', 'playfair-lato', ['Mountain quote card', 'পাহাড়ের উক্তি কার্ড'], [...MO, 'quote', 'topic:nature', 'mountains'], 'en', { quote: 'The view is earned one ordinary step at a time.', author: 'ShobFree Art' }),
  qu('qu4a-peaks-dawn', 'w4aPeaks', 'blush', 'cormorant-vibes', ['Sunrise mountain quote', 'সূর্যোদয়ের উক্তি'], [...MO, 'quote', 'morning'], 'en', { quote: 'Every morning is a small, quiet chance to start again.' }, 'story'),
  qu('qu4a-peaks-thoreau', 'w4aPeaks', 'mint', 'dmserif-dmsans', ['Mountain quote (Thoreau)', 'পর্বতের উক্তি (থোরো)'], [...MO, 'quote', 'public-domain'], 'en', { quote: 'Go confidently in the direction of your dreams. Live the life you have imagined.', author: 'Henry David Thoreau' }),
  qu('qu4a-peaks-patience', 'w4aPeaks', 'terracotta', 'playfair-lato', ['Patience quote card', 'ধৈর্যের উক্তি কার্ড'], [...MO, 'quote', 'patience'], 'en', { quote: 'Mountains are not climbed in a day, and neither are goals.' }, 'story'),
  fb('fb4a-peaks-weekend', 'w4aPeaks', 'ocean', 'jakarta-jakarta', ['Weekend motivation post', 'সপ্তাহান্তের অনুপ্রেরণা'], [...MO, 'weekend', 'topic:travel'], 'en', { kicker: 'Weekend thought', quote: 'Get outside. The inbox will still be there on Monday.', brand: 'Trail Club', handle: '@trailclub.example' }),
  ig('ig4a-peaks-goals', 'w4aPeaks', 'royal', 'poppins-dmsans', ['Goal setting motivation post', 'লক্ষ্য নির্ধারণের অনুপ্রেরণা'], [...MO, 'goals', 'new-year'], 'en', { kicker: 'New quarter', quote: 'Pick one summit. Ignore the rest of the range for now.', brand: 'Daily Nudge', handle: '@dailynudge.example' }, 'ig-portrait'),
  st('st4a-peaks-hike', 'w4aPeaks', 'forest', 'playfair-lato', ['Hiking motivation story', 'হাইকিং অনুপ্রেরণা স্টোরি'], [...MO, 'hiking', 'topic:nature'], 'en', { kicker: 'Saturday hike', quote: 'Slow pace, full heart, muddy boots.', brand: 'Trail Club', handle: 'trailclub.example' }),
  pin('pin4a-peaks-emerson', 'w4aPeaks', 'ivory', 'cinzel-garamond', ['Inspirational quote pin (Emerson)', 'অনুপ্রেরণামূলক উক্তি পিন'], [...MO, 'quote', 'public-domain'], 'en', { quote: 'Adopt the pace of nature: her secret is patience.', author: 'Ralph Waldo Emerson' }),

  /* ---- steps ---- */
  qu('qu4a-steps-small', 'w4aSteps', 'paper', 'montserrat-opensans', ['Small steps quote card', 'ছোট পদক্ষেপের উক্তি'], [...MO, 'quote', 'progress'], 'en', { quote: 'Small steps, *every day*.', items: ['Start', 'Repeat', 'Improve', 'Arrive'] }),
  qu('qu4a-steps-habit', 'w4aSteps', 'mint', 'poppins-dmsans', ['Habit building quote', 'অভ্যাস গড়ার উক্তি'], [...MO, 'quote', 'habits'], 'en', { quote: 'Make it *easy*, then make it daily.', items: ['1 min', '5 min', '15 min', 'Habit'] }, 'story'),
  qu('qu4a-steps-learn', 'w4aSteps', 'sky', 'jakarta-jakarta', ['Learning progress quote', 'শেখার অগ্রগতির উক্তি'], [...MO, 'quote', 'learning', 'topic:education'], 'en', { quote: 'Every expert was once *confused*.', items: ['Curious', 'Confused', 'Capable', 'Confident'] }),
  qu('qu4a-steps-save', 'w4aSteps', 'forest', 'montserrat-opensans', ['Saving money motivation', 'টাকা জমানোর অনুপ্রেরণা'], [...MO, 'quote', 'saving', 'topic:finance'], 'en', { quote: 'Savings grow *one payday* at a time.', items: ['$10', '$50', '$200', 'Goal'] }, 'story'),
  fb('fb4a-steps-career', 'w4aSteps', 'slate', 'jakarta-jakarta', ['Career growth motivation', 'ক্যারিয়ার উন্নতির অনুপ্রেরণা'], [...MO, 'career', 'topic:business'], 'en', { kicker: 'Career note', quote: 'Promotions are *stairs*, not elevators.', sub: 'Learn, deliver, share, repeat.', items: ['Learn', 'Deliver', 'Share', 'Lead'], brand: 'Daily Nudge' }),
  ig('ig4a-steps-fitness', 'w4aSteps', 'lime', 'anton-roboto', ['Fitness progress post', 'ফিটনেস অগ্রগতি পোস্ট'], [...MO, 'fitness', 'topic:fitness'], 'en', { kicker: 'Week by week', quote: 'Stronger than *last week*.', items: ['Walk', 'Jog', 'Run', '5K'], brand: 'Ironside Gym', handle: '@ironside.example' }, 'ig-portrait'),
  st('st4a-steps-study', 'w4aSteps', 'lavender', 'poppins-dmsans', ['Study motivation story', 'পড়াশোনার অনুপ্রেরণা স্টোরি'], [...MO, 'study', 'students', 'topic:education'], 'en', { kicker: 'Exam season', quote: 'One chapter at a time. *You have got this.*', items: ['Read', 'Notes', 'Practice', 'Ready'], brand: 'Study Sprout', handle: 'studysprout.example' }),
  pin('pin4a-steps-goals', 'w4aSteps', 'terracotta', 'dmserif-dmsans', ['Goal steps pin', 'লক্ষ্যের ধাপ পিন'], [...MO, 'goals', 'planning'], 'en', { kicker: 'Goal setting', quote: 'Big goals are just *small steps* in a trench coat.', items: ['Dream', 'Plan', 'Do', 'Done'], brand: 'Daily Nudge' }),

  /* ---- affirmations ---- */
  qu('qu4a-affirm-morning', 'w4aAffirm', 'blush', 'cormorant-vibes', ['Morning affirmations card', 'সকালের ইতিবাচক বাক্য'], [...MO, 'quote', 'affirmations', 'self-care'], 'en', { head: 'Morning affirmations', items: ['I am allowed to take my time', 'I can do hard things', 'I choose progress over perfect', 'I am proud of how far I have come', 'Today is a fresh page'], labels: { checked: '2' } }),
  qu('qu4a-affirm-work', 'w4aAffirm', 'sky', 'fredoka-nunito', ['Workday affirmations', 'কর্মদিবসের ইতিবাচক বাক্য'], [...MO, 'quote', 'affirmations', 'work'], 'en', { head: 'Workday reminders', items: ['My worth is not my inbox', 'Breaks make me better', 'Asking for help is a skill', 'Done is better than perfect', 'I will log off on time'], labels: { checked: '3' } }, 'story'),
  qu('qu4a-affirm-kids', 'w4aAffirm', 'sunshine', 'fredoka-nunito', ['Kids affirmations card', 'শিশুদের ইতিবাচক বাক্য'], [...MO, 'quote', 'affirmations', 'topic:kids'], 'en', { head: 'I am…', items: ['Kind', 'Brave', 'Curious', 'Learning every day', 'Loved'], labels: { checked: '5' } }),
  qu('qu4a-affirm-calm', 'w4aAffirm', 'mint', 'cormorant-vibes', ['Calm affirmations story', 'শান্তির ইতিবাচক বাক্য'], [...MO, 'quote', 'mindfulness'], 'en', { head: 'Breathe and read', items: ['This feeling will pass', 'I am safe right now', 'I can take one small step', 'I will be gentle with myself', 'I deserve rest', 'Tomorrow is new'], labels: { checked: '0' } }, 'story'),
  fb('fb4a-affirm-week', 'w4aAffirm', 'lavender', 'cormorant-vibes', ['Weekly intentions post', 'সাপ্তাহিক সংকল্প পোস্ট'], [...MO, 'planner', 'intentions'], 'en', { head: 'This week I will', sub: 'Pick one. Write it down. Tick it off.', items: ['Drink more water', 'Walk after lunch', 'Call someone I miss', 'Read before bed', 'Say no to one thing'], labels: { checked: '1' }, brand: 'Daily Nudge' }),
  ig('ig4a-affirm-selfcare', 'w4aAffirm', 'blush', 'fredoka-nunito', ['Self-care checklist post', 'সেলফ-কেয়ার চেকলিস্ট'], [...MO, 'self-care', 'checklist', 'topic:health'], 'en', { head: 'Self-care checklist', items: ['8 hours of sleep', 'A glass of water', '10 minutes outside', 'Something that made me laugh', 'Screens off by 10 PM'], labels: { checked: '3' }, brand: 'Quiet Hour', handle: '@quiethour.example' }, 'ig-portrait'),
  st('st4a-affirm-goals', 'w4aAffirm', 'paper', 'cormorant-vibes', ['Monthly goals story', 'মাসিক লক্ষ্য স্টোরি'], [...MO, 'goals', 'planner'], 'en', { head: 'November goals', items: ['Finish one book', 'Save 10% of pay', 'Three workouts a week', 'Learn one new recipe', 'Clean out the closet', 'Plan a day trip'], labels: { checked: '2' }, brand: 'Daily Nudge' }),
  pin('pin4a-affirm-study', 'w4aAffirm', 'sky', 'fredoka-nunito', ['Study day checklist pin', 'পড়ার দিনের চেকলিস্ট'], [...MO, 'study', 'checklist', 'topic:education'], 'en', { head: 'Study day', items: ['Phone in another room', '25 minutes on, 5 off', 'Water on the desk', 'One topic at a time', 'Review before bed'], labels: { checked: '2' }, brand: 'Study Sprout' }),

  /* ---- torn paper quote ---- */
  qu('qu4a-torn-kind', 'w4aQuoteTorn', 'coral', 'dmserif-dmsans', ['Torn paper quote: kindness', 'ছেঁড়া কাগজের উক্তি'], [...MO, 'quote', 'kindness'], 'en', { quote: 'Be the kind of person who makes others feel less alone.', author: 'ShobFree Art' }),
  qu('qu4a-torn-austen', 'w4aQuoteTorn', 'forest', 'cormorant-vibes', ['Literary quote (Jane Austen)', 'সাহিত্যিক উক্তি'], [...MO, 'quote', 'literature', 'public-domain'], 'en', { quote: 'I declare after all there is no enjoyment like reading!', author: 'Jane Austen, Pride and Prejudice' }, 'story'),
  qu('qu4a-torn-franklin', 'w4aQuoteTorn', 'royal', 'dmserif-dmsans', ['Classic quote (Franklin)', 'ক্লাসিক উক্তি'], [...MO, 'quote', 'learning', 'public-domain'], 'en', { quote: 'An investment in knowledge pays the best interest.', author: 'Benjamin Franklin' }),
  qu('qu4a-torn-brave', 'w4aQuoteTorn', 'crimson', 'playfair-lato', ['Courage quote card', 'সাহসের উক্তি কার্ড'], [...MO, 'quote', 'courage'], 'en', { quote: 'Courage is just fear that decided to show up anyway.' }, 'story'),
  fb('fb4a-torn-teacher', 'w4aQuoteTorn', 'ocean', 'dmserif-dmsans', ['Teacher appreciation quote', 'শিক্ষক কৃতজ্ঞতার উক্তি'], [...MO, 'teachers', 'topic:education'], 'en', { quote: 'A good teacher hands you a lamp, not a map.', author: 'Thank you, teachers', brand: 'Hillside Primary' }),
  ig('ig4a-torn-friday', 'w4aQuoteTorn', 'sunshine', 'alfa-worksans', ['Friday quote post', 'শুক্রবারের উক্তি'], [...MO, 'friday', 'work'], 'en', { quote: 'You made it to Friday. That counts as a win.', brand: 'Daily Nudge', handle: '@dailynudge.example' }, 'ig-portrait'),
  st('st4a-torn-shakespeare', 'w4aQuoteTorn', 'dusk', 'cormorant-vibes', ['Shakespeare quote story', 'শেক্সপিয়রের উক্তি স্টোরি'], [...MO, 'quote', 'literature', 'public-domain'], 'en', { quote: 'Our doubts are traitors, and make us lose the good we oft might win by fearing to attempt.', author: 'William Shakespeare, Measure for Measure' }),
  xp('xp4a-bigword-ship', 'w4aBigWord', 'midnight', 'anton-roboto', ['Big word X post: Ship', 'বড় শব্দ এক্স পোস্ট'], [...MO, 'productivity', 'topic:technology'], 'en', { quote: 'Done and shipped beats perfect and stuck in drafts.', brand: 'Daily Nudge', labels: { word: 'SHIP' } }),
  xp('xp4a-peaks-monday', 'w4aPeaks', 'sky', 'playfair-lato', ['Monday mountain X post', 'সোমবারের পাহাড় এক্স পোস্ট'], [...MO, 'monday', 'topic:nature'], 'en', { kicker: 'Monday', quote: 'New week, same mountain, stronger legs.', brand: 'Trail Club', handle: '@trailclub.example' }),
  li('li4a-torn-leadership', 'w4aQuoteTorn', 'slate', 'dmserif-dmsans', ['Leadership quote for LinkedIn', 'নেতৃত্বের উক্তি'], [...MO, 'leadership', 'topic:business'], 'en', { quote: 'Good managers remove obstacles. Great ones make sure the team never meets the same one twice.', author: 'ShobFree Art', brand: 'Daily Nudge' }),
  li('li4a-affirm-team', 'w4aAffirm', 'sky', 'fredoka-nunito', ['Team values checklist (LinkedIn)', 'টিমের মূল্যবোধ চেকলিস্ট'], [...MO, 'team', 'values', 'topic:business'], 'en', { head: 'Our team promises', items: ['Ask early, ask often', 'Write it down', 'Celebrate small wins', 'Disagree kindly', 'Log off on time'], labels: { checked: '5' }, brand: 'Notewell' }),
  pin('pin4a-torn-home', 'w4aQuoteTorn', 'terracotta', 'playfair-lato', ['Home quote pin', 'বাড়ির উক্তি পিন'], [...MO, 'home', 'topic:lifestyle'], 'en', { quote: 'Home is wherever the kettle is on and someone saved you a seat.', brand: 'Home Notes' }),
];
