/** W5-S event tickets (200 × 70 mm). Fictional events, venues and prices. */
import type { Entry } from '../catalog.ts';
import { mk, F_TK } from './w5s-tags.ts';

const tk = mk('event-ticket', F_TK, 'ticket', ['ticket design', 'printable ticket']);

export const W5S_TK: Entry[] = [
  // ---- 1. roll ticket
  tk('tk5s-roll-carnival', 's5TkRoll', 'crimson', 'alfa-worksans', 'Red Carnival Admit One Ticket', ['retro', 'celebration'], ['carnival', 'fair', 'admit one', 'vintage ticket', 'red', 'raffle'], {
    kicker: 'Riverton Summer Carnival', head: 'Riverton Summer Carnival', date: 'Sat 14 Aug', price: '$5', labels: { no: 'No 004127' } }),
  tk('tk5s-roll-cinema', 's5TkRoll', 'sunshine', 'bebas-inter', 'Yellow Drive-In Movie Ticket', ['retro', 'music'], ['drive-in', 'movie night', 'cinema', 'yellow', 'vintage'], {
    kicker: 'Starlite Drive-In', head: 'Double Feature Night', date: 'Fri 9 Jul', price: '$12 per car', labels: { no: 'No 018833', big: 'Admit One Car', df: 'bebas-neue' } }),
  tk('tk5s-roll-school', 's5TkRoll', 'sky', 'fredoka-nunito', 'Blue School Fair Ride Ticket', ['kids', 'education'], ['school fair', 'fete', 'ride ticket', 'blue', 'kids'], {
    kicker: 'Hillside Primary Spring Fair', head: 'Hillside Spring Fair', date: 'Sat 22 May', price: '1 ride', labels: { no: 'No 000512', big: 'One Ride', df: 'luckiest-guy' } }),
  tk('tk5s-roll-dance', 's5TkRoll', 'royal', 'playfair-lato', 'Purple Dance Night Admit Ticket', ['music', 'celebration'], ['dance', 'ball', 'prom', 'purple', 'party'], {
    kicker: 'Ashgrove Spring Dance', head: 'Spring Dance', date: 'Fri 30 Apr · 7 PM', price: '$15', labels: { no: 'No 002271', df: 'abril-fatface' } }),
  tk('tk5s-roll-drink', 's5TkRoll', 'emerald', 'oswald-sourcesans', 'Green Drink Token Ticket', ['food', 'celebration'], ['drink ticket', 'bar token', 'beverage', 'green', 'event bar'], {
    kicker: 'Good for one drink', head: 'Harbour Gala Bar', date: 'Valid tonight only', price: '1 drink', labels: { no: 'No 007754', big: 'One Drink', df: 'staatliches' } }),
  // ---- 2. vinyl
  tk('tk5s-vinyl-jazz', 's5TkVinyl', 'midnight', 'playfair-lato', 'Vinyl Record Jazz Night Ticket', ['music', 'elegant'], ['jazz', 'concert ticket', 'vinyl', 'live music', 'dark'], {
    kicker: 'Blue Lantern presents', head: 'Late Night Jazz', sub: 'The Ines Moreno Trio with special guest Theo Grant', date: 'Fri 12 Mar', time: '8 PM', place: 'Blue Lantern', price: '$28', labels: { type: 'Standing', no: 'No. 0417' } }),
  tk('tk5s-vinyl-indie', 's5TkVinyl', 'coral', 'anton-roboto', 'Coral Vinyl Indie Gig Ticket', ['music', 'bold'], ['indie band', 'gig ticket', 'concert', 'vinyl', 'coral'], {
    kicker: 'Static Bloom live', head: 'Paper Lanterns Tour', sub: 'Static Bloom + Velvet Kites + DJ Moss', date: 'Sat 18 Sep', time: '7 PM', place: 'The Foundry', price: '$32', labels: { type: 'General admission', no: 'No. 1129' } }),
  tk('tk5s-vinyl-launch', 's5TkVinyl', 'lime', 'grotesk-plex', 'Album Launch Party Ticket', ['music', 'celebration'], ['album launch', 'record release', 'listening party', 'lime', 'vinyl'], {
    kicker: 'Kite Records', head: 'Album Launch', sub: 'First play of "Lowlight" by Nova Reyes, with signed vinyl', date: 'Thu 4 Nov', time: '9 PM', place: 'Room 21', price: '$18', labels: { type: 'Includes vinyl', no: 'No. 0021' } }),
  tk('tk5s-vinyl-soul', 's5TkVinyl', 'dusk', 'bebas-inter', 'Soul Night Vinyl DJ Ticket', ['music', 'retro'], ['soul night', 'dj set', 'vinyl', 'dance', 'purple'], {
    kicker: 'Groove Society', head: 'Northern Soul All-Nighter', sub: 'Six DJs, original 45s, sprung dance floor till late', date: 'Sat 6 Feb', time: '10 PM', place: 'Grand Hall', price: '$20', labels: { type: 'Entry', no: 'No. 0606' } }),
  tk('tk5s-vinyl-classic', 's5TkVinyl', 'ivory', 'cinzel-garamond', 'Classical Recital Vinyl Ticket', ['music', 'elegant'], ['classical concert', 'recital', 'orchestra', 'gold', 'formal'], {
    kicker: 'Ashgrove Chamber Series', head: 'Strings at Dusk', sub: 'Mozart, Elgar and Florence Price by the Ashgrove Quartet', date: 'Sun 21 Mar', time: '5 PM', place: 'St. Anne Hall', price: '$24', labels: { type: 'Reserved seating', no: 'No. 0310' } }),
  // ---- 3. festival days
  tk('tk5s-days-summer', 's5TkDays', 'coral', 'poppins-dmsans', 'Summer Festival Weekend Pass', ['music', 'bold'], ['music festival', 'weekend pass', 'wristband', 'summer', 'gradient'], {
    kicker: 'Riverton Fields', head: 'Sunfold Festival', date: '23–25 July 2027', time: 'Gates 11 AM', place: 'Riverton Fields', labels: { type: 'Weekend pass', no: 'No. 2027-0193' } }),
  tk('tk5s-days-food', 's5TkDays', 'sunshine', 'fredoka-nunito', 'Street Food Festival Day Pass', ['food', 'celebration'], ['food festival', 'street food', 'day pass', 'yellow', 'market'], {
    kicker: 'Harbour Market', head: 'Big Bite Food Fest', date: '4–6 June 2027', time: 'Noon – 10 PM', place: 'Harbour Square', labels: { type: 'Saturday pass', days: 'FRI|SAT|SUN', on: '1', no: 'No. 4417', df: 'titan-one' } }),
  tk('tk5s-days-tech', 's5TkDays', 'midnight', 'grotesk-plex', 'Tech Conference Two Day Pass', ['technology', 'business'], ['tech conference', 'summit pass', 'two day', 'dark', 'developer event'], {
    kicker: 'DevHarbor', head: 'Build 27', date: '14–15 Oct 2027', time: 'Doors 8:30 AM', place: 'Pier 9 Centre', labels: { type: 'Full pass', days: 'TUE|WED', no: 'No. B27-0882', df: 'space-grotesk', dfw: '700' } }),
  tk('tk5s-days-film', 's5TkDays', 'royal', 'playfair-lato', 'Film Festival Three Day Pass', ['music', 'elegant'], ['film festival', 'cinema pass', 'purple', 'screenings', 'arts'], {
    kicker: 'Northbridge Film Week', head: 'Reel North', date: '8–10 Apr 2027', time: 'Screenings from 2 PM', place: 'Odeon Lane', labels: { type: 'Festival pass', days: 'THU|FRI|SAT', no: 'No. RN-0731', df: 'dm-serif-display' } }),
  tk('tk5s-days-comic', 's5TkDays', 'lime', 'anton-roboto', 'Comic Expo Sunday Pass', ['bold', 'kids'], ['comic con', 'expo', 'fan convention', 'lime', 'sunday pass'], {
    kicker: 'Lakeview Expo Centre', head: 'Panel & Ink Expo', date: '11–13 Sep 2027', time: '10 AM – 6 PM', place: 'Lakeview Expo', labels: { type: 'Sunday pass', on: '2', no: 'No. PI-5150', df: 'bangers' } }),
  // ---- 4. film strip
  tk('tk5s-film-premiere', 's5TkFilm', 'crimson', 'bebas-inter', 'Film Strip Movie Premiere Ticket', ['music', 'bold'], ['movie ticket', 'cinema', 'film premiere', 'red', 'film strip'], {
    kicker: 'Odeon Lane presents', head: 'The Night Ferry', sub: 'Premiere screening + Q&A with the director', date: 'Fri 3 Dec', time: '7:30 PM', price: '$14', labels: { screen: '1', row: 'F', seat: '14', no: 'No. 0312' } }),
  tk('tk5s-film-classic', 's5TkFilm', 'sunshine', 'alfa-worksans', 'Classic Matinee Cinema Ticket', ['retro', 'music'], ['matinee', 'classic film', 'cinema ticket', 'yellow', 'retro'], {
    kicker: 'Sunday Classics', head: 'Harbour Lights (1952)', sub: 'Restored print, introduced by our film club', date: 'Sun 7 Feb', time: '2 PM', price: '$8', labels: { screen: '2', row: 'C', seat: '5', no: 'No. 0207' } }),
  tk('tk5s-film-kids', 's5TkFilm', 'sky', 'fredoka-nunito', 'Kids Movie Morning Ticket', ['kids', 'celebration'], ['kids movie', 'family film', 'cinema', 'blue', 'saturday morning'], {
    kicker: 'Family Film Club', head: 'Moon Rabbit', sub: 'Relaxed screening, lights half up, snacks welcome', date: 'Sat 20 Mar', time: '10 AM', price: '$5', labels: { screen: '4', row: 'B', seat: '9', no: 'No. 1002', df: 'fredoka' } }),
  tk('tk5s-film-horror', 's5TkFilm', 'mono', 'anton-roboto', 'Black and White Horror Night Ticket', ['bold', 'retro'], ['horror movie', 'midnight movie', 'black and white', 'cinema', 'scary'], {
    kicker: 'Midnight Movies', head: 'Do Not Answer', sub: 'A double bill for the brave. No refunds after dark.', date: 'Fri 29 Oct', time: '11:59 PM', price: '$10', labels: { screen: '6', row: 'M', seat: '13', no: 'No. 1313' } }),
  tk('tk5s-film-outdoor', 's5TkFilm', 'forest', 'oswald-sourcesans', 'Outdoor Cinema Film Ticket', ['nature', 'lifestyle'], ['outdoor cinema', 'open air', 'park', 'green', 'summer film'], {
    kicker: 'Cinema in the Park', head: 'Wild Meadows', sub: 'Bring a blanket. Deck chairs and popcorn on site.', date: 'Sat 17 Jul', time: '9 PM', price: '$11', labels: { screen: 'Lawn', row: 'Zone B', seat: 'Free', no: 'No. 0717' } }),
  // ---- 5. theatre
  tk('tk5s-theatre-drama', 's5TkTheatre', 'ivory', 'playfair-lato', 'Red Curtain Theatre Play Ticket', ['music', 'elegant'], ['theatre ticket', 'play', 'drama', 'curtain', 'stage'], {
    kicker: 'Lantern Street Players', head: 'A Midsummer Night\'s Dream', date: 'Thu 20 May', time: '7:30 PM', place: 'Lantern Theatre', labels: { type: 'Stalls', sec: 'Stalls', row: 'G', seat: '12' } }),
  tk('tk5s-theatre-ballet', 's5TkTheatre', 'blush', 'cormorant-vibes', 'Ballet Evening Theatre Ticket', ['music', 'elegant'], ['ballet', 'dance performance', 'pink', 'theatre', 'recital'], {
    kicker: 'Riverton Ballet School', head: 'The Glass Garden', date: 'Sat 12 Jun', time: '6 PM', place: 'Civic Hall', labels: { type: 'Circle', sec: 'Circle', row: 'B', seat: '4', hr: '1', hc: '3' } }),
  tk('tk5s-theatre-musical', 's5TkTheatre', 'paper', 'dmserif-dmsans', 'Musical Night Theatre Ticket', ['music', 'celebration'], ['musical', 'school musical', 'theatre', 'show ticket', 'cream'], {
    kicker: 'Kingsbridge School Drama', head: 'Starlight Express Lane', date: 'Fri 26 Mar', time: '7 PM', place: 'School Hall', labels: { type: 'Stalls', row: 'D', seat: '8', hr: '3', hc: '6' } }),
  tk('tk5s-theatre-opera', 's5TkTheatre', 'midnight', 'cinzel-garamond', 'Opera Gala Theatre Ticket', ['music', 'elegant'], ['opera', 'gala', 'navy', 'gold', 'concert hall'], {
    kicker: 'Harbour Opera Company', head: 'La Rondine', date: 'Sat 9 Oct', time: '7 PM', place: 'Opera House', labels: { type: 'Grand tier', sec: 'Tier', row: 'A', seat: '21', hr: '0', hc: '4' } }),
  tk('tk5s-theatre-comedy', 's5TkTheatre', 'sunshine', 'alfa-worksans', 'Stand-up Comedy Night Ticket', ['humor', 'music'], ['comedy show', 'stand-up', 'open mic', 'yellow', 'night out'], {
    kicker: 'The Laughing Owl', head: 'Comedy Cellar Live', date: 'Thu 14 Jan', time: '8:30 PM', place: 'The Laughing Owl', labels: { type: 'Table seating', sec: 'Table', row: '3', seat: '2', hr: '2', hc: '1', df: 'righteous' } }),
  // ---- 6. versus
  tk('tk5s-vs-football', 's5TkVersus', 'paper', 'anton-roboto', 'Football Match Versus Ticket', ['fitness', 'bold'], ['football ticket', 'soccer', 'match day', 'versus', 'stadium'], {
    kicker: 'County League · Round 12', date: 'Sat 6 Mar', time: '3 PM', place: 'Riverside Ground', price: '$22', labels: { team1: 'Riverton FC', team2: 'Lakeview Utd', c1: '#c8102e', c2: '#1d4ed8', gate: 'C', sec: 'East', row: 'K', seat: '17', no: 'No. 0306' } }),
  tk('tk5s-vs-basket', 's5TkVersus', 'stone', 'bebas-inter', 'Basketball Game Versus Ticket', ['fitness', 'bold'], ['basketball', 'game ticket', 'courtside', 'orange', 'navy'], {
    kicker: 'City Hoops League', date: 'Fri 19 Feb', time: '7:30 PM', place: 'Northgate Arena', price: '$18', labels: { team1: 'Rockets', team2: 'Harbor Hawks', c1: '#ea6a1f', c2: '#13294b', gate: '4', sec: '112', row: 'H', seat: '9', no: 'No. 0219', df: 'bebas-neue' } }),
  tk('tk5s-vs-cricket', 's5TkVersus', 'mint', 'oswald-sourcesans', 'Cricket Final Versus Ticket', ['fitness', 'celebration'], ['cricket ticket', 'final', 'match', 'green', 'tournament'], {
    kicker: 'Club Cup Final', date: 'Sun 11 Jul', time: '10:30 AM', place: 'Elm Park Oval', price: '$12', labels: { team1: 'Elm Park', team2: 'Hill Rovers', c1: '#0f6b3c', c2: '#7a1f5c', gate: 'B', sec: 'Pavilion', row: '3', seat: '22', no: 'No. 0711' } }),
  tk('tk5s-vs-esports', 's5TkVersus', 'midnight', 'grotesk-plex', 'Esports Final Versus Ticket', ['gaming', 'technology'], ['esports', 'gaming tournament', 'final', 'neon', 'arena'], {
    kicker: 'Arena Cup Grand Final', date: 'Sat 4 Dec', time: '6 PM', place: 'Pier 9 Arena', price: '$25', labels: { team1: 'Night Owls', team2: 'Byte Wolves', c1: '#7c3aed', c2: '#06b6d4', gate: 'A', sec: 'Floor', row: '5', seat: '30', no: 'No. AC-1204', df: 'russo-one' } }),
  tk('tk5s-vs-hockey', 's5TkVersus', 'sky', 'anton-roboto', 'Ice Hockey Derby Ticket', ['fitness', 'bold'], ['ice hockey', 'derby', 'rink', 'blue', 'game day'], {
    kicker: 'Winter Derby', date: 'Sat 22 Jan', time: '5 PM', place: 'Frost Rink', price: '$20', labels: { team1: 'Frost Bears', team2: 'Pine Lynx', c1: '#0e7490', c2: '#b91c1c', gate: 'North', sec: 'N2', row: 'E', seat: '6', no: 'No. 0122' } }),
  // ---- 7. museum minimal
  tk('tk5s-museum-art', 's5TkMuseum', 'paper', 'dmserif-dmsans', 'Minimal Art Exhibition Ticket', ['minimal', 'elegant'], ['museum ticket', 'art exhibition', 'gallery', 'minimal', 'entry ticket'], {
    kicker: 'Gallery Nine', head: 'Lines & Light', sub: 'Drawings and photographs, 1960–1990', date: '12 Mar 2027', time: '10:00', place: 'Gallery Nine', price: '$12', labels: { big: '01', type: 'Adult', no: 'No. 001942' } }),
  tk('tk5s-museum-science', 's5TkMuseum', 'sky', 'grotesk-plex', 'Science Museum Entry Ticket', ['science', 'minimal'], ['science museum', 'planetarium', 'family day', 'blue', 'entry'], {
    kicker: 'Riverton Science Centre', head: 'Under the Stars', sub: 'Planetarium show + all galleries', date: '6 Feb 2027', time: '13:30', place: 'Dome Theatre', price: '$9', labels: { big: '07', type: 'Child', no: 'No. 007731', df: 'space-grotesk', dfw: '700' } }),
  tk('tk5s-museum-history', 's5TkMuseum', 'terracotta', 'cinzel-garamond', 'History Museum Exhibit Ticket', ['education', 'retro'], ['history museum', 'exhibition', 'ancient', 'terracotta', 'heritage'], {
    kicker: 'Hollis County Museum', head: 'River People', sub: 'Five thousand years along the Hollis', date: '18 Apr 2027', time: '11:00', place: 'East Wing', price: '$10', labels: { big: '04', type: 'Concession', no: 'No. 040418' } }),
  tk('tk5s-museum-design', 's5TkMuseum', 'mono', 'jakarta-jakarta', 'Design Week Talk Ticket', ['minimal', 'business'], ['design week', 'talk', 'lecture ticket', 'black and white', 'swiss'], {
    kicker: 'Harbour City Design Week', head: 'Type in Motion', sub: 'A talk by Mara Lind', date: '22 Oct 2027', time: '18:30', place: 'Hall B', price: '$15', labels: { big: '22', type: 'Talk', no: 'No. HDW-2210' } }),
  tk('tk5s-museum-garden', 's5TkMuseum', 'mint', 'playfair-lato', 'Botanic Garden Entry Ticket', ['nature', 'minimal'], ['botanic garden', 'greenhouse', 'garden ticket', 'mint', 'day out'], {
    kicker: 'Ashgrove Botanic Garden', head: 'Glasshouse Spring', sub: 'Orchids, ferns and the palm house', date: '3 May 2027', time: '09:30', place: 'Palm House', price: '$7', labels: { big: '03', type: 'Adult', no: 'No. 030503' } }),
  // ---- 8. sunset
  tk('tk5s-sun-beach', 's5TkSunset', 'coral', 'poppins-dmsans', 'Sunset Beach Party Ticket', ['travel', 'celebration'], ['beach party', 'summer party', 'sunset', 'coral', 'tropical'], {
    kicker: 'Saltwater Club', head: 'Sundown Beach Party', sub: 'DJs, tacos and the best view of the bay', date: 'Sat 7 Aug', time: '5 PM – late', place: 'Saltwater Beach', price: '$25', labels: { type: 'Admit one' } }),
  tk('tk5s-sun-wine', 's5TkSunset', 'terracotta', 'dmserif-dmsans', 'Vineyard Wine Tasting Ticket', ['food', 'elegant'], ['wine tasting', 'vineyard', 'tasting ticket', 'earthy', 'harvest'], {
    kicker: 'Hollow Oak Vineyard', head: 'Harvest Tasting', sub: 'Six wines, local cheese and live acoustic music', date: 'Sun 19 Sep', time: '3 PM', place: 'Hollow Oak', price: '$40', labels: { type: '18+ only', df: 'dm-serif-display' } }),
  tk('tk5s-sun-yoga', 's5TkSunset', 'lavender', 'jakarta-jakarta', 'Sunset Yoga Session Ticket', ['fitness', 'health'], ['yoga', 'sunset yoga', 'wellness event', 'purple', 'outdoor class'], {
    kicker: 'Still Point Studio', head: 'Sunset Flow', sub: 'Outdoor vinyasa on the hill. Bring a mat and water.', date: 'Wed 23 Jun', time: '7 PM', place: 'Lookout Hill', price: '$15', labels: { type: 'One class', df: 'pacifico' } }),
  tk('tk5s-sun-market', 's5TkSunset', 'sunshine', 'fredoka-nunito', 'Night Market Entry Ticket', ['food', 'lifestyle'], ['night market', 'food market', 'makers market', 'yellow', 'evening'], {
    kicker: 'Old Town Traders', head: 'Night Market', sub: 'Street food, makers and lanterns along Canal Street', date: 'Fri 2 Jul', time: '6 – 11 PM', place: 'Canal Street', price: '$3', labels: { type: 'Entry' } }),
  tk('tk5s-sun-camp', 's5TkSunset', 'forest', 'oswald-sourcesans', 'Campfire Folk Night Ticket', ['music', 'nature'], ['folk music', 'campfire', 'outdoor concert', 'green', 'acoustic'], {
    kicker: 'Pinewood Camp', head: 'Campfire Folk Night', sub: 'Songs, stories and marshmallows under the pines', date: 'Sat 28 Aug', time: '8 PM', place: 'Pinewood Camp', price: '$12', labels: { type: 'Admit one', df: 'righteous' } }),
];
