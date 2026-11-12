/** CSS colour strings -> RGBA 0..1 (for PDF). Supports #rgb #rgba #rrggbb #rrggbbaa rgb() rgba() hsl() and a few names. */
export interface RGBA {
  r: number;
  g: number;
  b: number;
  a: number;
}

const NAMES: Record<string, string> = {
  black: '#000000', white: '#ffffff', red: '#ff0000', green: '#008000', blue: '#0000ff', yellow: '#ffff00',
  gray: '#808080', grey: '#808080', orange: '#ffa500', purple: '#800080', transparent: '#00000000', none: '#00000000',
};

const cache = new Map<string, RGBA>();

export function parseColor(input: string | undefined): RGBA {
  const s0 = (input ?? '#000').trim().toLowerCase();
  const hit = cache.get(s0);
  if (hit) return hit;
  const s = NAMES[s0] ?? s0;
  let out: RGBA = { r: 0, g: 0, b: 0, a: 1 };
  if (s.startsWith('#')) {
    let h = s.slice(1);
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16) / 255;
    if (h.length >= 6) out = { r: n(0), g: n(2), b: n(4), a: h.length >= 8 ? n(6) : 1 };
  } else {
    const m = /^(rgba?|hsla?)\(([^)]*)\)$/.exec(s);
    if (m) {
      const parts = m[2]!.split(/[\s,/]+/).filter(Boolean);
      const val = (p: string | undefined, max: number) => (p === undefined ? 1 : p.endsWith('%') ? parseFloat(p) / 100 : parseFloat(p) / max);
      if (m[1]!.startsWith('rgb')) out = { r: val(parts[0], 255), g: val(parts[1], 255), b: val(parts[2], 255), a: parts[3] === undefined ? 1 : val(parts[3], 1) };
      else {
        const H = (((parseFloat(parts[0] ?? '0') % 360) + 360) % 360) / 360;
        const S = val(parts[1], 100), L = val(parts[2], 100);
        const q = L < 0.5 ? L * (1 + S) : L + S - L * S, p = 2 * L - q;
        const hue = (t: number) => {
          t = (t + 1) % 1;
          return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
        };
        out = { r: hue(H + 1 / 3), g: hue(H), b: hue(H - 1 / 3), a: parts[3] === undefined ? 1 : val(parts[3], 1) };
      }
    }
  }
  const clamp = (v: number) => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0);
  out = { r: clamp(out.r), g: clamp(out.g), b: clamp(out.b), a: clamp(out.a) };
  if (cache.size > 2000) cache.clear();
  cache.set(s0, out);
  return out;
}

/** `#rrggbb` + separate opacity (SVG attributes; avoids 8-digit hex for old viewers). */
export function svgColor(c: string | undefined): { hex: string; a: number } {
  const p = parseColor(c);
  const h = (v: number) => Math.round(v * 255).toString(16).padStart(2, '0');
  return { hex: `#${h(p.r)}${h(p.g)}${h(p.b)}`, a: p.a };
}
