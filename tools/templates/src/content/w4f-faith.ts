/** W4-F faith communities (respectful, multi-faith) + nature & environment social templates (English). All names fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4f-def.ts';

const ig = mk('instagram-post'), fb = mk('facebook-post'), st = mk('story'), pin = mk('pinterest-pin'), xp = mk('x-post'), li = mk('linkedin-post'), qu = mk('quote');
const RE = (...t: string[]) => ['topic:religion', 'faith', 'community', ...t];
const NA = (...t: string[]) => ['topic:nature', 'nature', 'environment', ...t];

export const W4F_FAITH_SOCIAL: Entry[] = [
  ig('ig4f-mosque-open-day', 'f4Arch', 'emerald', 'playfair-lato', 'Mosque open day post', RE('mosque', 'open day', 'visit', 'interfaith', 'muslim community'), {
    kicker: 'All neighbours welcome', head: 'Visit My Mosque day', sub: 'Tours, tea and conversation. Ask anything you have wondered about.', date: 'Sat 18 Jan', time: '11 AM – 4 PM', place: 'Riverton Central Mosque', brand: 'Riverton Central Mosque', labels: { art: 'mosque', arch: 'pointed' },
  }),
  fb('fb4f-community-iftar', 'f4Arch', 'royal', 'cinzel-garamond', 'Community iftar dinner post', RE('iftar', 'ramadan', 'community dinner', 'open iftar', 'muslim community'), {
    kicker: 'Open iftar', head: 'Break the fast with us', sub: 'Everyone is welcome at our shared table, whatever your faith.', date: 'Every Saturday in Ramadan', time: 'Sunset', place: 'Riverton Central Mosque hall', brand: 'Riverton Central Mosque', labels: { art: 'mosque', arch: 'pointed' },
  }, 'fb-portrait'),
  ig('ig4f-church-bake-sale', 'f4Card', 'blush', 'playfair-lato', 'Church bake sale post', RE('church', 'bake sale', 'fundraiser', 'parish', 'christian community'), {
    kicker: 'After the 10 AM service', head: 'Parish bake sale', sub: 'Homemade cakes, cookies and pies. All proceeds go to the roof fund.',
    items: ['Sunday 24 November', 'Church hall, 11 AM', 'Gluten-free table', 'Tea and coffee'], icons: ['lucide:calendar', 'lucide:clock', 'lucide:wheat-off', 'lucide:coffee'], brand: 'St. Anne’s Church', web: 'stannes.example', labels: { art: 'church' },
  }),
  st('st4f-church-service', 'f4Arch', 'ivory', 'cinzel-garamond', 'Church service times story', RE('church', 'service times', 'sunday service', 'christian community'), {
    kicker: 'Join us this Sunday', head: 'Sunday services', sub: 'Morning worship with children’s church, and a quiet evening service.', date: '9:30 AM & 6:00 PM', place: 'St. Anne’s Church, Elm Road', brand: 'Coffee and welcome after every service', labels: { art: 'church' },
  }, 'story'),
  ig('ig4f-temple-festival', 'f4Arch', 'puja', 'playfair-lato', 'Temple festival of lights post', RE('temple', 'diwali', 'festival of lights', 'hindu community', 'topic:celebration'), {
    kicker: 'Festival of lights', head: 'Diwali at the temple', sub: 'Lamps, music, dance and a shared meal for all the family.', date: 'Sat 8 Nov', time: '5 PM', place: 'Shanti Mandir, Lakeview', brand: 'Shanti Mandir', labels: { art: 'temple' },
  }),
  fb('fb4f-interfaith-walk', 'f4Card', 'sky', 'jakarta-jakarta', 'Interfaith peace walk post', RE('interfaith', 'peace walk', 'unity', 'neighbours'), {
    kicker: 'Walking together', head: 'Interfaith peace walk', sub: 'A gentle walk between our town’s places of worship, with tea at each stop.',
    items: ['Start · Central Mosque, 10 AM', 'St. Anne’s Church, 11 AM', 'Shanti Mandir, 12 PM', 'Shared lunch, 1 PM'], icons: ['lucide:flag', 'lucide:map-pin', 'lucide:map-pin', 'lucide:utensils'], brand: 'Riverton Faith Forum', web: 'faithforum.example', labels: { art: 'faiths' },
  }),
  st('st4f-langar', 'f4Card', 'puja', 'jakarta-jakarta', 'Community kitchen story', RE('community kitchen', 'langar', 'free meal', 'gurdwara', 'topic:food'), {
    kicker: 'Everyone eats together', head: 'Free community kitchen', sub: 'Hot vegetarian meals served by volunteers, every day.',
    items: ['Open 11 AM – 8 PM', 'No questions asked', 'Volunteers always welcome', 'Takeaway boxes available'], icons: ['lucide:clock', 'lucide:heart', 'lucide:hand-heart', 'lucide:package'], cta: 'All are welcome', brand: 'Lakeview Gurdwara', web: 'lakeviewgurdwara.example', labels: { art: 'icon:lucide:soup' },
  }, 'story'),
  ig('ig4f-meditation', 'f4Breathe', 'stone', 'cormorant-vibes', 'Meditation evening post', RE('meditation', 'mindfulness', 'buddhist centre', 'calm', 'topic:health'), {
    kicker: 'Thursday evenings', head: 'Sit with us', items: ['Arrive|7:00 PM', 'Sit|20 min', 'Walk|10 min', 'Tea|7:45 PM'], sub: 'Guided meditation for beginners at the Lotus Centre. Cushions and chairs provided.', brand: 'Lotus Meditation Centre',
  }),
  qu('qu4f-kindness', 'f4Verse', 'emerald', 'cormorant-vibes', 'Kindness reflection quote card', RE('kindness', 'reflection', 'quote', 'inspiration', 'topic:motivation'), {
    quote: 'Be the neighbour you hope to have. Feed the hungry, visit the lonely, and keep your door open.', author: 'Riverton Faith Forum', labels: { art: 'lamp' },
  }),
  xp('xp4f-synagogue-concert', 'f4Arch', 'midnight', 'playfair-lato', 'Synagogue community concert post', RE('synagogue', 'concert', 'jewish community', 'music', 'topic:music'), {
    kicker: 'Community evening', head: 'Songs of light', sub: 'Our choir and klezmer band, with honey cake to follow.', date: 'Sun 14 Dec', time: '6 PM', place: 'Beth Shalom, Lakeview', brand: 'Beth Shalom Lakeview', labels: { art: 'icon:mdi:star-david' },
  }),

  // nature & environment
  ig('ig4f-eco-tips', 'f4Tips', 'forest', 'playfair-lato', 'Eco tips for home post', NA('eco tips', 'sustainability', 'green living', 'zero waste'), {
    kicker: 'Small swaps', head: 'Five green habits at home', icon: 'lucide:leaf',
    items: ['Carry a reusable bag|Keep one by the door', 'Wash at 30°|Most loads come out clean', 'Fix before you replace|Sew, glue, tighten', 'Switch it off|Not just standby', 'Compost scraps|Feed the garden, not the bin'],
    brand: 'Green Street Collective', handle: '@greenstreet.example',
  }),
  fb('fb4f-beach-cleanup', 'f4Cleanup', 'ocean', 'jakarta-jakarta', 'Beach clean-up drive post', NA('beach clean-up', 'litter pick', 'volunteer', 'ocean', 'topic:nonprofit'), {
    kicker: 'Volunteers needed', head: 'Beach clean-up day', sub: 'Grab a picker and help us clear North Bay before winter storms.', items: ['Gloves (or borrow ours)', 'Water bottle', 'Sunscreen', 'Sturdy shoes'], date: 'Sun 10 Nov, 9 AM', place: 'North Bay car park', phone: '+1 555 0155', brand: 'Clean Coast Crew',
  }, 'fb-portrait'),
  st('st4f-park-cleanup', 'f4Cleanup', 'mint', 'jakarta-jakarta', 'Park clean-up story', NA('park clean-up', 'litter pick', 'community', 'story'), {
    kicker: 'Saturday morning', head: 'Love your park', sub: 'Two hours, one park, lots of helping hands.', items: ['Gloves provided', 'Bring a friend', 'Kids welcome with adults', 'Coffee at the end'], date: 'Sat 23 Nov, 10 AM', time: '10 AM – 12 PM', place: 'Elm Park main gate', brand: 'Elm Park Friends',
  }, 'story'),
  ig('ig4f-tree-planting', 'f4Leafy', 'mint', 'playfair-lato', 'Tree planting day post', NA('tree planting', 'reforestation', 'community', 'volunteer'), {
    kicker: 'Plant a tree day', head: '500 trees in one morning', sub: 'Join neighbours planting native saplings along Willow Brook.', items: ['Sun 1 Dec', '9 AM', 'Willow Brook trail'], brand: 'Green Street Collective',
  }),
  pin('pin4f-recycling-guide', 'f4Tips', 'mint', 'jakarta-jakarta', 'Recycling guide pin', NA('recycling', 'guide', 'waste sorting', 'household'), {
    kicker: 'Sort it right', head: 'What goes in the recycling?', icon: 'lucide:recycle',
    items: ['Paper & card|Flatten boxes, keep it dry', 'Cans & tins|Rinse, labels can stay', 'Plastic bottles|Lids back on', 'Glass jars|Rinsed, any colour', 'Not this|Greasy pizza boxes, nappies', 'Check locally|Rules vary by council'],
    brand: 'Green Street Collective', web: 'greenstreet.example',
  }, 'pinterest'),
  fb('fb4f-earth-fact', 'f4Fact', 'forest', 'playfair-lato', 'Community garden harvest fact post', NA('community garden', 'harvest', 'local food', 'topic:food'), {
    kicker: 'Community garden', labels: { pct: '70', big: '420 kg' }, head: 'of vegetables grown and shared this year', sub: 'Every bed, every volunteer, every watering can made it happen.', note: 'Willow Brook Community Garden logbook', brand: 'Willow Brook Garden',
  }),
  qu('qu4f-muir', 'f4Verse', 'forest', 'cormorant-vibes', 'Mountains nature quote card', NA('quote', 'mountains', 'outdoors', 'hiking', 'topic:travel'), {
    quote: 'The mountains are calling and I must go.', author: 'John Muir (1873)', labels: { art: 'tree' },
  }, 'story'),
  qu('qu4f-thoreau', 'f4Verse', 'paper', 'playfair-lato', 'Wildness nature quote card', NA('quote', 'wilderness', 'thoreau', 'inspiration'), {
    quote: 'In wildness is the preservation of the world.', author: 'Henry David Thoreau', labels: { art: 'leaf' },
  }),
  st('st4f-bird-walk', 'f4Leafy', 'forest', 'cormorant-vibes', 'Bird watching walk story', NA('bird watching', 'nature walk', 'wildlife', 'story'), {
    kicker: 'Dawn chorus walk', head: 'Listen to the birds wake up', sub: 'A slow, quiet walk with our local ranger. Binoculars to borrow.', items: ['Sun 6:30 AM', 'Willow Brook', 'Free'], brand: 'Willow Brook Rangers',
  }, 'story'),
  xp('xp4f-save-water', 'f4Fact', 'sky', 'jakarta-jakarta', 'Save water tip post', NA('save water', 'water saving', 'tips', 'drought'), {
    kicker: 'Water-wise tip', labels: { pct: '40', big: '4 min' }, head: 'showers are an easy everyday saving', sub: 'Pop a timer on and sing one song. Try it this week!', note: 'General household tip', brand: 'Riverton Water Watch',
  }),
  li('li4f-green-office', 'f4Tips', 'slate', 'grotesk-plex', 'Green office tips post', NA('green office', 'sustainability at work', 'tips', 'topic:business'), {
    kicker: 'Sustainability at work', head: 'Four quick wins for a greener office', icon: 'lucide:sprout',
    items: ['Default to double-sided|Or skip printing', 'Shared lunch shelf|Less food waste', 'Bike-to-work week|Showers and racks ready', 'Lights on sensors|Empty rooms stay dark'], brand: 'Northline Studio', handle: 'northline.example',
  }),
];
