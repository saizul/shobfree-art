import { useEffect, useRef, useState } from 'preact/hooks';
import type { Fill, Stop } from '@art/schema';
import { DEFAULT_COLORS, docColors, fillCss, hsvToRgb, normHex, parseColor, pushRecent, recentColors, rgbToHsv, toHex, type HSVA } from '../lib/color';
import { palettes } from '../lib/assets';
import { doc } from '../state/store';
import { t } from '../i18n';
import { Icon } from './Icon';
import { capture } from '../lib/dom';
import { Segmented, Slider } from './ui';

type Mode = 'solid' | 'linear' | 'radial';

const toHsv = (c: string): HSVA => rgbToHsv(parseColor(c) ?? { r: 0, g: 0, b: 0, a: 1 });
const hsvHex = (h: HSVA) => toHex(hsvToRgb(h));

function asGradient(f: Fill, mode: 'linear' | 'radial'): Fill {
  const stops: Stop[] = f.t === 'linear' || f.t === 'radial' ? f.stops : [{ o: 0, c: f.t === 'solid' ? f.c : '#4f46e5' }, { o: 1, c: '#ffffff' }];
  return mode === 'linear' ? { t: 'linear', angle: f.t === 'linear' ? f.angle : 90, stops } : { t: 'radial', cx: 0.5, cy: 0.5, r: 0.7, stops };
}

function lerpColor(a: string, b: string, k: number) {
  const x = parseColor(a)!, y = parseColor(b)!;
  return toHex({ r: x.r + (y.r - x.r) * k, g: x.g + (y.g - x.g) * k, b: x.b + (y.b - x.b) * k, a: x.a + (y.a - x.a) * k });
}

export interface ColorPickerProps {
  value: Fill;
  onChange: (f: Fill) => void;
  gradients?: boolean;
  allowNone?: boolean;
}

export function ColorPicker({ value, onChange, gradients = true, allowNone = false }: ColorPickerProps) {
  const mode: Mode = value.t === 'linear' ? 'linear' : value.t === 'radial' ? 'radial' : 'solid';
  const [stopI, setStopI] = useState(0);
  const stops = value.t === 'linear' || value.t === 'radial' ? value.stops : null;
  const si = stops ? Math.min(stopI, stops.length - 1) : 0;
  const current = stops ? stops[si]!.c : value.t === 'solid' ? value.c : '#000000';
  const [hsv, setHsv] = useState<HSVA>(() => toHsv(current));
  const lastHex = useRef(normHex(current));
  // keep local HSV in sync when the value changes from outside (keeps hue when s/v hit 0)
  useEffect(() => {
    const h = normHex(current);
    if (h !== lastHex.current) { lastHex.current = h; setHsv(toHsv(current)); }
  }, [current]);

  const setColor = (c: string, final = false) => {
    lastHex.current = normHex(c);
    if (stops && value.t !== 'solid') {
      const ns = stops.map((s, i) => (i === si ? { ...s, c } : s));
      onChange({ ...(value as any), stops: ns });
    } else onChange({ t: 'solid', c });
    if (final) pushRecent(c);
  };
  const setFromHsv = (h: HSVA, final = false) => { setHsv(h); setColor(hsvHex(h), final); };
  const pick = (c: string) => { setHsv(toHsv(c)); setColor(c, true); };

  const [hex, setHex] = useState(normHex(current) ?? '');
  useEffect(() => setHex(normHex(current) ?? ''), [current]);

  const eyedrop = async () => {
    try {
      const r = await new (window as any).EyeDropper().open();
      if (r?.sRGBHex) pick(r.sRGBHex);
    } catch { /* cancelled */ }
  };

  const docC = docColors(doc.value);
  const imgC = [...new Set(Object.values(palettes.value).flat())].slice(0, 12);

  return (
    <div class="sf-cp">
      {gradients && (
        <Segmented<Mode>
          label={t('cp.title')}
          value={mode}
          onChange={(m) => onChange(m === 'solid' ? { t: 'solid', c: current } : asGradient(value, m))}
          options={[{ v: 'solid', label: t('cp.solid') }, { v: 'linear', label: t('cp.linear') }, { v: 'radial', label: t('cp.radial') }]}
        />
      )}
      {stops && <StopBar fill={value} stops={stops} active={si} onSelect={setStopI} onChange={(ns) => onChange({ ...(value as any), stops: ns })} />}
      <SVBox hsv={hsv} onChange={setFromHsv} />
      <div class="sf-cp__row">
        <input class="sf-cp__hue" type="range" min={0} max={360} value={hsv.h} aria-label={t('cp.hue')} onInput={(e) => setFromHsv({ ...hsv, h: +(e.currentTarget as HTMLInputElement).value })} onChange={() => pushRecent(hsvHex(hsv))} />
      </div>
      <div class="sf-cp__row">
        <input class="sf-cp__alpha" type="range" min={0} max={1} step={0.01} value={hsv.a} aria-label={t('cp.alpha')} style={{ '--c': toHex({ ...hsvToRgb(hsv), a: 1 }) } as any} onInput={(e) => setFromHsv({ ...hsv, a: +(e.currentTarget as HTMLInputElement).value })} />
      </div>
      <div class="sf-cp__row sf-cp__hexrow">
        <span class="sf-cp__chip" style={{ background: current }} />
        <input
          class="sf-cp__hex"
          aria-label={t('cp.hex')}
          value={hex}
          spellcheck={false}
          onInput={(e) => setHex((e.currentTarget as HTMLInputElement).value)}
          onChange={() => { const h = normHex(hex); if (h) pick(h); else setHex(normHex(current) ?? ''); }}
        />
        {'EyeDropper' in window && <button type="button" class="sf-btn sf-btn--outline" aria-label={t('cp.eyedropper')} data-tip={t('cp.eyedropper')} onClick={eyedrop}><Icon name="eyedropper" /></button>}
      </div>
      {value.t === 'linear' && <Slider label={t('cp.angle')} value={value.angle} min={0} max={360} unit="°" onInput={(v) => onChange({ ...value, angle: v })} />}
      {value.t === 'radial' && (
        <>
          <Slider label={t('cp.centreX')} value={Math.round(value.cx * 100)} min={0} max={100} unit="%" onInput={(v) => onChange({ ...value, cx: v / 100 })} />
          <Slider label={t('cp.centreY')} value={Math.round(value.cy * 100)} min={0} max={100} unit="%" onInput={(v) => onChange({ ...value, cy: v / 100 })} />
          <Slider label={t('cp.radius')} value={Math.round(value.r * 100)} min={10} max={150} unit="%" onInput={(v) => onChange({ ...value, r: v / 100 })} />
        </>
      )}
      {docC.length > 0 && <Swatches title={t('cp.doc')} colors={docC} onPick={pick} current={current} />}
      {recentColors.value.length > 0 && <Swatches title={t('cp.recent')} colors={recentColors.value.slice(0, 12)} onPick={pick} current={current} />}
      {imgC.length > 0 && <Swatches title={t('cp.image')} colors={imgC} onPick={pick} current={current} />}
      <Swatches title={t('cp.defaults')} colors={DEFAULT_COLORS} onPick={pick} current={current} none={allowNone ? () => onChange({ t: 'none' }) : undefined} />
    </div>
  );
}

function Swatches({ title, colors, onPick, current, none }: { title: string; colors: string[]; onPick: (c: string) => void; current: string; none?: () => void }) {
  const cur = normHex(current);
  return (
    <div class="sf-cp__sw">
      <div class="sf-cp__swt">{title}</div>
      <div class="sf-swatches">
        {none && <button type="button" class="sf-swatch sf-swatch--none" aria-label={t('cp.transparent')} data-tip={t('cp.transparent')} onClick={none} />}
        {colors.map((c) => (
          <button type="button" class={`sf-swatch${normHex(c) === cur ? ' is-on' : ''}`} style={{ background: c }} aria-label={c} data-tip={c} onClick={() => onPick(c)} />
        ))}
      </div>
    </div>
  );
}

function SVBox({ hsv, onChange }: { hsv: HSVA; onChange: (h: HSVA, final?: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const set = (e: PointerEvent, final = false) => {
    const r = ref.current!.getBoundingClientRect();
    const s = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const v = 1 - Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    onChange({ ...hsv, s, v }, final);
  };
  const onKey = (e: KeyboardEvent) => {
    const d = e.shiftKey ? 0.1 : 0.02;
    const m: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] };
    const k = m[e.key];
    if (!k) return;
    e.preventDefault();
    onChange({ ...hsv, s: Math.min(1, Math.max(0, hsv.s + k[0])), v: Math.min(1, Math.max(0, hsv.v + k[1])) }, true);
  };
  return (
    <div
      ref={ref}
      class="sf-cp__sv"
      role="slider"
      tabIndex={0}
      aria-label={t('cp.sv')}
      aria-valuetext={`${Math.round(hsv.s * 100)}%, ${Math.round(hsv.v * 100)}%`}
      style={{ background: `hsl(${hsv.h} 100% 50%)` }}
      onKeyDown={onKey}
      onPointerDown={(e) => { capture(e.currentTarget as HTMLElement, e.pointerId); set(e); }}
      onPointerMove={(e) => { if (e.buttons) set(e); }}
      onPointerUp={(e) => set(e, true)}
    >
      <span class="sf-cp__svdot" style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: hsvHex({ ...hsv, a: 1 }) }} />
    </div>
  );
}

function StopBar({ fill, stops, active, onSelect, onChange }: { fill: Fill; stops: Stop[]; active: number; onSelect: (i: number) => void; onChange: (s: Stop[]) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const posOf = (e: PointerEvent) => { const r = ref.current!.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); };
  const bar = fill.t === 'linear' || fill.t === 'radial' ? fillCss({ t: 'linear', angle: 90, stops }) : '';
  return (
    <div class="sf-stops">
      <div
        ref={ref}
        class="sf-stops__bar"
        style={{ background: bar }}
        title={t('cp.addStopHint')}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).classList.contains('sf-stops__h')) return;
          const o = posOf(e);
          const sorted = [...stops].sort((a, b) => a.o - b.o);
          const nxt = sorted.findIndex((s) => s.o > o);
          const a = sorted[Math.max(0, nxt - 1)] ?? sorted[0]!, b = sorted[nxt < 0 ? sorted.length - 1 : nxt]!;
          const k = b.o === a.o ? 0 : (o - a.o) / (b.o - a.o);
          const ns = [...stops, { o, c: lerpColor(a.c, b.c, Math.min(1, Math.max(0, k))) }];
          onChange(ns);
          onSelect(ns.length - 1);
        }}
      >
        {stops.map((s, i) => (
          <button
            type="button"
            class={`sf-stops__h${i === active ? ' is-on' : ''}`}
            style={{ left: `${s.o * 100}%`, background: s.c }}
            aria-label={`${t('cp.stop')} ${Math.round(s.o * 100)}%`}
            onPointerDown={(e) => { e.stopPropagation(); capture(e.currentTarget as HTMLElement, e.pointerId); drag.current = i; onSelect(i); }}
            onPointerMove={(e) => { if (drag.current === i) onChange(stops.map((x, j) => (j === i ? { ...x, o: Math.round(posOf(e) * 100) / 100 } : x))); }}
            onPointerUp={() => (drag.current = null)}
            onKeyDown={(e) => {
              const d = e.key === 'ArrowLeft' ? -0.01 : e.key === 'ArrowRight' ? 0.01 : 0;
              if (d) { e.preventDefault(); onChange(stops.map((x, j) => (j === i ? { ...x, o: Math.min(1, Math.max(0, x.o + d)) } : x))); }
              if ((e.key === 'Delete' || e.key === 'Backspace') && stops.length > 2) { onChange(stops.filter((_, j) => j !== i)); onSelect(0); }
            }}
          />
        ))}
      </div>
      {stops.length > 2 && (
        <button type="button" class="sf-btn sf-btn--ghost" aria-label={t('cp.removeStop')} data-tip={t('cp.removeStop')} onClick={() => { onChange(stops.filter((_, j) => j !== active)); onSelect(0); }}>
          <Icon name="trash" size={18} />
        </button>
      )}
    </div>
  );
}

/** Small swatch button showing a fill (used as a toolbar trigger). */
export function FillChip({ fill, label, onClick, active, text }: { fill: Fill | undefined; label: string; onClick: () => void; active?: boolean; text?: boolean }) {
  return (
    <button type="button" class={`sf-btn sf-btn--ghost sf-fillchip${active ? ' is-active' : ''}${text ? ' is-text' : ''}`} aria-label={label} data-tip={label} data-tip-pos="below" onClick={onClick}>
      {text ? (
        <span class="sf-fillchip__a">A<span class="sf-fillchip__bar" style={{ background: fillCss(fill) }} /></span>
      ) : (
        <span class={`sf-fillchip__dot${fill?.t === 'none' ? ' is-none' : ''}`} style={{ background: fillCss(fill) }} />
      )}
    </button>
  );
}
