/** W5-J loyalty cards (business-card size, 2 pages), recipe cards (postcard + A5) and storyboards (A4 landscape). */
import type { Entry } from '../catalog.ts';
import { mk, F_LC, F_RC, F_SB } from './w5j-tags.ts';

const lc = mk('loyalty-card', F_LC, 'business-card', ['customer loyalty', 'small business']);
const rc = mk('recipe-card', F_RC, 'postcard', ['cooking', 'homemade']);
const sb = mk('storyboard', F_SB, 'a4-landscape', ['video production', 'shot planning']);
const EU = 'business-card-eu';
const A5 = 'a5';

export const W5J_LC: Entry[] = [
  // ---- cups grid
  lc('lc5j-cups-coffee', 'j5LcCups', 'paper', 'dmserif-dmsans', 'Coffee Stamp Loyalty Card', ['food', 'business'], ['coffee card', 'cafe loyalty', 'buy 9 get 1', 'stamps'], {
    brand: 'Rolling Bean', sub: 'Small batch coffee', head: 'Buy 9 coffees, the 10th is on us', note: 'One stamp per drink. No expiry.', labels: { icon: 'lucide:coffee', mark: '0' } }),
  lc('lc5j-cups-tea', 'j5LcCups', 'mint', 'jakarta-jakarta', 'Bubble Tea Loyalty Card', ['food'], ['bubble tea', 'drinks', 'green', 'punch card'], {
    brand: 'Pearl & Leaf', sub: 'Bubble tea bar', head: 'Collect 10 stamps for a free tea', note: 'Any size, any flavour.', labels: { icon: 'lucide:cup-soda', mark: '2' } }, EU),
  lc('lc5j-cups-bakery', 'j5LcCups', 'candy', 'fredoka-nunito', 'Cupcake Loyalty Card', ['food', 'kids'], ['bakery', 'cupcakes', 'pink', 'sweet treats'], {
    brand: 'Crumb & Co.', sub: 'Bakery and cakes', head: 'Your 10th treat is free', note: 'Stamps valid 12 months.', labels: { icon: 'lucide:cake-slice', mark: '1', df: 'fredoka' } }),
  lc('lc5j-cups-icecream', 'j5LcCups', 'sky', 'fredoka-nunito', 'Ice Cream Punch Card', ['food', 'kids'], ['ice cream', 'gelato', 'summer', 'blue'], {
    brand: 'Scoop Shack', sub: 'Gelato by the beach', head: 'Eight scoops, the next one\'s free', note: 'One stamp per visit.', labels: { icon: 'lucide:ice-cream-cone', mark: '4', n: '8', df: 'fredoka' } }, EU),
  lc('lc5j-cups-sandwich', 'j5LcCups', 'sunshine', 'alfa-worksans', 'Deli Lunch Loyalty Card', ['food', 'business'], ['deli', 'lunch card', 'sandwich', 'yellow'], {
    brand: 'Stack Deli', sub: 'Fresh daily since 2019', head: 'Buy 9 lunches, get 1 free', note: 'Weekdays only. One stamp per lunch.', labels: { icon: 'lucide:sandwich', mark: '3', df: 'alfa-slab-one' } }),
  // ---- ring
  lc('lc5j-ring-salon', 'j5LcRing', 'lavender', 'playfair-lato', 'Salon Loyalty Card', ['beauty', 'business'], ['hair salon', 'beauty loyalty', 'purple', 'stamp ring'], {
    brand: 'Glow Theory', sub: 'Hair and skin studio', web: 'glowtheory.example', head: 'Your 9th visit: free blow-dry', note: 'Bring this card to every appointment.', labels: { icon: 'lucide:scissors', mark: '2', n: '8' } }),
  lc('lc5j-ring-pizza', 'j5LcRing', 'coral', 'anton-roboto', 'Pizza Loyalty Card', ['food'], ['pizza', 'takeaway', 'coral', 'stamp circle'], {
    brand: 'Slice Street', sub: 'Wood-fired pizza', web: 'slicestreet.example', head: '8 pizzas = 1 on the house', note: 'Large pizzas only.', labels: { icon: 'lucide:pizza', mark: '1', n: '8', df: 'anton' } }, EU),
  lc('lc5j-ring-pet', 'j5LcRing', 'ocean', 'poppins-dmsans', 'Pet Grooming Loyalty Card', ['business', 'lifestyle'], ['dog grooming', 'pet care', 'teal', 'paw'], {
    brand: 'Happy Paws', sub: 'Grooming and daycare', web: 'happypaws.example', head: 'Every 7th groom is free', note: 'Per pet. Book at least a week ahead.', labels: { icon: 'lucide:paw-print', mark: '0', n: '7' } }),
  lc('lc5j-ring-florist', 'j5LcRing', 'blush', 'cormorant-vibes', 'Florist Loyalty Card', ['nature', 'business'], ['flower shop', 'florist', 'pink', 'bouquet'], {
    brand: 'Petal Lane', sub: 'Flowers for every day', web: 'petallane.example', head: 'Free bouquet after 8 visits', note: 'Purchases over $15 earn a stamp.', labels: { icon: 'lucide:flower-2', mark: '4', n: '8' } }, EU),
  lc('lc5j-ring-carwash', 'j5LcRing', 'slate', 'oswald-sourcesans', 'Car Wash Loyalty Card', ['business'], ['car wash', 'auto detailing', 'grey', 'punch card'], {
    brand: 'Shine Station', sub: 'Hand car wash', web: 'shinestation.example', head: '6 washes, the 7th is free', note: 'Exterior or full valet.', labels: { icon: 'lucide:car', mark: '3', n: '6', df: 'oswald' } }),
  // ---- tier membership
  lc('lc5j-tier-gold', 'j5LcTier', 'royal', 'cinzel-garamond', 'Gold Membership Card', ['business', 'elegant'], ['membership card', 'vip member', 'gold', 'club'], {
    brand: 'Meridian Club', role: 'GOLD MEMBER', name: 'Helen Carter', head: 'Member perks', items: ['10% off all dining', 'Free guest passes each month', 'Priority event booking'], web: 'meridianclub.example', labels: { num: '0042 1187 2027', since: '2024', mark: '3' } }),
  lc('lc5j-tier-gym', 'j5LcTier', 'lime', 'grotesk-plex', 'Gym Membership Card', ['fitness'], ['gym membership', 'fitness club', 'member id', 'neon'], {
    brand: 'Pulse Fitness', role: 'PLATINUM', name: 'Jade Wells', head: 'Your membership', items: ['24/7 club access', 'Unlimited classes', 'Two PT sessions a month'], web: 'pulsefit.example', labels: { num: '7781 0093', since: '2026', mark: '1', foil: '#a3e635' } }, EU),
  lc('lc5j-tier-books', 'j5LcTier', 'forest', 'playfair-lato', 'Bookshop Membership Card', ['education', 'lifestyle'], ['bookshop', 'book club card', 'reader', 'green'], {
    brand: 'Fernwood Books', role: 'READER CLUB', name: 'Oliver Bennett', head: 'Club benefits', items: ['10% off every book', 'Early access to signings', 'Free coffee on Fridays'], web: 'fernwoodbooks.example', labels: { num: '1029 4471', since: '2025', mark: '0' } }),
  lc('lc5j-tier-spa', 'j5LcTier', 'blush', 'cormorant-vibes', 'Spa Membership Card', ['beauty', 'health'], ['spa', 'wellness membership', 'rose gold', 'member card'], {
    brand: 'Stillwater Spa', role: 'ROSE MEMBER', name: 'Mira Sol', head: 'Member benefits', items: ['One massage every month', '15% off treatments', 'Free use of the pool'], web: 'stillwater.example', labels: { num: '3301 5520', since: '2026', mark: '2', foil: '#f2c4b5' } }, EU),
  lc('lc5j-tier-cinema', 'j5LcTier', 'midnight', 'bebas-inter', 'Cinema Club Card', ['music', 'lifestyle'], ['cinema', 'movie club', 'membership', 'dark'], {
    brand: 'Harbour Pictures', role: 'FILM CLUB', name: 'Sam Okoro', head: 'Club perks', items: ['One free film every month', 'Half-price popcorn', 'Members-only previews'], web: 'harbourpictures.example', labels: { num: '0800 2027 51', since: '2027', mark: '4', foil: '#38bdf8' } }),
  // ---- tabs
  lc('lc5j-tabs-juice', 'j5LcTabs', 'lime', 'grotesk-plex', 'Juice Bar Punch Card', ['food', 'health'], ['juice bar', 'smoothie', 'tear tabs', 'green'], {
    brand: 'Squeeze', sub: 'Cold-pressed juice', phone: '+1 555 0141', head: 'Punch 7 tabs, the 8th smoothie is free', note: 'One tab per drink.' }),
  lc('lc5j-tabs-books', 'j5LcTabs', 'terracotta', 'dmserif-dmsans', 'Used Book Store Punch Card', ['education'], ['bookstore', 'punch card', 'earthy', 'reading'], {
    brand: 'Second Chapter', sub: 'Used and rare books', web: 'secondchapter.example', head: 'Buy 7 books, choose 1 free', note: 'Free book up to $10.' }, EU),
  lc('lc5j-tabs-yoga', 'j5LcTabs', 'mint', 'jakarta-jakarta', 'Yoga Class Pass Card', ['fitness', 'health'], ['class pass', 'yoga studio', '8 class card', 'mint'], {
    brand: 'Still Studio', sub: 'Yoga and breathwork', web: 'stillstudio.example', head: '7 classes, the 8th is our gift', note: 'Valid for 3 months from first class.' }),
  lc('lc5j-tabs-laundry', 'j5LcTabs', 'sky', 'montserrat-opensans', 'Laundry Loyalty Card', ['business'], ['laundromat', 'dry cleaning', 'blue', 'tear-off'], {
    brand: 'Fresh Fold', sub: 'Wash · dry · fold', phone: '+1 555 0136', head: 'Every 8th wash is free', note: 'Service washes only.' }, EU),
  lc('lc5j-tabs-barber', 'j5LcTabs', 'crimson', 'oswald-sourcesans', 'Barber Punch Card', ['business', 'fashion'], ['barber shop', 'haircut', 'red', 'punch tabs'], {
    brand: 'Sharp & Co.', sub: 'Barbers since 2015', phone: '+1 555 0177', head: '7 cuts, then one on us', note: 'Show this card before your cut.', labels: { df: 'oswald' } }),
  // ---- progress bar
  lc('lc5j-bar-burger', 'j5LcBar', 'coral', 'alfa-worksans', 'Burger Rewards Card', ['food'], ['burger', 'rewards', 'milestones', 'coral'], {
    brand: 'Flip Burger', sub: 'Smash burgers', head: 'Stamp every visit, unlock rewards', note: 'One stamp per meal over $8.', labels: { rewards: 'Free fries|Free burger', mark: '1', df: 'alfa-slab-one' } }),
  lc('lc5j-bar-coffee', 'j5LcBar', 'paper', 'poppins-dmsans', 'Coffee Rewards Progress Card', ['food', 'business'], ['coffee rewards', 'milestone card', 'cream', 'progress'], {
    brand: 'Morning Ritual', sub: 'Coffee and pastries', head: 'Your rewards journey', note: 'Stamps never expire.', labels: { rewards: 'Free pastry|Free latte', mark: '0', n: '8', miles: '4|8' } }, EU),
  lc('lc5j-bar-kids', 'j5LcBar', 'sunshine', 'fredoka-nunito', 'Kids Activity Rewards Card', ['kids', 'education'], ['kids club', 'reward chart', 'activity', 'yellow'], {
    brand: 'Little Makers', sub: 'Art club for kids', head: 'Come to class, collect stars', note: 'One star per class.', labels: { rewards: 'Sticker pack|Mystery prize', mark: '4', df: 'fredoka' } }),
  lc('lc5j-bar-plants', 'j5LcBar', 'forest', 'playfair-lato', 'Plant Shop Rewards Card', ['nature', 'business'], ['plant shop', 'garden centre', 'green', 'loyalty'], {
    brand: 'Green Room', sub: 'Plants and pots', head: 'Grow your rewards', note: 'Spend $20 to earn a stamp.', labels: { rewards: 'Free pot|Free plant', mark: '2' } }, EU),
  lc('lc5j-bar-nails', 'j5LcBar', 'lavender', 'poppins-dmsans', 'Nail Bar Rewards Card', ['beauty'], ['nail salon', 'manicure', 'purple', 'rewards'], {
    brand: 'Polish Room', sub: 'Nails and lashes', head: 'Six visits, two treats', note: 'Not valid with other offers.', labels: { rewards: 'Free nail art|Free manicure', mark: '3' } }),
  // ---- VIP
  lc('lc5j-vip-lounge', 'j5LcVip', 'mono', 'cinzel-garamond', 'Black Gold VIP Card', ['elegant', 'business'], ['vip card', 'black and gold', 'luxury', 'lounge'], {
    brand: 'Velvet Lounge', head: 'Priority entry and a welcome drink every visit', note: 'Non-transferable. Present with photo ID.', name: 'Member', labels: { valid: '12/2028', df: 'cinzel' } }),
  lc('lc5j-vip-boutique', 'j5LcVip', 'mono', 'playfair-lato', 'Boutique VIP Card', ['fashion', 'elegant'], ['boutique', 'vip customer', 'black', 'gold foil'], {
    brand: 'Maison Lila', head: '15% off all year and private shopping evenings', note: 'Valid in store and online.', name: 'Client signature', labels: { valid: '06/2028', df: 'playfair-display' } }, EU),
  lc('lc5j-vip-steak', 'j5LcVip', 'mono', 'oswald-sourcesans', 'Steakhouse VIP Card', ['food', 'elegant'], ['restaurant vip', 'fine dining', 'black', 'gold'], {
    brand: 'Oak & Ember', head: 'Chef\'s table access and a bottle on your birthday', note: 'Reservations required.', name: 'Member', labels: { valid: '01/2029', df: 'oswald', gold: '#cfa04e' } }),
  lc('lc5j-vip-salon', 'j5LcVip', 'mono', 'cormorant-vibes', 'Salon VIP Card', ['beauty', 'elegant'], ['salon vip', 'beauty club', 'rose gold', 'black'], {
    brand: 'Atelier Rose', head: 'Free treatment upgrade every visit', note: 'Book online with your member code.', name: 'Member', labels: { valid: '09/2028', df: 'cormorant-garamond', gold: '#e0b4a0' } }, EU),
  lc('lc5j-vip-golf', 'j5LcVip', 'mono', 'cinzel-garamond', 'Golf Club VIP Card', ['fitness', 'elegant'], ['golf club', 'membership', 'black', 'gold'], {
    brand: 'Ridge Golf Club', head: 'Unlimited range balls and guest rounds', note: 'Present at the pro shop.', name: 'Member', labels: { valid: '03/2029', df: 'cinzel', gold: '#d6c27a' } }),
];

export const W5J_RC: Entry[] = [
  // ---- kitchen
  rc('rc5j-kitchen-pancakes', 'j5RcKitchen', 'paper', 'dmserif-dmsans', 'From the Kitchen Of Recipe Card', ['food', 'lifestyle'], ['breakfast', 'pancakes', 'family recipe', 'cream'], {
    name: 'Grandma Rose', head: 'Sunday Buttermilk Pancakes', sub: 'Fluffy, golden and best eaten in pyjamas.', items: ['200 g flour', '2 tbsp sugar', '2 tsp baking powder', '300 ml buttermilk', '2 eggs', '30 g melted butter'], labels: { steps: 'Whisk the dry ingredients in a large bowl.;Beat buttermilk, eggs and butter, then fold in.;Rest the batter for 10 minutes.;Cook ladlefuls on a hot buttered pan until bubbles form, then flip.', meta: 'users|Serves 4;clock|10 min prep;flame|15 min cook', sf: 'sacramento' } }),
  rc('rc5j-kitchen-soup', 'j5RcKitchen', 'terracotta', 'playfair-lato', 'Tomato Soup Recipe Card', ['food'], ['soup', 'comfort food', 'vegetarian', 'earthy'], {
    name: 'the Moreno family', head: 'Roasted Tomato Soup', sub: 'Our winter favourite with crusty bread.', items: ['1 kg ripe tomatoes', '1 red onion', '4 garlic cloves', '2 tbsp olive oil', '500 ml vegetable stock', 'Fresh basil'], labels: { steps: 'Roast tomatoes, onion and garlic at 200°C for 35 minutes.;Tip into a pot with the stock and simmer 10 minutes.;Blend until smooth and season.;Serve with basil and a swirl of oil.', meta: 'users|Serves 4;clock|45 min;leaf|Vegetarian' } }, A5),
  rc('rc5j-kitchen-cookies', 'j5RcKitchen', 'candy', 'fredoka-nunito', 'Cookie Recipe Card', ['food', 'kids'], ['cookies', 'baking', 'kids baking', 'pink'], {
    name: 'Auntie Mae', head: 'Chewy Chocolate Chip Cookies', sub: 'Makes about 16. Hide a few for later.', items: ['115 g soft butter', '150 g brown sugar', '1 egg', '1 tsp vanilla', '190 g flour', '150 g chocolate chips'], labels: { steps: 'Cream the butter and sugar until fluffy.;Beat in the egg and vanilla.;Mix in the flour, then the chocolate chips.;Scoop balls onto a tray and bake 11 minutes at 180°C.', meta: 'users|16 cookies;clock|25 min;flame|180°C', sf: 'pacifico' } }),
  rc('rc5j-kitchen-curry', 'j5RcKitchen', 'puja', 'cormorant-vibes', 'Family Curry Recipe Card', ['food'], ['curry', 'family recipe', 'spicy', 'orange'], {
    name: 'Nani', head: 'Chickpea & Spinach Curry', sub: 'A weeknight curry that tastes like Sunday.', items: ['2 tins chickpeas', '1 onion', '3 garlic cloves', '1 tbsp curry powder', '1 tin coconut milk', '2 handfuls spinach'], labels: { steps: 'Fry the onion until golden, add garlic and spice.;Add chickpeas and coconut milk, simmer 15 minutes.;Stir in spinach until wilted.;Finish with lime and serve with rice.', meta: 'users|Serves 4;clock|30 min;leaf|Vegan' } }, A5),
  rc('rc5j-kitchen-blank', 'j5RcKitchen', 'ivory', 'cormorant-vibes', 'Classic Recipe Card Template', ['food', 'elegant'], ['blank recipe card', 'wedding shower recipe', 'classic', 'gift'], {
    name: 'the bride-to-be', head: 'Lemon Drizzle Loaf', sub: 'Shared at Chloe\'s bridal shower.', items: ['175 g butter', '175 g sugar', '3 eggs', '175 g self-raising flour', '2 lemons, zested', '85 g icing sugar'], labels: { steps: 'Beat butter and sugar, then add eggs one at a time.;Fold in flour and lemon zest.;Bake 45 minutes at 180°C.;Drizzle with lemon juice mixed with icing sugar while warm.', meta: 'users|10 slices;clock|1 hour' } }),
  rc('rc5j-kitchen-salad', 'j5RcKitchen', 'mint', 'jakarta-jakarta', 'Summer Salad Recipe Card', ['food', 'health'], ['salad', 'healthy', 'summer', 'green'], {
    name: 'the Greenleaf kitchen', head: 'Crunchy Summer Grain Salad', sub: 'Great for picnics and lunch boxes.', items: ['200 g cooked farro', '1 cucumber', '200 g cherry tomatoes', '100 g feta', 'Handful of mint', '3 tbsp lemon dressing'], labels: { steps: 'Cool the cooked grains completely.;Chop the vegetables and herbs.;Toss everything with the dressing.;Crumble feta on top just before serving.', meta: 'users|Serves 4;clock|15 min;leaf|Vegetarian', sf: 'allura' } }, A5),
  // ---- photo
  rc('rc5j-photo-bread', 'j5RcPhoto', 'paper', 'playfair-lato', 'Photo Bread Recipe Card', ['food'], ['bread', 'baking', 'photo recipe', 'artisan'], {
    kicker: 'Bake at home', head: 'No-Knead Country Loaf', items: ['500 g bread flour', '375 ml warm water', '10 g salt', '2 g dried yeast'], labels: { photo: 'bakery', steps: 'Mix everything into a shaggy dough.;Cover and rest 12–18 hours.;Shape, rest 1 hour, then bake in a hot lidded pot.;Bake 30 minutes covered, 15 uncovered.', meta: 'users|1 loaf;clock|18 hours;flame|240°C' } }),
  rc('rc5j-photo-pasta', 'j5RcPhoto', 'coral', 'dmserif-dmsans', 'Pasta Recipe Card With Photo', ['food'], ['pasta', 'italian', 'dinner', 'photo'], {
    kicker: 'Weeknight dinner', head: 'Lemon Garlic Spaghetti', items: ['400 g spaghetti', '4 garlic cloves', '1 lemon', '60 ml olive oil', '50 g parmesan', 'Chilli flakes'], labels: { photo: 'food', steps: 'Cook pasta in salted water.;Warm oil with sliced garlic and chilli.;Toss pasta with oil, lemon and parmesan.;Loosen with pasta water and serve.', meta: 'users|Serves 4;clock|20 min' } }, A5),
  rc('rc5j-photo-coffee', 'j5RcPhoto', 'terracotta', 'jakarta-jakarta', 'Iced Coffee Recipe Card', ['food'], ['coffee recipe', 'drink', 'cafe', 'cold brew'], {
    kicker: 'Café at home', head: 'Cold Brew With Vanilla Cream', items: ['100 g coarse coffee', '1 litre cold water', '100 ml cream', '1 tsp vanilla', 'Ice'], labels: { photo: 'coffee', steps: 'Stir coffee into cold water and steep 16 hours.;Strain through a paper filter.;Whip cream with vanilla until just thick.;Pour over ice and top with cream.', meta: 'users|4 glasses;clock|16 hours' } }),
  rc('rc5j-photo-tea', 'j5RcPhoto', 'mint', 'cormorant-vibes', 'Chai Recipe Card', ['food'], ['tea', 'chai', 'spiced drink', 'green'], {
    kicker: 'Cosy drinks', head: 'Homemade Masala Chai', items: ['500 ml water', '250 ml milk', '2 tbsp black tea', '4 cardamom pods', '1 cinnamon stick', 'Sugar to taste'], labels: { photo: 'tea', steps: 'Simmer water with crushed spices for 5 minutes.;Add tea and milk and bring to a boil.;Simmer 2 more minutes.;Strain and sweeten.', meta: 'users|2 cups;clock|10 min' } }, A5),
  rc('rc5j-photo-salad', 'j5RcPhoto', 'forest', 'poppins-dmsans', 'Market Salad Recipe Card', ['food', 'health'], ['market salad', 'fresh produce', 'healthy eating', 'photo'], {
    kicker: 'Farmers market', head: 'Rainbow Market Bowl', items: ['2 beetroot', '1 avocado', '1 cup quinoa', 'Handful of greens', '2 tbsp seeds', 'Tahini dressing'], labels: { photo: 'produce', steps: 'Cook quinoa and let it cool.;Roast or grate the beetroot.;Arrange everything in bowls.;Drizzle with tahini and scatter seeds.', meta: 'users|Serves 2;clock|25 min;leaf|Vegan' } }),
  rc('rc5j-photo-cake', 'j5RcPhoto', 'blush', 'playfair-lato', 'Cake Recipe Card With Photo', ['food', 'celebration'], ['cake', 'birthday cake', 'baking', 'pink'], {
    kicker: 'Celebration bake', head: 'Strawberry Sponge Cake', items: ['4 eggs', '120 g sugar', '120 g flour', '300 ml cream', '400 g strawberries'], labels: { photo: 'bakery', steps: 'Whisk eggs and sugar until thick and pale.;Fold in sifted flour gently.;Bake 25 minutes at 175°C, then cool.;Fill and top with cream and berries.', meta: 'users|8 slices;clock|1 hour' } }, A5),
  // ---- steps
  rc('rc5j-steps-tacos', 'j5RcSteps', 'sunshine', 'anton-roboto', 'Taco Night Recipe Card', ['food'], ['tacos', 'mexican', 'step by step', 'yellow'], {
    kicker: 'Taco Tuesday', head: 'Crispy Fish Tacos', items: ['400 g white fish', '8 small tortillas', '1/4 red cabbage', '1 lime', '3 tbsp yoghurt', 'Hot sauce'], labels: { steps: 'Slice cabbage and squeeze over lime.;Season the fish and pan-fry until crisp.;Warm the tortillas.;Mix yoghurt with hot sauce.;Build tacos and serve straight away.', meta: 'users|Serves 4;clock|25 min', df: 'anton' } }),
  rc('rc5j-steps-risotto', 'j5RcSteps', 'ivory', 'cinzel-garamond', 'Risotto Recipe Card', ['food', 'elegant'], ['risotto', 'italian', 'dinner party', 'classic'], {
    kicker: 'Slow Sunday', head: 'Mushroom Risotto', items: ['300 g arborio rice', '1 litre hot stock', '250 g mushrooms', '1 shallot', '50 g butter', '40 g parmesan'], labels: { steps: 'Soften the shallot in half the butter.;Toast the rice for 2 minutes.;Add stock a ladle at a time, stirring.;Fry mushrooms separately until golden.;Stir in mushrooms, butter and parmesan.', meta: 'users|Serves 4;clock|40 min' } }, A5),
  rc('rc5j-steps-smoothie', 'j5RcSteps', 'lime', 'grotesk-plex', 'Smoothie Recipe Card', ['food', 'fitness'], ['smoothie', 'protein shake', 'healthy', 'neon'], {
    kicker: 'Post-workout', head: 'Green Power Smoothie', items: ['1 banana', '1 cup spinach', '1 scoop protein', '250 ml oat milk', '1 tbsp peanut butter'], labels: { steps: 'Add milk to the blender first.;Add spinach and blend until smooth.;Add banana, protein and peanut butter.;Blend again and drink cold.', meta: 'users|1 glass;clock|5 min' } }),
  rc('rc5j-steps-dumplings', 'j5RcSteps', 'crimson', 'oswald-sourcesans', 'Dumpling Recipe Card', ['food'], ['dumplings', 'asian food', 'step by step', 'red'], {
    kicker: 'Family project', head: 'Pork & Chive Dumplings', items: ['300 g pork mince', '1 bunch chives', '1 tbsp soy sauce', '1 tsp sesame oil', '30 dumpling wrappers'], labels: { steps: 'Mix pork, chopped chives, soy and sesame oil.;Spoon filling into each wrapper.;Wet the edge, fold and pleat to seal.;Pan-fry until golden, then steam with a splash of water.;Serve with black vinegar.', meta: 'users|30 dumplings;clock|50 min', df: 'oswald' } }, A5),
  rc('rc5j-steps-granola', 'j5RcSteps', 'paper', 'poppins-dmsans', 'Granola Recipe Card', ['food', 'health'], ['granola', 'breakfast', 'meal prep', 'cream'], {
    kicker: 'Meal prep', head: 'Maple Pecan Granola', items: ['300 g oats', '100 g pecans', '60 ml maple syrup', '3 tbsp coconut oil', '1 tsp cinnamon', 'Pinch of salt'], labels: { steps: 'Heat oven to 160°C.;Mix everything on a lined tray.;Bake 25 minutes, stirring halfway.;Cool completely before storing.', meta: 'users|8 servings;clock|30 min' } }),
  rc('rc5j-steps-lemonade', 'j5RcSteps', 'sky', 'fredoka-nunito', 'Kids Lemonade Recipe Card', ['food', 'kids'], ['lemonade', 'kids recipe', 'summer drink', 'blue'], {
    kicker: 'Cook with kids', head: 'Pink Berry Lemonade', items: ['4 lemons', '100 g sugar', '1 litre cold water', 'Handful of raspberries', 'Ice'], labels: { steps: 'Ask a grown-up to squeeze the lemons.;Stir sugar into the juice until it dissolves.;Squash the raspberries and add them.;Top with water and ice.', meta: 'users|6 glasses;clock|10 min', df: 'fredoka' } }, A5),
  // ---- gingham
  rc('rc5j-gingham-pie', 'j5RcGingham', 'boishakh', 'dmserif-dmsans', 'Red Gingham Recipe Card', ['food', 'retro'], ['gingham', 'apple pie', 'retro', 'country'], {
    name: 'Grandma June', head: 'Apple Crumble Pie', items: ['6 apples', '2 tbsp sugar', '1 tsp cinnamon', '150 g flour', '100 g cold butter', '75 g oats'], labels: { steps: 'Slice apples and toss with sugar and cinnamon.;Rub flour and butter into crumbs, stir in oats.;Layer apples, top with crumble.;Bake 40 minutes at 180°C.', meta: 'users|Serves 6;clock|1 hour', nf: 'caveat' } }),
  rc('rc5j-gingham-jam', 'j5RcGingham', 'sky', 'playfair-lato', 'Blue Gingham Jam Recipe', ['food', 'retro'], ['jam', 'preserves', 'gingham', 'farmhouse'], {
    name: 'Aunt Clara', head: 'Small-Batch Blueberry Jam', items: ['500 g blueberries', '300 g sugar', '1 lemon', 'Clean jars'], labels: { steps: 'Warm berries and lemon juice until bursting.;Stir in sugar until dissolved.;Boil hard 8 minutes until it wrinkles on a cold plate.;Pour into hot jars and seal.', meta: 'users|3 jars;clock|30 min', nf: 'homemade-apple' } }, A5),
  rc('rc5j-gingham-mac', 'j5RcGingham', 'sunshine', 'poppins-dmsans', 'Yellow Gingham Recipe Card', ['food', 'kids'], ['mac and cheese', 'comfort food', 'gingham', 'yellow'], {
    name: 'Dad', head: 'Baked Mac & Cheese', items: ['300 g macaroni', '40 g butter', '40 g flour', '600 ml milk', '200 g cheddar', 'Breadcrumbs'], labels: { steps: 'Cook macaroni and drain.;Melt butter, whisk in flour, then milk, until thick.;Stir in cheese, then the pasta.;Top with crumbs and bake 20 minutes.', meta: 'users|Serves 4;clock|40 min', nf: 'kalam', check: '#e0a800' } }),
  rc('rc5j-gingham-lemonbars', 'j5RcGingham', 'mint', 'jakarta-jakarta', 'Green Gingham Recipe Card', ['food'], ['lemon bars', 'baking', 'picnic', 'green'], {
    name: 'Ines', head: 'Picnic Lemon Bars', items: ['200 g flour', '100 g butter', '50 g icing sugar', '3 eggs', '250 g sugar', '3 lemons'], labels: { steps: 'Press flour, butter and icing sugar into a tin; bake 15 minutes.;Whisk eggs, sugar and lemon juice and zest.;Pour over the base and bake 20 minutes.;Cool, dust with sugar, cut into bars.', meta: 'users|16 bars;clock|50 min', nf: 'caveat' } }, A5),
  rc('rc5j-gingham-scones', 'j5RcGingham', 'blush', 'cormorant-vibes', 'Pink Gingham Scone Recipe', ['food', 'elegant'], ['scones', 'afternoon tea', 'gingham', 'pink'], {
    name: 'Granny Peg', head: 'Afternoon Tea Scones', items: ['350 g self-raising flour', '85 g butter', '3 tbsp sugar', '175 ml milk', '1 tsp vanilla', 'Jam and cream'], labels: { steps: 'Rub butter into flour until crumbly.;Stir in sugar, then warm milk and vanilla.;Pat out 4 cm thick and cut rounds.;Bake 10 minutes at 220°C.', meta: 'users|8 scones;clock|25 min', nf: 'homemade-apple' } }),
  rc('rc5j-gingham-chili', 'j5RcGingham', 'paper', 'alfa-worksans', 'Chili Cook-off Recipe Card', ['food'], ['chili', 'cook-off', 'gingham', 'potluck'], {
    name: 'Coach Dan', head: 'Cook-off Winning Chili', items: ['500 g beef mince', '2 tins kidney beans', '1 tin tomatoes', '2 tbsp chili powder', '1 onion', '1 square dark chocolate'], labels: { steps: 'Brown the mince with chopped onion.;Add spices and cook 1 minute.;Add tomatoes and beans, simmer 1 hour.;Stir in chocolate before serving.', meta: 'users|Serves 6;clock|1 hr 15', nf: 'permanent-marker', check: '#b8410c' } }, A5),
  // ---- bold
  rc('rc5j-bold-ramen', 'j5RcBold', 'crimson', 'anton-roboto', 'Bold Ramen Recipe Card', ['food', 'bold'], ['ramen', 'noodles', 'bold', 'red'], {
    kicker: 'Weeknight noodles', head: 'Quick Miso Ramen', items: ['2|ramen nests', '2 tbsp|miso paste', '800 ml|chicken stock', '2|soft-boiled eggs', '1|spring onion', '100 g|spinach'], labels: { steps: 'Simmer stock and whisk in miso.;Cook noodles separately and drain.;Wilt spinach in the broth.;Pour over noodles and top with egg and onion.', meta: 'users|Serves 2;clock|15 min', df: 'anton' } }),
  rc('rc5j-bold-bowl', 'j5RcBold', 'ocean', 'jakarta-jakarta', 'Poke Bowl Recipe Card', ['food', 'health'], ['poke bowl', 'healthy', 'teal', 'grid'], {
    kicker: 'Fresh bowls', head: 'Salmon Poke Bowl', items: ['250 g|sushi rice', '200 g|salmon', '1|avocado', '1|cucumber', '2 tbsp|soy sauce', '1 tsp|sesame seeds'], labels: { steps: 'Cook and season the rice.;Cube salmon and marinate in soy for 10 minutes.;Slice avocado and cucumber.;Build bowls and sprinkle with sesame.', meta: 'users|Serves 2;clock|30 min' } }, A5),
  rc('rc5j-bold-brownies', 'j5RcBold', 'midnight', 'grotesk-plex', 'Brownie Recipe Card', ['food'], ['brownies', 'chocolate', 'dark', 'baking'], {
    kicker: 'One-bowl bake', head: 'Fudgy Brownies', items: ['200 g|dark chocolate', '175 g|butter', '3|eggs', '250 g|sugar', '85 g|flour', '40 g|cocoa'], labels: { steps: 'Melt chocolate and butter together.;Whisk eggs and sugar until pale.;Combine, then fold in flour and cocoa.;Bake 25 minutes at 180°C and cool in the tin.', meta: 'users|16 squares;clock|45 min' } }),
  rc('rc5j-bold-guac', 'j5RcBold', 'lime', 'bebas-inter', 'Guacamole Recipe Card', ['food'], ['guacamole', 'dip', 'party food', 'green'], {
    kicker: 'Party dip', head: 'Chunky Guacamole', items: ['3|ripe avocados', '1|lime', '1/2|red onion', '1|green chilli', 'Handful|coriander', 'Pinch|salt'], labels: { steps: 'Mash avocados roughly with a fork.;Finely chop onion, chilli and coriander.;Mix everything with lime and salt.;Serve right away with chips.', meta: 'users|Serves 6;clock|10 min', df: 'bebas-neue' } }, A5),
  rc('rc5j-bold-shakshuka', 'j5RcBold', 'coral', 'alfa-worksans', 'Shakshuka Recipe Card', ['food'], ['brunch', 'eggs', 'one pan', 'coral'], {
    kicker: 'Brunch club', head: 'One-Pan Shakshuka', items: ['1|onion', '1|red pepper', '2 tins|tomatoes', '1 tsp|cumin', '4|eggs', '50 g|feta'], labels: { steps: 'Soften onion and pepper in oil.;Add cumin and tomatoes, simmer 10 minutes.;Make wells and crack in the eggs.;Cover until set, then top with feta.', meta: 'users|Serves 2;clock|25 min', df: 'alfa-slab-one' } }),
  rc('rc5j-bold-cocktail', 'j5RcBold', 'dusk', 'poppins-dmsans', 'Mocktail Recipe Card', ['food', 'celebration'], ['mocktail', 'drink recipe', 'party', 'purple'], {
    kicker: 'Zero proof', head: 'Sparkling Berry Fizz', items: ['50 ml|berry syrup', '25 ml|lime juice', '150 ml|soda water', '6|mint leaves', 'Handful|ice', '3|raspberries'], labels: { steps: 'Muddle mint with lime juice.;Add syrup and ice.;Top with soda and stir gently.;Garnish with raspberries.', meta: 'users|1 glass;clock|5 min' } }, A5),
];

export const W5J_SB: Entry[] = [
  sb('sb5j-cinema-short', 'j5SbCinema', 'paper', 'grotesk-plex', 'Short Film Storyboard', ['music', 'business'], ['short film', 'film storyboard', 'widescreen', 'four panels'], {
    head: 'The Lighthouse Keeper', sub: 'A keeper discovers the lamp has been lit by someone else.', brand: 'Orbit Pictures', date: 'Draft 3 · March 2027', labels: { scene: 'Scene 4 · Night', by: 'Board by A. Moreau' },
    items: ['Storm|Waves crash against the rocks below the tower.|Extreme wide, slow push in|0:00–0:06', 'Stairs|Keeper climbs the spiral stairs with a lantern.|Low angle, handheld|0:06–0:14', 'Lamp|The great lamp is already burning.|Close-up, rack focus|0:14–0:19', 'Window|A shadow passes the glass outside.|Over the shoulder|0:19–0:25'] }),
  sb('sb5j-cinema-ad', 'j5SbCinema', 'mono', 'bebas-inter', 'Commercial Storyboard Template', ['marketing', 'business'], ['commercial', 'tv ad', 'cinematic', 'black and white'], {
    head: 'Pulse Running Shoe · 30s', sub: 'Every street is a track.', brand: 'Brightline Studio', date: 'Client review · v2', labels: { scene: 'Spot 01', by: 'Director: J. Lee' },
    items: ['Alarm|5:30 am. A hand stops the alarm.|Top-down close-up|0:00–0:03', 'Lace up|Laces pulled tight on the doorstep.|Macro, slow motion|0:03–0:08', 'City|Runner crosses an empty bridge at sunrise.|Drone wide, track left|0:08–0:20', 'Logo|Shoe on wet asphalt, logo appears.|Static, centred|0:20–0:30'] }),
  sb('sb5j-cinema-doc', 'j5SbCinema', 'forest', 'playfair-lato', 'Documentary Storyboard', ['nature', 'education'], ['documentary', 'nature film', 'green', 'shot plan'], {
    head: 'Wild Meadows', sub: 'One year in a hay meadow, told by its smallest residents.', brand: 'Greenway Films', date: 'Episode 2 · Spring', labels: { scene: 'Sequence B', by: 'Producer: N. Kim', ratio: '1.78' },
    items: ['Dawn|Mist lifts off the meadow.|Wide, time-lapse|0:00–0:10', 'Bee|A bee lands on clover.|Macro, locked off|0:10–0:18', 'Farmer|Farmer walks the field edge.|Medium, tracking|0:18–0:30', 'Dusk|Swallows skim the grass.|Wide, slow pan|0:30–0:40'] }),
  sb('sb5j-cinema-music', 'j5SbCinema', 'dusk', 'oswald-sourcesans', 'Music Video Storyboard', ['music'], ['music video', 'band', 'purple', 'cinematic'], {
    head: 'Nova Lane — Night Drives', sub: 'A drive through the city that never ends.', brand: 'Neon Fox Studio', date: 'Shoot day: May 12', labels: { scene: 'Verse 1', by: 'Board v1' },
    items: ['Ignition|Hands on the wheel, dashboard glow.|Close-up, handheld|0:00–0:08', 'Streets|Neon signs slide over the windscreen.|POV, push in|0:08–0:20', 'Singer|Singer in the passenger seat, mouthing lyrics.|Medium, side window|0:20–0:34', 'Tunnel|Car enters a bright tunnel.|Wide, track behind|0:34–0:45'] }),
  sb('sb5j-vert-recipe', 'j5SbVertical', 'coral', 'poppins-dmsans', 'Vertical Video Storyboard', ['food', 'marketing'], ['reel storyboard', 'tiktok plan', 'vertical video', '9:16'], {
    head: '15-second pancake reel', sub: 'Hook, three quick steps, payoff.', brand: 'Crumb & Co.', date: 'Post: Sunday 9 am', labels: { scene: 'Reel plan' },
    items: ['Hook|Syrup pour in slow motion.|Close-up|0–2 s', 'Mix|Dry into wet, one big whisk.|Top-down|2–5 s', 'Flip|Perfect flip, catch on the pan.|Side angle|5–9 s', 'Stack|Stack grows to six.|Front|9–12 s', 'Bite|Fork cuts in, text: recipe below.|Close-up|12–15 s'] }),
  sb('sb5j-vert-product', 'j5SbVertical', 'midnight', 'grotesk-plex', 'Product Reel Storyboard', ['technology', 'marketing'], ['product video', 'reel', 'shorts', 'dark'], {
    head: 'Nimbus Buds launch short', sub: 'Unbox, fit, sound test, call to action.', brand: 'Nimbus Gear', date: 'Launch week', labels: { scene: 'Shorts plan' },
    items: ['Unbox|Lid lifts, buds glow.|Macro|0–3 s', 'Fit|Earbud slides in.|Profile close-up|3–6 s', 'Switch|Tap to noise cancel; city goes quiet.|Medium|6–10 s', 'Charge|Case clicks shut.|Top-down|10–13 s', 'CTA|Text: Pre-order now.|Static|13–15 s'] }),
  sb('sb5j-vert-travel', 'j5SbVertical', 'ocean', 'jakarta-jakarta', 'Travel Reel Storyboard', ['travel', 'marketing'], ['travel reel', 'vertical', 'teal', 'content plan'], {
    head: '24 hours in Port Ellery', sub: 'Five scenes, one perfect day.', brand: '@wanderwithvic', date: 'Film: June 3', labels: { scene: 'Reel plan' },
    items: ['Sunrise|Harbour at first light.|Wide|0–3 s', 'Coffee|Latte art at the market.|Top-down|3–6 s', 'Ferry|Jump onto the island ferry.|POV|6–10 s', 'Swim|Dive off the rocks.|Slow motion|10–13 s', 'Sunset|Toast on the rooftop.|Wide|13–16 s'] }),
  sb('sb5j-vert-fitness', 'j5SbVertical', 'lime', 'anton-roboto', 'Workout Reel Storyboard', ['fitness', 'marketing'], ['workout video', 'reel', 'fitness content', 'neon'], {
    head: '4-move home workout', sub: 'One move per scene, timer overlay.', brand: 'Pulse Fitness', date: 'Series: week 3', labels: { scene: 'Reel plan' },
    items: ['Intro|Coach waves, text: no equipment.|Medium|0–2 s', 'Squats|20 squats, timer on screen.|Front|2–6 s', 'Push-ups|12 push-ups.|Side|6–10 s', 'Plank|30 s plank.|Low angle|10–13 s', 'Outro|Save this for later.|Medium|13–15 s'] }),
  sb('sb5j-beats-explainer', 'j5SbBeats', 'sky', 'jakarta-jakarta', 'Explainer Video Beat Sheet', ['business', 'technology'], ['explainer video', 'animation storyboard', 'beat sheet', 'script'], {
    head: 'How Leaf & Loop refills work', sub: '60-second animated explainer.', brand: 'Orbit Motion', date: 'Script v4', labels: { scene: 'Beat sheet' },
    items: ['Problem|Bins overflow with plastic bottles.|"Every week, the same pile."|Soft piano|Slow push in|0:00', 'Idea|A glass bottle drops into frame.|"What if your bottle came back?"|Bottle clink|Static|0:12', 'How|Doorstep pickup, wash, refill.|"We collect, clean and refill."|Upbeat music|Pan right|0:25', 'Result|Clean kitchen, happy family.|"Less waste. Same soap."|Music swells|Pull out|0:45'] }),
  sb('sb5j-beats-ad', 'j5SbBeats', 'terracotta', 'dmserif-dmsans', 'Restaurant Ad Beat Sheet', ['food', 'marketing'], ['restaurant ad', 'beat sheet', 'commercial', 'earthy'], {
    head: 'Clay Oven Kitchen — Grand Opening', sub: '30-second social ad.', brand: 'Bayport Creative', date: 'Shoot: April 2', labels: { scene: 'Beat sheet' },
    items: ['Fire|Flames rise in the clay oven.|—|Crackling fire|Macro|0:00', 'Chef|Chef stretches dough.|"Made by hand since 6 am."|Kitchen ambience|Medium|0:06', 'Table|Friends share plates.|"Come hungry."|Laughter, music|Track left|0:15', 'Door|Doors open, sign lights up.|"Opening May 1."|Music hit|Wide|0:24'] }),
  sb('sb5j-beats-training', 'j5SbBeats', 'slate', 'grotesk-plex', 'Training Video Beat Sheet', ['business', 'education'], ['training video', 'onboarding', 'corporate video', 'beat sheet'], {
    head: 'Safety onboarding: warehouse basics', sub: '4-minute training module.', brand: 'Northgate Logistics', date: 'Module 1', labels: { scene: 'Beat sheet' },
    items: ['Welcome|Presenter in front of the loading bay.|"Welcome to the team."|Light music|Medium|0:00', 'Gear|Close-ups of vest, boots, gloves.|"Your kit, every shift."|VO only|Close-up|0:40', 'Lifting|Demo of a safe lift.|"Bend your knees, not your back."|VO only|Side angle|1:30', 'Quiz|Three questions on screen.|"Ready for a quick check?"|Chime|Graphic|3:20'] }),
  sb('sb5j-beats-podcast', 'j5SbBeats', 'lavender', 'poppins-dmsans', 'Podcast Video Beat Sheet', ['music', 'marketing'], ['podcast video', 'youtube video', 'episode plan', 'purple'], {
    head: 'Money with Vic — Episode 18', sub: 'Video podcast cut-down for YouTube.', brand: 'Money with Vic', date: 'Record: Thursday', labels: { scene: 'Episode plan' },
    items: ['Cold open|Best quote from the guest.|"Budgets are about freedom."|Room tone|Two-shot|0:00', 'Intro|Logo sting and host intro.|"Welcome back to the show."|Theme music|Host single|0:20', 'Story|Guest tells her debt story.|"I had six cards maxed out."|Soft bed|Guest single|2:00', 'Tips|Three tips as lower thirds.|"Write it all down first."|Light music|Wide|12:00'] }),
  sb('sb5j-comic-animation', 'j5SbComic', 'ivory', 'cinzel-garamond', 'Animation Storyboard Comic Panels', ['kids', 'education'], ['animation', 'cartoon storyboard', 'comic panels', 'kids show'], {
    head: 'Pip and the Paper Boat', sub: 'Episode 1 — The Big Puddle', brand: 'Kite Animation', date: 'Animatic v1', labels: { scene: 'Scene 2', by: 'Board: R. Diaz' },
    items: ['The puddle|Pip spots a giant puddle after the rain.|Wide, slow pan right', 'Folding|Pip folds a paper boat on the step.|Close-up, static', 'Launch|The boat sets sail.|Low angle, track along', 'Splash|A bird lands; the boat rocks.|Medium, quick zoom'] }),
  sb('sb5j-comic-ad', 'j5SbComic', 'sunshine', 'bebas-inter', 'Comic Style Ad Storyboard', ['marketing', 'bold'], ['ad storyboard', 'comic', 'yellow', 'campaign'], {
    head: 'Honey Lane Prints — "Make it yours"', sub: '20-second social spot', brand: 'Honey Lane Prints', date: 'Concept board', labels: { scene: 'Concept A' },
    items: ['Blank wall|A bare wall in a new flat.|Wide, push in', 'Browse|Scrolling designs on a phone.|Over the shoulder, static', 'Delivery|Tube arrives at the door.|Medium, pan left', 'Reveal|Framed print on the wall, big smile.|Wide, pull out (dolly)'] }),
  sb('sb5j-comic-event', 'j5SbComic', 'mint', 'jakarta-jakarta', 'Event Video Storyboard', ['celebration', 'business'], ['event video', 'recap video', 'comic layout', 'shot plan'], {
    head: 'Spring Gala recap film', sub: '90-second highlight video', brand: 'Riverton Youth Fund', date: 'Event: April 30', labels: { scene: 'Highlights' },
    items: ['Arrivals|Guests arrive under string lights.|Wide, track along the path', 'Speech|Director on stage.|Medium, static', 'Auction|Paddles go up.|Close-up, quick pan', 'Dance|Dance floor fills.|Wide, crane tilt up'] }),
];
