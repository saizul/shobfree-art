/**
 * Curated palettes. Roles:
 *  bg      page background            ink    main text on bg (>= 4.5:1)
 *  muted   secondary text on bg (>= 4.5:1)
 *  surface card/panel colour; ink and muted must also pass on it
 *  accent  large text / shapes on bg (>= 3:1 vs bg)
 *  onAccent text placed on accent (>= 4.5:1)
 *  accent2 decorative only (never carries text unless onAccent2 is given)
 *  deco    soft decorative tint (never carries text)
 * Checked by test/palettes.test.ts.
 */
export interface Palette {
  id: string;
  name: string;
  dark: boolean;
  bg: string;
  bg2: string; // second stop for gradient backgrounds (ink/muted must pass on it too)
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  onAccent: string;
  accent2: string;
  onAccent2?: string;
  deco: string;
  tags: string[];
}

export const PALETTES: Palette[] = [
  { id: 'paper', name: 'Ink on paper', dark: false, bg: '#f7f3ec', bg2: '#efe7da', surface: '#ffffff', ink: '#1c1917', muted: '#57534e', accent: '#b8410c', onAccent: '#ffffff', accent2: '#f2c14e', onAccent2: '#1c1917', deco: '#e7dccb', tags: ['neutral', 'editorial'] },
  { id: 'midnight', name: 'Midnight', dark: true, bg: '#0f172a', bg2: '#1e293b', surface: '#1e293b', ink: '#f8fafc', muted: '#cbd5e1', accent: '#38bdf8', onAccent: '#0f172a', accent2: '#f472b6', onAccent2: '#0f172a', deco: '#334155', tags: ['tech', 'bold'] },
  { id: 'forest', name: 'Forest and gold', dark: true, bg: '#0b3b2e', bg2: '#0f4d3c', surface: '#11503f', ink: '#f6f3e7', muted: '#c6dccd', accent: '#e9c46a', onAccent: '#0b3b2e', accent2: '#2a9d8f', onAccent2: '#0b2a22', deco: '#1d5e4b', tags: ['nature', 'eid', 'calm'] },
  { id: 'coral', name: 'Coral', dark: false, bg: '#fff1ec', bg2: '#ffe2d6', surface: '#ffffff', ink: '#3b0d0c', muted: '#7a2e24', accent: '#c4401b', onAccent: '#ffffff', accent2: '#ffb4a2', onAccent2: '#3b0d0c', deco: '#ffd3c4', tags: ['warm', 'sale', 'food'] },
  { id: 'ocean', name: 'Ocean', dark: false, bg: '#e6f4f1', bg2: '#d3ebe6', surface: '#ffffff', ink: '#06373a', muted: '#2f5d62', accent: '#0b6e6d', onAccent: '#ffffff', accent2: '#f4a259', onAccent2: '#06373a', deco: '#bfe0da', tags: ['calm', 'health', 'business'] },
  { id: 'royal', name: 'Royal night', dark: true, bg: '#1e1b4b', bg2: '#312e81', surface: '#2e2a6b', ink: '#ffffff', muted: '#c7d2fe', accent: '#fbbf24', onAccent: '#1e1b4b', accent2: '#818cf8', onAccent2: '#1e1b4b', deco: '#3730a3', tags: ['night', 'eid', 'premium'] },
  { id: 'blush', name: 'Blush and rose', dark: false, bg: '#fbf5f3', bg2: '#f6e7e2', surface: '#ffffff', ink: '#4a2c2a', muted: '#6e4b43', accent: '#9e4f5c', onAccent: '#ffffff', accent2: '#e8c4b8', onAccent2: '#4a2c2a', deco: '#f0dcd5', tags: ['wedding', 'soft', 'beauty'] },
  { id: 'emerald', name: 'Emerald and gold', dark: true, bg: '#064e3b', bg2: '#065f46', surface: '#0b5c47', ink: '#fffbeb', muted: '#bfe9d6', accent: '#f5c451', onAccent: '#064e3b', accent2: '#34d399', onAccent2: '#053d2f', deco: '#0d6b52', tags: ['eid', 'festive'] },
  { id: 'boishakh', name: 'Red and white', dark: false, bg: '#ffffff', bg2: '#fff5f0', surface: '#fff5f0', ink: '#7f1d1d', muted: '#8c2a1e', accent: '#c81e1e', onAccent: '#ffffff', accent2: '#f59e0b', onAccent2: '#3b1004', deco: '#fde2d8', tags: ['boishakh', 'festive'] },
  { id: 'mono', name: 'Black and white', dark: false, bg: '#ffffff', bg2: '#f4f4f5', surface: '#f4f4f5', ink: '#111111', muted: '#4b5563', accent: '#111111', onAccent: '#ffffff', accent2: '#e4e4e7', onAccent2: '#111111', deco: '#e4e4e7', tags: ['minimal', 'business'] },
  { id: 'sunshine', name: 'Sunshine', dark: false, bg: '#ffd23f', bg2: '#ffc61a', surface: '#fff4c2', ink: '#1a1a1a', muted: '#3a3424', accent: '#1a1a1a', onAccent: '#ffd23f', accent2: '#c81e4a', onAccent2: '#ffffff', deco: '#ffe58a', tags: ['bold', 'youtube', 'sale'] },
  { id: 'lavender', name: 'Lavender', dark: false, bg: '#f3f0ff', bg2: '#e9e3ff', surface: '#ffffff', ink: '#2e1065', muted: '#5b21b6', accent: '#6d28d9', onAccent: '#ffffff', accent2: '#f0abfc', onAccent2: '#2e1065', deco: '#ddd3fe', tags: ['soft', 'birthday', 'beauty'] },
  { id: 'terracotta', name: 'Terracotta', dark: false, bg: '#f4e9dc', bg2: '#ecdcc8', surface: '#fbf6ef', ink: '#3d2314', muted: '#5f3b28', accent: '#a34a22', onAccent: '#ffffff', accent2: '#5e6e42', onAccent2: '#ffffff', deco: '#e6d2bb', tags: ['earthy', 'boishakh', 'craft'] },
  { id: 'lime', name: 'Charcoal and lime', dark: true, bg: '#18181b', bg2: '#27272a', surface: '#27272a', ink: '#fafafa', muted: '#c4c4cc', accent: '#a3e635', onAccent: '#18181b', accent2: '#22d3ee', onAccent2: '#18181b', deco: '#3f3f46', tags: ['tech', 'bold', 'youtube'] },
  { id: 'sky', name: 'Sky blue', dark: false, bg: '#eff6ff', bg2: '#dbeafe', surface: '#ffffff', ink: '#0b2545', muted: '#334e68', accent: '#1d4ed8', onAccent: '#ffffff', accent2: '#93c5fd', onAccent2: '#0b2545', deco: '#cfe1fb', tags: ['business', 'education', 'calm'] },
  { id: 'stone', name: 'Stone (mourning)', dark: false, bg: '#f5f5f4', bg2: '#e7e5e4', surface: '#ffffff', ink: '#1c1917', muted: '#44403c', accent: '#292524', onAccent: '#ffffff', accent2: '#a8a29e', onAccent2: '#1c1917', deco: '#d6d3d1', tags: ['condolence', 'calm'] },
  { id: 'flag', name: 'Green and red', dark: true, bg: '#006a4e', bg2: '#005a42', surface: '#0a7a5c', ink: '#ffffff', muted: '#d7f5e8', accent: '#f7d046', onAccent: '#00382a', accent2: '#e8283c', deco: '#0b7d5d', tags: ['victory', 'independence', 'national'] },
  { id: 'ekushey', name: 'Black, white, red', dark: true, bg: '#121212', bg2: '#1f1f1f', surface: '#262626', ink: '#ffffff', muted: '#d4d4d4', accent: '#e11d2e', onAccent: '#ffffff', accent2: '#f5f5f5', onAccent2: '#121212', deco: '#2e2e2e', tags: ['ekushey', 'mourning', 'national'] },
  { id: 'puja', name: 'Vermilion and marigold', dark: false, bg: '#fff4e0', bg2: '#ffe8bf', surface: '#fffaf0', ink: '#5c0a0a', muted: '#7c2d12', accent: '#b4161e', onAccent: '#ffffff', accent2: '#f2a900', onAccent2: '#3b0606', deco: '#ffd98a', tags: ['puja', 'festive', 'boishakh'] },
  { id: 'mint', name: 'Mint', dark: false, bg: '#ecfdf5', bg2: '#d1fae5', surface: '#ffffff', ink: '#064e3b', muted: '#065f46', accent: '#047857', onAccent: '#ffffff', accent2: '#fde68a', onAccent2: '#064e3b', deco: '#c6f3df', tags: ['fresh', 'health', 'eid'] },
  { id: 'candy', name: 'Candy', dark: false, bg: '#fff0f6', bg2: '#ffe0ee', surface: '#ffffff', ink: '#3f0d2e', muted: '#831843', accent: '#be185d', onAccent: '#ffffff', accent2: '#60a5fa', onAccent2: '#0b2545', deco: '#fecde3', tags: ['birthday', 'fun', 'beauty'] },
  { id: 'slate', name: 'Slate and teal', dark: false, bg: '#ffffff', bg2: '#f1f5f9', surface: '#f1f5f9', ink: '#1f2937', muted: '#4b5563', accent: '#0f766e', onAccent: '#ffffff', accent2: '#cbd5e1', onAccent2: '#1f2937', deco: '#e2e8f0', tags: ['business', 'resume'] },
  { id: 'ivory', name: 'Ivory, navy, gold', dark: false, bg: '#fffdf7', bg2: '#f8f1e2', surface: '#ffffff', ink: '#102a43', muted: '#334e68', accent: '#8a6a32', onAccent: '#ffffff', accent2: '#c9a86a', onAccent2: '#102a43', deco: '#efe4cc', tags: ['certificate', 'premium', 'wedding'] },
  { id: 'dusk', name: 'Dusk', dark: true, bg: '#2b1055', bg2: '#4a1a6b', surface: '#3a1763', ink: '#ffffff', muted: '#e9d5ff', accent: '#ff8a65', onAccent: '#2b1055', accent2: '#feb47b', onAccent2: '#2b1055', deco: '#4c1d95', tags: ['night', 'event', 'music'] },
  { id: 'crimson', name: 'Crimson', dark: true, bg: '#7f1d1d', bg2: '#991b1b', surface: '#8f2222', ink: '#fff7ed', muted: '#fecaca', accent: '#fbbf24', onAccent: '#3b0a0a', accent2: '#fde68a', onAccent2: '#3b0a0a', deco: '#9b2c2c', tags: ['sale', 'puja', 'bold'] },
];

export const palette = (id: string): Palette => {
  const p = PALETTES.find((x) => x.id === id);
  if (!p) throw new Error(`unknown palette ${id}`);
  return p;
};
