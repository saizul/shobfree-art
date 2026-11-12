import type { ButtonHTMLAttributes, ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon } from './Icon';
import { isMobile, popover } from '../state/store';
import { num, t } from '../i18n';

type BtnProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'label' | 'icon'> & {
  icon?: string; label: string; kbd?: string; active?: boolean; text?: ComponentChildren; tipBelow?: boolean; variant?: 'ghost' | 'primary' | 'soft' | 'outline';
};

/** Icon (+ optional text) button with an accessible label and a CSS tooltip showing the shortcut. */
export function Btn({ icon, label, kbd, active, text, tipBelow = true, variant = 'ghost', class: cls, children, ...rest }: BtnProps) {
  return (
    <button
      type="button"
      class={`sf-btn sf-btn--${variant}${active ? ' is-active' : ''}${text || children ? ' has-text' : ''} ${cls ?? ''}`}
      aria-label={text ? undefined : label}
      aria-pressed={active === undefined ? undefined : active}
      data-tip={kbd ? `${label}  ${kbd}` : label}
      data-tip-pos={tipBelow ? 'below' : 'above'}
      {...rest}
    >
      {icon && <Icon name={icon} />}
      {text && <span class="sf-btn__text">{text}</span>}
      {children}
    </button>
  );
}

export function Section({ title, action, children }: { title?: ComponentChildren; action?: ComponentChildren; children: ComponentChildren }) {
  return (
    <section class="sf-sec">
      {(title || action) && (
        <div class="sf-sec__head">
          <h3 class="sf-sec__title">{title}</h3>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Slider({ label, value, min, max, step = 1, onInput, unit = '', fmt }: { label: string; value: number; min: number; max: number; step?: number; onInput: (v: number) => void; unit?: string; fmt?: (v: number) => string }) {
  const id = useRef('s' + Math.random().toString(36).slice(2, 8)).current;
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div class="sf-slider">
      <label for={id} class="sf-slider__label">{label}</label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--p': `${pct}%` } as any}
        onInput={(e) => onInput(Number((e.currentTarget as HTMLInputElement).value))}
      />
      <input
        class="sf-slider__num"
        type="number"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={fmt ? fmt(value) : Math.round(value * 100) / 100}
        onChange={(e) => { const v = Number((e.currentTarget as HTMLInputElement).value); if (Number.isFinite(v)) onInput(Math.min(max, Math.max(min, v))); }}
      />
      {unit && <span class="sf-slider__unit">{unit}</span>}
    </div>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label class="sf-toggle">
      <span>{label}</span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange((e.currentTarget as HTMLInputElement).checked)} />
      <span class="sf-toggle__track" aria-hidden="true" />
    </label>
  );
}

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { v: T; label: string; icon?: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div class="sf-seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button type="button" role="radio" aria-checked={o.v === value} class={o.v === value ? 'is-on' : ''} onClick={() => onChange(o.v)} aria-label={o.icon ? o.label : undefined} data-tip={o.icon ? o.label : undefined}>
          {o.icon ? <Icon name={o.icon} size={18} /> : o.label}
        </button>
      ))}
    </div>
  );
}

export function SearchBox({ value, onInput, placeholder }: { value: string; onInput: (v: string) => void; placeholder: string }) {
  return (
    <div class="sf-search">
      <Icon name="search" size={18} />
      <input type="search" value={value} placeholder={placeholder} aria-label={placeholder} onInput={(e) => onInput((e.currentTarget as HTMLInputElement).value)} />
      {value && <button type="button" class="sf-search__clear" aria-label={t('common.clear')} onClick={() => onInput('')}><Icon name="x" size={16} /></button>}
    </div>
  );
}

export function NumberField({ label, value, onChange, min, max, step = 1, suffix }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; suffix?: string }) {
  return (
    <label class="sf-numf">
      <span>{label}</span>
      <input type="number" value={Math.round(value * 100) / 100} min={min} max={max} step={step} onChange={(e) => { const v = Number((e.currentTarget as HTMLInputElement).value); if (Number.isFinite(v)) onChange(v); }} />
      {suffix && <em>{suffix}</em>}
    </label>
  );
}

/**
 * Toolbar popover: a trigger button plus floating content. Desktop: anchored dropdown.
 * Mobile: docked sheet above the bottom toolbar. Only one is open at a time (popover signal).
 */
export function Pop({ id, trigger, children, width = 280, align = 'start' }: { id: string; trigger: (open: boolean, toggle: () => void) => ComponentChildren; children: () => ComponentChildren; width?: number; align?: 'start' | 'end' }) {
  const open = popover.value === id;
  const anchor = useRef<HTMLSpanElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const toggle = () => (popover.value = open ? null : id);
  useLayoutEffect(() => {
    if (!open || isMobile.value) return;
    const place = () => {
      const r = anchor.current!.getBoundingClientRect();
      const w = Math.min(width, innerWidth - 16);
      let left = align === 'end' ? r.right - w : r.left;
      left = Math.max(8, Math.min(left, innerWidth - w - 8));
      // flip above the trigger when the box would run off the bottom of the window
      const h = box.current?.offsetHeight ?? 0;
      const top = h && r.bottom + 8 + h > innerHeight - 8 && r.top - 8 - h >= 8 ? r.top - 8 - h : r.bottom + 8;
      setPos({ left, top });
    };
    place();
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [open, width, align]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const tg = e.target as Node;
      if (box.current?.contains(tg) || anchor.current?.contains(tg)) return;
      if ((tg as HTMLElement).closest?.('.sf-pop')) return; // nested popover
      popover.value = null;
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { popover.value = null; anchor.current?.querySelector('button')?.focus(); } };
    setTimeout(() => addEventListener('pointerdown', onDown), 0);
    addEventListener('keydown', onKey);
    return () => { removeEventListener('pointerdown', onDown); removeEventListener('keydown', onKey); };
  }, [open]);
  const mobile = isMobile.value;
  return (
    <span class="sf-pop-anchor" ref={anchor}>
      {trigger(open, toggle)}
      {open && (
        <div
          ref={box}
          class={`sf-pop${mobile ? ' sf-pop--dock' : ''}`}
          role="dialog"
          style={mobile ? undefined : { width: `${Math.min(width, innerWidth - 16)}px`, left: `${pos?.left ?? -9999}px`, top: `${pos?.top ?? -9999}px` }}
        >
          {mobile && <div class="sf-pop__grab" aria-hidden="true" />}
          {children()}
        </div>
      )}
    </span>
  );
}

/** Virtualised grid: renders only visible rows. */
export function VGrid<T>({ items, minCell, gap = 8, aspect = 1, extraH = 0, render, keyOf, class: cls, label }: { items: T[]; minCell: number; gap?: number; aspect?: number; extraH?: number; render: (it: T, w: number) => ComponentChildren; keyOf: (it: T) => string; class?: string; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const [scroll, setScroll] = useState(0);
  const [vh, setVh] = useState(600);
  useLayoutEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => { setW(el.clientWidth); setVh(el.clientHeight || 600); });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const cols = Math.max(1, Math.floor((w + gap) / (minCell + gap)));
  const cw = w ? (w - gap * (cols - 1)) / cols : minCell;
  const rh = cw * aspect + extraH;
  const rows = Math.ceil(items.length / cols);
  const first = Math.max(0, Math.floor(scroll / (rh + gap)) - 2);
  const last = Math.min(rows, Math.ceil((scroll + vh) / (rh + gap)) + 2);
  const out: ComponentChildren[] = [];
  for (let r = first; r < last; r++)
    for (let c = 0; c < cols; c++) {
      const it = items[r * cols + c];
      if (it === undefined) break;
      out.push(
        <div key={keyOf(it)} class="sf-vgrid__cell" role="listitem" style={{ transform: `translate(${c * (cw + gap)}px, ${r * (rh + gap)}px)`, width: `${cw}px`, height: `${rh}px` }}>
          {render(it, cw)}
        </div>,
      );
    }
  return (
    <div class={`sf-vgrid ${cls ?? ''}`} ref={ref} onScroll={(e) => setScroll((e.currentTarget as HTMLDivElement).scrollTop)} role="list" aria-label={label}>
      <div style={{ height: `${rows ? rows * (rh + gap) - gap : 0}px`, position: 'relative' }}>{out}</div>
    </div>
  );
}

export const pct = (v: number) => `${num(Math.round(v * 100))}%`;
