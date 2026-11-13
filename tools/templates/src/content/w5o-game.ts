/** W5-O gaming posts and stories: community tournaments, stream schedules, gear promos, match cards (fictional teams, channels and shops; no gambling). */
import type { Entry } from '../catalog.ts';
import { o } from './w5o-tags.ts';

const G = ['gaming community', 'esports', 'tournament', 'streamer', 'twitch style', 'gamer'];

export const W5O_GAME: Entry[] = [
  /* ---------- bracket ---------- */
  o('instagram-post', 'cup-bracket', 'o5Bracket', 'midnight', 'grotesk-plex', 'Esports Cup Bracket Instagram Post', 'gaming', [...G, 'bracket', 'quarter finals', 'cup', 'competition'], {
    kicker: 'Season 4 Cup', head: 'Quarter finals are set', sub: 'Eight squads. One trophy. All matches streamed live.', items: ['Nova Five', 'Iron Lynx', 'Pixel Pals', 'Bluebolt', 'Echo Squad', 'Moss Giants', 'Red Kites', 'Zero Lag'], date: 'Sat, May 16', place: 'Riverton Arena', price: '$2,000 prize pool', handle: '@riverton.esports' }, 'ig-post', true),
  o('instagram-post', 'campus-league', 'o5Bracket', 'royal', 'bebas-inter', 'Campus League Playoffs Bracket Post', ['gaming', 'education'], [...G, 'college esports', 'campus league', 'playoffs', 'students'], {
    kicker: 'Campus League', head: 'Playoff bracket', sub: 'Cheer for your hall team this Friday night.', items: ['Oak Hall', 'Cedar Hall', 'Birch House', 'Pine Court', 'Maple Row', 'Elm Lodge', 'Ash Tower', 'Willow Hall'], date: 'Friday 7 PM', place: 'Student Union', price: 'Free entry', handle: '@campus.league', labels: { hf: 'bebas' } }, 'ig-portrait'),
  o('facebook-post', 'charity-cup', 'o5Bracket', 'dusk', 'jakarta-jakarta', 'Charity Gaming Cup Bracket Facebook Post', ['gaming', 'nonprofit'], [...G, 'charity stream', 'fundraiser', 'community cup'], {
    kicker: 'Charity Cup', head: 'Play for the food bank', sub: 'Every match raises money for Riverton Food Share.', items: ['Team Comet', 'Night Owls', 'Clutch Club', 'Dragonfly', 'Quiet Storm', 'Lucky Seven', 'Hot Sauce', 'Snow Day'], date: 'June 6', place: 'Online', price: 'Goal: $5,000 raised', handle: 'charitycup.example' }, 'fb-post'),
  o('facebook-post', 'lan-weekend', 'o5Bracket', 'lime', 'grotesk-plex', 'LAN Weekend Tournament Facebook Post', 'gaming', [...G, 'lan party', 'weekend event', 'local tournament'], {
    kicker: 'LAN Weekend', head: 'Bring your rig. Bring your team.', items: ['Byte Club', 'Mega Moths', 'Ctrl Alt', 'Fast Lane', 'Glitch', 'Turbo Tea', 'Pocket Aces', 'Last Life'], date: 'Aug 22 to 23', place: 'Hall B, Maple Center', price: 'Seats: 64 players', handle: '@maple.lan', labels: { hf: 'audio' } }, 'fb-portrait'),
  o('story', 'finals-bracket', 'o5Bracket', 'crimson', 'anton-roboto', 'Finals Bracket Esports Story', 'gaming', [...G, 'finals', 'live stream', 'bracket story'], {
    kicker: 'Spring Finals', head: 'Who takes the crown?', sub: 'Vote for your favourite squad in the poll.', items: ['Nova Five', 'Bluebolt', 'Red Kites', 'Iron Lynx', 'Moss Giants', 'Zero Lag', 'Echo Squad', 'Pixel Pals'], date: 'Sunday 6 PM', place: 'Live on our channel', price: 'Grand final tonight', handle: '@spring.finals' }, 'story', true),

  /* ---------- hud ---------- */
  o('instagram-post', 'level-up-10k', 'o5Hud', 'midnight', 'grotesk-plex', 'Level Up Follower Milestone Instagram Post', ['gaming', 'celebration'], [...G, 'milestone', 'followers', 'thank you', 'level up', 'pixel'], {
    kicker: 'Player: @pixelfern', head: 'Level up!', sub: 'We just hit 10K followers. Thank you for every stream.', labels: { level: 'LV 9 > 10', xp: 'XP 10,000 / 10,000' }, items: ['Streams|86', 'Chat hype|98', 'Snacks eaten|64'], cta: 'Stream tonight 8 PM' }, 'ig-post', true),
  o('instagram-post', 'achievement', 'o5Hud', 'lime', 'grotesk-plex', 'Achievement Unlocked Instagram Post', 'gaming', [...G, 'achievement', 'unlocked', 'retro pixel', 'announcement'], {
    kicker: 'Achievement unlocked', head: '100 streams in a row', sub: 'Thanks for hanging out every single night.', labels: { level: 'LV 99', xp: 'STREAK 100 / 100' }, items: ['Hours live|92', 'Raids sent|58', 'Cozy vibes|100'], cta: 'See the highlights' }, 'ig-portrait'),
  o('facebook-post', 'cafe-xp', 'o5Hud', 'ocean', 'jakarta-jakarta', 'Gaming Cafe Loyalty XP Facebook Post', ['gaming', 'business'], [...G, 'gaming cafe', 'loyalty', 'rewards', 'membership'], {
    kicker: 'Respawn Cafe', head: 'Earn XP with every visit', sub: 'Ten visits fill your bar. The next session is on us.', labels: { level: 'MEMBER', xp: 'VISITS 7 / 10' }, items: ['Hot drinks|70', 'Snacks|45', 'Hours played|80'], cta: 'Join at the counter' }, 'fb-post'),
  o('facebook-post', 'patch-notes', 'o5Hud', 'royal', 'grotesk-plex', 'Server Patch Notes Facebook Post', ['gaming', 'technology'], [...G, 'patch notes', 'update', 'server', 'community server'], {
    kicker: 'Server update 2.1', head: 'Patch notes are live', sub: 'Faster queues, fewer bugs and a brand new map.', labels: { level: 'v2.0 > 2.1', xp: 'DOWNLOAD 100%' }, items: ['Queue speed|90', 'Bug fixes|76', 'New map|100'], cta: 'Read the full notes' }, 'fb-portrait', true),
  o('story', 'streak-story', 'o5Hud', 'dusk', 'grotesk-plex', 'Level Up Streak Gaming Story', 'gaming', [...G, 'streak', 'level up', 'story'], {
    kicker: 'Player: @mossgamer', head: 'New level reached', sub: 'One year of streaming. Here is what you helped build.', labels: { level: 'LV 1 > 2', xp: 'YEAR 1 COMPLETE' }, items: ['Followers|88', 'Hours live|74', 'Good chats|100', 'Late nights|95'], cta: 'Anniversary stream Friday' }, 'story'),

  /* ---------- schedule ---------- */
  o('instagram-post', 'weekly-schedule', 'o5Schedule', 'midnight', 'grotesk-plex', 'Weekly Stream Schedule Instagram Post', 'gaming', [...G, 'stream schedule', 'weekly schedule', 'live stream', 'twitch schedule'], {
    kicker: 'Stream schedule', head: 'This week on the channel', items: ['Mon|7 PM|Co-op night', 'Tue|Off|Rest day', 'Wed|8 PM|Puzzle marathon', 'Thu|7 PM|Viewer games', 'Fri|9 PM|Late night chill'], icons: ['lucide:users', '', 'lucide:puzzle', 'lucide:gamepad-2', 'lucide:moon'], handle: 'Live at @pixelfern' }),
  o('instagram-post', 'speedrun-week', 'o5Schedule', 'sunshine', 'anton-roboto', 'Speedrun Week Schedule Instagram Post', 'gaming', [...G, 'speedrun', 'event week', 'schedule'], {
    kicker: 'Speedrun week', head: 'Five days. Five runs.', sub: 'Can we beat our best times?', items: ['Mon|6 PM|Warm-up run', 'Tue|6 PM|Glitchless', 'Wed|6 PM|Viewer pick', 'Thu|Off|Rest day', 'Fri|8 PM|World record try', 'Sat|4 PM|Recap and Q&A'], icons: ['lucide:timer', 'lucide:shield', 'lucide:users', '', 'lucide:trophy', 'lucide:mic'], handle: '@turbo.runs', labels: { hf: 'anton' } }, 'ig-portrait', true),
  o('facebook-post', 'club-nights', 'o5Schedule', 'forest', 'jakarta-jakarta', 'Gaming Club Nights Facebook Post', ['gaming', 'kids'], [...G, 'gaming club', 'youth club', 'after school', 'library'], {
    kicker: 'Library gaming club', head: 'Club nights this month', items: ['Tue|4 PM|Board and card games', 'Wed|4 PM|Build challenge', 'Thu|Off|Library closed', 'Fri|5 PM|Family game night'], icons: ['lucide:dices', 'lucide:blocks', '', 'lucide:heart'], handle: 'Free for ages 10 to 16' }, 'fb-post'),
  o('facebook-post', 'creator-week', 'o5Schedule', 'lavender', 'poppins-dmsans', 'Creator Stream Week Facebook Post', 'gaming', [...G, 'content creator', 'weekly plan', 'cozy games'], {
    kicker: 'Cozy stream week', head: 'Grab a blanket and join', items: ['Mon|8 PM|Farm sim', 'Tue|8 PM|Art and chat', 'Wed|Off|Rest day', 'Thu|8 PM|Cozy builds', 'Fri|8 PM|Community night'], icons: ['lucide:sprout', 'lucide:palette', '', 'lucide:house', 'lucide:users'], handle: '@cozy.clover' }, 'fb-portrait'),
  o('story', 'week-story', 'o5Schedule', 'lime', 'grotesk-plex', 'Stream Schedule Gaming Story', 'gaming', [...G, 'stream schedule story', 'weekly lineup'], {
    kicker: 'Schedule', head: 'Catch me live', items: ['Mon|7 PM|Ranked grind', 'Tue|7 PM|Co-op', 'Wed|Off|Rest day', 'Thu|8 PM|New release', 'Fri|9 PM|Viewer lobbies', 'Sat|3 PM|Long play', 'Sun|Off|Family day'], icons: ['lucide:swords', 'lucide:users', '', 'lucide:sparkles', 'lucide:gamepad-2', 'lucide:coffee', ''], handle: 'Live at @nightbyte' }, 'story', true),

  /* ---------- controller ---------- */
  o('instagram-post', 'gear-sale', 'o5Controller', 'midnight', 'jakarta-jakarta', 'Controller Gear Sale Instagram Post', ['gaming', 'ecommerce'], [...G, 'gaming gear', 'controller', 'sale', 'electronics shop'], {
    kicker: 'Level Up Gear', head: 'Wireless controllers', sub: 'Low latency, 30 hour battery.', price: '25% off this week', note: 'In store and online while stock lasts.', cta: 'Shop now', handle: 'levelupgear.example' }),
  o('instagram-post', 'cafe-open', 'o5Controller', 'dusk', 'poppins-dmsans', 'Gaming Cafe Opening Instagram Post', ['gaming', 'business'], [...G, 'gaming cafe', 'grand opening', 'lounge'], {
    kicker: 'Now open', head: 'Respawn Gaming Cafe', sub: '40 seats, fast internet, great coffee.', price: 'First hour free', note: '12 Dock Street, open daily 10 AM to midnight.', cta: 'Book a seat', handle: '@respawn.cafe' }, 'ig-portrait'),
  o('facebook-post', 'repair-shop', 'o5Controller', 'ocean', 'montserrat-opensans', 'Controller Repair Service Facebook Post', ['gaming', 'technology'], [...G, 'repair', 'controller repair', 'stick drift', 'service'], {
    kicker: 'Fix it fast', head: 'Stick drift? We fix it.', sub: 'Same-day controller repairs with a 90 day warranty.', price: 'From $19', note: 'Drop in at Pixel Repair, 8 Elm Road.', cta: 'Call +1 555 0142', handle: 'pixelrepair.example' }),
  o('story', 'trade-in', 'o5Controller', 'crimson', 'anton-roboto', 'Console Trade-In Day Story', ['gaming', 'ecommerce'], [...G, 'trade in', 'swap', 'used games', 'story'], {
    kicker: 'Trade-in Saturday', head: 'Swap your old gear', sub: 'Bring controllers, consoles and games for store credit.', price: 'Extra 20% credit', note: 'This Saturday only at Level Up Gear.', cta: 'See what we take', handle: 'levelupgear.example' }, 'story', true),
  o('story', 'setup-tips', 'o5Controller', 'sky', 'jakarta-jakarta', 'Comfy Gaming Setup Tips Story', ['gaming', 'health'], [...G, 'setup tips', 'ergonomics', 'healthy gaming', 'breaks'], {
    kicker: 'Healthy gaming', head: 'Play longer, feel better', sub: 'Screen at eye level, feet flat, a break every hour.', price: '20-20-20 rule', note: 'Every 20 minutes look 20 feet away for 20 seconds.', cta: 'Save this tip', handle: '@playwell.club' }, 'story'),

  /* ---------- versus ---------- */
  o('instagram-post', 'grand-final', 'o5Versus', 'midnight', 'bebas-inter', 'Grand Final Versus Match Instagram Post', 'gaming', [...G, 'versus', 'match day', 'grand final', 'vs'], {
    kicker: 'Grand final', head: 'North Owls vs Ember Fox', items: ['North Owls|NO', 'Ember Fox|EF'], date: 'Sat, June 20', time: '7 PM live', labels: { ca: '#0f766e', cb: '#9d174d' } }, 'ig-post', true),
  o('instagram-post', 'derby-night', 'o5Versus', 'crimson', 'oswald-sourcesans', 'Derby Night Versus Instagram Post', 'gaming', [...G, 'derby', 'rivals', 'match card'], {
    kicker: 'Derby night', head: 'The rivalry is back', items: ['Red Kites|RK', 'Bluebolt|BB'], date: 'Friday', time: '9 PM on stream' }, 'ig-portrait'),
  o('facebook-post', 'school-match', 'o5Versus', 'royal', 'jakarta-jakarta', 'School Esports Match Facebook Post', ['gaming', 'education'], [...G, 'school team', 'varsity', 'students', 'match'], {
    kicker: 'Varsity esports', head: 'Home match this Thursday', items: ['Hillside High|HH', 'Lakeview|LV'], date: 'Thursday', time: '5 PM, Room 204', labels: { ca: '#6d28d9', cb: '#a16207' } }, 'fb-post'),
  o('story', 'versus-story', 'o5Versus', 'lime', 'grotesk-plex', 'Versus Match Day Story', 'gaming', [...G, 'match day story', 'vs', 'who wins'], {
    kicker: 'Match day', head: 'Who are you backing?', items: ['Moss Giants|MG', 'Zero Lag|ZL'], date: 'Tonight', time: '8 PM live', labels: { ca: '#15803d', cb: '#1e293b' } }, 'story'),
  o('story', 'showmatch', 'o5Versus', 'dusk', 'anton-roboto', 'Creator Showmatch Story', 'gaming', [...G, 'showmatch', 'creators', 'charity match'], {
    kicker: 'Creator showmatch', head: 'Pixelfern vs Nightbyte', items: ['Pixelfern|PF', 'Nightbyte|NB'], date: 'Sunday', time: '6 PM, for charity', labels: { ca: '#be123c', cb: '#4c1d95' } }, 'story'),
];
