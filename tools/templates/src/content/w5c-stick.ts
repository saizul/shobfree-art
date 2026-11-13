/** W5-C GIF stickers: 80 looping stickers on a transparent background. Faces are our own drawings; all words original. */
import type { Entry } from '../catalog.ts';
import { gs } from './w5c-tags.ts';

const R = ['reaction', 'reaction gif', 'emoji', 'face', 'expression', 'chat', 'messenger'];
const B = ['badge', 'label', 'shop sticker', 'product sticker', 'small business'];

export const W5C_STICK: Entry[] = [
  /* ---------- faces ---------- */
  gs('gs5c-face-happy', 's5Face', 'sunshine', 'Happy Face Sticker', ['humor', 'social'], [...R, 'happy', 'smile', 'smiley', 'yellow face'], { labels: { mood: 'happy' } }),
  gs('gs5c-face-haha', 's5Face', 'coral', 'Haha Laughing Face Sticker', ['humor', 'social'], [...R, 'laugh', 'haha', 'lol', 'funny'], { head: 'HAHA', labels: { mood: 'laugh' } }),
  gs('gs5c-face-tears', 's5Face', 'sky', 'Crying Laughing Face Sticker', ['humor'], [...R, 'tears of joy', 'laughing', 'so funny', 'dead'], { labels: { mood: 'tears' } }),
  gs('gs5c-face-wow', 's5Face', 'royal', 'Wow Surprised Face Sticker', ['humor', 'social'], [...R, 'wow', 'surprised', 'shocked', 'omg'], { head: 'WOW', labels: { mood: 'wow', skin: 'peach' } }),
  gs('gs5c-face-ohno', 's5Face', 'sky', 'Oh No Sad Face Sticker', ['humor'], [...R, 'sad', 'oh no', 'upset', 'crying'], { head: 'Oh no', labels: { mood: 'sad', skin: 'sky' } }),
  gs('gs5c-face-love', 's5Face', 'candy', 'Heart Eyes Love It Sticker', ['love', 'humor'], [...R, 'love', 'heart eyes', 'in love', 'adore'], { head: 'Love it', labels: { mood: 'love', skin: 'rose' } }),
  gs('gs5c-face-chill', 's5Face', 'ocean', 'Cool Sunglasses Face Sticker', ['humor', 'social'], [...R, 'cool', 'chill', 'sunglasses', 'relaxed'], { head: 'Chill', labels: { mood: 'cool', skin: 'mint' } }),
  gs('gs5c-face-wink', 's5Face', 'lime', 'Winking Face Sticker', ['humor'], [...R, 'wink', 'playful', 'cheeky', 'tongue out'], { labels: { mood: 'wink', skin: 'lime' } }),
  gs('gs5c-face-hmm', 's5Face', 'lavender', 'Hmm Thinking Face Sticker', ['humor', 'education'], [...R, 'thinking', 'hmm', 'question', 'curious'], { head: 'Hmm...', labels: { mood: 'think', skin: 'lilac' } }),
  gs('gs5c-face-sleepy', 's5Face', 'midnight', 'Sleepy Snoring Face Sticker', ['humor', 'lifestyle'], [...R, 'sleepy', 'tired', 'good night', 'zzz', 'snore'], { labels: { mood: 'sleepy', skin: 'lilac' } }),
  gs('gs5c-face-ugh', 's5Face', 'crimson', 'Ugh Grumpy Face Sticker', ['humor'], [...R, 'grumpy', 'annoyed', 'ugh', 'mad', 'monday'], { head: 'Ugh', labels: { mood: 'grumpy', skin: 'peach' } }),
  gs('gs5c-face-yay', 's5Face', 'sunshine', 'Party Hat Yay Face Sticker', ['celebration', 'humor'], [...R, 'party', 'yay', 'celebrate', 'birthday', 'hooray'], { head: 'Yay!', labels: { mood: 'party' } }),
  gs('gs5c-face-hehe', 's5Face', 'blush', 'Blushing Hehe Face Sticker', ['love', 'humor'], [...R, 'shy', 'blush', 'hehe', 'cute', 'aww'], { head: 'Hehe', labels: { mood: 'shy', skin: 'peach' } }),
  gs('gs5c-face-oops', 's5Face', 'mint', 'Oops Nervous Face Sticker', ['humor', 'social'], [...R, 'oops', 'nervous', 'awkward', 'sorry', 'yikes'], { head: 'Oops', labels: { mood: 'nervous', skin: 'mint' } }),

  /* ---------- face + word ---------- */
  gs('gs5c-fw-lol', 's5FaceWord', 'coral', 'LOL Word Sticker With Face', ['humor', 'social'], [...R, 'lol', 'laugh out loud', 'funny', 'text sticker'], { head: 'LOL', labels: { mood: 'laugh' } }),
  gs('gs5c-fw-omg', 's5FaceWord', 'royal', 'OMG Word Sticker With Face', ['humor', 'social'], [...R, 'omg', 'oh my gosh', 'shocked', 'text sticker'], { head: 'OMG', labels: { mood: 'wow' } }),
  gs('gs5c-fw-nope', 's5FaceWord', 'crimson', 'Nope Word Sticker', ['humor'], [...R, 'nope', 'no way', 'refuse', 'text sticker'], { head: 'NOPE', labels: { mood: 'grumpy', skin: 'peach' } }),
  gs('gs5c-fw-yay', 's5FaceWord', 'candy', 'Yay Party Word Sticker', ['celebration', 'humor'], [...R, 'yay', 'party', 'hooray', 'excited'], { head: 'YAY!', labels: { mood: 'party', ink: '#7c3aed' } }),
  gs('gs5c-fw-same', 's5FaceWord', 'sky', 'Same Mood Word Sticker', ['humor', 'social'], [...R, 'same', 'relatable', 'mood', 'me too'], { head: 'SAME', labels: { mood: 'meh', skin: 'sky' } }),
  gs('gs5c-fw-brb', 's5FaceWord', 'lavender', 'BRB Be Right Back Sticker', ['humor', 'social'], [...R, 'brb', 'be right back', 'away', 'nap'], { head: 'BRB', sub: 'be right back', labels: { mood: 'sleepy', skin: 'lilac' } }),
  gs('gs5c-fw-sorry', 's5FaceWord', 'ocean', 'Sorry Sad Word Sticker', ['humor', 'love'], [...R, 'sorry', 'apology', 'my bad', 'sad'], { head: 'Sorry', labels: { mood: 'sad', skin: 'sky', sf: 'script' } }),
  gs('gs5c-fw-cute', 's5FaceWord', 'blush', 'So Cute Word Sticker', ['love', 'humor'], [...R, 'cute', 'adorable', 'aww', 'love it'], { head: 'CUTE!', labels: { mood: 'love', skin: 'rose', ink: '#e11d48' } }),

  /* ---------- word on shape ---------- */
  gs('gs5c-word-yes', 's5Word', 'lime', 'Yes Burst Sticker', ['motivation', 'humor'], ['yes', 'agree', 'win', 'text sticker', 'burst', 'excited'], { head: 'YES!', labels: { bg: '#22c55e' } }),
  gs('gs5c-word-wow', 's5Word', 'sunshine', 'Wow Starburst Sticker', ['humor', 'social'], ['wow', 'amazing', 'comic', 'pop art', 'burst'], { head: 'WOW', labels: { bg: '#ffb703', sf: 'bungee' } }),
  gs('gs5c-word-sale', 's5Word', 'crimson', 'Sale Seal Sticker', ['ecommerce', 'marketing'], [...B, 'sale', 'discount', 'offer', 'seal'], { head: 'SALE', sub: 'today only', labels: { shape: 'seal', bg: '#e11d48' } }),
  gs('gs5c-word-new', 's5Word', 'royal', 'New Star Sticker', ['ecommerce', 'marketing'], [...B, 'new', 'just in', 'new arrival', 'star'], { head: 'NEW', labels: { shape: 'star', bg: '#7c3aed' } }),
  gs('gs5c-word-thanks', 's5Word', 'coral', 'Thank You Circle Sticker', ['business', 'social'], ['thank you', 'thanks', 'gratitude', 'packaging', 'circle'], { head: 'Thank you', labels: { shape: 'circle', bg: '#f97316', sf: 'script', fx: 'wobble' } }),
  gs('gs5c-word-ship', 's5Word', 'ocean', 'Free Shipping Seal Sticker', ['ecommerce'], [...B, 'free shipping', 'delivery', 'online shop', 'seal'], { head: 'Free shipping', labels: { shape: 'seal', bg: '#0e7490' } }),
  gs('gs5c-word-go', 's5Word', 'sky', 'Go Go Go Burst Sticker', ['motivation', 'fitness'], ['go', 'start', 'lets go', 'hype', 'burst'], { head: "LET'S GO", labels: { bg: '#2563eb', sf: 'anton' } }),
  gs('gs5c-word-congrats', 's5Word', 'candy', 'Congrats Star Sticker', ['celebration'], ['congrats', 'congratulations', 'well done', 'proud', 'star'], { head: 'Congrats!', labels: { shape: 'star', bg: '#db2777', sf: 'script' } }),
  gs('gs5c-word-ok', 's5Word', 'mint', 'OK Circle Sticker', ['humor', 'social'], ['ok', 'okay', 'alright', 'agree', 'circle'], { head: 'OK!', labels: { shape: 'circle', bg: '#10b981', fx: 'hop' } }),
  gs('gs5c-word-hello', 's5Word', 'terracotta', 'Hello Burst Sticker', ['social', 'business'], ['hello', 'hi', 'welcome', 'greeting', 'burst'], { head: 'Hello!', labels: { bg: '#c2410c', sf: 'round' } }),

  /* ---------- badges ---------- */
  gs('gs5c-badge-new', 's5Badge', 'royal', 'Just Dropped Badge Sticker', ['ecommerce', 'marketing'], [...B, 'new', 'just dropped', 'new product', 'round badge'], { head: 'NEW', sub: 'just dropped', labels: { bg: '#6d28d9' } }),
  gs('gs5c-badge-best', 's5Badge', 'sunshine', 'Best Seller Badge Sticker', ['ecommerce'], [...B, 'best seller', 'popular', 'customer favourite', 'round badge'], { head: 'BEST SELLER', sub: 'customer pick', labels: { bg: '#f59e0b' } }),
  gs('gs5c-badge-hand', 's5Badge', 'terracotta', 'Handmade Badge Sticker', ['ecommerce', 'business'], [...B, 'handmade', 'crafted', 'artisan', 'round badge'], { head: '100%', sub: 'handmade', labels: { bg: '#9a3412' } }),
  gs('gs5c-badge-est', 's5Badge', 'forest', 'Small Shop Est Badge Sticker', ['business'], [...B, 'established', 'small shop', 'local business', 'round badge'], { head: 'EST. 2026', sub: 'small shop', labels: { bg: '#166534' } }),
  gs('gs5c-badge-limited', 's5Badge', 'mono', 'Limited Edition Badge Sticker', ['ecommerce', 'fashion'], [...B, 'limited edition', 'exclusive', 'drop', 'round badge'], { head: 'LIMITED', sub: 'edition', labels: { bg: '#18181b' } }),
  gs('gs5c-badge-eco', 's5Badge', 'mint', 'Eco Friendly Badge Sticker', ['nature', 'ecommerce'], [...B, 'eco friendly', 'sustainable', 'green', 'round badge'], { head: 'ECO', sub: 'friendly pack', labels: { bg: '#15803d' } }),
  gs('gs5c-badge-vip', 's5Badge', 'ivory', 'VIP Members Badge Sticker', ['business', 'marketing'], [...B, 'vip', 'members', 'loyalty', 'round badge'], { head: 'VIP', sub: 'members only', labels: { bg: '#a16207' } }),

  /* ---------- arrows ---------- */
  gs('gs5c-arrow-bio', 's5Arrow', 'candy', 'Link in Bio Arrow Sticker', ['marketing', 'social'], ['link in bio', 'arrow', 'pointer', 'story sticker', 'call to action'], { head: 'Link in bio', labels: { bg: '#ec4899' } }),
  gs('gs5c-arrow-tap', 's5Arrow', 'sky', 'Tap Here Arrow Sticker', ['marketing', 'social'], ['tap here', 'arrow', 'click', 'pointer', 'call to action'], { head: 'Tap here!', labels: { bg: '#2563eb', dir: 'left' } }),
  gs('gs5c-arrow-look', 's5Arrow', 'sunshine', 'Look Here Arrow Sticker', ['humor', 'social'], ['look', 'look here', 'arrow', 'attention', 'pointer'], { head: 'Look!', labels: { bg: '#f59e0b' } }),
  gs('gs5c-arrow-post', 's5Arrow', 'coral', 'New Post Arrow Sticker', ['marketing', 'social'], ['new post', 'arrow', 'story sticker', 'announcement', 'pointer'], { head: 'New post', labels: { bg: '#f97316', dir: 'left', sf: 'hand' } }),
  gs('gs5c-arrow-shop', 's5Arrow', 'mint', 'Shop Now Arrow Sticker', ['ecommerce', 'marketing'], ['shop now', 'arrow', 'buy', 'call to action', 'pointer'], { head: 'Shop now', labels: { bg: '#059669', sf: 'chunk' } }),
  gs('gs5c-arrow-me', 's5Arrow', 'lavender', 'That Is Me Arrow Sticker', ['humor', 'social'], ['me', 'thats me', 'arrow', 'funny', 'pointer'], { head: "That's me", labels: { bg: '#8b5cf6', dir: 'left', sf: 'hand' } }),

  /* ---------- bubbles ---------- */
  gs('gs5c-bubble-typing', 's5Bubble', 'sky', 'Typing Dots Bubble Sticker', ['social', 'humor'], ['typing', 'speech bubble', 'chat', 'message', 'dots'], { head: 'Typing', labels: { dots: '1', bg: '#ffffff' } }),
  gs('gs5c-bubble-thanks', 's5Bubble', 'coral', 'Thank You Bubble Sticker', ['social', 'business'], ['thank you', 'speech bubble', 'thanks', 'grateful', 'chat'], { head: 'Thank you!', labels: { bg: '#fff7ed', heart: '#f97316' } }),
  gs('gs5c-bubble-hi', 's5Bubble', 'mint', 'Hi There Bubble Sticker', ['social'], ['hi', 'hello', 'speech bubble', 'greeting', 'chat'], { head: 'Hi there!', labels: { bg: '#10b981', tail: 'right', heart: '#ffffff' } }),
  gs('gs5c-bubble-job', 's5Bubble', 'sunshine', 'Good Job Bubble Sticker', ['motivation', 'education'], ['good job', 'well done', 'speech bubble', 'praise', 'teacher'], { head: 'Good job!', labels: { bg: '#facc15', heart: '#ef4444' } }),
  gs('gs5c-bubble-miss', 's5Bubble', 'blush', 'Miss You Bubble Sticker', ['love', 'social'], ['miss you', 'speech bubble', 'love', 'long distance', 'chat'], { head: 'Miss you', labels: { bg: '#fbcfe8', tail: 'right', heart: '#e11d48', sf: 'script' } }),
  gs('gs5c-bubble-call', 's5Bubble', 'royal', 'Call Me Bubble Sticker', ['social'], ['call me', 'speech bubble', 'phone', 'chat', 'message'], { head: 'Call me?', labels: { bg: '#7c3aed', heart: '#fde047' } }),
  gs('gs5c-bubble-omw', 's5Bubble', 'ocean', 'On My Way Bubble Sticker', ['social', 'travel'], ['on my way', 'omw', 'speech bubble', 'coming', 'dots'], { head: 'On my way', labels: { dots: '1', bg: '#e0f2fe', tail: 'right' } }),

  /* ---------- ribbons ---------- */
  gs('gs5c-ribbon-best', 's5Ribbon', 'crimson', 'Best Seller Ribbon Sticker', ['ecommerce'], [...B, 'best seller', 'ribbon', 'banner', 'popular'], { head: 'BEST SELLER', labels: { bg: '#dc2626' } }),
  gs('gs5c-ribbon-top', 's5Ribbon', 'sunshine', 'Top Rated Ribbon Sticker', ['ecommerce', 'business'], [...B, 'top rated', 'ribbon', 'reviews', 'quality'], { head: 'TOP RATED', sub: 'by our customers', labels: { bg: '#d97706' } }),
  gs('gs5c-ribbon-justin', 's5Ribbon', 'ocean', 'Just In Ribbon Sticker', ['ecommerce', 'fashion'], [...B, 'just in', 'new arrival', 'ribbon', 'new stock'], { head: 'JUST IN', labels: { bg: '#0f766e' } }),
  gs('gs5c-ribbon-gift', 's5Ribbon', 'candy', 'Gift Idea Ribbon Sticker', ['ecommerce', 'celebration'], [...B, 'gift idea', 'present', 'ribbon', 'holiday shopping'], { head: 'GIFT IDEA', sub: 'wrap it up', labels: { bg: '#be185d' } }),
  gs('gs5c-ribbon-staff', 's5Ribbon', 'forest', 'Staff Pick Ribbon Sticker', ['business', 'ecommerce'], [...B, 'staff pick', 'recommended', 'ribbon', 'bookshop'], { head: 'STAFF PICK', labels: { bg: '#166534' } }),

  /* ---------- hearts ---------- */
  gs('gs5c-heart-love', 's5Heart', 'candy', 'Beating Heart Love Sticker', ['love'], ['heart', 'love', 'beating heart', 'romance', 'valentine'], { head: 'Love' }),
  gs('gs5c-heart-xoxo', 's5Heart', 'blush', 'XOXO Heart Sticker', ['love', 'social'], ['heart', 'xoxo', 'hugs and kisses', 'love', 'chat'], { head: 'xoxo', labels: { bg: '#f472b6' } }),
  gs('gs5c-heart-thanks', 's5Heart', 'coral', 'Thanks Heart Sticker', ['business', 'love'], ['heart', 'thanks', 'thank you', 'grateful', 'customers'], { head: 'Thanks!', labels: { bg: '#f97316' } }),
  gs('gs5c-heart-cutie', 's5Heart', 'lavender', 'Cutie Heart Sticker', ['love', 'kids'], ['heart', 'cutie', 'cute', 'baby', 'sweet'], { head: 'cutie', labels: { bg: '#a855f7', sf: 'round' } }),
  gs('gs5c-heart-plain', 's5Heart', 'crimson', 'Red Heart Pulse Sticker', ['love'], ['heart', 'red heart', 'pulse', 'like', 'love'], { labels: { bg: '#e11d48' } }),

  /* ---------- stars ---------- */
  gs('gs5c-stars-five', 's5Stars', 'sunshine', 'Five Star Rating Sticker', ['business', 'ecommerce'], ['five stars', 'rating', 'review', '5 star', 'customer review'], { head: '5 / 5', sub: 'Loved it!' }),
  gs('gs5c-stars-rated', 's5Stars', 'midnight', 'Rated 4.9 Stars Sticker', ['business'], ['rating', 'stars', 'review score', 'reviews', 'trusted'], { head: '4.9 rating', labels: { bg: '#1e293b' } }),
  gs('gs5c-stars-review', 's5Stars', 'coral', 'Top Review Stars Sticker', ['ecommerce', 'food'], ['review', 'stars', 'top review', 'testimonial', 'feedback'], { head: 'Top review', sub: 'thank you!', labels: { bg: '#ea580c' } }),
  gs('gs5c-stars-try', 's5Stars', 'mint', 'Must Try Stars Sticker', ['food', 'lifestyle'], ['must try', 'stars', 'recommend', 'food review', 'rating'], { head: 'Must try', labels: { bg: '#059669' } }),

  /* ---------- live / status ---------- */
  gs('gs5c-live-live', 's5Live', 'crimson', 'Live Now Blinking Sticker', ['social', 'marketing'], ['live', 'live now', 'streaming', 'broadcast', 'blinking dot'], { head: 'LIVE', sub: 'join us now' }),
  gs('gs5c-live-onair', 's5Live', 'midnight', 'On Air Sticker', ['music', 'social'], ['on air', 'radio', 'podcast', 'live show', 'blinking dot'], { head: 'ON AIR', labels: { bg: '#f59e0b', dot: '#b91c1c' } }),
  gs('gs5c-live-rec', 's5Live', 'mono', 'REC Recording Sticker', ['social', 'technology'], ['rec', 'recording', 'camera', 'vlog', 'blinking dot'], { head: 'REC', labels: { bg: '#18181b', dot: '#ef4444' } }),
  gs('gs5c-live-newpost', 's5Live', 'royal', 'New Post Alert Sticker', ['social', 'marketing'], ['new post', 'alert', 'notification', 'story sticker', 'blinking dot'], { head: 'NEW POST', sub: 'go check it out', labels: { bg: '#7c3aed', dot: '#fde047' } }),
  gs('gs5c-live-open', 's5Live', 'mint', 'Open Now Sticker', ['business', 'food'], ['open', 'open now', 'shop open', 'cafe', 'blinking dot'], { head: 'OPEN', sub: 'come on in', labels: { bg: '#059669', dot: '#bbf7d0', ring: 'off' } }),

  /* ---------- check / cross ---------- */
  gs('gs5c-check-done', 's5Check', 'mint', 'Done Check Sticker', ['business', 'motivation'], ['done', 'check', 'completed', 'tick', 'to do'], { head: 'Done!' }),
  gs('gs5c-check-approved', 's5Check', 'sky', 'Approved Check Sticker', ['business'], ['approved', 'check', 'ok', 'tick', 'confirmed'], { head: 'Approved', labels: { bg: '#2563eb' } }),
  gs('gs5c-check-nope', 's5Check', 'crimson', 'Nope Cross Sticker', ['humor'], ['nope', 'cross', 'no', 'wrong', 'denied'], { head: 'Nope', labels: { kind: 'cross' } }),
  gs('gs5c-check-booked', 's5Check', 'royal', 'Booked Check Sticker', ['business', 'travel'], ['booked', 'check', 'reservation', 'sold out', 'confirmed'], { head: 'Booked', labels: { bg: '#7c3aed' } }),

  /* ---------- scores ---------- */
  gs('gs5c-score-100', 's5Score', 'crimson', 'Hundred Points Sticker', ['humor', 'motivation'], ['100', 'hundred', 'perfect', 'keep it 100', 'score'], { head: '100' }),
  gs('gs5c-score-ten', 's5Score', 'royal', 'Ten Out of Ten Sticker', ['humor', 'food'], ['10/10', 'ten out of ten', 'rating', 'perfect score', 'review'], { head: '10/10', sub: 'would recommend', labels: { ink: '#6d28d9' } }),
  gs('gs5c-score-plus', 's5Score', 'ocean', 'Plus One Sticker', ['social', 'business'], ['+1', 'plus one', 'agree', 'upvote', 'me too'], { head: '+1', labels: { ink: '#0e7490', sf: 'chunk' } }),

  /* ---------- sky ---------- */
  gs('gs5c-sky-morning', 's5Sky', 'sunshine', 'Good Morning Sun Sticker', ['lifestyle', 'motivation'], ['good morning', 'sun', 'sunshine', 'morning greeting', 'rise and shine'], { head: 'Good morning' }),
  gs('gs5c-sky-night', 's5Sky', 'lavender', 'Good Night Moon Sticker', ['lifestyle'], ['good night', 'moon', 'stars', 'sweet dreams', 'bedtime'], { head: 'Good night', labels: { kind: 'night' } }),
];
