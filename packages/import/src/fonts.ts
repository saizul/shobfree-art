/**
 * Maps font names found in imported files (PDF base fonts, SVG font-family lists, PowerPoint typefaces)
 * to the nearest family in our fonts manifest. Unknown fonts fall back by style (serif / mono / script /
 * display / Bangla) and finally to Inter. Every replacement is reported so the UI can say "fonts replaced: X → Y".
 */
import type { FontInfo } from './types';

/** Common proprietary / system fonts → closest open family we ship. */
const ALIASES: Record<string, string> = {
  arial: 'inter', helvetica: 'inter', helveticaneue: 'inter', calibri: 'open-sans', calibrilight: 'open-sans', aptos: 'inter',
  segoeui: 'open-sans', segoe: 'open-sans', verdana: 'pt-sans', tahoma: 'pt-sans', trebuchetms: 'fira-sans', trebuchet: 'fira-sans',
  sfpro: 'inter', sfprodisplay: 'inter', sfprotext: 'inter', systemui: 'inter', sansserif: 'inter', applesystem: 'inter',
  gillsans: 'lato', gillsansmt: 'lato', futura: 'jost', centurygothic: 'jost', avenir: 'nunito-sans', avenirnext: 'nunito-sans',
  franklingothic: 'libre-franklin', franklingothicmedium: 'libre-franklin', corbel: 'source-sans-3', candara: 'cabin', myriadpro: 'source-sans-3',
  myriad: 'source-sans-3', frutiger: 'source-sans-3', univers: 'roboto', din: 'barlow', dinpro: 'barlow', proximanova: 'montserrat',
  arialnarrow: 'roboto-condensed', helveticacondensed: 'roboto-condensed', arialblack: 'archivo-black', impact: 'anton', haettenschweiler: 'anton',
  timesnewroman: 'noto-serif', times: 'noto-serif', timesroman: 'noto-serif', serif: 'noto-serif', georgia: 'pt-serif', cambria: 'pt-serif',
  garamond: 'eb-garamond', adobegaramond: 'eb-garamond', adobegaramondpro: 'eb-garamond', minionpro: 'crimson-text', minion: 'crimson-text',
  palatino: 'libre-baskerville', palatinolinotype: 'libre-baskerville', bookantiqua: 'libre-baskerville', baskerville: 'libre-baskerville',
  bookmanoldstyle: 'lora', constantia: 'lora', didot: 'bodoni-moda', bodoni: 'bodoni-moda', rockwell: 'roboto-slab', courier: 'courier-prime',
  couriernew: 'courier-prime', consolas: 'jetbrains-mono', menlo: 'jetbrains-mono', monaco: 'jetbrains-mono', lucidaconsole: 'source-code-pro',
  monospace: 'roboto-mono', sfmono: 'jetbrains-mono', cascadiacode: 'fira-code', comicsansms: 'patrick-hand', comicsans: 'patrick-hand',
  brushscriptmt: 'kaushan-script', lucidahandwriting: 'dancing-script', segoescript: 'dancing-script', cursive: 'dancing-script', fantasy: 'righteous',
  symbol: 'inter', wingdings: 'inter', zapfdingbats: 'inter',
  // Bangla system fonts
  vrinda: 'noto-sans-bengali', nirmalaui: 'noto-sans-bengali', shonarbangla: 'noto-serif-bengali', kohinoorbangla: 'hind-siliguri',
  banglamn: 'noto-serif-bengali', banglasangammn: 'noto-sans-bengali', solaimanlipi: 'hind-siliguri', nikosh: 'hind-siliguri',
  nikoshban: 'hind-siliguri', kalpurush: 'noto-sans-bengali', siyamrupali: 'noto-sans-bengali', bensen: 'noto-serif-bengali',
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Strips a PDF subset tag ("ABCDEF+") and style suffixes ("-BoldItalic", ",Bold", "MT", "PS"). */
export function baseFontName(raw: string): string {
  let s = raw.trim().replace(/^['"]|['"]$/g, '');
  s = s.replace(/^[A-Z]{6}\+/, '');
  s = s.replace(/[-,_ ]?(Bold|Black|Heavy|Semibold|SemiBold|Demibold|DemiBold|Medium|Light|Thin|ExtraLight|UltraLight|ExtraBold|UltraBold|Regular|Roman|Book|Italic|Oblique|Ital|It|BoldItalic|BoldOblique|Condensed|Cond|Narrow)+$/g, '');
  s = s.replace(/(MT|PS|PSMT|Std|Pro|LT)$/g, '');
  return s.replace(/[-,_]+$/, '');
}

/** Weight / italic guessed from a font name ("Montserrat-SemiBoldItalic", "Arial,Bold"). */
export function styleFromName(raw: string): { weight: number; italic: boolean } {
  const s = raw.toLowerCase();
  const italic = /italic|oblique|\bit\b|-it$/.test(s);
  let weight = 400;
  if (/thin|hairline/.test(s)) weight = 100;
  else if (/extralight|ultralight/.test(s)) weight = 200;
  else if (/light/.test(s)) weight = 300;
  else if (/medium/.test(s)) weight = 500;
  else if (/semibold|demibold|demi/.test(s)) weight = 600;
  else if (/extrabold|ultrabold/.test(s)) weight = 800;
  else if (/black|heavy/.test(s)) weight = 900;
  else if (/bold/.test(s)) weight = 700;
  return { weight, italic };
}

export class FontMapper {
  private byKey = new Map<string, FontInfo>();
  private ids = new Set<string>();
  /** from (as written) → to (manifest name) for fonts that were not available. */
  readonly replaced = new Map<string, string>();
  constructor(private fonts: FontInfo[], private fallback = 'inter') {
    for (const f of fonts) {
      this.ids.add(f.id);
      this.byKey.set(norm(f.id), f);
      this.byKey.set(norm(f.name), f);
    }
    if (!this.ids.has(fallback) && fonts[0]) this.fallback = fonts[0].id;
  }

  private has(id: string) {
    return this.ids.has(id) || !this.fonts.length;
  }

  /**
   * Picks a manifest family for a font name or CSS family list.
   * `text` is the content (Bangla text gets a Bangla family when the chosen one has no Bangla).
   */
  map(nameOrList: string | undefined, text = ''): string {
    const list = (nameOrList ?? '').split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
    const bangla = /[ঀ-৿]/.test(text);
    let pick: string | undefined;
    for (const raw of list) {
      const exact = this.lookup(raw);
      if (exact) { pick = exact; break; }
    }
    const first = list[0] ?? '';
    if (!pick) {
      for (const raw of list) {
        const a = ALIASES[norm(baseFontName(raw))] ?? ALIASES[norm(raw)];
        if (a && this.has(a)) { pick = a; break; }
      }
      if (!pick) pick = this.byStyle(first);
    }
    const exact = !!list.length && list.some((raw) => this.lookup(raw) === pick);
    if (bangla) {
      const f = this.fonts.find((x) => x.id === pick);
      if (f && f.script !== 'bn') {
        const bn = f.category === 'serif' ? 'noto-serif-bengali' : 'noto-sans-bengali';
        // keep Latin families when the text is mixed: the engine falls back per glyph to Noto Sans Bengali
        if (!/[A-Za-z]/.test(text) && this.has(bn)) pick = bn;
      }
    }
    if (!exact && first && !/^(serif|sans-serif|monospace|cursive|fantasy|system-ui|inherit)$/i.test(first)) this.replaced.set(baseFontName(first) || first, this.nameOf(pick));
    return pick;
  }

  /** Exact (normalised) match on id or display name, also after stripping style suffixes. */
  private lookup(raw: string): string | undefined {
    const k1 = norm(raw);
    const k2 = norm(baseFontName(raw));
    return (this.byKey.get(k1) ?? this.byKey.get(k2))?.id;
  }

  private byStyle(raw: string): string {
    const s = raw.toLowerCase();
    const want = (id: string) => (this.has(id) ? id : this.fallback);
    if (/mono|code|courier|console|typewriter/.test(s)) return want('roboto-mono');
    if (/script|hand|brush|callig|signature/.test(s)) return want('dancing-script');
    if (/serif|times|roman|garamond|book|antiqua|slab/.test(s) && !/sans/.test(s)) return want('noto-serif');
    if (/display|poster|headline|black/.test(s)) return want('montserrat');
    if (/bangla|bengali|bn/.test(s)) return want('noto-sans-bengali');
    return this.fallback;
  }

  nameOf(id: string): string {
    return this.fonts.find((f) => f.id === id)?.name ?? id;
  }

  /** Nearest available weight of a family. */
  weight(id: string, want: number): number {
    const ws = this.fonts.find((f) => f.id === id)?.weights;
    if (!ws?.length) return want;
    return ws.reduce((a, b) => (Math.abs(b - want) < Math.abs(a - want) ? b : a));
  }

  report(): { from: string; to: string }[] {
    return [...this.replaced].map(([from, to]) => ({ from, to }));
  }
}
