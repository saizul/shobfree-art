/** W5-M colour themes and type styles (pure data, no imports; used by layouts and content tags). */
/* ---------------- themes ---------------- */
export interface ThemeDef { id: string; dark: boolean; bg: string; ink: string; mut: string; acc: string; onAcc: string; acc2: string; soft?: string; surf?: string; pal: string; colours: string[]; mood: string }
export const THEMES: ThemeDef[] = [
  { id: 'ink-lime', dark: true, bg: '#0e100d', ink: '#f4f5ef', mut: '#b9beb1', acc: '#c6f432', onAcc: '#0e100d', acc2: '#8b6cff', pal: 'lime', colours: ['black', 'lime green'], mood: 'bold' },
  { id: 'cream-rust', dark: false, bg: '#f6f0e6', ink: '#2a1d14', mut: '#6b5444', acc: '#b94a24', onAcc: '#ffffff', acc2: '#2f5d50', pal: 'terracotta', colours: ['cream', 'rust', 'orange'], mood: 'warm' },
  { id: 'navy-coral', dark: true, bg: '#0f1b35', ink: '#f5f7fb', mut: '#b3bed3', acc: '#ff7a63', onAcc: '#0f1b35', acc2: '#41c3cb', pal: 'midnight', colours: ['navy', 'coral'], mood: 'confident' },
  { id: 'paper-cobalt', dark: false, bg: '#fbfaf7', ink: '#111827', mut: '#4b5563', acc: '#2643e9', onAcc: '#ffffff', acc2: '#ffcf3f', pal: 'sky', colours: ['white', 'cobalt blue', 'blue'], mood: 'clean' },
  { id: 'sage', dark: false, bg: '#eef1ea', ink: '#1f2a22', mut: '#4d5b50', acc: '#3d6a4c', onAcc: '#ffffff', acc2: '#d9a441', pal: 'mint', colours: ['sage green', 'green'], mood: 'calm' },
  { id: 'plum-peach', dark: true, bg: '#2d1838', ink: '#fff4ec', mut: '#e1c7d4', acc: '#ffb38a', onAcc: '#2d1838', acc2: '#ff5d8f', pal: 'dusk', colours: ['plum', 'purple', 'peach'], mood: 'creative' },
  { id: 'mono-red', dark: false, bg: '#ffffff', ink: '#0b0b0b', mut: '#4f4f4f', acc: '#d4211c', onAcc: '#ffffff', acc2: '#0b0b0b', pal: 'mono', colours: ['black and white', 'red'], mood: 'striking' },
  { id: 'sand-teal', dark: false, bg: '#f3ead8', ink: '#1d2b2a', mut: '#4f5b57', acc: '#0f6f6b', onAcc: '#ffffff', acc2: '#e07a3f', pal: 'paper', colours: ['sand', 'beige', 'teal'], mood: 'earthy' },
  { id: 'violet', dark: false, bg: '#f4f1ff', ink: '#1b1340', mut: '#4a4378', acc: '#5b3df5', onAcc: '#ffffff', acc2: '#ff8fab', pal: 'lavender', colours: ['lavender', 'violet', 'purple'], mood: 'fresh' },
  { id: 'forest-gold', dark: true, bg: '#13261f', ink: '#f3efe2', mut: '#bccab9', acc: '#d8b25a', onAcc: '#13261f', acc2: '#6aa681', pal: 'forest', colours: ['dark green', 'gold'], mood: 'premium' },
  { id: 'blush-wine', dark: false, bg: '#f9ece8', ink: '#3a1420', mut: '#6c3c47', acc: '#8e2a45', onAcc: '#ffffff', acc2: '#e9a99a', pal: 'blush', colours: ['blush pink', 'wine', 'burgundy'], mood: 'elegant' },
  { id: 'graphite-amber', dark: true, bg: '#1c1d21', ink: '#f2f2f0', mut: '#b5b6b9', acc: '#ffb020', onAcc: '#1c1d21', acc2: '#4f8cff', pal: 'lime', colours: ['charcoal', 'amber', 'yellow'], mood: 'modern' },
  { id: 'sky-orange', dark: false, bg: '#eaf3fb', ink: '#0d2238', mut: '#3b5570', acc: '#e85d1c', onAcc: '#1a0b03', acc2: '#2b6cb0', pal: 'sky', colours: ['light blue', 'orange'], mood: 'energetic' },
  { id: 'mint-ink', dark: false, bg: '#e8f6ef', ink: '#0f2a20', mut: '#3d5a4d', acc: '#0f7a54', onAcc: '#ffffff', acc2: '#ffd166', pal: 'mint', colours: ['mint green', 'green'], mood: 'fresh' },
  { id: 'charcoal-pink', dark: true, bg: '#232023', ink: '#fbf5f7', mut: '#c9bfc4', acc: '#ff7ab6', onAcc: '#232023', acc2: '#ffd400', pal: 'candy', colours: ['charcoal', 'pink'], mood: 'playful' },
  { id: 'stone-olive', dark: false, bg: '#ecebe6', ink: '#22231f', mut: '#55564e', acc: '#5f6a27', onAcc: '#ffffff', acc2: '#c9693c', pal: 'stone', colours: ['stone grey', 'olive'], mood: 'understated' },
  { id: 'ocean-deep', dark: true, bg: '#062c3f', ink: '#eef8fb', mut: '#a9cbd6', acc: '#4fd1c5', onAcc: '#062c3f', acc2: '#ffb454', pal: 'ocean', colours: ['deep blue', 'teal', 'aqua'], mood: 'calm' },
  { id: 'lemon', dark: false, bg: '#fff6c4', ink: '#1d1a05', mut: '#4b4413', acc: '#c23623', onAcc: '#ffffff', acc2: '#1d1a05', pal: 'sunshine', colours: ['lemon yellow', 'red'], mood: 'cheerful' },
  { id: 'brick', dark: true, bg: '#8a2c1d', ink: '#fff3e8', mut: '#fbe3d6', acc: '#ffd27a', onAcc: '#3a1006', acc2: '#f7a072', pal: 'crimson', colours: ['brick red', 'gold'], mood: 'bold' },
  { id: 'ice-indigo', dark: false, bg: '#f7f9fc', ink: '#14183a', mut: '#4a5070', acc: '#3730a3', onAcc: '#ffffff', acc2: '#22d3ee', pal: 'slate', colours: ['white', 'indigo', 'navy'], mood: 'professional' },
  { id: 'ivory-navy', dark: false, bg: '#fdfbf6', ink: '#13233f', mut: '#45516a', acc: '#13233f', onAcc: '#ffffff', acc2: '#b8934a', pal: 'ivory', colours: ['ivory', 'navy', 'gold'], mood: 'classic' },
  { id: 'peach', dark: false, bg: '#fff1e8', ink: '#3b1d10', mut: '#6f4532', acc: '#c8441d', onAcc: '#ffffff', acc2: '#76b6a6', pal: 'coral', colours: ['peach', 'orange'], mood: 'friendly' },
  { id: 'teal-dark', dark: true, bg: '#0d3b3a', ink: '#f1faf8', mut: '#b6d7d2', acc: '#f6c453', onAcc: '#0d3b3a', acc2: '#ef8a62', pal: 'forest', colours: ['dark teal', 'yellow'], mood: 'grounded' },
  { id: 'white-green', dark: false, bg: '#ffffff', ink: '#14231b', mut: '#4a5a50', acc: '#18773f', onAcc: '#ffffff', acc2: '#bfe5cd', pal: 'mint', colours: ['white', 'green'], mood: 'clean' },
];
export const themeDef = (id: string) => THEMES.find((t) => t.id === id) ?? THEMES[3]!;

/* ---------------- type styles ---------------- */
export interface StyleDef { id: string; hf: string; hw: number; bf: string; lf: string; lw: number; nf?: string; nw?: number; style: string; pair: string }
export const STYLES: StyleDef[] = [
  { id: 'sora', hf: 'sora', hw: 700, bf: 'inter', lf: 'sora', lw: 600, style: 'geometric sans', pair: 'jakarta-jakarta' },
  { id: 'playfair', hf: 'playfair-display', hw: 800, bf: 'figtree', lf: 'figtree', lw: 700, style: 'elegant serif', pair: 'playfair-lato' },
  { id: 'archivo', hf: 'archivo-black', hw: 400, bf: 'archivo', lf: 'archivo', lw: 700, style: 'heavy grotesk', pair: 'montserrat-opensans' },
  { id: 'dmserif', hf: 'dm-serif-display', hw: 400, bf: 'manrope', lf: 'manrope', lw: 800, style: 'editorial serif', pair: 'dmserif-dmsans' },
  { id: 'grotesk', hf: 'space-grotesk', hw: 700, bf: 'inter', lf: 'jetbrains-mono', lw: 500, style: 'tech grotesk', pair: 'grotesk-plex' },
  { id: 'bodoni', hf: 'bodoni-moda', hw: 700, bf: 'jost', lf: 'jost', lw: 500, style: 'fashion serif', pair: 'playfair-lato' },
  { id: 'outfit', hf: 'outfit', hw: 800, bf: 'outfit', lf: 'outfit', lw: 600, style: 'rounded geometric', pair: 'poppins-dmsans' },
  { id: 'lexend', hf: 'lexend', hw: 700, bf: 'lexend', lf: 'lexend', lw: 500, style: 'friendly sans', pair: 'poppins-dmsans' },
  { id: 'baskerville', hf: 'libre-baskerville', hw: 700, bf: 'source-sans-3', lf: 'source-sans-3', lw: 700, style: 'classic serif', pair: 'notoserif-playfair' },
  { id: 'anton', hf: 'anton', hw: 400, bf: 'barlow', lf: 'barlow', lw: 700, style: 'condensed bold', pair: 'anton-roboto' },
  { id: 'redhat', hf: 'red-hat-display', hw: 900, bf: 'red-hat-display', lf: 'red-hat-display', lw: 700, style: 'modern sans', pair: 'jakarta-jakarta' },
  { id: 'urbanist', hf: 'urbanist', hw: 800, bf: 'karla', lf: 'karla', lw: 700, style: 'clean modern', pair: 'poppins-dmsans' },
  { id: 'spectral', hf: 'spectral', hw: 700, bf: 'public-sans', lf: 'public-sans', lw: 700, style: 'literary serif', pair: 'dmserif-dmsans' },
  { id: 'bebas', hf: 'bebas-neue', hw: 400, bf: 'work-sans', lf: 'work-sans', lw: 600, style: 'condensed type', pair: 'bebas-inter' },
  { id: 'yeseva', hf: 'yeseva-one', hw: 400, bf: 'mulish', lf: 'mulish', lw: 800, style: 'display serif', pair: 'playfair-lato' },
  { id: 'josefin', hf: 'josefin-sans', hw: 700, bf: 'lato', lf: 'josefin-sans', lw: 700, style: 'art deco sans', pair: 'montserrat-opensans' },
  { id: 'prata', hf: 'prata', hw: 400, bf: 'nunito-sans', lf: 'nunito-sans', lw: 700, style: 'refined serif', pair: 'cinzel-garamond' },
  { id: 'vietnam', hf: 'be-vietnam-pro', hw: 800, bf: 'be-vietnam-pro', lf: 'be-vietnam-pro', lw: 600, style: 'bold sans', pair: 'jakarta-jakarta' },
  { id: 'slab', hf: 'roboto-slab', hw: 700, bf: 'roboto', lf: 'roboto', lw: 700, style: 'slab serif', pair: 'alfa-worksans' },
  { id: 'mono', hf: 'jetbrains-mono', hw: 800, bf: 'ibm-plex-sans', lf: 'jetbrains-mono', lw: 500, style: 'monospace', pair: 'grotesk-plex' },
  { id: 'fredoka', hf: 'fredoka', hw: 700, bf: 'quicksand', lf: 'fredoka', lw: 500, style: 'rounded playful', pair: 'fredoka-nunito' },
  { id: 'cormorant', hf: 'cormorant-garamond', hw: 700, bf: 'montserrat', lf: 'montserrat', lw: 600, style: 'luxury serif', pair: 'cormorant-vibes' },
  { id: 'manrope', hf: 'manrope', hw: 800, bf: 'manrope', lf: 'manrope', lw: 700, style: 'neutral sans', pair: 'jakarta-jakarta' },
  { id: 'fira', hf: 'fira-sans', hw: 900, bf: 'fira-sans', lf: 'fira-sans', lw: 500, style: 'humanist sans', pair: 'oswald-sourcesans' },
];
export const styleDef = (id: string) => STYLES.find((s) => s.id === id) ?? STYLES[0]!;

