/** Tiny deterministic k-means on RGB pixels (used in a worker for "palette from image"). */
export function kmeans(px: Uint8ClampedArray, k = 6, iters = 10): string[] {
  const pts: [number, number, number][] = [];
  for (let i = 0; i < px.length; i += 4) if ((px[i + 3] ?? 0) > 127) pts.push([px[i]!, px[i + 1]!, px[i + 2]!]);
  if (!pts.length) return [];
  k = Math.min(k, pts.length);
  // k-means++-ish deterministic seeding: pick farthest points from chosen centres
  const cs: [number, number, number][] = [pts[Math.floor(pts.length / 2)]!];
  const d2 = (a: number[], b: number[]) => (a[0]! - b[0]!) ** 2 + (a[1]! - b[1]!) ** 2 + (a[2]! - b[2]!) ** 2;
  while (cs.length < k) {
    let best = pts[0]!, bd = -1;
    for (let i = 0; i < pts.length; i += Math.max(1, Math.floor(pts.length / 2000))) {
      const p = pts[i]!;
      const m = Math.min(...cs.map((c) => d2(p, c)));
      if (m > bd) { bd = m; best = p; }
    }
    if (bd <= 0) break;
    cs.push([...best]);
  }
  const counts = new Array(cs.length).fill(0);
  for (let it = 0; it < iters; it++) {
    const sum = cs.map(() => [0, 0, 0]);
    counts.fill(0);
    for (const p of pts) {
      let bi = 0, bd = Infinity;
      for (let j = 0; j < cs.length; j++) { const d = d2(p, cs[j]!); if (d < bd) { bd = d; bi = j; } }
      sum[bi]![0]! += p[0]; sum[bi]![1]! += p[1]; sum[bi]![2]! += p[2]; counts[bi]++;
    }
    for (let j = 0; j < cs.length; j++) if (counts[j]) cs[j] = [sum[j]![0]! / counts[j], sum[j]![1]! / counts[j], sum[j]![2]! / counts[j]];
  }
  return cs
    .map((c, j) => ({ c, n: counts[j] as number }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .map(({ c }) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join(''));
}
