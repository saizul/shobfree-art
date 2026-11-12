/** Image contextual toolbar (WP14): Edit (filters / adjust / effects), Replace, BG remover + eraser (WP17 hooks),
 * crop, border, corners, shadow/glow, flip, frame shape. */
import { useRef, useState } from 'preact/hooks';
import type { Filters, ImageObj, Obj } from '@art/schema';
import { doc, engine, exec, isMobile, page, pageId, update } from '../state/store';
import { t, type Key } from '../i18n';
import { Btn, Pop, Section, Segmented, Slider, Toggle } from './ui';
import { Icon } from './Icon';
import { FrameGlyph } from './ContextToolbar';
import { media } from '../lib/media-hooks';
import { addFiles } from '../lib/assets';
import { imageInto } from '../lib/frames';

const PRESETS = ['original', 'vintage', 'mono', 'warm', 'cool', 'vivid', 'fade'] as const;
const FRAMES = ['none', 'circle', 'rounded', 'heart', 'star', 'hexagon', 'triangle', 'arch'] as const;
/** One-click "auto enhance": gentle contrast, colour and sharpness. */
export const AUTO_ENHANCE: Filters = { contrast: 0.12, saturation: 0.12, vibrance: 0.2, sharpen: 0.25, brightness: 0.03 };

function PopBtn({ id, icon, label, text, children, width, testid }: { id: string; icon: string; label: string; text?: string; children: () => preact.ComponentChildren; width?: number; testid?: string }) {
  return (
    <Pop id={id} width={width} trigger={(open, toggle) => <Btn icon={icon} label={label} text={text} active={open} onClick={toggle} aria-expanded={open} aria-haspopup="dialog" data-testid={testid} />}>
      {() => <div class="sf-popbody"><h3 class="sf-popbody__title">{label}</h3>{children()}</div>}
    </Pop>
  );
}

export function ImageEdit({ o }: { o: ImageObj }) {
  const [tab, setTab] = useState<'filters' | 'adjust' | 'effects'>('filters');
  const f = o.filters ?? {};
  const setF = (p: Partial<Filters>) => update(o.id, { filters: { ...f, ...p } } as Partial<Obj>);
  const enhanced = AUTO_ENHANCE.sharpen === f.sharpen && AUTO_ENHANCE.vibrance === f.vibrance;
  return (
    <div class="sf-imgedit" data-testid="image-edit">
      <Segmented label={t('img.edit')} value={tab} onChange={setTab} options={[{ v: 'filters', label: t('tb.filters') }, { v: 'adjust', label: t('tb.adjust') }, { v: 'effects', label: t('tb.effects') }]} />
      {tab === 'filters' && (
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
      {tab === 'adjust' && (
        <>
          <Toggle label={t('img.autoEnhance')} checked={enhanced} onChange={(v) => update(o.id, { filters: v ? { ...f, ...AUTO_ENHANCE } : { ...f, contrast: 0, saturation: 0, vibrance: 0, sharpen: 0, brightness: 0 } } as Partial<Obj>)} />
          {(['brightness', 'contrast', 'saturation', 'vibrance', 'vignette'] as const).map((k) => (
            <Slider label={t(`tb.${k}` as Key)} value={Math.round((f[k] ?? 0) * 100)} min={k === 'vignette' ? 0 : -100} max={100} onInput={(v) => setF({ [k]: v / 100 })} />
          ))}
          <Slider label={t('tb.hue')} value={f.hue ?? 0} min={-180} max={180} unit="°" onInput={(v) => setF({ hue: v })} />
          <Slider label={t('img.sharpen')} value={Math.round((f.sharpen ?? 0) * 100)} min={0} max={100} onInput={(v) => setF({ sharpen: v / 100 })} />
          <button type="button" class="sf-btn sf-btn--outline has-text sf-wide" onClick={() => update(o.id, { filters: f.preset ? { preset: f.preset, presetAmount: f.presetAmount } : undefined } as Partial<Obj>)}>{t('tb.reset')}</button>
        </>
      )}
      {tab === 'effects' && (
        <>
          <Slider label={t('tb.blur')} value={Math.round((f.blur ?? 0) * 100)} min={0} max={100} onInput={(v) => setF({ blur: v / 100 })} />
          <Slider label={t('img.pixelate')} value={Math.round((f.pixelate ?? 0) * 100)} min={0} max={100} onInput={(v) => setF({ pixelate: v / 100 })} />
          <Slider label={t('img.noise')} value={Math.round((f.noise ?? 0) * 100)} min={0} max={100} onInput={(v) => setF({ noise: v / 100 })} />
          <Toggle label={t('tb.grayscale')} checked={!!f.grayscale} onChange={(v) => setF({ grayscale: v })} />
          <Toggle label={t('tb.sepia')} checked={!!f.sepia} onChange={(v) => setF({ sepia: v })} />
          <Toggle label={t('tb.invert')} checked={!!f.invert} onChange={(v) => setF({ invert: v })} />
          <ShadowGlow o={o} />
        </>
      )}
    </div>
  );
}

/** Drop shadow / glow for any object (glow = coloured shadow without offset). */
export function ShadowGlow({ o }: { o: Obj }) {
  const s = o.shadow;
  const glow = !!s && s.x === 0 && s.y === 0;
  const k = Math.max(4, Math.round(Math.min(o.w, o.h) * 0.04));
  return (
    <Section title={t('img.shadow')}>
      <Segmented label={t('img.shadow')} value={!s ? 'none' : glow ? 'glow' : 'drop'} onChange={(v) => update(o.id, {
        shadow: v === 'none' ? undefined : v === 'glow' ? { c: 'rgba(10,87,214,0.65)', x: 0, y: 0, blur: k * 3 } : { c: 'rgba(15,20,36,0.35)', x: Math.round(k / 2), y: k, blur: k * 2 },
      })} options={[{ v: 'none', label: t('tb.none') }, { v: 'drop', label: t('img.drop') }, { v: 'glow', label: t('tb.glow') }]} />
      {s && (
        <>
          <Slider label={t('tb.blur')} value={s.blur} min={0} max={200} onInput={(blur) => update(o.id, { shadow: { ...s, blur } })} />
          {!glow && <Slider label={t('tb.offset')} value={s.y} min={-100} max={100} onInput={(y) => update(o.id, { shadow: { ...s, y, x: Math.round(y / 2) } })} />}
          <label class="sf-colorfield"><span>{t('tb.colour')}</span><span class="sf-colorfield__sw" style={{ background: s.c }}><input type="color" value={toHex(s.c)} aria-label={t('tb.colour')} onInput={(e) => update(o.id, { shadow: { ...s, c: withAlpha((e.currentTarget as HTMLInputElement).value, s.c) } })} /></span></label>
        </>
      )}
    </Section>
  );
}
const toHex = (c: string) => { const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c); return m ? '#' + [m[1], m[2], m[3]].map((x) => Number(x).toString(16).padStart(2, '0')).join('') : c.slice(0, 7); };
const withAlpha = (hex: string, prev: string) => { const a = /rgba\([^)]*,\s*([\d.]+)\)/.exec(prev)?.[1] ?? '0.5'; const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

/** Replace the picture, keeping box, frame, crop fit and effects. */
export async function replaceImage(o: ImageObj, f: File) {
  const { ok } = await addFiles([f]);
  const a = ok[0];
  const pg = page.value, d = doc.value;
  if (!a || !pg || !d) return;
  const img = { ...imageInto(o, a), filters: o.filters };
  const idx = pg.objects.findIndex((x) => x.id === o.id);
  if (idx >= 0) exec({ type: 'batch', label: 'replace image', cmds: [{ type: 'asset.add', asset: a }, { type: 'obj.remove', pageId: pageId.value, ids: [o.id] }, { type: 'obj.add', pageId: pageId.value, obj: img, index: idx }] });
  else exec({ type: 'batch', label: 'replace image', cmds: [{ type: 'asset.add', asset: a }, { type: 'obj.update', pageId: pageId.value, id: o.id, patch: { asset: a.id, crop: img.crop } as Partial<Obj> }] });
  engine.value?.select([o.id]);
}

export function ImageTools({ o }: { o: ImageObj }) {
  const a = doc.value?.assets[o.asset];
  const m = media.value;
  const file = useRef<HTMLInputElement>(null);
  const mobile = isMobile.value;
  const sw = a?.w ?? o.w, sh = a?.h ?? o.h;
  const c = o.crop ?? { x: 0, y: 0, w: sw, h: sh };
  const zoom = sw / c.w;
  const ccx = (c.x + c.w / 2) / sw, ccy = (c.y + c.h / 2) / sh;
  const setCrop = (z: number, cx: number, cy: number) => {
    const boxA = o.w / o.h;
    let w = sw / z, h = w / boxA;
    if (h > sh) { h = sh / z; w = h * boxA; }
    w = Math.min(w, sw); h = Math.min(h, sh);
    const x = Math.min(sw - w, Math.max(0, cx * sw - w / 2)), y = Math.min(sh - h, Math.max(0, cy * sh - h / 2));
    update(o.id, { crop: { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) } } as Partial<Obj>);
  };
  const cropEngine = engine.value as { beginCrop?: (id?: string) => boolean } | null;
  const st = o.stroke;
  return (
    <>
      <PopBtn id="imgedit" icon="wand" label={t('img.edit')} text={mobile ? undefined : t('img.edit')} width={320} testid="img-edit">{() => <ImageEdit o={o} />}</PopBtn>
      <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { const el = e.currentTarget as HTMLInputElement; const f = el.files?.[0]; el.value = ''; if (f) void replaceImage(o, f); }} />
      <Btn icon="replace" label={t('img.replace')} onClick={() => file.current?.click()} data-testid="img-replace" />
      {m.bgRemove && <Btn icon="bg-remove" label={t('img.bgRemove')} text={mobile ? undefined : t('img.bgRemove')} onClick={() => void m.bgRemove!(o)} data-testid="img-bgremove" />}
      {m.eraser && <Btn icon="eraser" label={t('img.eraser')} onClick={() => void m.eraser!(o)} data-testid="img-eraser" />}
      {cropEngine?.beginCrop && <Btn icon="crop" label={t('tb.cropHint')} text={mobile ? undefined : t('tb.crop')} onClick={() => cropEngine.beginCrop!(o.id)} data-testid="crop-mode" />}
      <PopBtn id="crop" icon="adjust" label={t('tb.cropMore')}>
        {() => (
          <>
            <Slider label={t('tb.cropZoom')} value={Math.round(zoom * 100)} min={100} max={400} unit="%" onInput={(v) => setCrop(v / 100, ccx, ccy)} />
            <Slider label={t('tb.cropX')} value={Math.round(ccx * 100)} min={0} max={100} unit="%" onInput={(v) => setCrop(zoom, v / 100, ccy)} />
            <Slider label={t('tb.cropY')} value={Math.round(ccy * 100)} min={0} max={100} unit="%" onInput={(v) => setCrop(zoom, ccx, v / 100)} />
            <button type="button" class="sf-btn sf-btn--outline has-text sf-wide" onClick={() => update(o.id, { crop: undefined } as Partial<Obj>)}>{t('tb.cropReset')}</button>
          </>
        )}
      </PopBtn>
      <PopBtn id="imgborder" icon="border" label={t('img.border')} width={300} testid="img-border">
        {() => (
          <>
            <Segmented label={t('tb.borderStyle')} value={!st ? 'none' : st.dash ? (st.dash[0]! <= st.w ? 'dot' : 'dash') : 'solid'} onChange={(s) => {
              const w = st?.w || Math.max(2, Math.round(Math.min(o.w, o.h) * 0.015));
              update(o.id, { stroke: s === 'none' ? undefined : { c: st?.c ?? '#ffffff', w, cap: s === 'dot' ? 'round' : undefined, dash: s === 'dash' ? [w * 3, w * 2] : s === 'dot' ? [0.1, w * 2] : undefined } } as Partial<Obj>);
            }} options={[{ v: 'none', label: t('tb.none') }, { v: 'solid', label: t('tb.solidLine') }, { v: 'dash', label: t('tb.dashLine') }, { v: 'dot', label: t('tb.dotLine') }]} />
            {st && <Slider label={t('tb.borderWidth')} value={st.w} min={1} max={80} onInput={(w) => update(o.id, { stroke: { ...st, w } } as Partial<Obj>)} />}
            {st && <label class="sf-colorfield"><span>{t('tb.colour')}</span><span class="sf-colorfield__sw" style={{ background: st.c }}><input type="color" value={st.c.slice(0, 7)} aria-label={t('tb.colour')} onInput={(e) => update(o.id, { stroke: { ...st, c: (e.currentTarget as HTMLInputElement).value } } as Partial<Obj>)} /></span></label>}
            <Slider label={t('img.corners')} value={o.radius ?? 0} min={0} max={Math.round(Math.min(o.w, o.h) / 2)} onInput={(v) => update(o.id, { radius: v } as Partial<Obj>)} />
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
        )}
      </PopBtn>
    </>
  );
}
