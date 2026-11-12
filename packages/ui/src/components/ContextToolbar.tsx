import type { ComponentChildren } from 'preact';
import type { BlendMode, Fill, Filters, ImageObj, Obj, QrObj, ShapeObj, Stroke, TextObj } from '@art/schema';
import { textOf } from '@art/schema';
import { doc, engine, isMobile, page, pageId, panel, popover, selected, update, updateSelected, exec } from '../state/store';
import { num, t, type Key } from '../i18n';
import { Btn, NumberField, Pop, Section, Segmented, Slider, Toggle, pct } from './ui';
import { ColorPicker, FillChip } from './ColorPicker';
import { FontPicker } from './FontPicker';
import { remember } from '../lib/recents';
import { Icon } from './Icon';
import { familyById } from '../lib/fonts';
import { firstColorOf } from './colorUtil';
import { align, distribute, duplicate, group, removeSelected, reorder, toggleLock, ungroup } from '../lib/actions';
import { MOD } from './TopBar';

const Sep = () => <span class="sf-ctx__sep" aria-hidden="true" />;

function ColorPop({ id, label, fill, onChange, text, gradients = true, allowNone }: { id: string; label: string; fill: Fill | undefined; onChange: (f: Fill) => void; text?: boolean; gradients?: boolean; allowNone?: boolean }) {
  return (
    <Pop id={id} width={292} trigger={(open, toggle) => <FillChip fill={fill} label={label} onClick={toggle} active={open} text={text} />}>
      {() => <ColorPicker value={fill ?? { t: 'solid', c: '#000000' }} onChange={onChange} gradients={gradients} allowNone={allowNone} />}
    </Pop>
  );
}

function PopBtn({ id, icon, label, text, children, width, kbd }: { id: string; icon: string; label: string; text?: string; children: () => ComponentChildren; width?: number; kbd?: string }) {
  return (
    <Pop id={id} width={width} trigger={(open, toggle) => <Btn icon={icon} label={label} kbd={kbd} text={text} active={open} onClick={toggle} aria-expanded={open} aria-haspopup="dialog" />}>
      {() => <div class="sf-popbody"><h3 class="sf-popbody__title">{label}</h3>{children()}</div>}
    </Pop>
  );
}

/* ---------------- text ---------------- */
function TextTools({ o }: { o: TextObj }) {
  const fam = familyById(o.font);
  const setSize = (s: number) => updateSelected({ size: Math.max(4, Math.min(800, Math.round(s * 10) / 10)) } as Partial<Obj>);
  const nearest = (w: number) => (fam ? fam.weights.reduce((a, b) => (Math.abs(b - w) < Math.abs(a - w) ? b : a), fam.weights[0]!) : w);
  const aligns: TextObj['align'][] = ['left', 'center', 'right', 'justify'];
  const alignIcon = { left: 'align-left', center: 'align-center', right: 'align-right', justify: 'align-justify' }[o.align];
  const alignLabel: Record<TextObj['align'], Key> = { left: 'tb.alignLeft', center: 'tb.alignCenter', right: 'tb.alignRight', justify: 'tb.alignJustify' };
  const bold = o.weight >= 600;
  return (
    <>
      <Pop
        id="font"
        width={300}
        trigger={(open, toggle) => (
          <button type="button" class={`sf-btn sf-btn--outline has-text sf-fontbtn${open ? ' is-active' : ''}`} onClick={toggle} aria-expanded={open} aria-label={`${t('tb.font')}: ${fam?.name ?? o.font}`} data-tip={t('tb.font')} data-tip-pos="below" data-testid="font-btn">
            <span class="sf-fontbtn__name">{fam?.name ?? o.font}</span>
            <Icon name="chevron-down" size={16} />
          </button>
        )}
      >
        {() => <FontPicker value={o.font} sample={textOf(o)} onPick={(f) => { remember('font', f.id); updateSelected({ font: f.id, weight: f.weights.reduce((a, b) => (Math.abs(b - o.weight) < Math.abs(a - o.weight) ? b : a), f.weights[0]!) } as Partial<Obj>); }} />}
      </Pop>
      <div class="sf-sizer" role="group" aria-label={t('tb.size')}>
        <button type="button" class="sf-btn sf-btn--ghost" aria-label={t('tb.smaller')} data-tip={t('tb.smaller')} data-tip-pos="below" onClick={() => setSize(o.size - Math.max(1, Math.round(o.size * 0.08)))}><Icon name="minus" size={16} /></button>
        <input type="number" aria-label={t('tb.size')} value={Math.round(o.size * 10) / 10} min={4} max={800} onChange={(e) => setSize(Number((e.currentTarget as HTMLInputElement).value))} data-testid="font-size" />
        <button type="button" class="sf-btn sf-btn--ghost" aria-label={t('tb.bigger')} data-tip={t('tb.bigger')} data-tip-pos="below" onClick={() => setSize(o.size + Math.max(1, Math.round(o.size * 0.08)))}><Icon name="plus" size={16} /></button>
      </div>
      <ColorPop id="textcolor" label={t('tb.textColour')} fill={o.fill} text onChange={(fill) => updateSelected({ fill } as Partial<Obj>)} />
      <Btn icon="bold" label={t('tb.bold')} kbd={`${MOD}B`} active={bold} onClick={() => updateSelected({ weight: nearest(bold ? 400 : 700) } as Partial<Obj>)} />
      <Btn icon="italic" label={t('tb.italic')} kbd={`${MOD}I`} active={!!o.italic} onClick={() => updateSelected({ italic: !o.italic } as Partial<Obj>)} />
      <Btn icon="underline" label={t('tb.underline')} kbd={`${MOD}U`} active={!!o.underline} onClick={() => updateSelected({ underline: !o.underline } as Partial<Obj>)} />
      <Btn icon="strike" label={t('tb.strike')} active={!!o.strike} onClick={() => updateSelected({ strike: !o.strike } as Partial<Obj>)} />
      <Btn icon={alignIcon} label={`${t('tb.align')}: ${t(alignLabel[o.align])}`} onClick={() => updateSelected({ align: aligns[(aligns.indexOf(o.align) + 1) % 4] } as Partial<Obj>)} />
      <Btn icon={o.list === 'number' ? 'list-num' : 'list'} label={t('tb.list')} active={!!o.list} onClick={() => updateSelected({ list: o.list === 'bullet' ? 'number' : o.list === 'number' ? undefined : 'bullet' } as Partial<Obj>)} />
      <Btn icon="case" label={t('tb.case')} active={!!o.transform && o.transform !== 'none'} onClick={() => { const c = ['none', 'upper', 'lower', 'title'] as const; updateSelected({ transform: c[(c.indexOf(o.transform ?? 'none') + 1) % 4] } as Partial<Obj>); }} />
      <PopBtn id="spacing" icon="spacing" label={t('tb.spacing')}>
        {() => (
          <>
            <Slider label={t('tb.letterSp')} value={Math.round(o.letterSp * 1000)} min={-200} max={800} step={10} onInput={(v) => updateSelected({ letterSp: v / 1000 } as Partial<Obj>)} />
            <Slider label={t('tb.lineH')} value={o.lineH} min={0.5} max={3} step={0.05} onInput={(v) => updateSelected({ lineH: v } as Partial<Obj>)} />
          </>
        )}
      </PopBtn>
      <PopBtn id="effects" icon="effects" label={t('tb.effects')} text={isMobile.value ? undefined : t('tb.effects')} width={300}>
        {() => <TextEffects o={o} />}
      </PopBtn>
      <PopBtn id="curve" icon="curve" label={t('tb.curve')}>
        {() => <Slider label={t('tb.curveAmount')} value={o.curve ?? 0} min={-100} max={100} onInput={(v) => updateSelected({ curve: v } as Partial<Obj>)} />}
      </PopBtn>
    </>
  );
}

function TextEffects({ o }: { o: TextObj }) {
  const c0 = firstColorOf(o.fill);
  return (
    <div class="sf-effects">
      <Toggle label={t('tb.shadow')} checked={!!o.shadow} onChange={(v) => updateSelected({ shadow: v ? { c: 'rgba(0,0,0,0.35)', x: 0, y: Math.round(o.size * 0.06), blur: Math.round(o.size * 0.15) } : undefined } as Partial<Obj>)} />
      {o.shadow && (
        <div class="sf-effects__sub">
          <Slider label={t('tb.blur')} value={o.shadow.blur} min={0} max={100} onInput={(v) => updateSelected({ shadow: { ...o.shadow!, blur: v } } as Partial<Obj>)} />
          <Slider label={t('tb.offset')} value={o.shadow.y} min={-50} max={50} onInput={(v) => updateSelected({ shadow: { ...o.shadow!, y: v, x: Math.round(v / 2) } } as Partial<Obj>)} />
          <InlineColor label={t('tb.colour')} value={o.shadow.c} onChange={(c) => updateSelected({ shadow: { ...o.shadow!, c } } as Partial<Obj>)} id="fx-shadow-c" />
        </div>
      )}
      <Toggle label={t('tb.outline')} checked={!!o.stroke} onChange={(v) => updateSelected({ stroke: v ? { c: '#111827', w: Math.max(1, Math.round(o.size * 0.04)) } : undefined } as Partial<Obj>)} />
      {o.stroke && (
        <div class="sf-effects__sub">
          <Slider label={t('tb.thickness')} value={o.stroke.w} min={1} max={40} onInput={(v) => updateSelected({ stroke: { ...o.stroke!, w: v } } as Partial<Obj>)} />
          <InlineColor label={t('tb.colour')} value={o.stroke.c} onChange={(c) => updateSelected({ stroke: { ...o.stroke!, c } } as Partial<Obj>)} id="fx-stroke-c" />
        </div>
      )}
      <Toggle label={t('tb.hollow')} checked={!!o.hollow} onChange={(v) => updateSelected({ hollow: v, stroke: v && !o.stroke ? { c: c0, w: Math.max(1, Math.round(o.size * 0.03)) } : o.stroke } as Partial<Obj>)} />
      <Toggle label={t('tb.glow')} checked={!!o.glow} onChange={(v) => updateSelected({ glow: v ? { c: c0, blur: Math.round(o.size * 0.3) } : undefined } as Partial<Obj>)} />
      {o.glow && (
        <div class="sf-effects__sub">
          <Slider label={t('tb.blur')} value={o.glow.blur} min={0} max={120} onInput={(v) => updateSelected({ glow: { ...o.glow!, blur: v } } as Partial<Obj>)} />
          <InlineColor label={t('tb.colour')} value={o.glow.c} onChange={(c) => updateSelected({ glow: { ...o.glow!, c } } as Partial<Obj>)} id="fx-glow-c" />
        </div>
      )}
      <Toggle label={t('tb.highlight')} checked={!!o.bgBox} onChange={(v) => updateSelected({ bgBox: v ? { c: '#fde68a', pad: Math.round(o.size * 0.2), radius: Math.round(o.size * 0.15) } : undefined } as Partial<Obj>)} />
      {o.bgBox && (
        <div class="sf-effects__sub">
          <Slider label={t('tb.radius')} value={o.bgBox.radius} min={0} max={100} onInput={(v) => updateSelected({ bgBox: { ...o.bgBox!, radius: v } } as Partial<Obj>)} />
          <InlineColor label={t('tb.colour')} value={o.bgBox.c} onChange={(c) => updateSelected({ bgBox: { ...o.bgBox!, c } } as Partial<Obj>)} id="fx-box-c" />
        </div>
      )}
    </div>
  );
}

/** A colour row inside a popover that opens a nested picker. */
function InlineColor({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (c: string) => void }) {
  return (
    <div class="sf-inlinecolor">
      <span>{label}</span>
      <Pop id={'n:' + id} width={292} align="end" trigger={(open, toggle) => <FillChip fill={{ t: 'solid', c: value }} label={label} onClick={() => { toggle(); }} active={open} />}>
        {() => <ColorPicker value={{ t: 'solid', c: value }} gradients={false} onChange={(f) => f.t === 'solid' && onChange(f.c)} />}
      </Pop>
    </div>
  );
}

/* ---------------- shape ---------------- */
function ShapeTools({ o }: { o: ShapeObj }) {
  const open = o.shape === 'line' || o.shape === 'arrow';
  const st = o.stroke;
  const style = !st || !st.w ? 'none' : st.dash ? (st.dash[0]! <= st.w ? 'dot' : 'dash') : 'solid';
  const setStyle = (s: string) => {
    const w = st?.w || 4;
    if (s === 'none') updateSelected({ stroke: undefined } as Partial<Obj>);
    else updateSelected({ stroke: { c: st?.c ?? '#111827', w, cap: s === 'dot' ? 'round' : st?.cap, dash: s === 'dash' ? [w * 3, w * 2] : s === 'dot' ? [0.1, w * 2] : undefined } } as Partial<Obj>);
  };
  return (
    <>
      {!open && <ColorPop id="fill" label={t('tb.fill')} fill={o.fill} allowNone onChange={(fill) => updateSelected({ fill } as Partial<Obj>)} />}
      {open && <InlineStrokeColor o={o} />}
      <PopBtn id="border" icon="stroke-w" label={t('tb.border')} width={300}>
        {() => (
          <>
            <Segmented label={t('tb.borderStyle')} value={style} onChange={setStyle} options={[
              ...(open ? [] : [{ v: 'none', label: t('tb.none') }]), { v: 'solid', label: t('tb.solidLine') }, { v: 'dash', label: t('tb.dashLine') }, { v: 'dot', label: t('tb.dotLine') },
            ]} />
            {st && <Slider label={t('tb.borderWidth')} value={st.w} min={1} max={60} onInput={(v) => updateSelected({ stroke: { ...st, w: v, dash: st.dash ? (style === 'dot' ? [0.1, v * 2] : [v * 3, v * 2]) : undefined } } as Partial<Obj>)} />}
            {st && !open && <InlineColor id="border-c" label={t('tb.colour')} value={st.c} onChange={(c) => updateSelected({ stroke: { ...st, c } } as Partial<Obj>)} />}
            {(o.shape === 'rect' || o.shape === 'poly' || o.shape === 'speech') && (
              <Slider label={t('tb.radius')} value={o.radius ?? 0} min={0} max={Math.round(Math.min(o.w, o.h) / 2)} onInput={(v) => updateSelected({ radius: v } as Partial<Obj>)} />
            )}
          </>
        )}
      </PopBtn>
    </>
  );
}
function InlineStrokeColor({ o }: { o: ShapeObj }) {
  const st: Stroke = o.stroke ?? { c: firstColorOf(o.fill), w: 4 };
  return <ColorPop id="linecolor" label={t('tb.colour')} fill={{ t: 'solid', c: st.c }} gradients={false} onChange={(f) => f.t === 'solid' && updateSelected({ stroke: { ...st, c: f.c }, fill: f } as Partial<Obj>)} />;
}

/* ---------------- image ---------------- */
const PRESETS = ['original', 'vintage', 'mono', 'warm', 'cool', 'vivid', 'fade'] as const;
const FRAMES = ['none', 'circle', 'rounded', 'heart', 'star', 'hexagon', 'triangle', 'arch'] as const;

function ImageTools({ o }: { o: ImageObj }) {
  const a = doc.value?.assets[o.asset];
  const f = o.filters ?? {};
  const setF = (p: Partial<Filters>) => update(o.id, { filters: { ...f, ...p } } as Partial<Obj>);
  // crop expressed as zoom + centre offset over the source image
  const sw = a?.w ?? o.w, sh = a?.h ?? o.h;
  const c = o.crop ?? { x: 0, y: 0, w: sw, h: sh };
  const zoom = sw / c.w;
  const setCrop = (z: number, cx: number, cy: number) => {
    // keep the box aspect, fit the crop inside the source
    const boxA = o.w / o.h;
    let w = sw / z, h = w / boxA;
    if (h > sh / 1) { h = sh / z; w = h * boxA; }
    w = Math.min(w, sw); h = Math.min(h, sh);
    const x = Math.min(sw - w, Math.max(0, cx * sw - w / 2));
    const y = Math.min(sh - h, Math.max(0, cy * sh - h / 2));
    update(o.id, { crop: { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) } } as Partial<Obj>);
  };
  const ccx = (c.x + c.w / 2) / sw, ccy = (c.y + c.h / 2) / sh;
  // WP11 crop mode on the canvas (real engine only; Enter / click outside commits, Esc cancels)
  const cropEngine = engine.value as { beginCrop?: (id?: string) => boolean } | null;
  return (
    <>
      {cropEngine?.beginCrop && (
        <button type="button" class="sf-btn sf-btn--ghost has-text" data-tip={t('tb.cropHint')} aria-label={t('tb.crop')} onClick={() => cropEngine.beginCrop!(o.id)} data-testid="crop-mode">
          <Icon name="crop" />{!isMobile.value && <span>{t('tb.crop')}</span>}
        </button>
      )}
      <PopBtn id="crop" icon="adjust" label={t('tb.cropMore')} text={isMobile.value || cropEngine?.beginCrop ? undefined : t('tb.crop')}>
        {() => (
          <>
            <Slider label={t('tb.cropZoom')} value={Math.round(zoom * 100)} min={100} max={400} unit="%" onInput={(v) => setCrop(v / 100, ccx, ccy)} />
            <Slider label={t('tb.cropX')} value={Math.round(ccx * 100)} min={0} max={100} unit="%" onInput={(v) => setCrop(zoom, v / 100, ccy)} />
            <Slider label={t('tb.cropY')} value={Math.round(ccy * 100)} min={0} max={100} unit="%" onInput={(v) => setCrop(zoom, ccx, v / 100)} />
            <button type="button" class="sf-btn sf-btn--outline has-text sf-wide" onClick={() => update(o.id, { crop: undefined } as Partial<Obj>)}>{t('tb.cropReset')}</button>
          </>
        )}
      </PopBtn>
      <PopBtn id="filters" icon="filters" label={t('tb.filters')} text={isMobile.value ? undefined : t('tb.filters')} width={300}>
        {() => (
          <>
            <div class="sf-filtergrid">
              {PRESETS.map((p) => {
                const on = (f.preset ?? 'original') === p;
                return (
                  <button type="button" class={`sf-filtercell${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => setF({ preset: p === 'original' ? undefined : p, presetAmount: f.presetAmount ?? 1 })}>
                    <span class={`sf-filtercell__img sf-flt-${p}`} />
                    <span>{t(`flt.${p}` as Key)}</span>
                  </button>
                );
              })}
            </div>
            {f.preset && <Slider label={t('tb.intensity')} value={Math.round((f.presetAmount ?? 1) * 100)} min={0} max={100} unit="%" onInput={(v) => setF({ presetAmount: v / 100 })} />}
          </>
        )}
      </PopBtn>
      <PopBtn id="adjust" icon="adjust" label={t('tb.adjust')} width={300}>
        {() => (
          <>
            {(['brightness', 'contrast', 'saturation', 'vignette'] as const).map((k) => (
              <Slider label={t(`tb.${k}` as Key)} value={Math.round((f[k] ?? 0) * 100)} min={k === 'vignette' ? 0 : -100} max={100} onInput={(v) => setF({ [k]: v / 100 })} />
            ))}
            <Slider label={t('tb.hue')} value={f.hue ?? 0} min={-180} max={180} unit="°" onInput={(v) => setF({ hue: v })} />
            <Slider label={t('tb.blur')} value={Math.round((f.blur ?? 0) * 100)} min={0} max={100} onInput={(v) => setF({ blur: v / 100 })} />
            <Toggle label={t('tb.grayscale')} checked={!!f.grayscale} onChange={(v) => setF({ grayscale: v })} />
            <Toggle label={t('tb.sepia')} checked={!!f.sepia} onChange={(v) => setF({ sepia: v })} />
            <Toggle label={t('tb.invert')} checked={!!f.invert} onChange={(v) => setF({ invert: v })} />
            <button type="button" class="sf-btn sf-btn--outline has-text sf-wide" onClick={() => update(o.id, { filters: undefined } as Partial<Obj>)}>{t('tb.reset')}</button>
          </>
        )}
      </PopBtn>
      <PopBtn id="flip" icon="flip-h" label={t('tb.flip')}>
        {() => (
          <div class="sf-btnrow">
            <button type="button" class="sf-btn sf-btn--outline has-text" aria-pressed={!!o.flipX} onClick={() => update(o.id, { flipX: !o.flipX })}><Icon name="flip-h" />{t('tb.flipH')}</button>
            <button type="button" class="sf-btn sf-btn--outline has-text" aria-pressed={!!o.flipY} onClick={() => update(o.id, { flipY: !o.flipY })}><Icon name="flip-v" />{t('tb.flipV')}</button>
          </div>
        )}
      </PopBtn>
      <PopBtn id="frame" icon="frame" label={t('tb.frame')} width={300}>
        {() => (
          <>
            <div class="sf-framegrid">
              {FRAMES.map((fr) => {
                const on = (o.mask?.frame ?? 'none') === fr;
                return (
                  <button type="button" class={`sf-framecell${on ? ' is-on' : ''}`} aria-pressed={on} aria-label={t(`frame.${fr}` as Key)} data-tip={t(`frame.${fr}` as Key)} onClick={() => update(o.id, { mask: fr === 'none' ? undefined : { frame: fr } })}>
                    <FrameGlyph f={fr} />
                  </button>
                );
              })}
            </div>
            <Slider label={t('tb.radius')} value={o.radius ?? 0} min={0} max={Math.round(Math.min(o.w, o.h) / 2)} onInput={(v) => update(o.id, { radius: v } as Partial<Obj>)} />
          </>
        )}
      </PopBtn>
    </>
  );
}

export function FrameGlyph({ f }: { f: string }) {
  const d: Record<string, string> = {
    none: 'M5 5h14v14H5z',
    circle: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z',
    rounded: 'M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z',
    heart: 'M12 20s-7-4.4-9-8.6C1.6 8.4 3.4 5 6.7 5c2 0 3.3 1.2 4.3 2.6C12 6.2 13.3 5 15.3 5c3.3 0 5.1 3.4 3.7 6.4C19 15.6 12 20 12 20z',
    star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
    hexagon: 'M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z',
    triangle: 'M12 4l9 16H3z',
    arch: 'M5 20V11a7 7 0 0 1 14 0v9z',
  };
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path d={d[f] ?? d.none} fill={f === 'none' ? 'none' : '#c7cbe0'} stroke={f === 'none' ? '#9ca3af' : '#4f46e5'} stroke-width="1.5" stroke-dasharray={f === 'none' ? '2 2' : undefined} />
    </svg>
  );
}

/* ---------------- qr / icon ---------------- */
function QrTools({ o }: { o: QrObj }) {
  return (
    <>
      <Pop id="qrtext" width={300} trigger={(open, toggle) => <Btn icon="qr" label={t('tb.qrText')} text={isMobile.value ? undefined : t('tb.qrText')} active={open} onClick={toggle} />}>
        {() => (
          <div class="sf-popbody">
            <label class="sf-field"><span>{t('tb.qrText')}</span>
              <input value={o.text} onChange={(e) => update(o.id, { text: (e.currentTarget as HTMLInputElement).value } as Partial<Obj>)} />
            </label>
          </div>
        )}
      </Pop>
      <ColorPop id="qrfg" label={t('tb.qrFg')} gradients={false} fill={{ t: 'solid', c: o.fg }} onChange={(f) => f.t === 'solid' && update(o.id, { fg: f.c } as Partial<Obj>)} />
      <ColorPop id="qrbg" label={t('tb.qrBg')} gradients={false} allowNone fill={o.bg === 'transparent' ? { t: 'none' } : { t: 'solid', c: o.bg }} onChange={(f) => update(o.id, { bg: f.t === 'solid' ? f.c : 'transparent' } as Partial<Obj>)} />
    </>
  );
}

/* ---------------- common ---------------- */
const BLENDS: BlendMode[] = ['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity'];

function CommonTools({ objs }: { objs: Obj[] }) {
  const o = objs[0]!;
  const multi = objs.length > 1;
  const locked = objs.every((x) => x.locked);
  if (locked) return <Btn icon="lock" label={t('tb.unlock')} text={t('tb.unlock')} active onClick={toggleLock} />;
  return (
    <>
      <PopBtn id="opacity" icon="opacity" label={t('tb.opacity')} width={280}>
        {() => (
          <>
            <Slider label={t('tb.opacity')} value={Math.round(o.opacity * 100)} min={0} max={100} unit="%" onInput={(v) => updateSelected({ opacity: v / 100 })} />
            <label class="sf-field"><span>{t('tb.blend')}</span>
              <select value={o.blend ?? 'normal'} onChange={(e) => updateSelected({ blend: (e.currentTarget as HTMLSelectElement).value as BlendMode })}>
                {BLENDS.map((b) => <option value={b}>{t(`blend.${b}` as Key)}</option>)}
              </select>
            </label>
          </>
        )}
      </PopBtn>
      <PopBtn id="position" icon="position" label={t('tb.position')} text={isMobile.value ? undefined : t('tb.position')} width={300}>
        {() => <PositionBody objs={objs} />}
      </PopBtn>
      {multi && <Btn icon="group" label={t('tb.group')} kbd={`${MOD}G`} onClick={group} />}
      {!multi && o.type === 'group' && <Btn icon="ungroup" label={t('tb.ungroup')} kbd={`${MOD}⇧G`} onClick={ungroup} />}
      <Btn icon="unlock" label={t('tb.lock')} onClick={toggleLock} />
      <Btn icon="copy" label={t('tb.duplicate')} kbd={`${MOD}D`} onClick={duplicate} />
      <Btn icon="trash" label={t('tb.delete')} kbd="Del" onClick={removeSelected} data-testid="delete-btn" />
    </>
  );
}

function PositionBody({ objs }: { objs: Obj[] }) {
  const o = objs[0]!;
  const multi = objs.length > 1;
  const al: { k: Parameters<typeof align>[0]; i: string; l: Key }[] = [
    { k: 'left', i: 'al-left', l: 'tb.left' }, { k: 'hcenter', i: 'al-hcenter', l: 'tb.hcenter' }, { k: 'right', i: 'al-right', l: 'tb.right' },
    { k: 'top', i: 'al-top', l: 'tb.top' }, { k: 'vcenter', i: 'al-vcenter', l: 'tb.vcenter' }, { k: 'bottom', i: 'al-bottom', l: 'tb.bottom' },
  ];
  return (
    <>
      <Section title={multi ? t('tb.alignSel') : t('tb.alignPage')}>
        <div class="sf-aligngrid">
          {al.map((a) => <button type="button" class="sf-btn sf-btn--outline has-text" onClick={() => align(a.k)}><Icon name={a.i} />{t(a.l)}</button>)}
        </div>
        {objs.length >= 3 && (
          <div class="sf-btnrow">
            <button type="button" class="sf-btn sf-btn--outline has-text" onClick={() => distribute('h')}><Icon name="distribute-h" />{t('tb.distH')}</button>
            <button type="button" class="sf-btn sf-btn--outline has-text" onClick={() => distribute('v')}><Icon name="distribute-v" />{t('tb.distV')}</button>
          </div>
        )}
      </Section>
      <Section title={t('tb.order')}>
        <div class="sf-aligngrid sf-aligngrid--2">
          <button type="button" class="sf-btn sf-btn--outline has-text" onClick={() => reorder('front')}><Icon name="front" />{t('tb.front')}</button>
          <button type="button" class="sf-btn sf-btn--outline has-text" onClick={() => reorder('back')}><Icon name="back" />{t('tb.back')}</button>
          <button type="button" class="sf-btn sf-btn--outline has-text" onClick={() => reorder('forward')}><Icon name="arrow-up" />{t('tb.forward')}</button>
          <button type="button" class="sf-btn sf-btn--outline has-text" onClick={() => reorder('backward')}><Icon name="arrow-down" />{t('tb.backward')}</button>
        </div>
      </Section>
      {!multi && (
        <Section title={t('tb.position')}>
          <div class="sf-xywh">
            <NumberField label={t('tb.x')} value={o.x} onChange={(v) => update(o.id, { x: v })} />
            <NumberField label={t('tb.y')} value={o.y} onChange={(v) => update(o.id, { y: v })} />
            <NumberField label={t('tb.w')} value={o.w} min={1} onChange={(v) => update(o.id, { w: Math.max(1, v) })} />
            <NumberField label={t('tb.h')} value={o.h} min={1} onChange={(v) => update(o.id, { h: Math.max(1, v) })} />
            <NumberField label={t('tb.rotation')} value={o.rot} suffix="°" onChange={(v) => update(o.id, { rot: ((v % 360) + 360) % 360 })} />
          </div>
        </Section>
      )}
    </>
  );
}

/* ---------------- page (nothing selected) ---------------- */
function PageTools() {
  const p = page.value;
  if (!p) return null;
  return (
    <>
      <ColorPop id="pagebg" label={t('tb.pageBg')} fill={p.bg} onChange={(bg) => exec({ type: 'page.bg', pageId: pageId.value, bg })} />
      <span class="sf-ctx__hint">{t('tb.pageBg')}</span>
      <Sep />
      <Btn icon="resize" label={t('top.resize')} text={t('top.resize')} onClick={() => { popover.value = null; panel.value = 'resize'; }} />
    </>
  );
}

export function ContextToolbar() {
  const objs = selected.value;
  const o = objs[0];
  const same = objs.length > 0 && objs.every((x) => x.type === o!.type);
  const e = engine.value;
  return (
    <div class={`sf-ctx${objs.length ? ' has-sel' : ''}`} role="toolbar" aria-label={t('tb.more')} data-testid="context-toolbar" data-kind={o ? (same ? o.type : 'mixed') : 'page'}>
      <div class="sf-ctx__scroll">
        {!o && <PageTools />}
        {o && !o.locked && same && objs.length === 1 && o.type === 'text' && (
          <>
            {isMobile.value && <Btn icon="edit" label={t('tb.editText')} text={t('tb.editText')} onClick={() => e?.beginTextEdit(o.id)} />}
            <TextTools o={o} />
          </>
        )}
        {o && !o.locked && same && objs.length > 1 && o.type === 'text' && <TextTools o={o as TextObj} />}
        {o && !o.locked && same && o.type === 'shape' && <ShapeTools o={o} />}
        {o && !o.locked && objs.length === 1 && o.type === 'image' && <ImageTools o={o} />}
        {o && !o.locked && same && o.type === 'icon' && <ColorPop id="iconcolor" label={t('tb.colour')} fill={o.fill} onChange={(fill) => updateSelected({ fill } as Partial<Obj>)} />}
        {o && !o.locked && objs.length === 1 && o.type === 'qr' && <QrTools o={o} />}
        {o && objs.length > 1 && <span class="sf-ctx__hint">{t('tb.selected', { n: objs.length })}</span>}
        {o && <><span class="sf-ctx__grow" /><CommonTools objs={objs} /></>}
      </div>
    </div>
  );
}

export { pct, num };
