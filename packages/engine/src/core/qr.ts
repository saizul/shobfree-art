import qrcode from 'qrcode-generator';

// UTF-8 so Bangla text / URLs encode correctly (library default is Latin-1).
const utf8 = (s: string) => Array.from(new TextEncoder().encode(s));
(qrcode as any).stringToBytes = utf8;

export interface QrMatrix {
  size: number;
  /** Row-major dark modules. */
  dark: Uint8Array;
}

const cache = new Map<string, QrMatrix>();

/** QR module matrix (MIT qrcode-generator). Empty text yields a 1-module blank matrix. */
export function qrMatrix(text: string, ecc: 'L' | 'M' | 'Q' | 'H' = 'M'): QrMatrix {
  const key = ecc + '|' + text;
  const hit = cache.get(key);
  if (hit) return hit;
  let m: QrMatrix;
  try {
    const q = qrcode(0, ecc);
    q.addData(text || ' ', 'Byte');
    q.make();
    const n = q.getModuleCount();
    const dark = new Uint8Array(n * n);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) dark[r * n + c] = q.isDark(r, c) ? 1 : 0;
    m = { size: n, dark };
  } catch {
    m = { size: 1, dark: new Uint8Array(1) }; // too long for a QR code
  }
  if (cache.size > 200) cache.clear();
  cache.set(key, m);
  return m;
}

/** Quiet zone (modules) the renderer leaves around the code inside the box. */
export const QR_MARGIN = 2;

/** SVG path data of the dark modules in a w×h box (with quiet zone), for exporters. */
export function qrPath(text: string, w: number, h: number, ecc?: 'L' | 'M' | 'Q' | 'H'): string {
  const m = qrMatrix(text, ecc);
  const n = m.size + QR_MARGIN * 2;
  const cw = w / n,
    ch = h / n;
  let d = '';
  for (let r = 0; r < m.size; r++)
    for (let c = 0; c < m.size; c++)
      if (m.dark[r * m.size + c]) {
        const x = (c + QR_MARGIN) * cw,
          y = (r + QR_MARGIN) * ch;
        d += `M${+x.toFixed(3)} ${+y.toFixed(3)}h${+cw.toFixed(3)}v${+ch.toFixed(3)}h${-cw.toFixed(3)}z`;
      }
  return d;
}
