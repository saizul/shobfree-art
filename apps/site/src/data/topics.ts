/** Hand-written intro for each theme page /templates/topic/<id>/ (unique copy per page, English). */
export const TOPIC_COPY: Record<string, { h: string; intro: string }> = {
  business: { h: 'Business templates', intro: 'Cards, letterheads, decks, notices and social posts for offices, agencies and small firms. Swap in your logo and colours and everything stays on-brand.' },
  marketing: { h: 'Marketing templates', intro: 'Launch posts, offers, flyers and banners built to grab attention fast. Big headlines, clear prices and space for your call to action.' },
  ecommerce: { h: 'E-commerce & product templates', intro: 'Product drops, price tags, delivery notices and shop banners for online sellers and Facebook shops. Drop in a product photo and post.' },
  technology: { h: 'Technology templates', intro: 'Clean, modern designs for apps, software, IT services and tech talks — screens, gradients and sharp type that feel current.' },
  science: { h: 'Science & data templates', intro: 'Infographics, fact cards and report covers that make numbers and research easy to read at a glance.' },
  news: { h: 'News & media templates', intro: 'Announcements, notices, podcast covers, thumbnails and newsletters for channels, pages and organisations that publish often.' },
  politics: { h: 'Campaign & civic templates', intro: 'National days, community notices and awareness campaigns with clear, respectful layouts for public messages.' },
  education: { h: 'Education templates', intro: 'Worksheets, certificates, class routines, admission notices and course posts for schools, coaching centres and teachers.' },
  health: { h: 'Health & medical templates', intro: 'Clinic posts, health tips, doctor profiles and awareness flyers in calm, trustworthy colours.' },
  fitness: { h: 'Fitness & sports templates', intro: 'Gym offers, match days, tournaments and training plans with energetic type and strong contrast.' },
  beauty: { h: 'Beauty & salon templates', intro: 'Salon menus, skincare launches, bridal packages and makeover offers with soft, polished styling.' },
  fashion: { h: 'Fashion templates', intro: 'Lookbooks, new-arrival posts, boutique sales and T-shirt designs for clothing brands and tailors.' },
  lifestyle: { h: 'Lifestyle templates', intro: 'Planners, calendars, home and garden posts, photo collages and everyday social content with a personal feel.' },
  food: { h: 'Food & drink templates', intro: 'Menus, café specials, recipes, iftar offers and restaurant posts that make every dish look delicious.' },
  travel: { h: 'Travel templates', intro: 'Tour packages, trip posters, postcards and travel vlogs with room for big, beautiful photos.' },
  'real-estate': { h: 'Real estate templates', intro: 'Flat-for-rent posts, property listings, open-house flyers and agent cards with clear facts and prices.' },
  finance: { h: 'Finance templates', intro: 'Invoices, price lists, savings tips and banking notices laid out for clarity and trust.' },
  music: { h: 'Music & events templates', intro: 'Concert posters, event tickets, festival flyers and programme cards that set the mood before the doors open.' },
  gaming: { h: 'Gaming templates', intro: 'Stream thumbnails, tournament posts and channel art with bold colour and punchy type.' },
  kids: { h: 'Kids & family templates', intro: 'Playful worksheets, birthday cards, baby announcements and family greetings in bright, friendly colours.' },
  nature: { h: 'Nature & environment templates', intro: 'Green campaigns, plant shops, farm posts and earth-friendly messages with fresh, natural palettes.' },
  love: { h: 'Love & romance templates', intro: 'Wedding cards, anniversary wishes, save-the-dates and love notes with elegant, heartfelt designs.' },
  celebration: { h: 'Celebration & party templates', intro: 'Birthdays, festivals, new year, Eid, Boishakh and every happy occasion — greetings and invitations ready to share.' },
  memorial: { h: 'Memorial & tribute templates', intro: 'Condolence messages, tributes and remembrance days designed with quiet, dignified care.' },
  motivation: { h: 'Motivation & quote templates', intro: 'Quote cards, tips and inspiring posts with beautiful typography for daily sharing.' },
  humor: { h: 'Humor & meme templates', intro: 'Meme layouts and light-hearted posts — add your own picture and caption in seconds.' },
  religion: { h: 'Faith & religion templates', intro: 'Eid, Ramadan, Puja, Christmas and Jummah greetings with respectful, festive designs.' },
  nonprofit: { h: 'Nonprofit & charity templates', intro: 'Volunteer calls, fundraising posts, blood donation drives and NGO reports that move people to help.' },
  minimal: { h: 'Minimal templates', intro: 'Calm, uncluttered layouts with lots of white space and refined type — less, but better.' },
  bold: { h: 'Bold & vibrant templates', intro: 'Loud colours, chunky headlines and high contrast for posts that stop the scroll.' },
  elegant: { h: 'Elegant & luxury templates', intro: 'Gold accents, serif type and graceful spacing for weddings, galas and premium brands.' },
  retro: { h: 'Retro & vintage templates', intro: 'Folk motifs, classic type and nostalgic textures inspired by days gone by.' },
};

export function topicCopy(id: string, name: string) {
  return TOPIC_COPY[id] ?? { h: `${name} templates`, intro: `Original, editable ${name.toLowerCase()} templates in many formats. Click any design to preview it.` };
}
