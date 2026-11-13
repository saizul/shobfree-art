/**
 * Step 1 (manual review): search CC0 / public-domain photo candidates per theme and write review sheets.
 *   node tools/templates/scripts/photos-search.mjs [theme…]
 * Output (gitignored): tools/templates/.cache/photos/candidates.json and review/<theme>.jpg (numbered grid).
 * Licence is checked per file from the API metadata; anything not CC0 / PD or with restrictions is dropped here.
 * A human then picks candidates (no logos, brands, watermarks, identifiable private persons) with photos-pick.mjs.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { CACHE, commonsSearch, getBuffer, openverseSearch, sleep } from './photos-lib.mjs';

/** theme -> search queries (Commons CirrusSearch syntax; CC0 + bitmap + size filters are appended). */
export const THEMES = {
  food: ['biryani', 'curry dish', 'salad bowl', 'pizza', 'burger fries', 'noodles bowl', 'street food plate', 'grilled food'],
  bakery: ['cake slice', 'cupcakes', 'bread loaf', 'croissant', 'cookies', 'donuts', 'pastry'],
  coffee: ['coffee cup', 'latte art', 'coffee beans', 'espresso'],
  tea: ['tea cup', 'tea garden', 'masala tea'],
  plants: ['houseplant pot', 'monstera', 'succulent', 'potted plant'],
  flowers: ['roses bouquet', 'flowers bouquet', 'marigold', 'water lily', 'tulips', 'flower petals'],
  fashion: ['clothes rack', 'folded clothes', 'handbag', 'jewelry', 'fabric textile', 'clothing store'],
  shoes: ['sneakers', 'shoes'],
  interior: ['living room interior', 'bedroom interior', 'kitchen interior', 'armchair', 'cafe interior'],
  city: ['city skyline', 'city street night', 'Dhaka city', 'skyscrapers', 'city aerial'],
  nature: ['forest', 'waterfall', 'green hills', 'sunrise landscape', 'lake reflection'],
  beach: ['beach', 'sea waves', 'Cox\'s Bazar beach', 'tropical beach'],
  mountain: ['mountains', 'mountain lake', 'Bandarban hills'],
  bangladesh: ['Bangladesh boat river', 'paddy field Bangladesh', 'Sreemangal tea', 'Sundarbans', 'Bangladesh village', 'rice field', 'Bangladesh river', 'Padma river', 'Ratargul'],
  books: ['books', 'bookshelf', 'open book', 'library'],
  workspace: ['laptop desk', 'notebook pen', 'office desk', 'workspace'],
  tech: ['smartphone', 'headphones', 'laptop', 'computer code', 'circuit board', 'camera'],
  fitness: ['dumbbells', 'gym', 'yoga mat', 'running track'],
  sports: ['cricket ball', 'cricket stadium', 'football', 'badminton', 'stadium'],
  travel: ['suitcase', 'airplane wing', 'travel map', 'backpack', 'road trip'],
  wedding: ['wedding rings', 'wedding flowers', 'wedding table', 'henna', 'wedding decoration'],
  festival: ['diya lamp', 'fairy lights', 'lanterns', 'fireworks', 'bokeh lights', 'candles'],
  night: ['crescent moon', 'night sky stars', 'milky way', 'full moon'],
  school: ['school classroom', 'pencils', 'school supplies', 'chalkboard', 'graduation cap'],
  beauty: ['skincare', 'cosmetics', 'lipstick', 'spa', 'perfume bottle'],
  music: ['guitar', 'concert lights', 'microphone', 'piano'],
  texture: ['paper texture', 'marble texture', 'watercolor texture', 'wood texture', 'concrete texture'],
  realestate: ['house exterior', 'modern house', 'apartment building'],
  kids: ['toys', 'teddy bear', 'baby shoes', 'balloons'],
  food2: ['fruits', 'vegetables market', 'spices', 'fish market', 'mango'],
  // WP25: library-only themes ('stock' prefix so existing templates keep their photo picks; use them as explicit hints)
  stockbusiness: ['office meeting room', 'business documents', 'calculator finance', 'office building', 'coworking space', 'conference room', 'briefcase', 'coins money', 'desk laptop office', 'pen and paper documents', 'office supplies', 'whiteboard'],
  stocktech: ['server room', 'data center', 'computer keyboard', 'microchip', 'robot', 'drone', 'computer monitor', 'electronics', 'solar panels', 'LED lights', 'printed circuit board', 'cables'],
  stockfood: ['breakfast table', 'fruit bowl', 'sushi', 'pasta', 'soup bowl', 'dessert', 'smoothie', 'barbecue', 'sandwich', 'juice glass', 'tacos', 'ice cream'],
  stocktravel: ['airport terminal', 'train station', 'old town street', 'tropical island', 'hotel room', 'road landscape', 'harbor boats', 'temple', 'bridge river', 'desert dunes', 'castle', 'lighthouse'],
  stocknature: ['autumn leaves', 'snow landscape', 'wildflowers meadow', 'river valley', 'canyon', 'clouds sky', 'rainforest', 'sunset clouds', 'lone tree field', 'butterfly', 'coral reef', 'bamboo forest'],
  stockeducation: ['classroom', 'school bus', 'globe', 'microscope', 'laboratory', 'university campus', 'blackboard', 'stack of books', 'crayons', 'notebook', 'graduation cap', 'science experiment'],
  stockhealth: ['stethoscope', 'hospital corridor', 'medicine pills', 'healthy food', 'yoga mat', 'running shoes', 'fresh vegetables', 'glass of water', 'first aid kit', 'massage stones', 'herbs', 'dental care'],
  stockfashion: ['dress hanger', 'sunglasses', 'wristwatch', 'hats', 'scarf', 'boutique', 'sewing machine', 'fabric rolls', 'necklace', 'leather bag', 'shop window clothes', 'perfume'],
  stocktexture: ['wood grain', 'stone wall', 'brick wall', 'sand texture', 'water surface', 'leaf texture', 'rust texture', 'fabric texture', 'crumpled paper', 'granite', 'tree bark', 'ice texture'],
  stockbackground: ['bokeh', 'blue sky', 'abstract light', 'pastel', 'sunset sky', 'starry sky', 'ocean horizon', 'fog', 'smoke abstract', 'neon lights', 'green grass', 'gradient'],
};

const BAD = /\b(logo|poster|map of|diagram|chart|painting|drawing|engraving|illustration|screenshot|icon|flag|stamp|coin|banknote|MET|museum|svg|advert|label|sign|selfie|portrait|woman|man|girl|boy|people|person|face|model|nude|bikini|brand)\b/i;

const want = process.argv.slice(2);
const themes = Object.keys(THEMES).filter((t) => !want.length || want.includes(t));
mkdirSync(join(CACHE, 'review'), { recursive: true });
const candFile = join(CACHE, 'candidates.json');
const all = existsSync(candFile) ? JSON.parse(readFileSync(candFile, 'utf8')) : {};
let openverseUp = true;

for (const theme of themes) {
  const seen = new Set();
  const list = [];
  for (const q of THEMES[theme]) {
    let got = [];
    try {
      got = await commonsSearch(`${q} haswbstatement:P275=Q6938433 filetype:bitmap filew:>1400`, { limit: 24 });
    } catch (e) {
      console.log(`  commons failed for ${q}: ${e.message}`);
    }
    if (openverseUp) {
      try { got = got.concat(await openverseSearch(q, { pageSize: 10 })); } catch (e) { openverseUp = false; console.log(`  openverse unavailable (${e.message.slice(0, 60)}); Commons only`); }
    }
    for (const c of got) {
      if (seen.has(c.key)) continue;
      seen.add(c.key);
      if (!c.licence.ok) continue;
      if (!/jpeg|png|webp/.test(c.mime)) continue;
      const lo = Math.min(c.w, c.h), hi = Math.max(c.w, c.h);
      if (hi < 1400 || lo < 800 || hi / lo > 2.2) continue;
      if (BAD.test(`${c.title} ${c.description}`)) continue;
      list.push({ ...c, q });
    }
    await sleep(400);
  }
  all[theme] = list.slice(0, 72);
  console.log(`${theme}: ${all[theme].length} candidates`);
  // review sheet
  const cell = 220, cols = 8, lab = 22;
  const items = all[theme];
  const rows = Math.ceil(items.length / cols);
  const tiles = [];
  for (let i = 0; i < items.length; i++) {
    let buf;
    try { buf = await getBuffer(items[i].thumb); } catch { continue; }
    const img = await sharp(buf).resize(cell, cell, { fit: 'cover' }).jpeg({ quality: 70 }).toBuffer();
    const x = (i % cols) * cell, y = Math.floor(i / cols) * (cell + lab);
    tiles.push({ input: img, left: x, top: y });
    const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${cell}" height="${lab}"><rect width="100%" height="100%" fill="#111"/><text x="4" y="16" font-size="15" font-family="Arial" fill="#fff">${i}</text></svg>`);
    tiles.push({ input: svg, left: x, top: y + cell });
    await sleep(120);
  }
  if (tiles.length) {
    await sharp({ create: { width: cols * cell, height: rows * (cell + lab), channels: 3, background: '#ffffff' } })
      .composite(tiles).jpeg({ quality: 72 }).toFile(join(CACHE, 'review', `${theme}.jpg`));
  }
  writeFileSync(candFile, JSON.stringify(all, null, 1));
}
