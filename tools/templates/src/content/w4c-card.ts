/** W4-C business cards (front + back), English. All people, firms, phones (+1 555 01xx) and domains (*.example) are fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4c-tags.ts';

const bc = mk('business-card', ['business-card', 'card', 'print', 'contact']);
const eu = 'business-card-eu';

export const W4C_CARDS: Entry[] = [
  /* ---- split ---- */
  bc('bc4c-split-law', 'w4cCardSplit', 'ivory', 'cinzel-garamond', 'Law firm partner business card', ['business', 'elegant'], ['lawyer', 'attorney', 'legal', 'professional'], {
    name: 'Eleanor Vance', role: 'Senior Partner', brand: 'Vance & Holloway', sub: 'Family and property law since 1998', phone: '+1 555 0142', email: 'e.vance@vanceholloway.example', web: 'vanceholloway.example', icon: 'lucide:scale',
  }),
  bc('bc4c-split-dental', 'w4cCardSplit', 'ocean', 'poppins-dmsans', 'Dental clinic business card', ['health'], ['dentist', 'clinic', 'medical', 'doctor'], {
    name: 'Dr. Maya Lindqvist', role: 'Dental Surgeon', brand: 'Brightside Dental', sub: 'Gentle care for the whole family', phone: '+1 555 0118', email: 'hello@brightside.example', web: 'brightside.example', icon: 'lucide:toothbrush-sparkles',
  }),
  bc('bc4c-split-dev', 'w4cCardSplit', 'midnight', 'grotesk-plex', 'Software developer business card', ['technology'], ['developer', 'programmer', 'freelancer', 'it'], {
    name: 'Arjun Mehta', role: 'Full-stack Developer', brand: 'Northwind Labs', sub: 'Web apps that stay fast', phone: '+1 555 0177', email: 'arjun@northwindlabs.example', web: 'northwindlabs.example', icon: 'lucide:code-xml', labels: { mark: 'square' },
  }),
  bc('bc4c-split-garden', 'w4cCardSplit', 'forest', 'dmserif-dmsans', 'Landscape gardener business card', ['nature', 'business'], ['gardener', 'landscaping', 'garden', 'green'], {
    name: 'Tomas Reyes', role: 'Landscape Designer', brand: 'Fern & Stone', sub: 'Gardens designed for real life', phone: '+1 555 0163', email: 'tomas@fernandstone.example', web: 'fernandstone.example', icon: 'lucide:leaf', labels: { mark: 'leaf' },
  }, eu),
  bc('bc4c-split-tutor', 'w4cCardSplit', 'sky', 'jakarta-jakarta', 'Private tutor business card', ['education'], ['tutor', 'teacher', 'lessons', 'school'], {
    name: 'Grace Okafor', role: 'Maths & Physics Tutor', brand: 'Clear Steps Tutoring', sub: 'Grades 6 to 12, online or at home', phone: '+1 555 0125', email: 'grace@clearsteps.example', web: 'clearsteps.example', icon: 'lucide:graduation-cap',
  }),
  bc('bc4c-split-florist', 'w4cCardSplit', 'blush', 'playfair-lato', 'Florist business card', ['beauty', 'love'], ['florist', 'flowers', 'wedding', 'shop'], {
    name: 'Clara Bennett', role: 'Owner & Florist', brand: 'Petal Post', sub: 'Seasonal bouquets, delivered daily', phone: '+1 555 0134', email: 'clara@petalpost.example', web: 'petalpost.example', icon: 'lucide:flower-2',
  }),

  /* ---- corner ---- */
  bc('bc4c-corner-arch', 'w4cCardCorner', 'slate', 'montserrat-opensans', 'Architect business card', ['business', 'real-estate'], ['architect', 'architecture', 'design', 'studio'], {
    name: 'Henrik Dahl', role: 'Principal Architect', brand: 'Dahl Studio', sub: 'Homes, schools and small offices', phone: '+1 555 0109', email: 'henrik@dahlstudio.example', web: 'dahlstudio.example', icon: 'lucide:drafting-compass', labels: { mark: 'square' },
  }),
  bc('bc4c-corner-agency', 'w4cCardCorner', 'coral', 'poppins-dmsans', 'Marketing agency business card', ['marketing'], ['agency', 'marketing', 'social-media', 'creative'], {
    name: 'Sofia Marquez', role: 'Account Director', brand: 'Loudhouse Agency', sub: 'Campaigns people remember', phone: '+1 555 0151', email: 'sofia@loudhouse.example', web: 'loudhouse.example', icon: 'lucide:megaphone',
  }),
  bc('bc4c-corner-fit', 'w4cCardCorner', 'lime', 'anton-roboto', 'Personal trainer business card', ['fitness'], ['personal-trainer', 'gym', 'coach', 'workout'], {
    name: 'Marcus Hale', role: 'Personal Trainer', brand: 'Iron Hour', sub: 'Strength coaching, 6 AM to 9 PM', phone: '+1 555 0190', email: 'marcus@ironhour.example', web: 'ironhour.example', icon: 'lucide:dumbbell', labels: { mark: 'hex' },
  }),
  bc('bc4c-corner-realty', 'w4cCardCorner', 'royal', 'jakarta-jakarta', 'Real estate agent business card', ['real-estate'], ['realtor', 'property', 'homes', 'agent'], {
    name: 'Natalie Brooks', role: 'Licensed Realtor', brand: 'Keystone Homes', sub: 'Buying, selling and renting made simple', phone: '+1 555 0147', email: 'natalie@keystonehomes.example', web: 'keystonehomes.example', icon: 'lucide:house',
  }, eu),
  bc('bc4c-corner-photo', 'w4cCardCorner', 'sunshine', 'bebas-inter', 'Photographer business card', ['lifestyle', 'bold'], ['photographer', 'photography', 'creative', 'portfolio'], {
    name: 'Leo Fontaine', role: 'Photographer', brand: 'Fontaine Frames', sub: 'Weddings, portraits and products', phone: '+1 555 0166', email: 'leo@fontaineframes.example', web: 'fontaineframes.example', icon: 'lucide:camera',
  }),
  bc('bc4c-corner-cleaning', 'w4cCardCorner', 'mint', 'fredoka-nunito', 'Cleaning service business card', ['business', 'lifestyle'], ['cleaning', 'home-service', 'housekeeping', 'small-business'], {
    name: 'Rosa Alvarez', role: 'Founder', brand: 'Sparkle & Co.', sub: 'Homes and offices, spotless weekly', phone: '+1 555 0129', email: 'rosa@sparkleco.example', web: 'sparkleco.example', icon: 'lucide:sparkles',
  }),

  /* ---- centred classic ---- */
  bc('bc4c-center-jewel', 'w4cCardCenter', 'ivory', 'cormorant-vibes', 'Jewellery boutique business card', ['elegant', 'fashion'], ['jewellery', 'luxury', 'boutique', 'gold'], {
    name: 'Isabelle Moreau', role: 'Creative Director', brand: 'Maison Aurel', sub: 'Fine jewellery · Made to order', phone: '+1 555 0103', email: 'isabelle@maisonaurel.example', web: 'maisonaurel.example', place: '14 Linden Row, Riverton', icon: 'lucide:gem', labels: { mark: 'diamond' },
  }),
  bc('bc4c-center-consult', 'w4cCardCenter', 'midnight', 'playfair-lato', 'Financial consultant business card', ['finance', 'business'], ['consultant', 'advisor', 'accounting', 'corporate'], {
    name: 'Daniel Whitford', role: 'Financial Consultant, CPA', brand: 'Whitford Advisory', sub: 'Tax · Payroll · Small business planning', phone: '+1 555 0181', email: 'daniel@whitford.example', web: 'whitford.example', place: 'Suite 4, 210 Harbor Street', icon: 'lucide:landmark', labels: { mark: 'ring' },
  }),
  bc('bc4c-center-wine', 'w4cCardCenter', 'crimson', 'cinzel-garamond', 'Winery business card', ['food', 'elegant'], ['wine', 'vineyard', 'tasting', 'hospitality'], {
    name: 'Giulia Romano', role: 'Head Winemaker', brand: 'Calder Hill Estate', sub: 'Small-batch wines since 1987', phone: '+1 555 0170', email: 'giulia@calderhill.example', web: 'calderhill.example', place: 'Calder Valley Road', icon: 'lucide:wine', labels: { mark: 'ring' },
  }, eu),
  bc('bc4c-center-spa', 'w4cCardCenter', 'blush', 'tiro-cormorant', 'Spa and wellness business card', ['beauty', 'health'], ['spa', 'wellness', 'massage', 'salon'], {
    name: 'Amara Leclerc', role: 'Spa Manager', brand: 'Stillwater Spa', sub: 'Massage · Facials · Quiet rooms', phone: '+1 555 0115', email: 'amara@stillwater.example', web: 'stillwater.example', place: '8 Orchard Lane', icon: 'lucide:flower', labels: { mark: 'circle' },
  }),
  bc('bc4c-center-notary', 'w4cCardCenter', 'stone', 'notoserif-playfair', 'Notary public business card', ['business', 'minimal'], ['notary', 'legal', 'documents', 'professional'], {
    name: 'Robert Ashby', role: 'Notary Public', brand: 'Ashby Notary Office', sub: 'Same-day signings and apostilles', phone: '+1 555 0159', email: 'robert@ashbynotary.example', web: 'ashbynotary.example', place: '3 Market Square', icon: 'lucide:stamp', labels: { mark: 'square' },
  }),
  bc('bc4c-center-hotel', 'w4cCardCenter', 'forest', 'cormorant-vibes', 'Boutique hotel business card', ['travel', 'elegant'], ['hotel', 'hospitality', 'guesthouse', 'tourism'], {
    name: 'Oliver Grant', role: 'Guest Relations Manager', brand: 'The Linden House', sub: 'Twelve rooms by the river', phone: '+1 555 0137', email: 'stay@lindenhouse.example', web: 'lindenhouse.example', place: '1 River Walk, Port Ellery', icon: 'lucide:key-round', labels: { mark: 'ring' },
  }),

  /* ---- bands + QR ---- */
  bc('bc4c-bands-it', 'w4cCardBands', 'sky', 'grotesk-plex', 'IT support business card with QR code', ['technology', 'business'], ['it-support', 'computer', 'repair', 'qr-code'], {
    name: 'Kevin Nakamura', role: 'IT Support Specialist', brand: 'Bytefix', phone: '+1 555 0102', email: 'kevin@bytefix.example', web: 'bytefix.example', icon: 'lucide:wrench', labels: { mark: 'square' },
  }),
  bc('bc4c-bands-coffee', 'w4cCardBands', 'terracotta', 'alfa-worksans', 'Coffee shop business card with QR code', ['food'], ['coffee', 'cafe', 'barista', 'qr-code'], {
    name: 'Hannah Pierce', role: 'Head Barista', brand: 'Copper Kettle Coffee', phone: '+1 555 0146', email: 'hannah@copperkettle.example', web: 'copperkettle.example', icon: 'lucide:coffee', labels: { scan: 'Scan for our menu and hours' },
  }),
  bc('bc4c-bands-auto', 'w4cCardBands', 'crimson', 'oswald-sourcesans', 'Auto repair business card', ['business', 'bold'], ['mechanic', 'car', 'garage', 'auto-repair'], {
    name: 'Victor Hayes', role: 'Master Mechanic', brand: 'Hayes Auto Works', phone: '+1 555 0174', email: 'service@hayesauto.example', web: 'hayesauto.example', icon: 'lucide:car', labels: { mark: 'hex', scan: 'Scan to book a service' },
  }),
  bc('bc4c-bands-event', 'w4cCardBands', 'dusk', 'poppins-dmsans', 'Event planner business card', ['celebration', 'music'], ['event-planner', 'wedding-planner', 'party', 'events'], {
    name: 'Chloe Martin', role: 'Event Planner', brand: 'Confetti Lane', phone: '+1 555 0158', email: 'chloe@confettilane.example', web: 'confettilane.example', icon: 'lucide:party-popper',
  }, eu),
  bc('bc4c-bands-logistics', 'w4cCardBands', 'ocean', 'montserrat-opensans', 'Logistics company business card', ['business'], ['logistics', 'shipping', 'delivery', 'transport'], {
    name: 'Samuel Ortiz', role: 'Operations Manager', brand: 'Bluefin Freight', phone: '+1 555 0193', email: 's.ortiz@bluefinfreight.example', web: 'bluefinfreight.example', icon: 'lucide:truck', labels: { mark: 'square' },
  }),
  bc('bc4c-bands-vet', 'w4cCardBands', 'mint', 'baloo-fredoka', 'Veterinary clinic business card', ['health', 'kids'], ['vet', 'veterinary', 'pets', 'animal-clinic'], {
    name: 'Dr. Priya Raman', role: 'Veterinarian', brand: 'Happy Paws Clinic', phone: '+1 555 0121', email: 'care@happypaws.example', web: 'happypaws.example', icon: 'lucide:paw-print', labels: { scan: 'Scan to book a visit' },
  }),

  /* ---- monogram ---- */
  bc('bc4c-mono-designer', 'w4cCardMono', 'mono', 'dmserif-dmsans', 'Graphic designer monogram business card', ['minimal', 'business'], ['designer', 'graphic-design', 'monogram', 'freelancer'], {
    name: 'Nora Ellis', role: 'Brand & Graphic Designer', brand: 'Nora Ellis Design', phone: '+1 555 0111', email: 'hello@noraellis.example', web: 'noraellis.example',
  }),
  bc('bc4c-mono-writer', 'w4cCardMono', 'paper', 'playfair-lato', 'Writer and editor business card', ['education', 'minimal'], ['writer', 'editor', 'copywriter', 'author'], {
    name: 'James Corwin', role: 'Writer & Editor', brand: 'Corwin Editorial', phone: '+1 555 0184', email: 'james@corwin.example', web: 'corwin.example',
  }),
  bc('bc4c-mono-stylist', 'w4cCardMono', 'candy', 'montserrat-opensans', 'Hair stylist business card', ['beauty', 'fashion'], ['hair-stylist', 'salon', 'beauty', 'hairdresser'], {
    name: 'Bella Santos', role: 'Hair Stylist & Colourist', brand: 'Studio Bella', phone: '+1 555 0127', email: 'book@studiobella.example', web: 'studiobella.example',
  }, eu),
  bc('bc4c-mono-music', 'w4cCardMono', 'royal', 'bebas-inter', 'Music teacher business card', ['music', 'education'], ['music-teacher', 'piano', 'lessons', 'musician'], {
    name: 'Ethan Clarke', role: 'Piano & Guitar Teacher', brand: 'Clarke Music Lessons', phone: '+1 555 0105', email: 'ethan@clarkemusic.example', web: 'clarkemusic.example',
  }),
  bc('bc4c-mono-consult', 'w4cCardMono', 'lime', 'grotesk-plex', 'Tech consultant monogram card', ['technology', 'bold'], ['consultant', 'cloud', 'devops', 'freelancer'], {
    name: 'Riya Kapoor', role: 'Cloud Consultant', brand: 'Kapoor Cloud', phone: '+1 555 0139', email: 'riya@kapoorcloud.example', web: 'kapoorcloud.example',
  }),
  bc('bc4c-mono-coach', 'w4cCardMono', 'lavender', 'jakarta-jakarta', 'Life coach business card', ['motivation', 'lifestyle'], ['life-coach', 'coaching', 'wellbeing', 'mentor'], {
    name: 'Alicia Monroe', role: 'Certified Life Coach', brand: 'Next Chapter Coaching', phone: '+1 555 0168', email: 'alicia@nextchapter.example', web: 'nextchapter.example',
  }),

  /* ---- photo ---- */
  bc('bc4c-photo-cafe', 'w4cCardPhoto', 'terracotta', 'dmserif-dmsans', 'Café owner business card with photo', ['food'], ['cafe', 'coffee', 'restaurant', 'photo'], {
    name: 'Lucas Wren', role: 'Owner', brand: 'Morning Ritual', phone: '+1 555 0144', email: 'lucas@morningritual.example', web: 'morningritual.example', icon: 'lucide:coffee', items: ['Espresso bar', 'Fresh pastries', 'Private events'], labels: { photo: 'coffee' },
  }),
  bc('bc4c-photo-interior', 'w4cCardPhoto', 'paper', 'playfair-lato', 'Interior designer business card with photo', ['real-estate', 'lifestyle'], ['interior-design', 'home-decor', 'designer', 'photo'], {
    name: 'Elise Laurent', role: 'Interior Designer', brand: 'Laurent Interiors', phone: '+1 555 0156', email: 'elise@laurentinteriors.example', web: 'laurentinteriors.example', icon: 'lucide:sofa', items: ['Living spaces', 'Kitchens', 'Styling'], labels: { photo: 'interior' },
  }),
  bc('bc4c-photo-bakery', 'w4cCardPhoto', 'coral', 'fredoka-nunito', 'Bakery business card with photo', ['food'], ['bakery', 'cakes', 'pastry', 'photo'], {
    name: 'Mia Hoffman', role: 'Head Baker', brand: 'Rise & Crumb', phone: '+1 555 0172', email: 'orders@riseandcrumb.example', web: 'riseandcrumb.example', icon: 'lucide:croissant', items: ['Sourdough', 'Birthday cakes', 'Wholesale'], labels: { photo: 'bakery' },
  }, eu),
  bc('bc4c-photo-travel', 'w4cCardPhoto', 'ocean', 'jakarta-jakarta', 'Travel agent business card with photo', ['travel'], ['travel-agent', 'tours', 'holidays', 'photo'], {
    name: 'Daniel Park', role: 'Travel Consultant', brand: 'Bluewave Journeys', phone: '+1 555 0188', email: 'daniel@bluewave.example', web: 'bluewave.example', icon: 'lucide:plane', items: ['Island trips', 'Honeymoons', 'Group tours'], labels: { photo: 'beach' },
  }),
  bc('bc4c-photo-florist', 'w4cCardPhoto', 'blush', 'cormorant-vibes', 'Flower studio business card with photo', ['love', 'beauty'], ['florist', 'flowers', 'wedding', 'photo'], {
    name: 'Rose Whitaker', role: 'Floral Designer', brand: 'Bloom Theory', phone: '+1 555 0131', email: 'rose@bloomtheory.example', web: 'bloomtheory.example', icon: 'lucide:flower-2', items: ['Weddings', 'Events', 'Weekly flowers'], labels: { photo: 'flowers' },
  }),
  bc('bc4c-photo-books', 'w4cCardPhoto', 'forest', 'dmserif-dmsans', 'Bookshop business card with photo', ['education', 'lifestyle'], ['bookshop', 'books', 'bookstore', 'photo'], {
    name: 'Arthur Bell', role: 'Bookseller', brand: 'The Quiet Shelf', phone: '+1 555 0113', email: 'arthur@quietshelf.example', web: 'quietshelf.example', icon: 'lucide:book-open', items: ['New & used books', 'Book club', 'Orders'], labels: { photo: 'books' },
  }),

  /* ---- dots ---- */
  bc('bc4c-dots-startup', 'w4cCardDots', 'midnight', 'grotesk-plex', 'Startup founder business card', ['technology', 'business'], ['startup', 'founder', 'ceo', 'tech'], {
    name: 'Zara Holt', role: 'Co-founder & CEO', brand: 'Lumen Analytics', sub: 'Data you can act on', phone: '+1 555 0100', email: 'zara@lumen.example', web: 'lumen.example', place: 'Riverton Innovation Hub', icon: 'lucide:chart-line', labels: { mark: 'hex' },
  }),
  bc('bc4c-dots-nurse', 'w4cCardDots', 'sky', 'poppins-dmsans', 'Home care nurse business card', ['health'], ['nurse', 'home-care', 'healthcare', 'medical'], {
    name: 'Laura Simmons, RN', role: 'Home Care Nurse', brand: 'Gentle Hands Care', sub: 'Care at home, day or night', phone: '+1 555 0161', email: 'laura@gentlehands.example', web: 'gentlehands.example', place: 'Lakeview County', icon: 'lucide:heart-pulse',
  }),
  bc('bc4c-dots-print', 'w4cCardDots', 'sunshine', 'alfa-worksans', 'Print shop business card', ['business', 'bold', 'retro'], ['print-shop', 'printing', 'signs', 'small-business'], {
    name: 'Ben Carter', role: 'Print Manager', brand: 'Inkwell Print Co.', sub: 'Cards, signs and banners in 24 h', phone: '+1 555 0179', email: 'ben@inkwellprint.example', web: 'inkwellprint.example', place: '22 Mill Street', icon: 'lucide:printer', labels: { mark: 'square' },
  }),
  bc('bc4c-dots-yoga', 'w4cCardDots', 'lavender', 'fredoka-nunito', 'Yoga teacher business card', ['fitness', 'health'], ['yoga', 'meditation', 'wellness', 'teacher'], {
    name: 'Anaya Rao', role: 'Yoga Teacher', brand: 'Slow Breath Yoga', sub: 'Small classes, all levels', phone: '+1 555 0148', email: 'anaya@slowbreath.example', web: 'slowbreath.example', place: 'Studio 2, Elm Court', icon: 'lucide:sun',
  }, eu),
  bc('bc4c-dots-builder', 'w4cCardDots', 'crimson', 'oswald-sourcesans', 'Construction contractor business card', ['real-estate', 'business'], ['construction', 'contractor', 'builder', 'renovation'], {
    name: 'Frank Delgado', role: 'General Contractor', brand: 'Delgado Build', sub: 'Renovations and extensions', phone: '+1 555 0195', email: 'frank@delgadobuild.example', web: 'delgadobuild.example', place: 'Licensed & insured', icon: 'lucide:hammer', labels: { mark: 'hex' },
  }),
  bc('bc4c-dots-chef', 'w4cCardDots', 'emerald', 'playfair-lato', 'Private chef business card', ['food', 'elegant'], ['chef', 'catering', 'private-dining', 'restaurant'], {
    name: 'Marco Bellini', role: 'Private Chef', brand: 'Table for Twelve', sub: 'Dinners cooked in your home', phone: '+1 555 0123', email: 'marco@table12.example', web: 'table12.example', place: 'Port Ellery & nearby', icon: 'lucide:chef-hat',
  }),
  /* ---- extra mix ---- */
  bc('bc4c-split-pharmacy', 'w4cCardSplit', 'mint', 'jakarta-jakarta', 'Pharmacy business card', ['health'], ['pharmacist', 'pharmacy', 'chemist', 'healthcare'], {
    name: 'Dr. Priya Raman', role: 'Pharmacist Manager', brand: 'Lakeview Pharmacy', sub: 'Advice, prescriptions and vaccinations', phone: '+1 555 0121', email: 'priya@lvpharmacy.example', web: 'lvpharmacy.example', icon: 'lucide:pill',
  }),
  bc('bc4c-split-music', 'w4cCardSplit', 'dusk', 'bebas-inter', 'DJ and music producer business card', ['music', 'bold'], ['dj', 'music-producer', 'events', 'nightlife'], {
    name: 'Jamie Wells', role: 'DJ & Producer', brand: 'Low Tide Sound', sub: 'Weddings, clubs and studio sessions', phone: '+1 555 0145', email: 'jamie@lowtide.example', web: 'lowtide.example', icon: 'lucide:headphones', labels: { mark: 'square' },
  }),
  bc('bc4c-corner-yoga', 'w4cCardCorner', 'lavender', 'poppins-dmsans', 'Pilates studio business card', ['fitness', 'health'], ['pilates', 'studio', 'wellness', 'instructor'], {
    name: 'Ines Romero', role: 'Pilates Instructor', brand: 'Core & Calm', sub: 'Reformer and mat classes', phone: '+1 555 0157', email: 'ines@coreandcalm.example', web: 'coreandcalm.example', icon: 'lucide:activity',
  }, 'business-card-eu'),
  bc('bc4c-corner-solar', 'w4cCardCorner', 'sunshine', 'montserrat-opensans', 'Solar installer business card', ['technology', 'nature'], ['solar-energy', 'installer', 'renewable', 'electrician'], {
    name: 'Peter Ellwood', role: 'Lead Installer', brand: 'Bright Roof Solar', sub: 'Panels, batteries and EV chargers', phone: '+1 555 0169', email: 'peter@brightroof.example', web: 'brightroof.example', icon: 'lucide:sun', labels: { mark: 'hex' },
  }),
  bc('bc4c-center-gallery', 'w4cCardCenter', 'mono', 'cinzel-garamond', 'Art gallery business card', ['elegant', 'minimal'], ['art-gallery', 'curator', 'museum', 'luxury'], {
    name: 'Clara Weiss', role: 'Gallery Director', brand: 'Gallery Nord', sub: 'Contemporary prints and painting', phone: '+1 555 0114', email: 'clara@gallerynord.example', web: 'gallerynord.example', place: '5 Harbour Lane, Port Ellery', icon: 'lucide:frame', labels: { mark: 'square' },
  }),
  bc('bc4c-center-therapy', 'w4cCardCenter', 'ocean', 'dmserif-dmsans', 'Therapist counselling business card', ['health'], ['therapist', 'counsellor', 'mental-health', 'wellbeing'], {
    name: 'Dr. Helen Moss', role: 'Counselling Psychologist', brand: 'Quiet Harbour Therapy', sub: 'Individual and couples counselling', phone: '+1 555 0132', email: 'helen@quietharbour.example', web: 'quietharbour.example', place: '2 Orchard Lane, Riverton', icon: 'lucide:leaf', labels: { mark: 'circle' },
  }),
  bc('bc4c-bands-bike', 'w4cCardBands', 'lime', 'anton-roboto', 'Bike shop business card with QR code', ['fitness', 'lifestyle'], ['bike-shop', 'cycling', 'repair', 'qr-code'], {
    name: 'Danny Reid', role: 'Head Mechanic', brand: 'Spoke & Chain', phone: '+1 555 0186', email: 'danny@spokechain.example', web: 'spokechain.example', icon: 'lucide:bike', labels: { scan: 'Scan to book a bike service' },
  }),
  bc('bc4c-bands-tutor', 'w4cCardBands', 'royal', 'fredoka-nunito', 'Language school business card', ['education'], ['language-school', 'english-teacher', 'lessons', 'qr-code'], {
    name: 'Sara Lindgren', role: 'Language Teacher', brand: 'Open Door Languages', phone: '+1 555 0117', email: 'sara@opendoor.example', web: 'opendoor.example', icon: 'lucide:languages', labels: { scan: 'Scan for a free trial lesson' },
  }, 'business-card-eu'),
  bc('bc4c-mono-photo', 'w4cCardMono', 'paper', 'cormorant-vibes', 'Wedding photographer monogram card', ['love', 'elegant'], ['wedding-photographer', 'photography', 'monogram', 'luxury'], {
    name: 'Amelie Grant', role: 'Wedding Photographer', brand: 'Amelie Grant Photography', phone: '+1 555 0153', email: 'hello@ameliegrant.example', web: 'ameliegrant.example',
  }),
  bc('bc4c-mono-lawyer', 'w4cCardMono', 'midnight', 'playfair-lato', 'Attorney monogram business card', ['business', 'elegant'], ['lawyer', 'attorney', 'monogram', 'professional'], {
    name: 'Robert Holloway', role: 'Attorney at Law', brand: 'Vance & Holloway', phone: '+1 555 0143', email: 'r.holloway@vanceholloway.example', web: 'vanceholloway.example',
  }),
  bc('bc4c-photo-plants', 'w4cCardPhoto', 'mint', 'dmserif-dmsans', 'Plant shop business card with photo', ['nature', 'ecommerce'], ['plant-shop', 'houseplants', 'garden-centre', 'photo'], {
    name: 'Joy Okoro', role: 'Owner', brand: 'Green Corner', phone: '+1 555 0128', email: 'joy@greencorner.example', web: 'greencorner.example', icon: 'lucide:sprout', items: ['Houseplants', 'Pots', 'Plant care'], labels: { photo: 'plants', mark: 'leaf' },
  }),
  bc('bc4c-dots-cleaner', 'w4cCardDots', 'sky', 'jakarta-jakarta', 'Window cleaning business card', ['business', 'lifestyle'], ['window-cleaning', 'home-service', 'local-business', 'cleaning'], {
    name: 'Tom Price', role: 'Owner', brand: 'Clear View Windows', sub: 'Streak-free, every four weeks', phone: '+1 555 0198', email: 'tom@clearview.example', web: 'clearview.example', place: 'Riverton & Northgate', icon: 'lucide:sparkles',
  }),
];
