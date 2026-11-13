/** W5-O nonprofit + memorial posts and stories. Fictional charities, people and venues; memorial designs are calm and respectful with empty portrait frames. */
import type { Entry } from '../catalog.ts';
import { o } from './w5o-tags.ts';

const NP = ['nonprofit', 'charity', 'donation', 'fundraiser', 'community', 'ngo', 'give back'];
const ME = ['memorial', 'in loving memory', 'rest in peace', 'rip', 'tribute', 'funeral', 'condolence', 'remembrance'];

export const W5O_NONPROFIT: Entry[] = [
  /* ---------- jar ---------- */
  o('instagram-post', 'jar-foodbank', 'o5Jar', 'paper', 'poppins-dmsans', 'Food Bank Donation Jar Instagram Post', 'nonprofit', [...NP, 'food bank', 'donation drive', 'goal tracker'], {
    kicker: 'Riverton Food Share', head: 'Help us fill the jar', sub: 'Every $1 becomes three meals for local families.', note: '$3,200 raised of $5,000', cta: 'Donate today', handle: 'foodshare.example', labels: { pct: '0.64', jar: 'Give' } }, 'ig-post', true),
  o('instagram-post', 'jar-shelter', 'o5Jar', 'blush', 'poppins-dmsans', 'Animal Shelter Fundraiser Jar Post', ['nonprofit', 'nature'], [...NP, 'animal shelter', 'pets', 'rescue', 'fundraiser'], {
    kicker: 'Paws Haven Rescue', head: 'Winter blankets for every kennel', note: '$1,450 of $2,000', cta: 'Chip in', handle: '@pawshaven', labels: { pct: '0.72', jar: 'Paws' } }, 'ig-portrait'),
  o('facebook-post', 'jar-school', 'o5Jar', 'sky', 'jakarta-jakarta', 'School Library Fund Jar Facebook Post', ['nonprofit', 'education'], [...NP, 'school fundraiser', 'library', 'books', 'pta'], {
    kicker: 'Hillside PTA', head: 'New books for our library', sub: 'Help us reach 500 new titles by June.', note: '$2,100 of $4,000', cta: 'Give online', handle: 'hillsidepta.example', labels: { pct: '0.52', jar: 'Books' } }),
  o('facebook-post', 'jar-coat', 'o5Jar', 'forest', 'poppins-dmsans', 'Coat Drive Fundraiser Facebook Post', 'nonprofit', [...NP, 'coat drive', 'winter', 'warmth'], {
    kicker: 'Warm Hands Project', head: 'A warm coat for every child', note: '312 coats of 400', cta: 'Donate a coat', handle: 'warmhands.example', labels: { pct: '0.78', jar: 'Warmth' } }, 'fb-portrait'),
  o('story', 'jar-story', 'o5Jar', 'coral', 'poppins-dmsans', 'Donation Goal Jar Story', 'nonprofit', [...NP, 'donation story', 'goal', 'swipe up'], {
    kicker: 'Almost there', head: 'We are 80% of the way', sub: 'Help us finish the playground fund this week.', note: '$8,000 of $10,000', cta: 'Tap to donate', handle: 'playforall.example', labels: { pct: '0.8', jar: 'Play' } }, 'story'),

  /* ---------- tiers ---------- */
  o('instagram-post', 'tiers-meals', 'o5Tiers', 'paper', 'jakarta-jakarta', 'Donation Impact Tiers Instagram Post', 'nonprofit', [...NP, 'impact', 'donation levels', 'meals'], {
    kicker: 'Your gift, your impact', head: 'What your donation does', items: ['$10|Five warm meals', '$25|A week of groceries', '$50|A family pantry box'], cta: 'Give now', handle: 'foodshare.example' }),
  o('instagram-post', 'tiers-water', 'o5Tiers', 'ocean', 'poppins-dmsans', 'Clean Water Impact Tiers Post', ['nonprofit', 'nature'], [...NP, 'clean water', 'wells', 'global giving'], {
    kicker: 'Clearwater Fund', head: 'Every gift brings water closer', items: ['$15|Water filter for a family', '$60|School hand-wash station', '$250|Part of a new well', '$500|Repairs a village pump'], cta: 'Choose your gift', handle: 'clearwaterfund.example' }, 'ig-portrait', true),
  o('facebook-post', 'tiers-school', 'o5Tiers', 'lavender', 'jakarta-jakarta', 'School Supplies Giving Tiers Facebook Post', ['nonprofit', 'education'], [...NP, 'school supplies', 'back to school', 'students'], {
    kicker: 'Ready to Learn', head: 'Pack a backpack for a student', items: ['$20|Notebooks and pencils', '$40|A full backpack', '$100|Supplies for a classroom'], cta: 'Sponsor a backpack', handle: 'readytolearn.example' }),
  o('story', 'tiers-story', 'o5Tiers', 'emerald', 'poppins-dmsans', 'Give Back Impact Tiers Story', 'nonprofit', [...NP, 'giving tuesday', 'impact story'], {
    kicker: 'Giving day', head: 'Pick your impact', items: ['$5|A tree seedling', '$25|Plants a street', '$75|A school garden bed', '$150|A community orchard'], cta: 'Give today', handle: 'greenstreets.example' }, 'story'),
  o('story', 'tiers-pets', 'o5Tiers', 'blush', 'jakarta-jakarta', 'Animal Rescue Giving Story', ['nonprofit', 'nature'], [...NP, 'animal rescue', 'pets', 'shelter'], {
    kicker: 'Paws Haven Rescue', head: 'Help a pet find home', items: ['$10|A week of food', '$35|Vaccines for a puppy', '$80|Spay or neuter', '$200|A month of foster care'], cta: 'Donate', handle: '@pawshaven' }, 'story', true),

  /* ---------- hands ---------- */
  o('instagram-post', 'hands-volunteer', 'o5Hands', 'paper', 'poppins-dmsans', 'Volunteers Needed Raised Hands Post', 'nonprofit', [...NP, 'volunteers needed', 'volunteer', 'sign up'], {
    kicker: 'Volunteers needed', head: 'Lend a hand this Saturday', date: 'Saturday, May 16', place: 'Riverton Food Share', time: '9 AM to noon', cta: 'Sign up' }, 'ig-post', true),
  o('instagram-post', 'hands-mentor', 'o5Hands', 'sky', 'jakarta-jakarta', 'Become a Mentor Volunteer Post', ['nonprofit', 'education'], [...NP, 'mentoring', 'youth', 'volunteer'], {
    kicker: 'Mentors wanted', head: 'One hour a week can change a story', sub: 'Help a teen with homework and big plans.', date: 'Info night June 3', place: 'Central Library', cta: 'Learn more' }, 'ig-portrait'),
  o('facebook-post', 'hands-blood', 'o5Hands', 'crimson', 'poppins-dmsans', 'Blood Drive Volunteers Facebook Post', ['nonprofit', 'health'], [...NP, 'blood drive', 'donors', 'health'], {
    kicker: 'Community blood drive', head: 'Roll up a sleeve', date: 'Thursday, June 11', place: 'Maple Community Center', time: '10 AM to 4 PM', cta: 'Book a slot' }),
  o('facebook-post', 'hands-elder', 'o5Hands', 'mint', 'jakarta-jakarta', 'Senior Friendship Volunteers Facebook Post', 'nonprofit', [...NP, 'seniors', 'friendship', 'visiting'], {
    kicker: 'Good Neighbors', head: 'Be a friend to a senior', sub: 'Weekly chats, walks and card games.', date: 'Training: May 20', place: 'Oak Lodge', cta: 'Join us' }, 'fb-portrait'),
  o('story', 'hands-story', 'o5Hands', 'coral', 'poppins-dmsans', 'Volunteer Call Story', 'nonprofit', [...NP, 'volunteer story', 'helping hands'], {
    kicker: 'Many hands', head: 'We need 30 helpers', sub: 'Sort donations at the warehouse this weekend.', date: 'Sat and Sun', place: '12 Dock Street', time: '10 AM to 2 PM', cta: 'Count me in' }, 'story'),

  /* ---------- cleanup ---------- */
  o('instagram-post', 'cleanup-beach', 'o5Cleanup', 'sky', 'poppins-dmsans', 'Beach Cleanup Day Instagram Post', ['nonprofit', 'nature'], [...NP, 'beach cleanup', 'environment', 'ocean', 'volunteer'], {
    kicker: 'Coast Keepers', head: 'Beach cleanup day', date: 'Sunday, June 7', time: '8 AM', place: 'North Shore Beach', items: ['Water bottle', 'Sun hat', 'Good shoes'], handle: 'coastkeepers.example' }, 'ig-post', true),
  o('instagram-post', 'cleanup-park', 'o5Cleanup', 'mint', 'jakarta-jakarta', 'Park Cleanup Volunteer Post', ['nonprofit', 'nature'], [...NP, 'park cleanup', 'neighborhood', 'green'], {
    kicker: 'Friends of Elm Park', head: 'Spring park cleanup', sub: 'Gloves, bags and snacks provided.', date: 'Saturday, April 18', time: '9 AM', place: 'Elm Park gates', items: ['Comfy clothes', 'Reusable bottle', 'A friend'], icons: ['lucide:trash', 'lucide:leaf', 'lucide:shovel'], handle: '@friendsofelmpark' }, 'ig-portrait'),
  o('facebook-post', 'cleanup-river', 'o5Cleanup', 'ocean', 'poppins-dmsans', 'River Cleanup Facebook Post', ['nonprofit', 'nature'], [...NP, 'river cleanup', 'water', 'environment'], {
    kicker: 'River Riverton', head: 'Clean the river, together', date: 'May 30', time: '9 AM', place: 'Mill Bridge steps', items: ['Boots you can get wet', 'Sunscreen', 'Gloves if you have them'], icons: ['lucide:trash', 'lucide:fish', 'lucide:recycle'], handle: 'riverriverton.example' }),
  o('story', 'cleanup-story', 'o5Cleanup', 'sky', 'jakarta-jakarta', 'Beach Cleanup Story', ['nonprofit', 'nature'], [...NP, 'cleanup story', 'ocean'], {
    kicker: 'Coast Keepers', head: 'Join the big beach cleanup', sub: 'Last year we picked up 900 kg of litter.', date: 'Sunday 8 AM', place: 'North Shore Beach', items: ['Water bottle', 'Sun hat', 'Good shoes', 'Big smile'], cta: 'Register', handle: 'coastkeepers.example' }, 'story'),
  o('story', 'cleanup-street', 'o5Cleanup', 'lime', 'poppins-dmsans', 'Street Cleanup Day Story', ['nonprofit', 'nature'], [...NP, 'street cleanup', 'litter pick', 'neighborhood'], {
    kicker: 'Tidy Streets', head: 'Litter pick on Main Street', date: 'Saturday 10 AM', place: 'Meet at the clock tower', items: ['Gloves provided', 'Bags provided', 'Coffee after'], icons: ['lucide:trash', 'lucide:hand', 'lucide:coffee'], handle: '@tidystreets' }, 'story'),

  /* ---------- annual ---------- */
  o('instagram-post', 'annual-year', 'o5Annual', 'emerald', 'poppins-dmsans', 'Nonprofit Year in Review Instagram Post', 'nonprofit', [...NP, 'annual report', 'year in review', 'impact report', 'thank you'], {
    kicker: '2026 in review', head: 'Look what you made possible', stats: [{ v: '48K', l: 'meals served' }, { v: '1,200', l: 'families helped' }, { v: '310', l: 'volunteers' }], sub: 'Thank you for a remarkable year.', handle: 'foodshare.example', labels: { pcts: '0.82,0.64,0.9' } }),
  o('instagram-post', 'annual-trees', 'o5Annual', 'forest', 'jakarta-jakarta', 'Tree Planting Impact Report Post', ['nonprofit', 'nature'], [...NP, 'impact report', 'trees', 'environment'], {
    kicker: 'Green Streets impact', head: 'One year, one greener city', stats: [{ v: '12K', l: 'trees planted' }, { v: '86', l: 'streets greened' }, { v: '40', l: 'school gardens' }], sub: 'Thank you to every planter and donor.', handle: 'greenstreets.example', labels: { pcts: '0.9,0.7,0.55' } }, 'ig-portrait', true),
  o('facebook-post', 'annual-shelter', 'o5Annual', 'blush', 'poppins-dmsans', 'Animal Shelter Year Highlights Facebook Post', ['nonprofit', 'nature'], [...NP, 'year highlights', 'adoptions', 'animal shelter'], {
    kicker: 'Our year at Paws Haven', head: 'Thank you for a year of happy tails', stats: [{ v: '640', l: 'adoptions' }, { v: '95%', l: 'live release' }, { v: '220', l: 'foster homes' }], sub: 'Here is to even more homecomings next year.', handle: '@pawshaven', labels: { pcts: '0.75,0.95,0.6' } }),
  o('story', 'annual-story', 'o5Annual', 'royal', 'poppins-dmsans', 'Impact Report Highlights Story', 'nonprofit', [...NP, 'impact story', 'annual report'], {
    kicker: 'Impact report', head: 'Your year of giving', stats: [{ v: '3,400', l: 'students tutored' }, { v: '28', l: 'partner schools' }, { v: '92%', l: 'reading gains' }], sub: 'Read the full report on our website.', handle: 'readytolearn.example', labels: { pcts: '0.8,0.6,0.92' } }, 'story'),
  o('story', 'annual-water', 'o5Annual', 'ocean', 'jakarta-jakarta', 'Clean Water Year Results Story', ['nonprofit', 'nature'], [...NP, 'results', 'clean water', 'impact'], {
    kicker: 'Clearwater Fund', head: 'What we did together', stats: [{ v: '58', l: 'wells repaired' }, { v: '21K', l: 'people with water' }, { v: '140', l: 'schools reached' }], sub: 'Every gift went further than we hoped.', handle: 'clearwaterfund.example', labels: { pcts: '0.7,0.85,0.6' } }, 'story'),
];

export const W5O_MEMORIAL: Entry[] = [
  /* ---------- tribute ---------- */
  o('instagram-post', 'tribute-arch', 'o5Tribute', 'stone', 'cormorant-vibes', 'In Loving Memory Arch Tribute Post', 'memorial', [...ME, 'memorial post', 'photo tribute', 'obituary'], {
    kicker: 'In loving memory', name: 'Margaret Ellen Hayes', date: '1941 – 2026', quote: 'Her garden, her laughter and her kindness live on in all of us.', time: 'Service Friday, 11 AM', place: 'Riverside Chapel' }, 'ig-post', true),
  o('instagram-post', 'tribute-blush', 'o5Tribute', 'blush', 'cormorant-vibes', 'Mother Memorial Tribute Instagram Post', 'memorial', [...ME, 'mother', 'celebration of life', 'remembering mom'], {
    kicker: 'Remembering Mom', name: 'Rosa Delgado', date: 'March 3, 1950 – May 2, 2026', quote: 'You taught us to love loudly and forgive quickly.', time: 'Celebration of life, Sunday 2 PM', place: 'Maple Garden Hall' }, 'ig-portrait'),
  o('facebook-post', 'tribute-ivory', 'o5Tribute', 'ivory', 'cinzel-garamond', 'Funeral Announcement Tribute Facebook Post', 'memorial', [...ME, 'funeral announcement', 'obituary notice'], {
    kicker: 'With love and gratitude', name: 'Thomas James Whitaker', date: '1938 – 2026', quote: 'Teacher, neighbor, grandfather, friend.', time: 'Funeral, Monday 10 AM', place: 'St. Brigid’s Chapel' }),
  o('facebook-post', 'tribute-sage', 'o5Tribute', 'forest', 'cormorant-vibes', 'Celebration of Life Tribute Facebook Post', 'memorial', [...ME, 'celebration of life', 'memorial service'], {
    kicker: 'A celebration of life', name: 'Daniel Okoro', date: '1962 – 2026', quote: 'Come share a story, a song and a cup of tea in his honor.', time: 'Saturday, 3 PM', place: 'Oak Lodge Gardens' }, 'fb-portrait'),
  o('story', 'tribute-story', 'o5Tribute', 'stone', 'cormorant-vibes', 'In Memory Tribute Story', 'memorial', [...ME, 'memorial story', 'remembrance'], {
    kicker: 'Forever loved', name: 'Eleanor Grace Bennett', date: '1946 – 2026', quote: 'Thank you for every kind word and every warm meal you shared with us.', time: 'Service Thursday, 1 PM', place: 'Riverside Chapel' }, 'story'),

  /* ---------- wreath ---------- */
  o('instagram-post', 'wreath-memory', 'o5Wreath', 'ivory', 'cinzel-garamond', 'Wreath Portrait In Memory Post', 'memorial', [...ME, 'wreath', 'portrait', 'memory'], {
    kicker: 'Forever in our hearts', name: 'Harold Lee Mitchell', date: '1935 – 2026', quote: 'A gentle man with the biggest heart.' }),
  o('instagram-post', 'wreath-rest', 'o5Wreath', 'stone', 'cormorant-vibes', 'Rest in Peace Wreath Instagram Post', 'memorial', [...ME, 'rest in peace', 'condolences'], {
    kicker: 'Rest in peace', name: 'Amara Nwosu', date: '1979 – 2026', quote: 'Your light stays with everyone you loved.' }, 'ig-portrait', true),
  o('facebook-post', 'wreath-anniv', 'o5Wreath', 'royal', 'cinzel-garamond', 'Memorial Anniversary Wreath Facebook Post', 'memorial', [...ME, 'death anniversary', 'one year', 'remembering'], {
    kicker: 'One year without you', name: 'Robert Chen', date: '1955 – 2025', quote: 'Missed every day, remembered with a smile.' }),
  o('story', 'wreath-story', 'o5Wreath', 'ivory', 'cinzel-garamond', 'Wreath Memorial Story', 'memorial', [...ME, 'memorial story', 'wreath'], {
    kicker: 'In loving memory', name: 'Grace Adebayo', date: '1948 – 2026', quote: 'Loved by her family, her church and every child she taught to read.' }, 'story'),
  o('story', 'wreath-pet', 'o5Wreath', 'blush', 'cormorant-vibes', 'Pet Memorial Wreath Story', ['memorial', 'nature'], [...ME, 'pet memorial', 'beloved pet', 'rainbow bridge'], {
    kicker: 'Our faithful friend', name: 'Biscuit', date: '2012 – 2026', quote: 'Fourteen years of muddy paws and endless love.' }, 'story'),

  /* ---------- ribbon ---------- */
  o('instagram-post', 'ribbon-walk', 'o5Ribbon', 'paper', 'dmserif-dmsans', 'Remembrance Walk Ribbon Instagram Post', ['memorial', 'nonprofit'], [...ME, 'remembrance walk', 'awareness ribbon', 'charity walk'], {
    kicker: 'Annual remembrance walk', head: 'Walking for those we miss', sub: 'All proceeds support Riverton Hospice.', date: 'Sunday, Sept 20', time: '9 AM', place: 'Riverside Park', handle: 'rivertonhospice.example' }),
  o('instagram-post', 'ribbon-day', 'o5Ribbon', 'stone', 'dmserif-dmsans', 'Day of Remembrance Ribbon Post', 'memorial', [...ME, 'day of remembrance', 'moment of silence'], {
    kicker: 'Day of remembrance', head: 'We remember', sub: 'Join a moment of silence at noon.', date: 'November 11', time: '12 PM', place: 'Town Square Memorial', handle: 'Town of Mapleton (fictional)', labels: { ribbon: '#b91c1c' } }, 'ig-portrait'),
  o('facebook-post', 'ribbon-vigil', 'o5Ribbon', 'lavender', 'dmserif-dmsans', 'Memorial Vigil Ribbon Facebook Post', 'memorial', [...ME, 'vigil', 'candlelight vigil', 'community'], {
    kicker: 'Community vigil', head: 'Together in remembrance', sub: 'Candles will be provided.', date: 'Friday', time: '7 PM', place: 'Harbor Steps', handle: 'All are welcome', labels: { ribbon: '#7c3aed' } }),
  o('facebook-post', 'ribbon-fund', 'o5Ribbon', 'blush', 'dmserif-dmsans', 'Memorial Fund Ribbon Facebook Post', ['memorial', 'nonprofit'], [...ME, 'memorial fund', 'scholarship', 'in memory donation'], {
    kicker: 'In memory of Lucy Park', head: 'The Lucy Park Memorial Fund', sub: 'A scholarship for young artists, in her name.', date: 'Gifts welcome until Aug 31', handle: 'lucyparkfund.example', labels: { ribbon: '#db2777' } }, 'fb-portrait', true),
  o('story', 'ribbon-story', 'o5Ribbon', 'paper', 'dmserif-dmsans', 'Remembrance Ribbon Story', 'memorial', [...ME, 'remembrance story', 'awareness ribbon'], {
    kicker: 'Wear a ribbon', head: 'Remembering together this week', sub: 'Pick up a ribbon at any library desk.', date: 'Sept 14 to 20', handle: 'rivertonhospice.example' }, 'story'),

  /* ---------- dove ---------- */
  o('instagram-post', 'dove-peace', 'o5Dove', 'sky', 'cormorant-vibes', 'Rest in Peace Dove Instagram Post', 'memorial', [...ME, 'dove', 'peace', 'rest in peace'], {
    kicker: 'Rest in peace', name: 'William Arthur Grant', date: '1944 – 2026', sub: 'Gone from our sight, never from our hearts.', time: 'Service Saturday, 10 AM', place: 'Hillcrest Chapel' }, 'ig-post', true),
  o('instagram-post', 'dove-dawn', 'o5Dove', 'blush', 'cormorant-vibes', 'Celebration of Life Dove Post', 'memorial', [...ME, 'celebration of life', 'dove'], {
    kicker: 'Celebration of life', name: 'Nadia Rahman', date: '1971 – 2026', sub: 'Join us to share stories, music and her favourite lemon cake.', time: 'Sunday, 2 PM', place: 'Lakeside Pavilion' }, 'ig-portrait'),
  o('facebook-post', 'dove-thanks', 'o5Dove', 'ivory', 'cinzel-garamond', 'Family Thank You Memorial Facebook Post', 'memorial', [...ME, 'thank you', 'family message', 'condolences'], {
    kicker: 'From the family', name: 'Thank you', sub: 'For the flowers, the meals, the cards and the quiet company. Your kindness carried us.', date: 'The Hayes family' }),
  o('story', 'dove-story', 'o5Dove', 'sky', 'cormorant-vibes', 'Dove Memorial Story', 'memorial', [...ME, 'memorial story', 'dove'], {
    kicker: 'Forever loved', name: 'Samuel Ortiz', date: '1958 – 2026', sub: 'A loving father, a loyal friend and the best storyteller we knew.', time: 'Service Monday, 11 AM', place: 'St. Brigid’s Chapel' }, 'story'),
  o('story', 'dove-anniversary', 'o5Dove', 'royal', 'cormorant-vibes', 'Remembrance Anniversary Dove Story', 'memorial', [...ME, 'anniversary', 'remembering'], {
    kicker: 'Five years', name: 'Remembering Clara', date: '1965 – 2021', sub: 'Still in every sunrise.' }, 'story'),

  /* ---------- notice ---------- */
  o('instagram-post', 'notice-service', 'o5Notice', 'ivory', 'cinzel-garamond', 'Memorial Service Notice Instagram Post', 'memorial', [...ME, 'memorial service', 'funeral notice', 'service details'], {
    kicker: 'Celebration of life', name: 'Patricia Anne Morgan', date: '1949 – 2026', sub: 'Family and friends are warmly invited.', items: ['Visitation|Thursday 5 to 7 PM|Riverside Chapel', 'Service|Friday 11 AM|Riverside Chapel', 'Reception|Friday 1 PM|Oak Lodge'], note: 'In lieu of flowers, gifts to Riverton Hospice.' }),
  o('instagram-post', 'notice-stone', 'o5Notice', 'stone', 'cinzel-garamond', 'Funeral Service Details Instagram Post', 'memorial', [...ME, 'funeral', 'obituary', 'service times'], {
    kicker: 'In loving memory', name: 'George Albert Lin', date: '1940 – 2026', sub: 'Husband, father, grandfather and friend.', items: ['Funeral service|Tuesday 10 AM|Hillcrest Chapel', 'Burial|Tuesday 11:30 AM|Green Hill Cemetery', 'Gathering|Tuesday 1 PM|The Lin home'], note: 'Please share memories at linfamily.example' }, 'ig-portrait'),
  o('facebook-post', 'notice-mass', 'o5Notice', 'paper', 'cinzel-garamond', 'Memorial Gathering Notice Facebook Post', 'memorial', [...ME, 'memorial gathering', 'notice', 'service'], {
    kicker: 'Memorial gathering', name: 'Helen Kowalski', date: '1952 – 2026', sub: 'Come as you are, bring a memory.', items: ['Gathering|Saturday 2 PM|Maple Garden Hall', 'Music and readings|Saturday 3 PM|Maple Garden Hall'], note: 'Light refreshments will be served.' }),
  o('facebook-post', 'notice-sage', 'o5Notice', 'forest', 'cinzel-garamond', 'Obituary Notice Facebook Post', 'memorial', [...ME, 'obituary', 'funeral notice'], {
    kicker: 'With deep sorrow', name: 'Ibrahim Saleh', date: '1960 – 2026', sub: 'Prayers and a gathering for family and friends.', items: ['Prayer|Friday after noon prayer|Riverton Islamic Center', 'Burial|Friday 3 PM|Green Hill Cemetery', 'Condolences|Saturday and Sunday|The Saleh home'], note: 'May he rest in peace.' }, 'fb-portrait', true),
  o('story', 'notice-story', 'o5Notice', 'ivory', 'cinzel-garamond', 'Memorial Service Notice Story', 'memorial', [...ME, 'service notice story', 'funeral'], {
    kicker: 'Celebration of life', name: 'Dorothy Mae Carter', date: '1937 – 2026', sub: 'All who knew her are welcome.', items: ['Visitation|Friday 6 PM|Riverside Chapel', 'Service|Saturday 10 AM|Riverside Chapel', 'Reception|Saturday noon|Church hall', 'Live stream|Saturday 10 AM|carterfamily.example'], note: 'Donations to the Riverton Library in her name.' }, 'story'),
];
