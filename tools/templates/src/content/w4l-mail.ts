/** W4-L envelopes (DL). English, original copy, fictional senders and addresses. */
import type { Entry } from '../catalog.ts';
import { ll, styles } from './w4l-def.ts';

styles('swiss', 'l4EnvWindow');
styles('plain', 'l4EnvAirmail', 'l4EnvCivic', 'l4EnvGiving');
styles('foil', 'l4EnvFoil');
styles('editorial', 'l4EnvEditorial');
styles('doodle', 'l4EnvDoodle');
styles('duotone', 'l4EnvDuotone');

const en = ll('envelope');

export const W4L_ENVELOPE: Entry[] = [
  /* l4EnvWindow */
  en('env4l-window-studio', 'l4EnvWindow', 'slate', 'grotesk-plex', 'Swiss grid window envelope (architecture studio)', ['topic:business', 'window envelope', 'corporate stationery', 'architecture', 'company mail'], {
    brand: 'Halden & Rook Architects', items: ['Unit 4, 18 Quarry Lane', 'Northbridge NB3 7QL', 'haldenrook.example'], name: 'Ms Priya Castell', place: 'Castell Property Group\n22 Harbour Row\nWestmouth WM1 4AA', labels: { mono: 'H', stamp: 'Postage paid · NB', mark: 'Private' },
  }),
  en('env4l-window-clinic', 'l4EnvWindow', 'ocean', 'jakarta-jakarta', 'Medical clinic window envelope', ['topic:health', 'clinic', 'patient letter', 'appointment letter', 'healthcare stationery'], {
    brand: 'Brightwater Family Clinic', items: ['9 Elm Court, Suite 200', 'Riverton RV2 8LP', '+1 555 0142'], name: 'Mr Daniel Okoye', place: '41 Willow Crescent\nRiverton RV4 1DF', labels: { mono: 'B', stamp: 'Postage paid', mark: 'Confidential' },
  }),
  en('env4l-window-bank', 'l4EnvWindow', 'mono', 'grotesk-plex', 'Finance window envelope (credit union)', ['topic:finance', 'bank letter', 'statement envelope', 'credit union', 'accounting'], {
    brand: 'Lakeside Community Credit Union', items: ['200 Market Street', 'Lakeview LV1 2AB', 'lakesidecu.example'], name: 'Account holder', place: 'Ms Hannah Lindqvist\n7 Birch Road, Flat 3\nLakeview LV6 9QR', labels: { mono: 'L', stamp: 'Postage paid · LV', mark: 'Statement enclosed' },
  }),

  /* l4EnvAirmail */
  en('env4l-air-penpal', 'l4EnvAirmail', 'paper', 'playfair-lato', 'Air mail envelope (pen pal letter)', ['topic:travel', 'topic:kids', 'pen pal', 'air mail', 'letter writing', 'snail mail'], {
    brand: 'Maya Lindgren', items: ['12 Fjord View', 'Solvik 4410'], name: 'Theo Marchetti', place: '88 Via dei Limoni\nCostarossa 21040', labels: { art: 'plane', stamp: '1.20', year: '14 NOV 2026', pm: 'Solvik' },
  }),
  en('env4l-air-travel', 'l4EnvAirmail', 'sky', 'dmserif-dmsans', 'Travel agency air mail envelope', ['topic:travel', 'travel agency', 'holiday booking', 'tickets enclosed', 'vacation'], {
    brand: 'Bluefin Journeys', items: ['3 Harbour Arcade', 'Westmouth WM2 6TT'], name: 'The Okafor family', place: '19 Cedar Avenue\nNorthgate NG4 2PL', labels: { art: 'sun', stamp: '95c', year: '02 DEC 2026', pm: 'Westmouth', mark: 'Tickets enclosed' },
  }),
  en('env4l-air-holiday', 'l4EnvAirmail', 'crimson', 'cinzel-garamond', 'Holiday card air mail envelope', ['topic:celebration', 'christmas card envelope', 'holiday mail', 'season greetings', 'festive'], {
    brand: 'The Alder family', items: ['5 Maple Street', 'Hollowbrook HB1 3EE'], name: 'Grandma Ruth', place: '27 Orchard Close\nLittle Wenham LW2 8AA', labels: { art: 'pine', stamp: '85c', year: '10 DEC 2026', pm: 'Hollowbrook', mark: 'Do not open until the 25th' },
  }),

  /* l4EnvFoil */
  en('env4l-foil-wedding', 'l4EnvFoil', 'ivory', 'cormorant-vibes', 'Gold foil wedding invitation envelope', ['topic:love', 'topic:celebration', 'wedding envelope', 'invitation envelope', 'calligraphy', 'monogram'], {
    brand: 'Elena & James', items: ['14 Rosemary Lane', 'Fairhaven FH2 1RS'], name: 'Mr & Mrs Castell', place: '22 Harbour Row · Westmouth', head: 'With love · 12 June 2027', labels: { mono: 'E' },
  }),
  en('env4l-foil-gala', 'l4EnvFoil', 'midnight', 'cinzel-garamond', 'Black-tie gala envelope (foil on navy)', ['topic:nonprofit', 'topic:celebration', 'gala', 'charity dinner', 'black tie', 'invitation envelope'], {
    brand: 'The Harbour Foundation', items: ['Charity no. 1100000 (sample)', 'harbourfoundation.example'], name: 'Dr Amara Osei', place: 'Northgate Medical Institute', head: 'The Winter Gala · 2027', labels: { mono: 'H', tone: 'gold' },
  }),
  en('env4l-foil-memorial', 'l4EnvFoil', 'stone', 'cinzel-garamond', 'Memorial service card envelope (silver)', ['topic:memorial', 'sympathy envelope', 'funeral', 'celebration of life', 'thank you for your sympathy'], {
    brand: 'The family of Ruth Alder', items: ['5 Maple Street', 'Hollowbrook HB1 3EE'], name: 'With gratitude', place: 'For our friends at Maple Street Library', head: 'In loving memory · 1941 – 2026', labels: { mono: 'R', tone: 'silver', sf: 'pinyon-script' },
  }),
  en('env4l-foil-rose', 'l4EnvFoil', 'blush', 'cormorant-vibes', 'Rose gold baby shower envelope', ['topic:kids', 'topic:celebration', 'baby shower', 'invitation envelope', 'rose gold'], {
    brand: 'Sofia & Daniel', items: ['31 Linden Way', 'Ashford AF4 7GG'], name: 'Auntie Grace', place: '8 Primrose Hill · Ashford', head: 'Baby Marchetti · coming spring 2027', labels: { mono: 'M', tone: 'rose' },
  }),

  /* l4EnvEditorial */
  en('env4l-ed-magazine', 'l4EnvEditorial', 'paper', 'playfair-lato', 'Magazine subscription envelope (editorial)', ['topic:news', 'magazine', 'subscription', 'publisher', 'mailing'], {
    brand: 'The Long Table', head: 'Food, people & places · Quarterly since 2014', items: ['The Long Table Press', '40 Printer’s Yard', 'Northbridge NB1 2PP'], sub: 'Inside: the winter bread issue', name: 'Joanna Reyes', place: '12 Hilltop Terrace\nAshford AF2 5JH', labels: { mark: 'Printed matter', num: 'No. 48' },
  }),
  en('env4l-ed-law', 'l4EnvEditorial', 'ivory', 'cinzel-garamond', 'Law firm envelope (classic editorial)', ['topic:business', 'law firm', 'legal', 'attorney', 'formal letter'], {
    brand: 'Marlowe Keane LLP', head: 'Solicitors & notaries · Est. 1962', items: ['1 Cathedral Close', 'Westmouth WM1 1CC', 'marlowekeane.example'], sub: 'Sixty years of plain advice', name: 'Mr Oliver Tran', place: 'Tran Engineering Ltd\nUnit 9, Dockside\nWestmouth WM3 3DS', labels: { mark: 'Private & confidential', num: 'Ref. 2207' },
  }),
  en('env4l-ed-gallery', 'l4EnvEditorial', 'mono', 'dmserif-dmsans', 'Art gallery mailing envelope', ['topic:music', 'topic:lifestyle', 'art gallery', 'exhibition', 'private view'], {
    brand: 'Gallery Nine', head: 'Contemporary works on paper · Season 2027', items: ['9 Canal Street', 'Northbridge NB2 9GN'], sub: 'You are invited to the opening night', name: 'Mira Holm', place: 'Studio 14, The Old Mill\nAshford AF1 1OM', labels: { mark: 'Private view enclosed', num: 'Vol. 9' },
  }),

  /* l4EnvDoodle */
  en('env4l-doodle-birthday', 'l4EnvDoodle', 'paper', 'fredoka-nunito', 'Hand-drawn birthday card envelope', ['topic:kids', 'topic:celebration', 'birthday card envelope', 'snail mail', 'happy mail'], {
    brand: 'Lily & Sam', items: ['4 Acorn Lane', 'Little Wenham'], name: 'Grandpa Joe', place: '17 Brook Street\nHollowbrook HB2 4BS', labels: { to: 'To my favourite:', mark: 'Open with a smile!' },
  }),
  en('env4l-doodle-love', 'l4EnvDoodle', 'blush', 'cormorant-vibes', 'Doodle love letter envelope', ['topic:love', 'love letter', 'valentine envelope', 'romantic', 'snail mail'], {
    brand: 'Your secret admirer', items: ['(no return address)'], name: 'Alex', place: 'Second desk by the window\nThe Reading Room', labels: { to: 'For:', paper: '#f6dfd7', mark: 'Sealed with a kiss' },
  }),
  en('env4l-doodle-thanks', 'l4EnvDoodle', 'terracotta', 'alfa-worksans', 'Doodle thank-you envelope (small business)', ['topic:ecommerce', 'thank you mail', 'small business', 'order envelope', 'happy mail'], {
    brand: 'Pocket Moss Studio', items: ['Made by hand in Ashford', 'pocketmoss.example'], name: 'Jordan Reyes', place: '22 Meadow Rise\nNorthgate NG2 6MR', labels: { to: 'Hello,', mark: 'Handle with care' },
  }),

  /* l4EnvDuotone */
  en('env4l-duo-realty', 'l4EnvDuotone', 'ocean', 'montserrat-opensans', 'Real estate envelope (duotone photo band)', ['topic:real-estate', 'realtor mail', 'just listed', 'property', 'direct mail'], {
    brand: 'Keystone Realty', items: ['88 High Street', 'Lakeview LV2 3KR', 'keystone.example'], name: 'The homeowner', place: '14 Juniper Close\nLakeview LV5 7JC', head: 'Your home value report is inside', labels: { photo: 'homes', duo: '#0b3b3a|#d7efe9' },
  }),
  en('env4l-duo-travel', 'l4EnvDuotone', 'coral', 'dmserif-dmsans', 'Travel brochure envelope (duotone beach)', ['topic:travel', 'travel brochure', 'holiday', 'direct mail', 'resort'], {
    brand: 'Saltwater Retreats', items: ['The Quay, Port Ellis', 'saltwater.example'], name: 'Ms Lena Fischer', place: '3 Garden Terrace\nAshford AF3 2GT', head: 'Your summer brochure 2027', labels: { photo: 'beach', duo: '#4a1410|#ffd9c9' },
  }),
  en('env4l-duo-tech', 'l4EnvDuotone', 'midnight', 'grotesk-plex', 'Tech company envelope (duotone city)', ['topic:technology', 'tech company', 'corporate mail', 'welcome pack', 'startup'], {
    brand: 'Orbitly Systems', items: ['Level 6, 1 Dock Road', 'Westmouth WM4 1DR'], name: 'Kenji Morales', place: '9 Lantern Walk\nNorthbridge NB5 8LW', head: 'Your welcome kit has arrived', labels: { photo: 'city', duo: '#0f172a|#9be3ff' },
  }),

  /* l4EnvCivic */
  en('env4l-civic-ballot', 'l4EnvCivic', 'sky', 'oswald-sourcesans', 'Election mail envelope (fictional county)', ['topic:politics', 'election mail', 'ballot envelope', 'voter information', 'civic'], {
    head: 'Official election mail', brand: 'Lakeview County Elections Office', items: ['100 Civic Plaza', 'Lakeview LV1 1CP'], name: 'Registered voter', place: '27 Orchard Close\nLakeview LV2 8AA', note: 'Voter guide enclosed. Return by 3 November.', labels: { to: 'To the voter at', mark: 'Time sensitive' },
  }),
  en('env4l-civic-census', 'l4EnvCivic', 'mint', 'oswald-sourcesans', 'Community survey envelope (town hall)', ['topic:politics', 'topic:nonprofit', 'community survey', 'town hall', 'civic mail'], {
    head: 'Your town, your say', brand: 'Riverton Town Council', items: ['Town Hall, Market Square', 'Riverton RV1 1TH'], name: 'The resident', place: '41 Willow Crescent\nRiverton RV4 1DF', note: 'Survey inside · takes 5 minutes · prepaid return', labels: { to: 'Resident survey for', mark: 'Please respond' },
  }),

  /* l4EnvGiving */
  en('env4l-give-offering', 'l4EnvGiving', 'ivory', 'cinzel-garamond', 'Church offering envelope', ['topic:religion', 'offering envelope', 'tithe', 'church giving', 'donation envelope'], {
    brand: 'Hillside Chapel', items: ['2 Chapel Row, Northgate', 'hillsidechapel.example'], head: 'Our offering', sub: 'Thank you for your generosity. Gifts support worship, care and outreach.', note: 'Gift aid and receipts available on request.', labels: { art: 'dove', fields: 'Name|Date|Amount', funds: 'General fund|Missions|Building|Food pantry' },
  }),
  en('env4l-give-charity', 'l4EnvGiving', 'mint', 'poppins-dmsans', 'Charity donation envelope', ['topic:nonprofit', 'donation envelope', 'fundraising', 'charity appeal', 'giving'], {
    brand: 'Open Door Network', items: ['Reg. charity (sample) 1200000', 'opendoor.example'], head: 'Yes, I’d like to help', sub: 'Every gift opens a door: meals, rides and warm coats this winter.', note: 'You can also give at opendoor.example/give', labels: { art: 'heart', fields: 'Name|Email|Gift amount', funds: 'Where most needed|Winter coats|Food pantry|Rides to care', fundsLabel: 'My gift is for' },
  }),
  en('env4l-give-memorial', 'l4EnvGiving', 'stone', 'tiro-cormorant', 'Memorial gift envelope (in memory donation)', ['topic:memorial', 'topic:nonprofit', 'in memory donation', 'memorial fund', 'funeral donation'], {
    brand: 'The Ruth Alder Memorial Fund', items: ['c/o Maple Street Library', 'Hollowbrook HB1 3EE'], head: 'A gift in memory', sub: 'In place of flowers, gifts support the children’s reading corner Ruth loved.', note: 'The family will be told of your gift (not the amount).', labels: { art: 'candle', fields: 'Your name|In memory of|Amount', funds: 'Reading corner|Story hour|New books', fundsLabel: 'Use my gift for' },
  }),
];
