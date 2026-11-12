/** W4-J real-estate templates (just listed, open house, sold, listing flyers, neighbourhood, price drop). Agencies, agents, addresses are fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4j-tags.ts';

const RE = ['real estate', 'realtor', 'property', 'home for sale', 'listing', 'estate agent', 'house'];
const ig = mk('instagram-post', ['instagram post', 'social media', ...RE]);
const li = mk('linkedin-post', ['linkedin post', 'linkedin', ...RE]);
const st = mk('story', ['story', 'vertical', ...RE]);
const fb = mk('facebook-post', ['facebook post', 'social media', ...RE]);
const fl = mk('flyer', ['flyer', 'print', 'property flyer', ...RE]);
const xp = mk('x-post', ['x post', 'wide', ...RE]);
const po = mk('poster', ['poster', 'print', 'window card', ...RE]);
const T = ['topic:real-estate'];
void T;

const PINE = { brand: 'Pinecrest Realty', name: 'Nadia Brooks', role: 'Listing agent', phone: '+1 555 0175', web: 'pinecrest.example' };
const HAV = { brand: 'Haven & Key Homes', name: 'Theo Marsh', role: 'Realtor', phone: '+1 555 0193', web: 'havenkey.example' };
const OAK = { brand: 'Oakridge Property Co.', name: 'Lucia Ferraro', role: 'Sales associate', phone: '+1 555 0136', web: 'oakridge.example' };
const BAY = { brand: 'Baylight Estates', name: 'Marcus Webb', role: 'Senior agent', phone: '+1 555 0161', web: 'baylight.example' };

export const W4J_ESTATE: Entry[] = [
  // just listed
  ig('ig4j-re-listed-loft', 'j4Listed', 'slate', 'jakarta-jakarta', 'Just Listed Real Estate Post', ['real-estate'], ['just listed', 'new listing'], { ...PINE, price: '$485,000', head: 'Bright harbour-view loft', place: '22 Quay Road, Port Ellery', labels: { beds: '2 bd', baths: '2 ba', area: '1,140 sq ft' } }),
  st('st4j-re-listed-family', 'j4Listed', 'forest', 'playfair-lato', 'Just Listed Story', ['real-estate'], ['just listed', 'family home'], { ...HAV, price: '$729,000', head: 'Family home with a big garden', place: '8 Willow Lane, Lakeview', labels: { beds: '4 bd', baths: '3 ba', area: '2,350 sq ft', parking: '2 car' } }),
  fb('fb4j-re-listed-condo', 'j4Listed', 'coral', 'montserrat-opensans', 'New Listing Facebook Post', ['real-estate'], ['new listing', 'condo'], { ...OAK, price: '$359,900', head: 'Corner condo near the park', place: 'Unit 5B, 41 Mill Street, Riverton', labels: { beds: '2 bd', baths: '1 ba', area: '890 sq ft', ribbon: 'New listing' } }, 'fb-portrait'),
  li('li4j-re-listed-office', 'j4Listed', 'midnight', 'grotesk-plex', 'Commercial Property Listing LinkedIn', ['real-estate', 'business'], ['commercial property', 'office space', 'for lease'], { ...BAY, price: '$32 / sq ft', head: 'Open-plan office floor, city centre', place: 'Level 6, 100 Market Street', labels: { area: '8,400 sq ft', parking: '12 spaces', ribbon: 'For lease', photo: 'workspace' } }),
  xp('xp4j-re-listed-wide', 'j4Listed', 'ivory', 'cormorant-vibes', 'Luxury Listing Wide Post', ['real-estate', 'elegant'], ['luxury home', 'just listed'], { ...BAY, price: '$1,850,000', head: 'Architect-designed hillside residence', place: '3 Ridge View, Northgate', labels: { beds: '5 bd', baths: '4 ba', area: '4,200 sq ft' } }),
  ig('ig4j-re-listed-rent', 'j4Listed', 'mint', 'poppins-dmsans', 'For Rent Apartment Post', ['real-estate'], ['for rent', 'apartment', 'rental'], { ...HAV, price: '$1,950 / month', head: 'Sunny one-bed near the station', place: '17 Elm Street, Riverton', labels: { beds: '1 bd', baths: '1 ba', area: '640 sq ft', ribbon: 'For rent' } }, 'ig-portrait'),

  // open house
  ig('ig4j-re-open-sun', 'j4OpenHouse', 'ivory', 'playfair-lato', 'Open House Invitation Post', ['real-estate'], ['open house', 'viewing', 'house tour'], { ...PINE, date: 'Sunday 14 March', time: '1:00 – 4:00 pm', place: '22 Quay Road, Port Ellery', cta: 'Drop in anytime', labels: { beds: '2 bd', baths: '2 ba', area: '1,140 sq ft' } }),
  st('st4j-re-open-sat', 'j4OpenHouse', 'blush', 'dmserif-dmsans', 'Open House Story', ['real-estate'], ['open house', 'viewing'], { ...HAV, date: 'Saturday 20 April', time: '11 am – 2 pm', place: '8 Willow Lane, Lakeview', cta: 'RSVP for a tour', labels: { beds: '4 bd', baths: '3 ba' } }),
  fb('fb4j-re-open-condo', 'j4OpenHouse', 'sky', 'jakarta-jakarta', 'Open House This Weekend Post', ['real-estate'], ['open house', 'this weekend'], { ...OAK, date: 'This Sat & Sun', time: '10 am – 1 pm', place: '41 Mill Street, Riverton', labels: { top: 'Open house this weekend', beds: '2 bd', baths: '1 ba' } }),
  li('li4j-re-open-office', 'j4OpenHouse', 'slate', 'oswald-sourcesans', 'Office Open Viewing LinkedIn', ['real-estate', 'business'], ['open viewing', 'commercial'], { ...BAY, date: 'Thursday 6 May', time: '9 – 11 am', place: 'Level 6, 100 Market Street', labels: { top: 'Open viewing', area: '8,400 sq ft', photo: 'workspace' } }),
  xp('xp4j-re-open-wide', 'j4OpenHouse', 'terracotta', 'playfair-lato', 'Open House Wide Banner', ['real-estate'], ['open house'], { ...PINE, date: 'Sunday 2 June', time: '12 – 3 pm', place: '9 Orchard Close, Lakeview', cta: 'Book a private tour', labels: { beds: '3 bd', baths: '2 ba' } }),

  // sold
  ig('ig4j-re-sold-loft', 'j4Sold', 'slate', 'jakarta-jakarta', 'Sold Real Estate Post', ['real-estate', 'celebration'], ['sold', 'just sold', 'success'], { ...PINE, kicker: 'Sold in 9 days', head: 'Congratulations to the new owners!', place: '22 Quay Road, Port Ellery' }),
  st('st4j-re-sold-family', 'j4Sold', 'forest', 'playfair-lato', 'Just Sold Story', ['real-estate', 'celebration'], ['sold', 'just sold'], { ...HAV, kicker: 'Over asking', head: 'Another happy family moving in', place: '8 Willow Lane, Lakeview' }),
  fb('fb4j-re-sold-condo', 'j4Sold', 'crimson', 'oswald-sourcesans', 'Sold Above Asking Facebook Post', ['real-estate', 'celebration'], ['sold', 'above asking'], { ...OAK, kicker: 'Sold above asking', head: 'Thinking of selling? Let’s talk.', place: '41 Mill Street, Riverton', labels: { stamp: 'Sold' } }),
  li('li4j-re-sold-office', 'j4Sold', 'midnight', 'grotesk-plex', 'Leased Commercial Space LinkedIn', ['real-estate', 'business'], ['leased', 'commercial'], { ...BAY, kicker: 'Fully leased', head: 'Level 6 has a new tenant', place: '100 Market Street', labels: { stamp: 'Leased', photo: 'workspace' } }),
  xp('xp4j-re-sold-wide', 'j4Sold', 'ivory', 'cinzel-garamond', 'Sold Wide Post', ['real-estate', 'elegant'], ['sold', 'luxury'], { ...BAY, kicker: 'Record sale for Northgate', head: 'Sold: 3 Ridge View', place: 'Northgate' }),

  // listing flyers
  fl('fl4j-re-flyer-family', 'j4ListingFlyer', 'forest', 'playfair-lato', 'Real Estate Listing Flyer A4', ['real-estate'], ['listing flyer', 'property brochure', 'open house handout'], { ...HAV, price: '$729,000', head: 'Family home with a big garden', place: '8 Willow Lane, Lakeview', body: 'A warm, light-filled home on a quiet lane, five minutes from Lakeview School. The open kitchen leads to a deep garden with mature trees, and the upstairs offers four generous bedrooms with built-in storage.', items: ['Renovated kitchen with island', 'South-facing garden', 'Home office with garden view', 'Double garage and EV charger', 'Walk to schools and shops'], labels: { beds: '4 bd', baths: '3 ba', area: '2,350 sq ft', parking: '2 car' } }, 'a4'),
  fl('fl4j-re-flyer-loft', 'j4ListingFlyer', 'slate', 'jakarta-jakarta', 'Apartment Listing Flyer', ['real-estate'], ['listing flyer', 'apartment'], { ...PINE, price: '$485,000', head: 'Bright harbour-view loft', place: '22 Quay Road, Port Ellery', body: 'High ceilings, original brick and huge windows facing the harbour. Two bedrooms, two bathrooms, and a shared roof terrace with sunset views.', items: ['Harbour views', 'Shared roof terrace', 'Bike storage', 'Lift access'], labels: { beds: '2 bd', baths: '2 ba', area: '1,140 sq ft' } }, 'a4'),
  fl('fl4j-re-flyer-rent', 'j4ListingFlyer', 'coral', 'montserrat-opensans', 'Rental Property Flyer A5', ['real-estate'], ['rental flyer', 'for rent'], { ...OAK, price: '$1,950 / mo', head: 'Sunny one-bed near the station', place: '17 Elm Street, Riverton', body: 'Freshly painted one-bedroom flat with a modern kitchen, a sunny balcony and fast fibre internet. Available from 1 May.', items: ['Balcony', 'Fibre internet', 'Pets considered', '12-month lease'], labels: { beds: '1 bd', baths: '1 ba', area: '640 sq ft', ribbon: 'For rent', priceLabel: 'Monthly rent' } }, 'a5'),
  po('po4j-re-window-lux', 'j4ListingFlyer', 'ivory', 'cormorant-vibes', 'Luxury Property Window Card', ['real-estate', 'elegant'], ['window display', 'luxury'], { ...BAY, price: '$1,850,000', head: 'Architect-designed hillside residence', place: '3 Ridge View, Northgate', body: 'Glass, timber and stone on a quiet ridge with long views over the valley. Five bedrooms, a library and a heated pool terrace.', items: ['Panoramic valley views', 'Heated pool terrace', 'Library and studio', 'Three-car garage'], labels: { beds: '5 bd', baths: '4 ba', area: '4,200 sq ft' } }, 'a4'),

  // neighbourhood
  ig('ig4j-re-hood-lakeview', 'j4Neighborhood', 'mint', 'poppins-dmsans', 'Neighborhood Guide Map Post', ['real-estate', 'lifestyle'], ['neighborhood guide', 'local area', 'map', 'amenities'], { ...HAV, kicker: 'Neighbourhood guide', head: 'Life around Willow Lane', items: ['Lakeview School|4 min walk', 'Willow Park|2 min walk', 'Market Square|8 min walk', 'Lakeview Station|6 min drive'] }),
  st('st4j-re-hood-port', 'j4Neighborhood', 'sky', 'jakarta-jakarta', 'Local Area Map Story', ['real-estate', 'lifestyle'], ['neighborhood', 'map', 'location'], { ...PINE, kicker: 'Location', head: 'Everything is close in Port Ellery', items: ['Harbour ferry|3 min walk', 'Quay Market|5 min walk', 'Riverside Park|7 min walk', 'Port Ellery Hospital|10 min drive', 'Bay Primary School|9 min walk'] }),
  li('li4j-re-hood-office', 'j4Neighborhood', 'slate', 'grotesk-plex', 'Office Location Map LinkedIn', ['real-estate', 'business'], ['location', 'map', 'commercial'], { ...BAY, kicker: 'Location', head: 'Right in the middle of everything', items: ['Central Station|4 min walk', 'Riverside cafés|2 min walk', 'City Gym|5 min walk', 'Airport rail link|12 min'] }),
  xp('xp4j-re-hood-wide', 'j4Neighborhood', 'paper', 'dmserif-dmsans', 'Neighborhood Map Wide Post', ['real-estate', 'lifestyle'], ['neighborhood', 'map'], { ...OAK, kicker: 'Neighbourhood', head: 'Why people love Riverton', items: ['Riverton Library|3 min walk', 'Mill Street shops|1 min walk', 'Riverside trail|6 min walk', 'Riverton Station|8 min walk'] }),

  // price drop
  ig('ig4j-re-drop-loft', 'j4PriceDrop', 'crimson', 'oswald-sourcesans', 'Price Reduced Real Estate Post', ['real-estate'], ['price reduced', 'price drop', 'new price'], { ...PINE, old: '$515,000', price: '$485,000', head: 'Harbour-view loft', place: '22 Quay Road, Port Ellery' }),
  st('st4j-re-drop-family', 'j4PriceDrop', 'emerald', 'playfair-lato', 'New Price Story', ['real-estate'], ['price reduced', 'new price'], { ...HAV, old: '$769,000', price: '$729,000', head: 'Family home with a big garden', place: '8 Willow Lane, Lakeview' }),
  fb('fb4j-re-drop-condo', 'j4PriceDrop', 'sky', 'jakarta-jakarta', 'Price Improvement Facebook Post', ['real-estate'], ['price drop', 'condo'], { ...OAK, old: '$379,900', price: '$359,900', head: 'Corner condo near the park', place: '41 Mill Street, Riverton', labels: { top: 'Price improved' } }),
  xp('xp4j-re-drop-wide', 'j4PriceDrop', 'royal', 'cinzel-garamond', 'Price Reduced Wide Post', ['real-estate', 'elegant'], ['price reduced', 'luxury'], { ...BAY, old: '$1,990,000', price: '$1,850,000', head: 'Hillside residence, Northgate', place: '3 Ridge View' }),
];
