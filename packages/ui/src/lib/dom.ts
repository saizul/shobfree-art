let host: HTMLElement | null = null;
export const setCanvasHost = (el: HTMLElement | null) => void (host = el);
export const canvasHost = () => host;

/** True when focus is in a text field (shortcuts must not fire). */
export function isTyping(e: Event): boolean {
  const el = (e.target as HTMLElement | null) ?? null;
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** setPointerCapture that never throws (synthetic / already-released pointers). */
export function capture(el: Element | null | undefined, id: number) {
  try { el?.setPointerCapture(id); } catch { /* ignore */ }
}
