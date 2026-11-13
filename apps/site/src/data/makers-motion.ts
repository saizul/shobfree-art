/**
 * Maker landing pages added with taxonomy v1.5 (WP20): video & animation, display ads, mind maps. English only
 * (the site is English since WP15). Every claim matches what the editor ships (WP14 tools, WP17 animation + MP4/WebM/GIF
 * export: no audio track). `strip` = gallery listings tried in order for the template strip ('animated' = every
 * template with motion); a page is only built once one of them has templates (lib/makers.ts).
 */
import type { Maker } from './makers';

export const MOTION_MAKERS: Maker[] = [
  {
    slug: 'video-maker',
    cat: 'video',
    presets: ['video-landscape', 'video-vertical', 'presentation'],
    shape: 'landscape',
    strip: ['video', 'animated'],
    en: {
      title: 'Free Online Video Maker — No Sign-up | ShobFree Art',
      description: 'Make short animated videos in your browser: intros, promos, slideshows and countdowns. Download MP4, WebM or GIF. Free, no account, no watermark.',
      h1: 'Free online video maker',
      lead: 'Turn text, shapes and photos into a short animated video and download it as an MP4 — right in your browser.',
      label: 'Video',
      intro: [
        'Most short videos on social media are really animated designs: a headline that slides in, a photo that fades up, a call to action at the end. ShobFree Art builds exactly that. Pick a 16:9 or 9:16 size, add pages like scenes, give each element an entrance, and the editor plays it back as a video.',
        'Everything runs on your device. The video is encoded in your browser and nothing is uploaded, so you can work on a launch before anyone else sees it. Videos have no sound track yet — add music later in your phone’s video app if you need it.',
      ],
      steps: [
        'Choose a landscape (1920 × 1080) or vertical (1080 × 1920) video, or start from an animated template.',
        'Select an element and open Animate: pick how it enters, an optional loop and how it leaves. Set each page’s length and transition.',
        'Press Preview to watch it, then Download → Video or GIF and choose MP4, WebM or GIF and the resolution.',
      ],
      tips: [
        'Keep each scene between 3 and 8 seconds and show one idea per page.',
        'Let the headline arrive first, then the photo, then the details — a staggered reveal is easier to follow.',
        'Use the vertical size for Reels, TikTok and Shorts, and the landscape size for YouTube and slides.',
        'Check the estimated file size in the download dialog; 1080p MP4 is a good default for social media.',
      ],
      faq: [
        { q: 'Which formats can I download?', a: 'MP4 (H.264), WebM and animated GIF. You can pick the resolution from 480p up to 4K for video, and the frame rate.' },
        { q: 'Does the video have sound?', a: 'Not yet. Exports are silent. You can add music or a voice-over afterwards in any video app.' },
        { q: 'Is there a watermark or time limit?', a: 'No watermark. Each page can last up to a minute, and a video can have many pages.' },
        { q: 'Are my videos uploaded anywhere?', a: 'No. The design and the video are made in your browser and saved only on your device.' },
      ],
    },
  },
  {
    slug: 'reel-maker',
    cat: 'reel',
    presets: ['video-vertical', 'story'],
    shape: 'tall',
    strip: ['reel', 'animated'],
    en: {
      title: 'Free Reel & TikTok Video Maker | ShobFree Art',
      description: 'Create vertical 9:16 videos for Instagram Reels, TikTok and YouTube Shorts. Animated text, transitions, MP4 download. Free, no sign-up, no watermark.',
      h1: 'Free Reel and TikTok video maker',
      lead: 'Design a vertical video that moves — tips, product drops, recipes and teasers — and save it as an MP4 for Reels, TikTok and Shorts.',
      label: 'Reel',
      intro: [
        'Reels, TikToks and Shorts all use the same tall 9:16 frame, 1080 × 1920 pixels. The editor opens at that size, keeps your words clear of the app buttons at the top and bottom, and lets you build the reel page by page, like slides that play on their own.',
        'Animate each element with an entrance such as rise, pop or wipe, add a push or zoom transition between pages, then export a silent MP4. Add trending audio inside the app when you post it.',
      ],
      steps: [
        'Start a vertical video or pick an animated reel template.',
        'Write a hook for the first page, add one point per page and finish with a clear call to action.',
        'Preview the timing, then download an MP4 and upload it to Instagram, TikTok or YouTube.',
      ],
      tips: [
        'The first second decides whether people keep watching: put the hook on page one in big type.',
        'Leave the bottom fifth of the frame free of text — captions and buttons cover it in the apps.',
        'Short pages (2–4 seconds) feel faster; use a transition only where the topic changes.',
        'Use the same colours and fonts on every page so the reel feels like one piece.',
      ],
      faq: [
        { q: 'What size is a Reel or TikTok video?', a: '1080 × 1920 pixels (9:16). The same file works for Instagram Reels, Facebook Reels, TikTok and YouTube Shorts.' },
        { q: 'Can I add music?', a: 'Exports are silent for now. Add music in Instagram or TikTok when you post — that also lets you use their licensed tracks.' },
        { q: 'How long can a reel be?', a: 'Each page can be up to a minute and you can add many pages. Most good reels are 7 to 30 seconds.' },
        { q: 'Do I need an Instagram or TikTok login?', a: 'No. You download the MP4 and upload it yourself; ShobFree Art never connects to your accounts.' },
      ],
    },
  },
  {
    slug: 'gif-maker',
    cat: 'gif-sticker',
    presets: ['sticker', 'ig-post', 'video-landscape'],
    shape: 'square',
    strip: ['gif-sticker', 'animated'],
    en: {
      title: 'Free Animated GIF Maker — No Sign-up | ShobFree Art',
      description: 'Make animated GIFs from text, shapes and photos in your browser: stickers, reactions, banners and looping posts. Free, no watermark, nothing uploaded.',
      h1: 'Free animated GIF maker',
      lead: 'Make a looping GIF from your own design — a sticker, a reaction, an animated banner — and see the file size before you download.',
      label: 'GIF',
      intro: [
        'A GIF is the easiest way to add motion where video does not play: chat apps, emails, forums and many websites. Design a frame, give the text and shapes an entrance or a gentle loop, and export it as a GIF that plays again and again.',
        'The encoder runs in your browser and shows an estimated size first, because GIFs grow quickly. Small sizes, few colours and short loops keep files light enough to send anywhere.',
      ],
      steps: [
        'Start with the 500 × 500 sticker size, a square post or a banner, or pick an animated template.',
        'Add text, icons or a photo, then open Animate and choose effects such as pop, bounce, pulse or neon.',
        'Open Download → Video or GIF, choose GIF, set the width and frame rate, and save the file.',
      ],
      tips: [
        'GIFs of 320 to 500 pixels are plenty for chats and emails, and much smaller than full HD.',
        'Flat colours compress far better than photos and gradients.',
        'A loop of 2 to 4 seconds feels lively without making the file heavy.',
        'For long or photo-heavy animations, MP4 is usually 5–10 times smaller than a GIF.',
      ],
      faq: [
        { q: 'Will my GIF loop?', a: 'Yes, by default it loops forever. You can also choose to play it once.' },
        { q: 'How big will the file be?', a: 'The download dialog estimates the size from sample frames before you export, and shows the real size afterwards.' },
        { q: 'Is there a watermark?', a: 'No. GIFs download clean and free.' },
        { q: 'Can I make a GIF with Bangla text?', a: 'Yes. Bangla conjuncts are drawn correctly in every frame, including the typewriter effect.' },
      ],
    },
  },
  {
    slug: 'animated-post-maker',
    cat: 'animated-post',
    presets: ['ig-post', 'ig-portrait', 'fb-post'],
    shape: 'square',
    strip: ['animated-post', 'animated'],
    en: {
      title: 'Free Animated Social Media Post Maker | ShobFree Art',
      description: 'Make Instagram and Facebook posts that move: animated sales, launches, quotes and announcements. Export MP4 or GIF. Free, no sign-up, no watermark.',
      h1: 'Free animated post maker',
      lead: 'Give your next post a little motion — text that slides in, a badge that pops — and share it as a short video or GIF.',
      label: 'Animated post',
      intro: [
        'An animated post stands out in a feed full of still images, yet it is made just like a normal design. Use the square or 4:5 post size, lay out your offer or message, then animate the parts in order: headline first, then the photo, then the price and the button.',
        'Download it as an MP4 to post as a video, or as a GIF for places that do not play video. The still thumbnail of every animated template shows the finished layout, so what you see in the gallery is what people see when the animation settles.',
      ],
      steps: [
        'Pick a square (1080 × 1080) or portrait (1080 × 1350) post, or open an animated post template.',
        'Edit the words, colours and photo, then use Animate → page styles to animate everything in one click, or set each element yourself.',
        'Preview, then download an MP4 or GIF and post it on Instagram, Facebook or LinkedIn.',
      ],
      tips: [
        'Five to eight seconds is enough for a post; make sure the final frame works as a still image too.',
        'Use one loop effect at most, on the thing you want people to tap — like the price or the button.',
        'Typewriter suits short lines; longer sentences read better with a fade or rise.',
        'Portrait 4:5 takes more space in the feed than square.',
      ],
      faq: [
        { q: 'Can I post it as a normal Instagram post?', a: 'Yes. Upload the MP4 as a post (Instagram shows it as a video) or as a Reel.' },
        { q: 'Can I turn any template into an animated post?', a: 'Yes. Open any design, select elements and choose animations, or apply a page style to the whole page.' },
        { q: 'Does it cost anything?', a: 'No. Animation, video and GIF export are free like everything else, with no watermark.' },
        { q: 'Does it work on my phone?', a: 'Yes. Animate and Preview open as bottom sheets on phones; exporting long videos is faster on a computer.' },
      ],
    },
  },
  {
    slug: 'logo-animation-maker',
    cat: 'logo-animation',
    presets: ['video-landscape', 'logo'],
    shape: 'landscape',
    strip: ['logo-animation', 'animated'],
    en: {
      title: 'Free Logo Animation Maker — Logo Intros | ShobFree Art',
      description: 'Animate your logo for video intros, reels and presentations: pop, wipe, neon and spin effects. Download MP4, WebM or GIF. Free, no sign-up.',
      h1: 'Free logo animation maker',
      lead: 'Bring your logo to life in a few seconds — a short reveal for the start or end of your videos.',
      label: 'Logo animation',
      intro: [
        'A logo animation is a two-to-five-second reveal: the mark pops or wipes in, the name follows, maybe a tagline fades up underneath. It makes intros, outros and presentations feel finished.',
        'Build your logo from shapes, icons and text (or place your own logo image), animate each part with a short delay between them, and export it as a 1080p MP4 or a GIF. Everything stays on your device.',
      ],
      steps: [
        'Start a 1920 × 1080 video or open an animated logo template.',
        'Replace the name and colours, or upload your own logo file, and arrange the pieces.',
        'Animate the symbol first, then the name and tagline; preview and download an MP4, WebM or GIF.',
      ],
      tips: [
        'Keep it short: two to four seconds is enough for an intro.',
        'Animate the symbol and the name separately with a small delay — it reads as a reveal, not a jump.',
        'Hold the finished logo for at least a second at the end so it registers.',
        'Use a plain background colour that matches the videos you will put it in.',
      ],
      faq: [
        { q: 'Can I animate a logo I already have?', a: 'Yes. Upload your logo as an image (a PNG with a transparent background works best) and give it an entrance such as pop, wipe or fade.' },
        { q: 'Which effects are there?', a: 'Entrances and exits such as fade, rise, drop, pan, pop, wipe, typewriter, bounce, tumble, stomp and neon, plus loops like breathe, pulse, hop, wobble and spin.' },
        { q: 'Is a transparent background possible?', a: 'Video files are exported with a solid background. Use a background colour that matches your video.' },
        { q: 'Can I use it commercially?', a: 'Yes. You own what you make, and our fonts and icons are open-licence and allow commercial use.' },
      ],
    },
  },
  {
    slug: 'display-ad-maker',
    cat: 'display-ad',
    presets: ['ad-mrec', 'ad-leaderboard', 'ad-skyscraper', 'ad-halfpage', 'ad-billboard'],
    shape: 'wide',
    strip: ['display-ad', 'banner'],
    en: {
      title: 'Free Display Ad & Banner Ad Maker | ShobFree Art',
      description: 'Design web banner ads in the standard sizes: 300×250, 728×90, 160×600, 300×600 and 970×250. PNG, JPG or animated GIF. Free, no sign-up.',
      h1: 'Free display ad maker',
      lead: 'Make banner ads in every standard size from one idea — a clear offer, your brand and one button.',
      label: 'Display ad',
      intro: [
        'Display ads appear in fixed slots on websites, so the size matters more than anything. The editor has the common slots ready: medium rectangle 300 × 250, leaderboard 728 × 90, skyscraper 160 × 600, half page 300 × 600 and billboard 970 × 250.',
        'Design the rectangle first, then make copies at the other sizes and rearrange. Export each as a PNG or JPG, or add a short animation and export a GIF for networks that accept animated banners.',
      ],
      steps: [
        'Pick an ad size (start with 300 × 250, the most common one) or a display ad template.',
        'Add your logo, a short headline, the offer and a button-style call to action.',
        'Download PNG or JPG, or animate and download a GIF; repeat for each size you need.',
      ],
      tips: [
        'One message per ad: a short headline, the offer and the button — nothing else.',
        'Make the button look like a button: a solid colour that contrasts with the background.',
        'Leaderboards are very short, so put everything on one line.',
        'Many ad networks limit file size (often around 150 KB); check the size before you download.',
      ],
      faq: [
        { q: 'Which ad sizes are included?', a: '300 × 250, 728 × 90, 160 × 600, 300 × 600 and 970 × 250 pixels, plus a general web banner size.' },
        { q: 'Can I make animated banner ads?', a: 'Yes. Animate the elements and export a GIF, or an MP4 for platforms that accept video ads.' },
        { q: 'Will the ad have a watermark?', a: 'No. Downloads are clean and free.' },
        { q: 'Do you run or buy the ads for me?', a: 'No. ShobFree Art only makes the image; you upload it to your ad network or website.' },
      ],
    },
  },
  {
    slug: 'mind-map-maker',
    cat: 'diagram',
    presets: ['presentation', 'a4-landscape'],
    shape: 'landscape',
    strip: ['diagram'],
    en: {
      title: 'Free Mind Map & Diagram Maker — No Sign-up | ShobFree Art',
      description: 'Draw mind maps, flowcharts, org charts and timelines in your browser with shapes, arrows and sticky notes. PNG, PDF or SVG. Free, no sign-up.',
      h1: 'Free mind map and diagram maker',
      lead: 'Plan an idea, a process or a team on one page — boxes, arrows and notes you can move around freely.',
      label: 'Mind map',
      intro: [
        'A mind map puts one topic in the middle and branches ideas out around it; a flowchart shows steps in order; an org chart shows who works with whom. All of them are boxes, lines and short labels, and the editor has the pieces ready: shapes, elbow and curved arrows, sticky notes and tables.',
        'Use the slide size for screens and the A4 landscape size for printing. Export a PNG for chats, a PDF for printing or an SVG that stays sharp at any size.',
      ],
      steps: [
        'Start a blank diagram or pick a mind map, flowchart, timeline or org chart template.',
        'Add shapes and sticky notes for each idea, then join them with arrows from the Tools panel.',
        'Colour-code the branches, then download as PNG, PDF or SVG.',
      ],
      tips: [
        'Keep labels to a few words; put details in a note under the box.',
        'Give each branch of a mind map its own colour so it can be followed at a glance.',
        'Line boxes up in rows and columns — tidy diagrams are easier to read.',
        'Use the page grid for flowcharts so steps keep the same spacing.',
      ],
      faq: [
        { q: 'Can I make a flowchart too?', a: 'Yes. Use shapes for steps and decisions and elbow arrows to connect them. Templates for flowcharts, timelines, SWOT grids and org charts are in the gallery.' },
        { q: 'Which formats can I download?', a: 'PNG, JPG, WebP, SVG and PDF, including a print PDF.' },
        { q: 'Can several people edit at once?', a: 'Not in real time. You can send a share link that opens a copy of the diagram in another browser.' },
        { q: 'Is it free?', a: 'Yes, completely: no account, no watermark and no limits on boxes or pages.' },
      ],
    },
  },
];
