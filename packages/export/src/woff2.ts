/**
 * WOFF2 -> TTF (wawoff2, MIT, Google's woff2 compiled with emscripten).
 * Browser: the classic emscripten script is loaded once from our own origin as a <script> (the patched copy has no eval,
 * works with a `script-src 'self'` CSP); it reads a pre-set global `Module`. Node (tests): the npm entry.
 */
// Patched copy (scripts/patch-woff2.mjs): upstream builds functions with `new Function`, which our CSP blocks.
import bindingUrl from './vendor/wawoff2-decompress_binding.js?url';

type Decompress = (b: Uint8Array) => Uint8Array | false;
let p: Promise<Decompress> | null = null;

function browserLoad(): Promise<Decompress> {
  return new Promise((resolve, reject) => {
    const g = globalThis as any;
    if (g.Module !== undefined) return reject(new Error('global Module already in use'));
    const mod: any = {
      onRuntimeInitialized: () => {
        // the emscripten script keeps referring to the global `Module`; leave it in place
        resolve((b: Uint8Array) => mod.decompress(b));
      },
    };
    g.Module = mod;
    const s = document.createElement('script');
    s.src = bindingUrl;
    s.async = true;
    s.onerror = () => reject(new Error('woff2 decoder failed to load'));
    document.head.appendChild(s);
  });
}

export async function woff2ToTtf(b: Uint8Array): Promise<Uint8Array> {
  if (typeof document === 'undefined') {
    const spec = 'wawoff2/decompress.js';
    const m: any = await import(/* @vite-ignore */ spec);
    const fn = (typeof m === 'function' ? m : (m.default ?? m)) as (b: Uint8Array) => Promise<Uint8Array>;
    return fn(b);
  }
  const dec = await (p ??= browserLoad());
  const out = dec(b);
  if (!out) throw new Error('woff2 decode failed');
  return out instanceof Uint8Array ? out : new Uint8Array(out as ArrayLike<number>);
}

