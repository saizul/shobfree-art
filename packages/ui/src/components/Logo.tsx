/** ShobFree Art logo (owner's ShobFree brand + "Art" lockup; files built by apps/site/tools/brand-build.mjs). */
export function Logo({ size = 30, full = false }: { size?: number; full?: boolean }) {
  return full ? (
    <span class="sf-logo__mark" aria-hidden="true">
      <img src="/brand/shobfree-art-logo.svg" alt="" width={String(Math.round(size * 4.352))} height={String(size)} />
    </span>
  ) : (
    <span class="sf-logo__mark" aria-hidden="true">
      <img src="/brand/shobfree-art-icon.svg" alt="" width={String(size)} height={String(size)} />
    </span>
  );
}
