/**
 * Page animation styles ("apply to all"): one click sets enter animations on every object of a page,
 * staggered top-to-bottom. Large background-like objects stay still. Returns per-object anim values;
 * the UI wraps them in one `obj.updateMany` command (one undo step).
 */
import type { AnimSpec, Obj, Page } from '@art/schema';

export interface PageStyle {
  id: string;
  name: string;
  /** Preset for the main headline (largest text), the other text, and non-text objects. */
  head: string;
  text: string;
  other: string;
  stagger: number;
  /** Optional emphasis for the headline. */
  emphasis?: string;
  exit?: string;
}

export const PAGE_STYLES: PageStyle[] = [
  { id: 'none', name: 'No animation', head: '', text: '', other: '', stagger: 0 },
  { id: 'gentle', name: 'Gentle fade', head: 'fade', text: 'fade', other: 'fade', stagger: 140 },
  { id: 'rise', name: 'Rise up', head: 'rise', text: 'rise', other: 'fade', stagger: 160 },
  { id: 'pop', name: 'Pop', head: 'pop', text: 'pop', other: 'pop', stagger: 120 },
  { id: 'story', name: 'Storyteller', head: 'typewriter', text: 'fade', other: 'fade', stagger: 200 },
  { id: 'slide', name: 'Slide in', head: 'pan', text: 'pan', other: 'pan-right', stagger: 140 },
  { id: 'loud', name: 'Loud', head: 'stomp', text: 'pop', other: 'pop', stagger: 110, emphasis: 'pulse' },
  { id: 'bouncy', name: 'Bouncy', head: 'bounce', text: 'bounce', other: 'pop', stagger: 150 },
  { id: 'neon', name: 'Neon night', head: 'neon', text: 'fade', other: 'fade', stagger: 160, emphasis: 'neon' },
  { id: 'reveal', name: 'Reveal', head: 'wipe', text: 'wipe', other: 'fade', stagger: 180 },
  { id: 'playful', name: 'Playful', head: 'tumble', text: 'rise', other: 'pop', stagger: 140, emphasis: 'wobble' },
  { id: 'calm', name: 'Calm breathe', head: 'fade', text: 'fade', other: 'fade', stagger: 220, emphasis: 'breathe' },
  // WP25
  { id: 'dreamy', name: 'Dreamy', head: 'blur-in', text: 'float-in', other: 'blur-in', stagger: 180, emphasis: 'float' },
  { id: 'cinematic', name: 'Cinematic', head: 'mask-up', text: 'mask-up', other: 'fade', stagger: 220 },
  { id: 'energetic', name: 'Energetic', head: 'elastic', text: 'skid', other: 'zoom-out', stagger: 100, emphasis: 'heartbeat' },
  { id: 'glitch', name: 'Glitch', head: 'glitch', text: 'glitch', other: 'fade', stagger: 90, emphasis: 'glitch' },
  { id: 'luxe', name: 'Luxury shine', head: 'iris', text: 'fade', other: 'fade', stagger: 200, emphasis: 'shimmer' },
  { id: 'wordplay', name: 'Word by word', head: 'words', text: 'words-rise', other: 'fade', stagger: 260 },
  { id: 'party', name: 'Party', head: 'drop-bounce', text: 'spin-in', other: 'pop', stagger: 130, emphasis: 'tada' },
];

const area = (o: Obj) => o.w * o.h;

/** True for objects that act as a background (cover most of the page) — they stay still. */
export function isBackdrop(o: Obj, page: { w: number; h: number }) {
  return o.type !== 'text' && area(o) >= 0.6 * page.w * page.h;
}

/**
 * Anim values for every top-level object of `page` with style `styleId`.
 * `none` clears animations. Objects are ordered by their top edge (then left), so the reveal reads naturally.
 */
export function stylePatches(page: Page, size: { w: number; h: number }, styleId: string, presetMs: (id: string) => number): { id: string; anim: AnimSpec | undefined }[] {
  const st = PAGE_STYLES.find((s) => s.id === styleId) ?? PAGE_STYLES[0]!;
  const objs = page.objects.filter((o) => !o.hidden);
  if (st.id === 'none') return page.objects.map((o) => ({ id: o.id, anim: undefined }));
  const texts = objs.filter((o) => o.type === 'text');
  const head = texts.reduce<Obj | null>((b, o) => (o.type === 'text' && (!b || (b.type === 'text' && o.size * o.w > b.size * b.w)) ? o : b), null);
  const movers = objs.filter((o) => !isBackdrop(o, size)).sort((a, b) => a.y - b.y || a.x - b.x);
  const out: { id: string; anim: AnimSpec | undefined }[] = objs.filter((o) => isBackdrop(o, size)).map((o) => ({ id: o.id, anim: undefined }));
  movers.forEach((o, i) => {
    const type = o === head ? st.head : o.type === 'text' ? st.text : st.other;
    if (!type) return out.push({ id: o.id, anim: undefined });
    const anim: AnimSpec = { enter: { type, ms: presetMs(type), delayMs: 200 + i * st.stagger } };
    if (o === head && st.emphasis) anim.emphasis = { type: st.emphasis, ms: presetMs(st.emphasis), loop: true };
    if (st.exit) anim.exit = { type: st.exit, ms: presetMs(st.exit) };
    out.push({ id: o.id, anim });
  });
  return out;
}
