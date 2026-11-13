/** W5-G album covers (40, 3000 x 3000). Every artist, label and track name is fictional; no real album art imitated. */
import type { Entry } from '../catalog.ts';
import { alb } from './w5g-tags.ts';

export const W5G_ALBUM: Entry[] = [
  /* ---------- Swiss grid ---------- */
  alb('al5g-swiss-signal', 'a5Swiss', 'mono', 'grotesk-plex', 'Swiss Grid Electronic Album Cover', 'minimal', ['electronic', 'techno', 'swiss design', 'grid', 'geometric', 'modern'], {
    name: 'Kite Theory', head: 'Signal Path', kicker: 'LP', date: '2027', items: ['Low Orbit', 'Handshake', 'Grey Noon', 'Relay', 'Afterimage', 'Signal Path'], labels: { a: '#e63b2e', b: '#1e4bd2' } }),
  alb('al5g-swiss-citrus', 'a5Swiss', 'sunshine', 'jakarta-jakarta', 'Bold Grid Pop Album Cover', ['bold', 'minimal'], ['pop', 'indie pop', 'grid', 'geometric', 'colourful'], {
    name: 'June Avenue', head: 'Citrus Hours', kicker: 'EP', date: '2026', items: ['Lemonade Sky', 'Bike Bell', 'Corner Shop', 'Citrus Hours'], labels: { bg: '#ffd23f', a: '#ff5b2e', b: '#2a9d8f' } }),
  alb('al5g-swiss-mono', 'a5Swiss', 'midnight', 'grotesk-plex', 'Dark Minimal Grid Album Cover', 'minimal', ['ambient', 'electronic', 'dark', 'minimal', 'grid'], {
    name: 'Halden', head: 'Quiet Machines', kicker: 'Album', date: '2027', items: ['Standby', 'Hum', 'Cold Start', 'Server Room', 'Sleep Mode'], labels: { a: '#38bdf8', b: '#f472b6' } }),
  alb('al5g-swiss-jazz', 'a5Swiss', 'ivory', 'dmserif-dmsans', 'Modern Jazz Grid Album Cover', ['minimal', 'elegant'], ['jazz', 'modern jazz', 'quartet', 'grid', 'mid century'], {
    name: 'The Mercer Quartet', head: 'Blue Hour Sessions', kicker: 'Live', date: '1964 / 2027', items: ['Night Ferry', 'Mercer Blues', 'Slow Rain', 'Lantern Walk', 'Last Set'], labels: { bg: '#f3ead7', a: '#1f4e79', b: '#d9822b', hf: 'dm-serif-display' } }),
  alb('al5g-swiss-forest', 'a5Swiss', 'forest', 'jakarta-jakarta', 'Green Geometric Folk Album Cover', ['nature', 'minimal'], ['folk', 'acoustic', 'geometric', 'green', 'indie folk'], {
    name: 'Alder & Ash', head: 'Field Recordings', kicker: 'EP', date: '2027', items: ['Moss', 'Northern Gate', 'Woodsmoke', 'Field Recordings'] }),

  /* ---------- retro sun ---------- */
  alb('al5g-sun-drive', 'a5Sun', 'dusk', 'grotesk-plex', 'Synthwave Night Drive Album Cover', 'retro', ['synthwave', 'retrowave', '80s', 'neon', 'outrun', 'electronic'], {
    name: 'Neon Atlas', head: 'Night Drive', kicker: 'Original soundtrack' }),
  alb('al5g-sun-coast', 'a5Sun', 'coral', 'grotesk-plex', 'Sunset Coast Retro Album Cover', ['retro', 'travel'], ['synth pop', 'retro', 'sunset', 'summer', 'vaporwave'], {
    name: 'Palm Static', head: 'Coastline 86', kicker: 'Album', labels: { bg: '#2b0f3a', b: '#c2306b', a: '#ffb347', hf: 'righteous' } }),
  alb('al5g-sun-arcade', 'a5Sun', 'midnight', 'grotesk-plex', 'Arcade Synth Album Cover', 'retro', ['chiptune', 'synthwave', 'arcade', 'retro', 'electronic'], {
    name: 'Pixel Harbor', head: 'High Score', kicker: 'EP', labels: { bg: '#071a3d', b: '#0f5a8a', a: '#3ee8ff', hf: 'orbit' } }),
  alb('al5g-sun-desert', 'a5Sun', 'terracotta', 'grotesk-plex', 'Desert Sun Psych Rock Album Cover', ['retro', 'nature'], ['psychedelic rock', 'desert rock', 'retro', 'sunset', '70s'], {
    name: 'Mesa Velvet', head: 'Heat Mirage', kicker: 'LP', labels: { bg: '#3a1408', b: '#9c3d16', a: '#ffcc4d', hf: 'shrikhand' } }),

  /* ---------- duotone photo ---------- */
  alb('al5g-duo-city', 'a5Duotone', 'midnight', 'playfair-lato', 'Duotone City Night Album Cover', ['lifestyle', 'bold'], ['hip hop', 'rap', 'city', 'duotone', 'urban', 'photo cover'], {
    name: 'Sol Rivera', head: 'Late Trains', kicker: 'Mixtape', date: '2027', labels: { photo: 'night', a: '#3b6cff', hf: 'anton' } }),
  alb('al5g-duo-sea', 'a5Duotone', 'ocean', 'playfair-lato', 'Duotone Ocean Indie Album Cover', ['nature', 'minimal'], ['indie', 'dream pop', 'ocean', 'duotone', 'photo cover'], {
    name: 'Tidewell', head: 'Low Tide Letters', kicker: 'Album', date: '2026', labels: { photo: 'beach', a: '#1aa39a', corner: 'br' } }),
  alb('al5g-duo-peak', 'a5Duotone', 'dusk', 'cinzel-garamond', 'Duotone Mountain Ambient Album Cover', 'nature', ['ambient', 'post rock', 'mountains', 'duotone', 'photo cover'], {
    name: 'Varden', head: 'Above the Treeline', kicker: 'LP', date: '2027', labels: { photo: 'mountain', a: '#ff7a59', hf: 'cinzel' } }),
  alb('al5g-duo-bloom', 'a5Duotone', 'blush', 'playfair-lato', 'Duotone Flowers R&B Album Cover', ['love', 'elegant'], ['r&b', 'soul', 'flowers', 'duotone', 'romantic'], {
    name: 'Amara Lune', head: 'Soft Petals', kicker: 'EP', date: '2027', labels: { photo: 'flowers', a: '#d6336c', hf: 'bodoniIt', corner: 'br' } }),
  alb('al5g-duo-studio', 'a5Duotone', 'lime', 'grotesk-plex', 'Duotone Studio Rock Album Cover', ['music', 'bold'], ['rock', 'garage rock', 'band', 'duotone', 'photo cover'], {
    name: 'The Loose Wires', head: 'Room Tone', kicker: 'Album', date: '2027', labels: { photo: 'music', a: '#8bd32b', hf: 'staat' } }),

  /* ---------- echo type ---------- */
  alb('al5g-echo-loop', 'a5Echo', 'lime', 'anton-roboto', 'Echo Type Techno Album Cover', 'bold', ['techno', 'house', 'typography', 'repeat', 'bold type'], {
    name: 'Mira Kade', head: 'LOOP', kicker: 'Club EP', labels: { bg: '#121212', a: '#c6ff3d' } }),
  alb('al5g-echo-again', 'a5Echo', 'coral', 'bebas-inter', 'Repeat Typography Pop Album Cover', ['bold', 'love'], ['pop', 'typography', 'repeat', 'bold type', 'single'], {
    name: 'Rosa Vale', head: 'AGAIN', kicker: 'Single', labels: { bg: '#ffe2d6', a: '#e0301e', hf: 'bebas' } }),
  alb('al5g-echo-wave', 'a5Echo', 'royal', 'bebas-inter', 'Echo Type Wave Album Cover', 'bold', ['electronic', 'typography', 'bold type', 'wave'], {
    name: 'Osei Park', head: 'WAVES', kicker: 'Album', labels: { bg: '#1e1b4b', a: '#fbbf24', hf: 'cond' } }),
  alb('al5g-echo-home', 'a5Echo', 'paper', 'playfair-lato', 'Serif Echo Folk Album Cover', ['minimal', 'elegant'], ['folk', 'singer songwriter', 'typography', 'serif', 'repeat'], {
    name: 'Clara Finch', head: 'home', kicker: 'EP', labels: { a: '#b8410c', hf: 'abril' } }),

  /* ---------- Bauhaus ---------- */
  alb('al5g-bau-primary', 'a5Bauhaus', 'paper', 'grotesk-plex', 'Bauhaus Primary Colours Album Cover', ['retro', 'bold'], ['bauhaus', 'geometric', 'jazz fusion', 'primary colours', 'shapes'], {
    name: 'Studio Nine', head: 'Form Follows', kicker: 'LP', date: '2027', labels: { bg: '#f1e7d0', a: '#d7263d', b: '#1b4fa0', c: '#f4b400' } }),
  alb('al5g-bau-pastel', 'a5Bauhaus', 'lavender', 'jakarta-jakarta', 'Pastel Geometric Album Cover', ['minimal', 'retro'], ['lofi', 'geometric', 'pastel', 'shapes', 'chill'], {
    name: 'Nori Bloom', head: 'Soft Shapes', kicker: 'EP', date: '2026', labels: { bg: '#f3f0ff', a: '#f9a8d4', b: '#93c5fd', c: '#6d28d9' } }),
  alb('al5g-bau-earth', 'a5Bauhaus', 'terracotta', 'dmserif-dmsans', 'Earthy Geometric Album Cover', ['retro', 'nature'], ['world music', 'geometric', 'earth tones', 'shapes', 'afrobeat'], {
    name: 'Kofi Amari Band', head: 'Clay & Brass', kicker: 'Album', date: '2027', labels: { bg: '#f4e9dc', a: '#a34a22', b: '#5e6e42', c: '#e2a33a' } }),
  alb('al5g-bau-night', 'a5Bauhaus', 'midnight', 'grotesk-plex', 'Dark Geometric Electronica Album Cover', 'bold', ['electronica', 'geometric', 'shapes', 'dark', 'modern'], {
    name: 'Parallax Club', head: 'Night Geometry', kicker: 'EP', date: '2027', labels: { a: '#38bdf8', b: '#f472b6', c: '#e2e8f0' } }),
  alb('al5g-bau-mint', 'a5Bauhaus', 'mint', 'jakarta-jakarta', 'Fresh Geometric Indie Album Cover', ['minimal', 'bold'], ['indie', 'geometric', 'shapes', 'fresh', 'summer'], {
    name: 'Hollis & June', head: 'Green Light', kicker: 'Single', date: '2026', labels: { bg: '#ecfdf5', a: '#047857', b: '#fbbf24', c: '#f97362' } }),

  /* ---------- contours ---------- */
  alb('al5g-topo-alpine', 'a5Contour', 'stone', 'grotesk-plex', 'Topographic Ambient Album Cover', ['nature', 'minimal'], ['ambient', 'topographic', 'map', 'lines', 'calm'], {
    name: 'Fjell', head: 'Elevation', kicker: 'LP', date: '2027', labels: { a: '#3d5a80', coords: '61.5° N  ·  8.3° E' } }),
  alb('al5g-topo-ember', 'a5Contour', 'ekushey', 'grotesk-plex', 'Dark Contour Lines Album Cover', ['minimal', 'bold'], ['post rock', 'topographic', 'lines', 'dark', 'instrumental'], {
    name: 'Caldera', head: 'Magma Lines', kicker: 'EP', date: '2027', labels: { a: '#ff5a36', coords: '19.4° N  ·  155.3° W' } }),
  alb('al5g-topo-lake', 'a5Contour', 'sky', 'jakarta-jakarta', 'Blue Contour Map Album Cover', ['nature', 'minimal'], ['chillout', 'topographic', 'lake', 'map', 'blue'], {
    name: 'Lakelight', head: 'Depth Survey', kicker: 'Album', date: '2026', labels: { a: '#1d4ed8', coords: '46.4° N  ·  6.5° E' } }),
  alb('al5g-topo-sand', 'a5Contour', 'paper', 'dmserif-dmsans', 'Desert Contour Lines Album Cover', ['nature', 'elegant'], ['world music', 'topographic', 'desert', 'lines', 'warm'], {
    name: 'Dune Choir', head: 'Shifting Ground', kicker: 'LP', date: '2027', labels: { a: '#b8410c', hf: 'dm', coords: '23.4° N  ·  25.7° E' } }),

  /* ---------- collage ---------- */
  alb('al5g-col-roadtrip', 'a5Collage', 'paper', 'poppins-dmsans', 'Paper Collage Indie Folk Album Cover', ['retro', 'travel'], ['indie folk', 'collage', 'scrapbook', 'handmade', 'road trip'], {
    name: 'The Wandering Pines', head: 'Postcards Home', date: '2027', labels: { photo: 'travel,mountain' } }),
  alb('al5g-col-garden', 'a5Collage', 'mint', 'poppins-dmsans', 'Garden Collage Acoustic Album Cover', ['nature', 'retro'], ['acoustic', 'collage', 'garden', 'scrapbook', 'handmade'], {
    name: 'Ivy Marlow', head: 'Backyard Songs', date: 'EP', labels: { photo: 'flowers,plants', bg: '#c9b48f', ink: '#24452f' } }),
  alb('al5g-col-city', 'a5Collage', 'crimson', 'poppins-dmsans', 'City Collage Punk Album Cover', ['retro', 'bold'], ['punk', 'collage', 'zine', 'diy', 'city'], {
    name: 'Brick Lane Riot', head: 'Cheap Seats', date: '2027', labels: { photo: 'city,night', hf: 'marker', bg: '#d6c3a0', ink: '#7f1d1d' } }),
  alb('al5g-col-cafe', 'a5Collage', 'terracotta', 'poppins-dmsans', 'Coffee Collage Jazz Album Cover', ['retro', 'food'], ['jazz', 'cafe music', 'collage', 'scrapbook', 'coffee'], {
    name: 'Sunday Quartet', head: 'Cafe Mornings', date: 'Vol. 2', labels: { photo: 'coffee,bakery', hf: 'kalam' } }),

  /* ---------- script ---------- */
  alb('al5g-script-velvet', 'a5Script', 'dusk', 'cormorant-vibes', 'Script Soul Album Cover', ['love', 'elegant'], ['r&b', 'soul', 'script', 'gradient', 'romantic'], {
    name: 'Nia Solace', head: 'Velvet Evenings', kicker: 'Album', date: '2027', labels: { a: '#ff8a65', b: '#c084fc' } }),
  alb('al5g-script-honey', 'a5Script', 'paper', 'cormorant-vibes', 'Warm Script Acoustic Album Cover', ['love', 'elegant'], ['acoustic', 'singer songwriter', 'script', 'warm', 'gradient'], {
    name: 'Hazel Moore', head: 'Honey and Rain', kicker: 'EP', date: '2026', labels: { a: '#f2c14e', b: '#e8998d', hf: 'pacifico' } }),
  alb('al5g-script-ocean', 'a5Script', 'ocean', 'cormorant-vibes', 'Ocean Script Chill Album Cover', ['nature', 'elegant'], ['chill', 'lofi', 'script', 'gradient', 'calm'], {
    name: 'Marina Sol', head: 'Salt Water Lullabies', kicker: 'Album', date: '2027', labels: { a: '#5eead4', b: '#93c5fd', hf: 'yellowtail' } }),
  alb('al5g-script-noir', 'a5Script', 'ekushey', 'cormorant-vibes', 'Dark Script Jazz Album Cover', ['elegant', 'love'], ['jazz', 'vocal jazz', 'script', 'noir', 'night'], {
    name: 'Lila Grey', head: 'After Midnight', kicker: 'LP', date: '2027', labels: { a: '#e11d2e', b: '#6b21a8' } }),
  alb('al5g-script-bloom', 'a5Script', 'blush', 'cormorant-vibes', 'Blush Script Pop Album Cover', ['love', 'minimal'], ['pop', 'bedroom pop', 'script', 'pastel', 'gradient'], {
    name: 'Coco Reyes', head: 'Pink Static', kicker: 'Single', date: '2027', labels: { a: '#f9a8d4', b: '#fde68a', hf: 'pacifico' } }),

  /* ---------- lo-fi window ---------- */
  alb('al5g-lofi-study', 'a5Lofi', 'lavender', 'fredoka-nunito', 'Lofi Study Beats Album Cover', ['lifestyle', 'retro'], ['lofi', 'lofi hip hop', 'study beats', 'chill', 'night', 'illustration'], {
    name: 'dreamtapes', head: 'beats to study to', kicker: 'Vol. 3' }),
  alb('al5g-lofi-rain', 'a5Lofi', 'midnight', 'fredoka-nunito', 'Rainy Night Lofi Album Cover', ['lifestyle', 'nature'], ['lofi', 'chillhop', 'rainy night', 'cozy', 'illustration'], {
    name: 'mellow.fm', head: 'rain on the window', kicker: 'Mix', labels: { b: '#22324f' } }),
  alb('al5g-lofi-sunset', 'a5Lofi', 'dusk', 'fredoka-nunito', 'Sunset Window Chill Album Cover', ['lifestyle', 'retro'], ['chill', 'lofi', 'sunset', 'cozy', 'illustration'], {
    name: 'Kairo Beats', head: 'golden hour tapes', kicker: 'EP', labels: { b: '#7a2e5c', bg: '#3a1f4a' } }),
  alb('al5g-lofi-forest', 'a5Lofi', 'forest', 'fredoka-nunito', 'Cabin Window Lofi Album Cover', ['nature', 'lifestyle'], ['lofi', 'ambient', 'cabin', 'cozy', 'illustration'], {
    name: 'pinecone radio', head: 'cabin sessions', kicker: 'Vol. 1', labels: { b: '#16324a' } }),
];
