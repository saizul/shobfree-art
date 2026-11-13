/** W6-E logos (500 x 500): premium / professional / modern marks for every industry. All brands are fictional. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { e6, type Tier } from './w6e-tags.ts';

type More = Omit<Copy, 'brand' | 'head' | 'labels'> & { lab?: Record<string, string> };
const lg = (slug: string, layout: string, th: string, ty: string, title: string, topics: string | string[], tier: Tier, extra: string[], brand: string, head: string, m: More = {}): Entry => {
  const { lab, ...rest } = m;
  return e6('logo', slug, layout, th, ty, title, topics, tier, extra, { brand, head, ...rest, ...(lab ? { labels: lab } : {}) });
};
const P: Tier = 'premium', R: Tier = 'professional', M: Tier = 'modern';

export const W6E_LOGO: Entry[] = [
  /* ---------- premium: ring crest ---------- */
  lg('ring-hotel', 'e6LogoRing', 'champagne', 'cinzel', 'Champagne Ring Crest Hotel Logo', ['travel', 'elegant'], P, ['hotel logo', 'boutique hotel', 'hospitality', 'monogram crest'], 'Halcyon House', 'Boutique hotel', { note: 'EST. 2011' }),
  lg('ring-winery', 'e6LogoRing', 'oxblood', 'corm', 'Oxblood Ring Crest Winery Logo', ['food', 'elegant'], P, ['winery logo', 'vineyard', 'wine estate', 'wine label'], 'Marrow Vale Estate', 'Wine growers', { note: 'SINCE 1978', lab: { mark: 'bloom' } }),
  lg('ring-law', 'e6LogoRing', 'navy', 'cinzel', 'Navy Ring Crest Law Chambers Logo', ['business', 'finance'], P, ['law firm logo', 'barrister', 'legal chambers', 'attorney'], 'Ashcombe Lyle', 'Legal chambers', { note: 'FOUNDED 1994' }),
  lg('ring-jewel', 'e6LogoRing', 'noir', 'bodoni', 'Noir Ring Crest Jeweller Logo', ['fashion', 'elegant'], P, ['jewelry logo', 'jeweller', 'fine jewellery', 'gold'], 'Orla Vance', 'Fine jewellery', { lab: { mark: 'diamonds', mc: 'acc' }, note: 'ATELIER' }),
  lg('ring-golf', 'e6LogoRing', 'forest', 'prata', 'Forest Ring Crest Golf Club Logo', ['fitness', 'elegant'], P, ['golf club logo', 'country club', 'members club', 'sports club'], 'Wrenfield Links', 'Golf & country club', { note: 'EST. 1962', lab: { mark: 'peaks', mc: 'acc' } }),
  lg('ring-tea', 'e6LogoRing', 'porcelain', 'corm', 'Porcelain Ring Crest Tea House Logo', ['food', 'elegant'], P, ['tea house logo', 'tea room', 'tea merchant', 'afternoon tea'], 'Lark & Leaf', 'Tea merchants', { note: 'FINE BLENDS', lab: { mark: 'sprout' } }),
  lg('ring-academy', 'e6LogoRing', 'wine', 'cinzel', 'Wine Ring Crest Music Academy Logo', ['music', 'education'], P, ['music school logo', 'conservatory', 'academy crest', 'music academy'], 'Corvell Academy', 'Music & arts', { note: 'EST. 1921', lab: { mark: 'note', mc: 'acc' } }),
  /* ---------- premium: arch window ---------- */
  lg('arch-interior', 'e6LogoArch', 'linen', 'corm', 'Linen Arch Interior Design Logo', ['lifestyle', 'elegant'], P, ['interior design logo', 'interiors', 'home styling', 'decor studio'], 'Maison Ferrow', 'Interior design', { sub: 'Calm rooms, considered details', lab: { mark: 'arches' } }),
  lg('arch-florist', 'e6LogoArch', 'rose', 'prata', 'Rose Arch Florist Logo', ['nature', 'elegant'], P, ['florist logo', 'flower shop', 'floral design', 'bouquets'], 'Petal & Plume', 'Floral studio', { lab: { mark: 'bloom' } }),
  lg('arch-bakery', 'e6LogoArch', 'cream', 'yeseva', 'Cream Arch Artisan Bakery Logo', ['food', 'retro'], P, ['bakery logo', 'artisan bread', 'patisserie', 'baker'], 'Hearthstone Bakehouse', 'Slow sourdough', { lab: { mark: 'wheat' } }),
  lg('arch-spa', 'e6LogoArch', 'sage', 'corm', 'Sage Arch Day Spa Logo', ['health', 'beauty'], P, ['spa logo', 'day spa', 'wellness retreat', 'massage'], 'Stillwater Rooms', 'Day spa & bathhouse', { lab: { mark: 'petals' } }),
  lg('arch-chapel', 'e6LogoArch', 'ivory', 'cinzel', 'Ivory Arch Wedding Venue Logo', ['celebration', 'elegant'], P, ['wedding venue logo', 'event venue', 'chapel', 'barn venue'], 'Old Mill Chapel', 'Weddings & gatherings', { lab: { mark: 'heart' } }),
  lg('arch-gallery', 'e6LogoArch', 'stone', 'spectral', 'Stone Arch Art Gallery Logo', ['lifestyle', 'minimal'], P, ['art gallery logo', 'museum', 'exhibition space', 'curator'], 'Fennick Gallery', 'Contemporary art', { lab: { mark: 'frame', mc: 'ink' } }),
  lg('arch-candle', 'e6LogoArch', 'mocha', 'dm', 'Mocha Arch Candle Maker Logo', ['lifestyle', 'elegant'], P, ['candle logo', 'candle maker', 'home fragrance', 'soy candles'], 'Wick & Hollow', 'Hand-poured candles', { lab: { mark: 'flame' } }),
  /* ---------- premium: foil monogram band ---------- */
  lg('foil-atelier', 'e6LogoFoil', 'noir', 'bodoni', 'Gold Foil Monogram Fashion Atelier Logo', ['fashion', 'elegant'], P, ['fashion logo', 'atelier', 'couture', 'gold foil'], 'Valois Atelier', 'Made-to-measure couture', { note: 'PARIS · NEW YORK' }),
  lg('foil-perfume', 'e6LogoFoil', 'plumgold', 'bodoni', 'Plum Foil Monogram Perfume House Logo', ['beauty', 'elegant'], P, ['perfume logo', 'fragrance house', 'parfum', 'gold foil'], 'Severine', 'Maison de parfum', { note: 'EST. 2016' }),
  lg('foil-realty', 'e6LogoFoil', 'navy', 'playfair', 'Navy Foil Monogram Luxury Realty Logo', ['real-estate', 'elegant'], P, ['luxury real estate logo', 'realtor', 'estate agent', 'property'], 'Kingsley Reed', 'Luxury residences', { note: 'PRIVATE OFFICE' }),
  lg('foil-salon', 'e6LogoFoil', 'champagne', 'dm', 'Emerald Foil Monogram Hair Salon Logo', ['beauty', 'elegant'], P, ['hair salon logo', 'salon', 'hairdresser', 'gold foil'], 'Delphine', 'Hair & colour salon', { note: 'BY APPOINTMENT' }),
  lg('foil-whisky', 'e6LogoFoil', 'copper', 'cinzel', 'Copper Foil Monogram Distillery Logo', ['food', 'elegant'], P, ['distillery logo', 'whisky', 'spirits', 'single malt'], 'Mortlake Distillers', 'Single malt', { note: 'CASK NO. 7' }),
  lg('foil-bridal', 'e6LogoFoil', 'ivory', 'bodoni', 'Ivory Foil Monogram Bridal Boutique Logo', ['fashion', 'celebration'], P, ['bridal logo', 'wedding dress shop', 'bridal boutique', 'gold'], 'Amara Lune', 'Bridal boutique', { note: 'EST. 2019' }),
  lg('foil-chocolate', 'e6LogoFoil', 'oxblood', 'yeseva', 'Oxblood Foil Monogram Chocolatier Logo', ['food', 'elegant'], P, ['chocolate logo', 'chocolatier', 'confectionery', 'sweets'], 'Bellamy Cocoa', 'Chocolatier', { note: 'HAND TEMPERED' }),
  /* ---------- premium: botanical wreath ---------- */
  lg('wreath-florist', 'e6LogoWreath', 'sage', 'corm', 'Sage Wreath Script Florist Logo', ['nature', 'elegant'], P, ['florist logo', 'wreath', 'botanical', 'flower studio'], 'Juniper Rose', 'Floral design studio', { note: 'EST. 2020' }),
  lg('wreath-skincare', 'e6LogoWreath', 'rose', 'prata', 'Rose Wreath Organic Skincare Logo', ['beauty', 'nature'], P, ['skincare logo', 'organic beauty', 'botanical skincare', 'natural cosmetics'], 'Elm & Honey', 'Botanical skincare', { lab: { mark: 'drop' } }),
  lg('wreath-wedding', 'e6LogoWreath', 'ivory', 'bodoni', 'Ivory Wreath Wedding Planner Logo', ['celebration', 'love'], P, ['wedding planner logo', 'event planner', 'wreath', 'romantic'], 'Clara & Co', 'Wedding planning', { note: 'EST. 2017' }),
  lg('wreath-tea', 'e6LogoWreath', 'matcha', 'spectral', 'Matcha Wreath Herbal Tea Logo', ['food', 'health'], P, ['herbal tea logo', 'tea brand', 'apothecary', 'wellness tea'], 'Greenleaf Apothecary', 'Herbal infusions', { note: 'SMALL BATCH' }),
  lg('wreath-olive', 'e6LogoWreath', 'olive', 'corm', 'Olive Wreath Olive Oil Estate Logo', ['food', 'nature'], P, ['olive oil logo', 'farm estate', 'mediterranean', 'olive grove'], 'Casa Olmo', 'Olive oil estate', { note: 'COLD PRESSED' }),
  lg('wreath-yoga', 'e6LogoWreath', 'linen', 'yeseva', 'Linen Wreath Yoga Studio Logo', ['fitness', 'health'], P, ['yoga logo', 'yoga studio', 'pilates', 'meditation'], 'Soft Ground', 'Yoga & breathwork', { lab: { mark: 'sprout' } }),
  lg('wreath-garden', 'e6LogoWreath', 'forest', 'dm', 'Forest Wreath Garden Centre Logo', ['nature', 'lifestyle'], P, ['garden centre logo', 'nursery', 'plant shop', 'landscaping'], 'Hollin Gardens', 'Plants & nursery', { note: 'SINCE 1988' }),
  /* ---------- premium: signature ---------- */
  lg('sig-photo', 'e6LogoSignature', 'white', 'corm', 'Signature Script Photographer Logo', ['lifestyle', 'minimal'], P, ['photographer logo', 'photography', 'signature logo', 'wedding photographer'], 'Elena Marsh', 'Photography', { lab: { mark: 'lens', mc: 'mono' }, sub: 'Weddings · portraits · editorial' }),
  lg('sig-makeup', 'e6LogoSignature', 'rose', 'bodoni', 'Rose Signature Makeup Artist Logo', ['beauty', 'elegant'], P, ['makeup artist logo', 'mua', 'beauty artist', 'signature'], 'Noor Valen', 'Makeup artist', { lab: { mark: 'spark' } }),
  lg('sig-chef', 'e6LogoSignature', 'noir', 'prata', 'Noir Signature Private Chef Logo', ['food', 'elegant'], P, ['private chef logo', 'chef', 'catering', 'dining'], 'Marco Ilves', 'Private chef', { sub: 'Tasting menus at home' }),
  lg('sig-designer', 'e6LogoSignature', 'porcelain', 'dm', 'Porcelain Signature Interior Designer Logo', ['lifestyle', 'elegant'], P, ['interior designer logo', 'designer signature', 'personal brand'], 'Sophie Ardent', 'Interior designer', { lab: { mark: 'arches' } }),
  lg('sig-author', 'e6LogoSignature', 'cream', 'spectral', 'Cream Signature Author Logo', ['education', 'minimal'], P, ['author logo', 'writer', 'personal brand', 'books'], 'Thea Calloway', 'Author & editor', { lab: { mark: 'feather' } }),
  lg('sig-stylist', 'e6LogoSignature', 'lilac', 'corm', 'Lilac Signature Stylist Logo', ['fashion', 'beauty'], P, ['stylist logo', 'personal stylist', 'wardrobe', 'fashion consultant'], 'Ines Morrow', 'Personal stylist', { lab: { mark: 'needle' } }),
  lg('sig-coach', 'e6LogoSignature', 'sand', 'yeseva', 'Sand Signature Life Coach Logo', ['motivation', 'lifestyle'], P, ['life coach logo', 'coach', 'mentor', 'personal brand'], 'Ruth Abernathy', 'Life & career coach', { lab: { mark: 'sunrow' } }),
  /* ---------- premium: oval label ---------- */
  lg('oval-gin', 'e6LogoOval', 'teal', 'playfair', 'Teal Oval Label Gin Distillery Logo', ['food', 'retro'], P, ['gin logo', 'distillery', 'oval label', 'spirits'], 'Fathom Gin', 'Coastal distillery', { note: 'EST. 2018', sub: 'Distilled with sea botanicals' }),
  lg('oval-barber', 'e6LogoOval', 'inkwell', 'ultra', 'Oval Label Classic Barbershop Logo', ['fashion', 'retro'], P, ['barber logo', 'barbershop', 'grooming', 'oval badge'], 'Gentry & Sons', 'Barbers', { note: 'SINCE 1952' }),
  lg('oval-soap', 'e6LogoOval', 'apricot', 'yeseva', 'Apricot Oval Label Soap Maker Logo', ['beauty', 'retro'], P, ['soap logo', 'handmade soap', 'bath products', 'apothecary'], 'Saltbloom Soap Co', 'Handmade soap', { note: 'COLD PROCESS', lab: { solid: '1' } }),
  lg('oval-deli', 'e6LogoOval', 'cream', 'abril', 'Cream Oval Label Deli Logo', ['food', 'retro'], P, ['deli logo', 'delicatessen', 'sandwich shop', 'oval label'], 'Fenwick Deli', 'Fine provisions', { note: 'EST. 1964' }),
  lg('oval-perfumery', 'e6LogoOval', 'plumgold', 'bodoni', 'Plum Oval Label Perfumery Logo', ['beauty', 'elegant'], P, ['perfumery logo', 'scent', 'fragrance', 'luxury label'], 'Iris Noctem', 'Perfumery', { note: 'EAU DE PARFUM', lab: { solid: '1' } }),
  lg('oval-coffee', 'e6LogoOval', 'mocha', 'dm', 'Mocha Oval Label Coffee Roaster Logo', ['food', 'retro'], P, ['coffee roaster logo', 'coffee', 'cafe', 'oval label'], 'Ridgeway Roasters', 'Coffee roasters', { note: 'SINCE 2009' }),
  lg('oval-boat', 'e6LogoOval', 'inkwell', 'cinzel', 'Ink Blue Oval Label Yacht Club Logo', ['travel', 'elegant'], P, ['yacht club logo', 'sailing', 'marina', 'nautical'], 'Saltwick Yacht Club', 'Sailing since 1931', { note: 'MEMBERS' }),
  /* ---------- premium: deco fan ---------- */
  lg('deco-cinema', 'e6LogoDeco', 'noir', 'poiret', 'Art Deco Fan Cinema Logo', ['music', 'retro'], P, ['cinema logo', 'art deco', 'picture house', 'theatre'], 'The Regent', 'Picture palace', { note: 'EST. 1929' }),
  lg('deco-hotel', 'e6LogoDeco', 'navy', 'josefin', 'Navy Art Deco Grand Hotel Logo', ['travel', 'elegant'], P, ['hotel logo', 'art deco', 'grand hotel', 'hospitality'], 'Marlowe Grand', 'Hotel & ballroom', { note: 'SINCE 1934' }),
  lg('deco-bar', 'e6LogoDeco', 'champagne', 'poiret', 'Emerald Deco Cocktail Lounge Logo', ['food', 'music'], P, ['cocktail bar logo', 'speakeasy', 'lounge', 'art deco'], 'Gilt Room', 'Cocktail lounge', { note: 'PROHIBITION STYLE' }),
  lg('deco-salon', 'e6LogoDeco', 'oxblood', 'josefin', 'Oxblood Deco Beauty Salon Logo', ['beauty', 'retro'], P, ['beauty salon logo', 'art deco', 'nail salon', 'glamour'], 'Starlet Salon', 'Hair · nails · brows', { note: 'EST. 2021' }),
  lg('deco-jazz', 'e6LogoDeco', 'plumgold', 'poiret', 'Plum Deco Jazz Club Logo', ['music', 'retro'], P, ['jazz club logo', 'live music', 'art deco', 'nightclub'], 'Velour Jazz Hall', 'Live jazz nightly', { note: 'SINCE 1948' }),
  lg('deco-solar', 'e6LogoDeco', 'butter', 'josefin', 'Butter Deco Sunrise Solar Logo', ['nature', 'technology'], P, ['solar logo', 'solar energy', 'renewables', 'sunrise'], 'Daybreak Solar', 'Clean energy installers', { note: 'CERTIFIED' }),
  /* ---------- premium: emboss seal ---------- */
  lg('emboss-notary', 'e6LogoEmboss', 'porcelain', 'cinzel', 'Embossed Seal Notary Logo', ['business', 'finance'], P, ['notary logo', 'legal seal', 'embossed', 'stamp'], 'Pemberton Notaries', 'Notary public', { lab: { mark: 'scales' }, sub: 'Certified documents since 1990' }),
  lg('emboss-bank', 'e6LogoEmboss', 'steel', 'domine', 'Steel Embossed Private Bank Logo', ['finance', 'elegant'], P, ['private bank logo', 'wealth management', 'embossed', 'finance'], 'Harrowgate Private', 'Wealth management', { lab: { mark: 'column' } }),
  lg('emboss-paper', 'e6LogoEmboss', 'linen', 'corm', 'Linen Embossed Stationery Logo', ['business', 'elegant'], P, ['stationery logo', 'paper goods', 'letterpress', 'embossed'], 'Quill & Deckle', 'Letterpress studio', { lab: { mark: 'feather' } }),
  lg('emboss-estate', 'e6LogoEmboss', 'forest', 'playfair', 'Forest Embossed Country Estate Logo', ['travel', 'elegant'], P, ['estate logo', 'country house', 'manor', 'embossed'], 'Ravensmere Estate', 'Country house hotel', { lab: { mark: 'tree' } }),
  lg('emboss-watch', 'e6LogoEmboss', 'graphite', 'bodoni', 'Graphite Embossed Watchmaker Logo', ['fashion', 'elegant'], P, ['watch logo', 'watchmaker', 'horology', 'luxury'], 'Aldric & Voss', 'Watchmakers', { lab: { mark: 'gear' } }),
  lg('emboss-clinic', 'e6LogoEmboss', 'ice', 'spectral', 'Ice Blue Embossed Aesthetic Clinic Logo', ['health', 'beauty'], P, ['aesthetic clinic logo', 'dermatology', 'medical spa', 'embossed'], 'Clarity Skin Clinic', 'Aesthetic medicine', { lab: { mark: 'drop' } }),
  /* ---------- premium: interlocked monogram ---------- */
  lg('lock-wedding', 'e6LogoInterlock', 'ivory', 'bodoni', 'Interlocked Monogram Wedding Logo', ['love', 'celebration'], P, ['wedding monogram', 'couple monogram', 'initials logo', 'wedding logo'], 'Adele & Rowan', 'Married 14 June 2027'),
  lg('lock-fashion', 'e6LogoInterlock', 'noir', 'dm', 'Noir Interlocked Monogram Fashion Label Logo', ['fashion', 'elegant'], P, ['fashion monogram', 'clothing label', 'initials logo', 'designer'], 'Margaux Delacroix', 'Ready-to-wear'),
  lg('lock-law', 'e6LogoInterlock', 'navy', 'playfair', 'Navy Interlocked Monogram Law Firm Logo', ['business', 'finance'], P, ['law firm monogram', 'partners', 'initials logo', 'legal'], 'Brennan Whitlock', 'Partners at law'),
  lg('lock-design', 'e6LogoInterlock', 'sand', 'prata', 'Sand Interlocked Monogram Design Studio Logo', ['business', 'minimal'], P, ['design studio monogram', 'initials logo', 'creative studio'], 'Hollis Kade', 'Design studio'),
  lg('lock-hotel', 'e6LogoInterlock', 'wine', 'corm', 'Wine Interlocked Monogram Inn Logo', ['travel', 'elegant'], P, ['inn monogram', 'hotel initials', 'hospitality', 'guest house'], 'Larkspur Manor', 'Country inn'),
  lg('lock-jewel', 'e6LogoInterlock', 'champagne', 'bodoni', 'Gold Interlocked Monogram Jewellery Logo', ['fashion', 'elegant'], P, ['jewellery monogram', 'initials logo', 'goldsmith'], 'Sabine Orrell', 'Goldsmith'),
  lg('lock-studio', 'e6LogoInterlock', 'rose', 'yeseva', 'Rose Interlocked Monogram Photo Studio Logo', ['lifestyle', 'love'], P, ['photo studio monogram', 'photographer initials', 'boudoir'], 'Mila Everett', 'Portrait studio'),

  /* ---------- professional: horizontal lockup ---------- */
  lg('h-consult', 'e6LogoLockupH', 'corp', 'jakarta', 'Blue Fold Mark Consulting Logo', ['business'], R, ['consulting logo', 'advisory', 'strategy firm', 'horizontal logo'], 'Lattice Partners', 'Strategy consulting', { lab: { mark: 'fold' } }),
  lg('h-dental', 'e6LogoLockupH', 'lagoon', 'manrope', 'Lagoon Tooth Mark Dental Clinic Logo', ['health'], R, ['dental logo', 'dentist', 'dental clinic', 'orthodontist'], 'Brightwell Dental', 'Family dentistry', { lab: { mark: 'tooth' } }),
  lg('h-logistics', 'e6LogoLockupH', 'graphite', 'sora', 'Graphite Chevron Logistics Logo', ['business', 'ecommerce'], R, ['logistics logo', 'freight', 'shipping company', 'courier'], 'Forwardline', 'Freight & logistics', { lab: { mark: 'chevrons' } }),
  lg('h-security', 'e6LogoLockupH', 'inkwell', 'grotesk', 'Ink Blue Padlock Cyber Security Logo', ['technology'], R, ['cyber security logo', 'it security', 'data protection', 'padlock'], 'Ironbark Secure', 'Cyber security', { lab: { mark: 'lock' } }),
  lg('h-accounting', 'e6LogoLockupH', 'mint', 'inter', 'Mint Rising Bars Accounting Logo', ['finance', 'business'], R, ['accounting logo', 'bookkeeping', 'accountant', 'tax advisor'], 'Tallyfield', 'Accounting & tax', { lab: { mark: 'bars' } }),
  lg('h-vet', 'e6LogoLockupH', 'peach', 'outfit', 'Peach Paw Mark Veterinary Logo', ['health', 'kids'], R, ['vet logo', 'veterinary clinic', 'pet care', 'animal hospital'], 'Kindpaw Vets', 'Veterinary clinic', { lab: { mark: 'paw' } }),
  lg('h-energy', 'e6LogoLockupH', 'cobalt', 'redhat', 'Cobalt Bolt Ring Energy Logo', ['technology', 'nature'], R, ['energy logo', 'electric company', 'ev charging', 'power'], 'Voltway', 'EV charging network', { lab: { mark: 'bolt' } }),
  lg('h-software', 'e6LogoLockupH', 'white', 'grotesk', 'Code Bracket Software Studio Logo', ['technology'], R, ['software logo', 'dev studio', 'app developer', 'coding'], 'Braceworks', 'Software studio', { lab: { mark: 'code' } }),
  /* ---------- professional: stacked lockup ---------- */
  lg('v-realty', 'e6LogoLockupV', 'ivory', 'jakarta', 'Ivory House Mark Real Estate Logo', ['real-estate'], R, ['real estate logo', 'realtor', 'estate agent', 'homes'], 'Homeward Realty', 'Homes for sale & rent', { lab: { mark: 'house' } }),
  lg('v-school', 'e6LogoLockupV', 'sky', 'outfit', 'Sky Mortarboard Academy Logo', ['education'], R, ['school logo', 'academy', 'tutoring', 'education center'], 'Brightpath Academy', 'Learning centre', { lab: { mark: 'mortar' } }),
  lg('v-biotech', 'e6LogoLockupV', 'white', 'sora', 'Molecule Mark Biotech Logo', ['science', 'technology'], R, ['biotech logo', 'laboratory', 'life sciences', 'research'], 'Corvane Bio', 'Life sciences', { lab: { mark: 'molecule' } }),
  lg('v-clinic', 'e6LogoLockupV', 'lagoon', 'manrope', 'Lagoon Soft Cross Medical Clinic Logo', ['health'], R, ['medical clinic logo', 'gp practice', 'health centre', 'doctor'], 'Harbourside Health', 'Medical practice', { lab: { mark: 'medic' } }),
  lg('v-bookshop', 'e6LogoLockupV', 'cream', 'libre', 'Cream Open Book Bookshop Logo', ['education', 'retro'], R, ['bookshop logo', 'bookstore', 'library', 'publisher'], 'Dogear Books', 'Independent bookshop', { lab: { mark: 'book' } }),
  lg('v-plumbing', 'e6LogoLockupV', 'steel', 'urban', 'Steel Water Drop Plumbing Logo', ['business'], R, ['plumbing logo', 'plumber', 'heating', 'home services'], 'Clearflow Plumbing', 'Plumbing & heating', { lab: { mark: 'drop' } }),
  lg('v-travel', 'e6LogoLockupV', 'sand', 'jakarta', 'Sand Globe Travel Agency Logo', ['travel'], R, ['travel agency logo', 'tour operator', 'holidays', 'globe'], 'Farther Travel', 'Tailor-made journeys', { lab: { mark: 'globe' } }),
  /* ---------- professional: tab lockup ---------- */
  lg('tab-architect', 'e6LogoTab', 'white', 'inter', 'Tab Lockup Architecture Firm Logo', ['business', 'minimal'], R, ['architecture logo', 'architect', 'building design', 'boxed logo'], 'Plumbline Architects', 'Architecture & planning', { lab: { mark: 'quarters' }, note: 'RIBA CHARTERED' }),
  lg('tab-builder', 'e6LogoTab', 'butter', 'sora', 'Butter Stairs Mark Builders Logo', ['business', 'real-estate'], R, ['construction logo', 'builders', 'contractor', 'renovation'], 'Stepwell Builders', 'Construction & renovation', { lab: { mark: 'stairs' } }),
  lg('tab-legal', 'e6LogoTab', 'porcelain', 'domine', 'Porcelain Keystone Law Practice Logo', ['business', 'finance'], R, ['law practice logo', 'solicitors', 'legal services', 'keystone'], 'Keystone Legal', 'Solicitors', { lab: { mark: 'keystone' } }),
  lg('tab-print', 'e6LogoTab', 'swiss', 'grotesk', 'Swiss Tab Print Studio Logo', ['business', 'bold'], R, ['print studio logo', 'printing', 'design and print', 'boxed logo'], 'Press Forty', 'Print & finishing', { lab: { mark: 'frame', round: '1' } }),
  lg('tab-garage', 'e6LogoTab', 'graphite', 'titillium', 'Graphite Gear Auto Service Logo', ['business'], R, ['auto repair logo', 'garage', 'mechanic', 'car service'], 'Torquehouse', 'Auto service & repair', { lab: { mark: 'gear' } }),
  lg('tab-insure', 'e6LogoTab', 'sky', 'jakarta', 'Sky Feather Insurance Broker Logo', ['finance', 'business'], R, ['insurance logo', 'insurance broker', 'cover', 'protection'], 'Lightfeather Cover', 'Insurance brokers', { lab: { mark: 'feather', round: '1' } }),
  /* ---------- professional: pixel monogram ---------- */
  lg('px-tech', 'e6LogoPixel', 'inkwell', 'mono', 'Pixel Monogram Tech Startup Logo', ['technology'], R, ['tech logo', 'startup', 'pixel logo', 'monogram'], 'Kilnbyte', 'Cloud tools for teams'),
  lg('px-data', 'e6LogoPixel', 'white', 'grotesk', 'Pixel Monogram Data Studio Logo', ['technology', 'business'], R, ['data logo', 'analytics', 'pixel monogram', 'dashboard'], 'Datafold', 'Analytics studio', { lab: { sq: '1' } }),
  lg('px-arcade', 'e6LogoPixel', 'electric', 'mono', 'Electric Pixel Monogram Creative Agency Logo', ['marketing', 'bold'], R, ['creative agency logo', 'digital agency', 'pixel art', 'monogram'], 'Rasterline', 'Digital agency'),
  lg('px-print', 'e6LogoPixel', 'swiss', 'grotesk', 'Swiss Pixel Monogram Typeface Foundry Logo', ['business', 'minimal'], R, ['type foundry logo', 'font studio', 'pixel monogram'], 'Glyphmill', 'Type foundry', { lab: { sq: '1' } }),
  lg('px-edu', 'e6LogoPixel', 'mint', 'outfit', 'Mint Pixel Monogram Coding School Logo', ['education', 'technology'], R, ['coding school logo', 'bootcamp', 'kids coding', 'pixel'], 'Bitwise Academy', 'Coding school'),
  lg('px-fin', 'e6LogoPixel', 'navy', 'grotesk', 'Navy Pixel Monogram Fintech Logo', ['finance', 'technology'], R, ['fintech logo', 'payments', 'banking app', 'pixel monogram'], 'Quill Pay', 'Payments platform', { lab: { sq: '1' } }),
  /* ---------- professional: cut letter ---------- */
  lg('cut-agency', 'e6LogoCut', 'tangerine', 'archivo', 'Tangerine Cut Letter Ad Agency Logo', ['marketing', 'bold'], R, ['ad agency logo', 'marketing agency', 'lettermark', 'initial logo'], 'Fieldhouse Creative', 'Advertising agency'),
  lg('cut-fit', 'e6LogoCut', 'acid', 'urban', 'Acid Cut Letter Fitness Studio Logo', ['fitness', 'bold'], R, ['fitness logo', 'gym', 'personal training', 'lettermark'], 'Kinetic Lab', 'Strength & conditioning'),
  lg('cut-build', 'e6LogoCut', 'steel', 'inter', 'Steel Cut Letter Engineering Logo', ['business', 'science'], R, ['engineering logo', 'structural engineers', 'lettermark', 'initial'], 'Meridian Structures', 'Structural engineering', { lab: { round: '1' } }),
  lg('cut-media', 'e6LogoCut', 'berry', 'sora', 'Berry Cut Letter Media Company Logo', ['news', 'marketing'], R, ['media company logo', 'production', 'lettermark', 'initial logo'], 'Vantage Media', 'Film & content'),
  lg('cut-legal', 'e6LogoCut', 'navy', 'libre', 'Navy Cut Letter Legal Tech Logo', ['business', 'technology'], R, ['legal tech logo', 'contracts', 'lettermark', 'initial'], 'Clausewise', 'Contract software'),
  lg('cut-furniture', 'e6LogoCut', 'clay', 'redhat', 'Clay Cut Letter Furniture Brand Logo', ['lifestyle', 'business'], R, ['furniture logo', 'homeware', 'lettermark', 'initial logo'], 'Norrow Furniture', 'Solid wood furniture', { lab: { round: '1' } }),
  /* ---------- professional: plaque ---------- */
  lg('plq-hardware', 'e6LogoPlaque', 'cream', 'bebas', 'Cream Plaque Hardware Store Logo', ['business', 'retro'], R, ['hardware store logo', 'tools', 'diy shop', 'plaque'], 'Holloway Hardware', 'Tools · timber · paint', { lab: { mark: 'key' } }),
  lg('plq-brewery', 'e6LogoPlaque', 'forest', 'bebas', 'Forest Plaque Brewery Logo', ['food', 'retro'], R, ['brewery logo', 'craft beer', 'taproom', 'plaque'], 'Copperhill Brewing', 'Craft brewery', { lab: { mark: 'wheat' } }),
  lg('plq-movers', 'e6LogoPlaque', 'cobalt', 'staat', 'Cobalt Plaque Removals Company Logo', ['business'], R, ['moving company logo', 'removals', 'movers', 'storage'], 'Sure Haul Movers', 'Removals & storage', { lab: { mark: 'chevrons' } }),
  lg('plq-farm', 'e6LogoPlaque', 'linen', 'domine', 'Linen Plaque Family Farm Logo', ['nature', 'food'], R, ['farm logo', 'farm shop', 'produce', 'agriculture'], 'Brookmead Farm', 'Family farm shop', { lab: { mark: 'sprout' } }),
  lg('plq-marine', 'e6LogoPlaque', 'navy', 'bebas', 'Navy Plaque Marine Supply Logo', ['travel', 'business'], R, ['marine logo', 'boat supply', 'harbour', 'anchor'], 'Harbourline Marine', 'Boat supply & repair', { lab: { mark: 'anchor' } }),
  lg('plq-bbq', 'e6LogoPlaque', 'ember', 'staat', 'Ember Plaque Smokehouse Logo', ['food', 'bold'], R, ['bbq logo', 'smokehouse', 'grill', 'barbecue'], 'Low Ember Smokehouse', 'Texas-style barbecue', { lab: { mark: 'flame' } }),
  /* ---------- professional: two-weight wordmark ---------- */
  lg('tw-saas', 'e6LogoTwoWeight', 'corp', 'jakarta', 'Two-Weight Wordmark SaaS Logo', ['technology', 'business'], R, ['saas logo', 'software', 'wordmark', 'startup'], 'Ledger Loop', 'Finance ops software', { lab: { mark: 'notch' } }),
  lg('tw-health', 'e6LogoTwoWeight', 'mint', 'manrope', 'Mint Two-Weight Health App Logo', ['health', 'technology'], R, ['health app logo', 'telehealth', 'wordmark'], 'Well Signal', 'Telehealth app', { lab: { mark: 'heart' } }),
  lg('tw-studio', 'e6LogoTwoWeight', 'white', 'inter', 'Two-Weight Wordmark Design Studio Logo', ['business', 'minimal'], R, ['design studio logo', 'wordmark', 'branding agency'], 'North Common', 'Brand & digital'),
  lg('tw-realty', 'e6LogoTwoWeight', 'sand', 'sora', 'Sand Two-Weight Property Management Logo', ['real-estate', 'business'], R, ['property management logo', 'lettings', 'wordmark'], 'Keyline Lettings', 'Property management', { lab: { mark: 'key' } }),
  lg('tw-travel', 'e6LogoTwoWeight', 'lagoon', 'outfit', 'Lagoon Two-Weight Travel App Logo', ['travel', 'technology'], R, ['travel app logo', 'booking', 'wordmark'], 'Roam Ready', 'Trip planner', { lab: { mark: 'pin' } }),
  lg('tw-coffee', 'e6LogoTwoWeight', 'mocha', 'urban', 'Mocha Two-Weight Coffee Bar Logo', ['food'], R, ['coffee bar logo', 'espresso', 'cafe wordmark'], 'Daily Grind Bar', 'Espresso & brunch', { lab: { mark: 'cup', w1: 'Daily', w2: 'Grind Bar' } }),
  /* ---------- professional: orbit disc ---------- */
  lg('orb-space', 'e6LogoOrbitDisc', 'inkwell', 'sora', 'Ink Blue Orbit Disc Aerospace Logo', ['science', 'technology'], R, ['aerospace logo', 'satellite', 'space tech', 'orbit'], 'Polaris Arc', 'Satellite systems', { lab: { mark: 'orbit' } }),
  lg('orb-ngo', 'e6LogoOrbitDisc', 'peach', 'outfit', 'Peach Orbit Disc Charity Logo', ['nonprofit'], R, ['charity logo', 'nonprofit', 'foundation', 'heart'], 'Open Hands Trust', 'Community foundation', { lab: { mark: 'heart' } }),
  lg('orb-eco', 'e6LogoOrbitDisc', 'matcha', 'jakarta', 'Matcha Orbit Disc Eco Brand Logo', ['nature'], R, ['eco logo', 'sustainability', 'green brand', 'leaf'], 'Fernway', 'Sustainable home goods', { lab: { mark: 'sprout' } }),
  lg('orb-music', 'e6LogoOrbitDisc', 'electric', 'lexend', 'Electric Orbit Disc Record Label Logo', ['music'], R, ['record label logo', 'music label', 'studio', 'note'], 'Halfnote Records', 'Independent label', { lab: { mark: 'note' } }),
  lg('orb-pharm', 'e6LogoOrbitDisc', 'ice', 'manrope', 'Ice Orbit Disc Pharmacy Logo', ['health'], R, ['pharmacy logo', 'chemist', 'drugstore', 'cross'], 'Corner Care Pharmacy', 'Community pharmacy', { lab: { mark: 'medic' } }),
  lg('orb-surf', 'e6LogoOrbitDisc', 'teal', 'urban', 'Teal Orbit Disc Surf School Logo', ['fitness', 'travel'], R, ['surf school logo', 'surfing', 'water sports', 'waves'], 'Longswell Surf', 'Surf school', { lab: { mark: 'waves' } }),
  lg('orb-gym', 'e6LogoOrbitDisc', 'graphite', 'syncope', 'Graphite Orbit Disc Gym Logo', ['fitness'], R, ['gym logo', 'fitness club', 'weights', 'dumbbell'], 'Forge Fitness', 'Strength club', { lab: { mark: 'dumbbell' } }),

  /* ---------- modern: gradient orb ---------- */
  lg('orbg-ai', 'e6LogoOrb', 'neon', 'sora', 'Neon Gradient Orb AI Startup Logo', ['technology'], M, ['ai logo', 'artificial intelligence', 'gradient logo', 'startup'], 'Lumora', 'Applied AI'),
  lg('orbg-wellness', 'e6LogoOrb', 'lilac', 'outfit', 'Lilac Gradient Orb Wellness App Logo', ['health', 'lifestyle'], M, ['wellness app logo', 'meditation app', 'gradient orb'], 'Halo Rest', 'Sleep & meditation'),
  lg('orbg-fin', 'e6LogoOrb', 'chrome', 'jakarta', 'Chrome Gradient Orb Fintech Logo', ['finance', 'technology'], M, ['fintech logo', 'payments app', 'gradient logo'], 'Glowpay', 'Money made simple'),
  lg('orbg-beauty', 'e6LogoOrb', 'sorbet', 'urban', 'Sorbet Gradient Orb Beauty Brand Logo', ['beauty'], M, ['beauty brand logo', 'skincare', 'gradient orb', 'cosmetics'], 'Dewdrop Lab', 'Glow skincare'),
  lg('orbg-music', 'e6LogoOrb', 'electric', 'lexend', 'Electric Gradient Orb Music App Logo', ['music', 'technology'], M, ['music app logo', 'streaming', 'gradient orb', 'audio'], 'Sonar Bloom', 'Audio studio app'),
  /* ---------- modern: brutalist block ---------- */
  lg('brut-agency', 'e6LogoBrutal', 'white', 'archivo', 'Brutalist Block Creative Agency Logo', ['marketing', 'bold'], M, ['brutalist logo', 'creative agency', 'bold wordmark'], 'Loud Office', 'Brand studio'),
  lg('brut-zine', 'e6LogoBrutal', 'butter', 'archivo', 'Butter Brutalist Block Zine Logo', ['news', 'bold'], M, ['zine logo', 'magazine', 'publication', 'brutalist'], 'Raw Margin', 'Independent zine'),
  lg('brut-skate', 'e6LogoBrutal', 'acid', 'cond', 'Acid Brutalist Block Skate Shop Logo', ['fashion', 'bold'], M, ['skate shop logo', 'streetwear', 'brutalist'], 'Grind Supply', 'Skate & street'),
  lg('brut-gallery', 'e6LogoBrutal', 'stone', 'mono', 'Stone Brutalist Block Art Space Logo', ['lifestyle', 'bold'], M, ['art space logo', 'gallery', 'brutalist', 'concrete'], 'Concrete Room', 'Art space'),
  /* ---------- modern: chrome sparkle ---------- */
  lg('chr-nails', 'e6LogoChrome', 'chrome', 'outfit', 'Chrome Sparkle Nail Studio Logo', ['beauty', 'bold'], M, ['nail salon logo', 'y2k logo', 'chrome', 'sparkle'], 'Glossbar', 'Nail studio'),
  lg('chr-dj', 'e6LogoChrome', 'neon', 'lexend', 'Neon Chrome Sparkle DJ Logo', ['music', 'bold'], M, ['dj logo', 'club night', 'y2k', 'chrome sparkle'], 'Starfield Sound', 'DJ & events'),
  lg('chr-boutique', 'e6LogoChrome', 'lilac', 'urban', 'Lilac Chrome Sparkle Boutique Logo', ['fashion', 'bold'], M, ['boutique logo', 'y2k fashion', 'chrome', 'sparkle'], 'Pixie Club', 'Vintage & y2k'),
  lg('chr-candy', 'e6LogoChrome', 'sorbet', 'righteous', 'Sorbet Chrome Sparkle Sweet Shop Logo', ['food', 'kids'], M, ['sweet shop logo', 'candy store', 'y2k', 'sparkle'], 'Sugarstar', 'Pick & mix sweets'),
  /* ---------- modern: stacked words ---------- */
  lg('stk-studio', 'e6LogoStackWords', 'white', 'inter', 'Stacked Words Design Studio Logo', ['business', 'bold'], M, ['typographic logo', 'design studio', 'stacked wordmark'], 'Good Form Studio', 'Design & art direction', { lab: { split: 'Good|Form|Studio' } }),
  lg('stk-run', 'e6LogoStackWords', 'tangerine', 'archivo', 'Tangerine Stacked Words Run Club Logo', ['fitness', 'bold'], M, ['run club logo', 'running', 'stacked type'], 'East End Run Club', 'Tuesdays 7 am', { lab: { split: 'East End|Run|Club' } }),
  lg('stk-food', 'e6LogoStackWords', 'butter', 'cond', 'Butter Stacked Words Street Food Logo', ['food', 'bold'], M, ['street food logo', 'food truck', 'stacked wordmark'], 'Big Bowl Noodle Bar', 'Hand-pulled noodles', { lab: { split: 'Big Bowl|Noodle|Bar' } }),
  lg('stk-mag', 'e6LogoStackWords', 'swiss', 'libre', 'Swiss Stacked Words Magazine Logo', ['news', 'minimal'], M, ['magazine logo', 'publication', 'editorial', 'stacked type'], 'Field Notes Weekly', 'Ideas & culture', { lab: { split: 'Field|Notes|Weekly' } }),
  /* ---------- modern: overlap shapes ---------- */
  lg('ovl-kids', 'e6LogoOverlap', 'sky', 'comfortaa', 'Sky Overlap Shapes Kids Play Centre Logo', ['kids', 'education'], M, ['kids logo', 'play centre', 'nursery', 'shapes'], 'Shapeshop Play', 'Play & learn', { lab: { shape: 'tri' } }),
  lg('ovl-agency', 'e6LogoOverlap', 'white', 'jakarta', 'Overlap Shapes Digital Agency Logo', ['marketing', 'technology'], M, ['digital agency logo', 'overlap', 'geometric'], 'Blendform', 'Digital product agency'),
  lg('ovl-cafe', 'e6LogoOverlap', 'peach', 'outfit', 'Peach Overlap Shapes Cafe Logo', ['food'], M, ['cafe logo', 'coffee shop', 'overlap shapes'], 'Corner Circle Cafe', 'Coffee & cake', { lab: { shape: 'round' } }),
  lg('ovl-arch', 'e6LogoOverlap', 'stone', 'grotesk', 'Stone Overlap Shapes Architecture Logo', ['business', 'minimal'], M, ['architecture logo', 'geometric', 'overlap'], 'Solid Void', 'Architecture office'),
  /* ---------- modern: tilted sticker ---------- */
  lg('stkr-donut', 'e6LogoSticker', 'sorbet', 'shrik', 'Sorbet Tilted Sticker Donut Shop Logo', ['food', 'bold'], M, ['donut shop logo', 'bakery', 'sticker logo', 'playful'], 'Glazed & Co', 'Small batch donuts'),
  lg('stkr-pet', 'e6LogoSticker', 'butter', 'righteous', 'Butter Tilted Sticker Pet Shop Logo', ['kids', 'bold'], M, ['pet shop logo', 'pet treats', 'sticker', 'playful'], 'Waggle Bakery', 'Dog treats', { lab: { rot: '5' } }),
  lg('stkr-juice', 'e6LogoSticker', 'mint', 'shrik', 'Mint Tilted Sticker Juice Bar Logo', ['food', 'health'], M, ['juice bar logo', 'smoothies', 'sticker'], 'Squeeze Club', 'Cold-pressed juice'),
  lg('stkr-vintage', 'e6LogoSticker', 'apricot', 'righteous', 'Apricot Tilted Sticker Thrift Store Logo', ['fashion', 'retro'], M, ['thrift store logo', 'vintage clothing', 'sticker'], 'Second Spin', 'Vintage clothing', { lab: { rot: '-4' } }),
  /* ---------- modern: Swiss grid ---------- */
  lg('grd-arch', 'e6LogoGrid', 'white', 'grotesk', 'Swiss Grid Architecture Office Logo', ['business', 'minimal'], M, ['architecture logo', 'swiss style', 'grid logo'], 'Atlas Plan Office', 'Architecture & urbanism', { note: 'N 51.50° W 0.12°', lab: { mark: 'quarters' } }),
  lg('grd-lab', 'e6LogoGrid', 'neon', 'mono', 'Neon Swiss Grid Research Lab Logo', ['science', 'technology'], M, ['research lab logo', 'tech lab', 'grid'], 'Signal Lab', 'Applied research', { note: 'LAB 04', lab: { mark: 'molecule' } }),
  lg('grd-type', 'e6LogoGrid', 'swiss', 'inter', 'Swiss Grid Design Bureau Logo', ['business', 'bold'], M, ['design bureau logo', 'swiss grid', 'typographic'], 'Bureau Rasta', 'Graphic design', { note: 'EST. 2024', lab: { mark: 'aperture' } }),
  lg('grd-robot', 'e6LogoGrid', 'graphite', 'titillium', 'Graphite Swiss Grid Robotics Logo', ['technology', 'science'], M, ['robotics logo', 'engineering', 'grid'], 'Kinetica Robotics', 'Automation systems', { note: 'V 3.1', lab: { mark: 'gear' } }),
  /* ---------- modern: line art ---------- */
  lg('line-florist', 'e6LogoLineArt', 'rose', 'josefin', 'Rose Line Art Bloom Florist Logo', ['nature', 'minimal'], M, ['line art logo', 'florist', 'outline logo'], 'Fine Stem', 'Flowers & plants', { lab: { mark: 'bloom' } }),
  lg('line-yoga', 'e6LogoLineArt', 'sage', 'josefin', 'Sage Line Art Yoga Logo', ['fitness', 'minimal'], M, ['line art logo', 'yoga', 'wellness', 'outline'], 'Quiet Practice', 'Yoga studio', { lab: { mark: 'petals' } }),
  lg('line-coffee', 'e6LogoLineArt', 'cream', 'titillium', 'Cream Line Art Coffee Cart Logo', ['food', 'minimal'], M, ['coffee cart logo', 'line art', 'outline'], 'Slow Pour', 'Coffee cart', { lab: { mark: 'cup' } }),
  lg('line-travel', 'e6LogoLineArt', 'lagoon', 'josefin', 'Lagoon Line Art Travel Logo', ['travel', 'minimal'], M, ['travel logo', 'line art', 'outline', 'mountains'], 'Far Ridge Travel', 'Small group tours', { lab: { mark: 'peaks' } }),
  /* ---------- modern: halftone disc ---------- */
  lg('ht-records', 'e6LogoHalftone', 'ember', 'archivo', 'Ember Halftone Disc Record Store Logo', ['music', 'retro'], M, ['record store logo', 'vinyl', 'halftone', 'retro'], 'Dustjacket Records', 'Vinyl & tapes'),
  lg('ht-pizza', 'e6LogoHalftone', 'cream', 'ultra', 'Cream Halftone Disc Pizzeria Logo', ['food', 'retro'], M, ['pizza logo', 'pizzeria', 'halftone', 'retro'], 'Sunday Slice', 'Wood-fired pizza'),
  lg('ht-surf', 'e6LogoHalftone', 'teal', 'cond', 'Teal Halftone Disc Surf Shop Logo', ['fashion', 'retro'], M, ['surf shop logo', 'halftone sun', 'beach'], 'Low Tide Supply', 'Surf & skate'),
  lg('ht-print', 'e6LogoHalftone', 'swiss', 'archivo', 'Swiss Halftone Disc Risograph Logo', ['business', 'bold'], M, ['risograph logo', 'print studio', 'halftone'], 'Dotmatter Press', 'Risograph printing'),
];
