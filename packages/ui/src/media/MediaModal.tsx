import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { MIcon } from './icons';

/** Small accessible modal (focus trap, Esc) used by the media dialogs. */
export function MediaModal({ title, onClose, children, wide, testid }: { title: string; onClose: () => void; children: ComponentChildren; wide?: boolean; testid?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current!;
    (el.querySelector('input,select,button:not(.sfm-x)') as HTMLElement | null)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
      if (e.key === 'Tab') {
        const f = [...el.querySelectorAll<HTMLElement>('button,input,select,a[href],[tabindex="0"]')].filter((x) => !x.hasAttribute('disabled'));
        if (!f.length) return;
        const first = f[0]!, last = f[f.length - 1]!;
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    el.addEventListener('keydown', onKey);
    return () => { el.removeEventListener('keydown', onKey); prev?.focus?.(); };
  }, []);
  return (
    <div class="sfm-modal" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={ref} class={`sfm-modal__box${wide ? ' is-wide' : ''}`} role="dialog" aria-modal="true" aria-label={title} data-testid={testid}>
        <header class="sfm-modal__head">
          <h2>{title}</h2>
          <button type="button" class="sfm-x" aria-label="Close" onClick={onClose}><MIcon name="close" /></button>
        </header>
        <div class="sfm-modal__body">{children}</div>
      </div>
    </div>
  );
}
