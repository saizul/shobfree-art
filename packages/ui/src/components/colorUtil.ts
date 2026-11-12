import type { Fill } from '@art/schema';

export function firstColorOf(f: Fill | undefined): string {
  if (!f) return '#000000';
  if (f.t === 'solid') return f.c;
  if (f.t === 'linear' || f.t === 'radial') return f.stops[0]?.c ?? '#000000';
  if (f.t === 'pattern') return f.c1 ?? '#000000';
  return '#000000';
}
