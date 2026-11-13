import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
// @ts-expect-error plain .mjs helper without types
import { patch, upstreamPath, vendorPath } from '../scripts/patch-woff2.mjs';

const FONT = new URL('../../../apps/site/public/fonts/sacramento/400-latin.woff2', import.meta.url);

/** Runs the classic emscripten binding the way the browser does (global Module), with string code generation
 *  disabled exactly like a CSP without 'unsafe-eval'. */
function runBinding(src: string): Promise<(b: Uint8Array) => Uint8Array> {
  return new Promise((resolve, reject) => {
    // typed arrays must come from the binding's own realm (embind checks instanceof)
    const Module: any = { onRuntimeInitialized: () => resolve((b) => Module.decompress(new (vm.runInContext('Uint8Array', ctx))(b))) };
    const ctx = vm.createContext(
      { Module, console, setTimeout, clearTimeout, TextDecoder, atob, performance, fetch, Response },
      { codeGeneration: { strings: false, wasm: true } },
    );
    (ctx as any).window = ctx;
    (ctx as any).self = ctx;
    try {
      vm.runInContext(src, ctx);
    } catch (e) {
      reject(e);
    }
    setTimeout(() => reject(new Error('binding did not initialise')), 20_000);
  });
}

describe('wawoff2 binding without eval (CSP)', () => {
  it('vendored copy is the upstream binding + our patch', () => {
    expect(readFileSync(vendorPath, 'utf8')).toBe(patch(readFileSync(upstreamPath(), 'utf8')));
  });

  it('upstream needs eval; the patched copy decodes WOFF2 with eval disabled and matches upstream output', async () => {
    const woff2 = new Uint8Array(readFileSync(FONT));
    await expect(runBinding(readFileSync(upstreamPath(), 'utf8'))).rejects.toThrow(/Code generation from strings disallowed/);
    const dec = await runBinding(readFileSync(vendorPath, 'utf8'));
    const ttf = dec(woff2);
    expect(ttf.length).toBeGreaterThan(woff2.length);
    const ref = await (await import('wawoff2/decompress.js' as string)).default(woff2);
    expect(Buffer.from(ttf).equals(Buffer.from(ref))).toBe(true);
  }, 60_000);
});
