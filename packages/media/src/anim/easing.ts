/** Easing functions: p in 0..1 -> eased 0..1 (back/elastic may overshoot). All pure. */
export type EasingFn = (p: number) => number;

const clamp01 = (p: number) => (p < 0 ? 0 : p > 1 ? 1 : p);

export function bounceOut(p: number): number {
  const n = 7.5625, d = 2.75;
  if (p < 1 / d) return n * p * p;
  if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75;
  if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375;
  return n * (p -= 2.625 / d) * p + 0.984375;
}

export const EASINGS: Record<string, EasingFn> = {
  linear: (p) => p,
  'ease-in': (p) => p * p * p,
  'ease-out': (p) => 1 - (1 - p) ** 3,
  'ease-in-out': (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2),
  'quad-out': (p) => 1 - (1 - p) * (1 - p),
  'back-out': (p) => {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * (p - 1) ** 3 + c1 * (p - 1) ** 2;
  },
  'elastic-out': (p) => (p === 0 || p === 1 ? p : 2 ** (-10 * p) * Math.sin((p * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1),
  'bounce-out': bounceOut,
};

export const EASING_IDS = Object.keys(EASINGS);

/** Resolve an easing id (unknown -> fallback, default 'ease-out'). Input is clamped to 0..1. */
export function easing(id: string | undefined, fallback = 'ease-out'): EasingFn {
  const f = (id && EASINGS[id]) || EASINGS[fallback] || EASINGS['ease-out']!;
  return (p) => f(clamp01(p));
}

export { clamp01 };
