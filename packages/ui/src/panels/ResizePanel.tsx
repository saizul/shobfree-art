import { useEffect, useMemo, useState } from 'preact/hooks';
import { PRESETS, type SizePreset } from '@art/schema';
import { doc, engine, exec } from '../state/store';
import { locale, num, t, type Key } from '../i18n';
import { SearchBox, Section, Toggle } from '../components/ui';
import { rememberPreset } from '../lib/session';

type Unit = 'px' | 'mm' | 'in';
const toPx = (v: number, u: Unit, dpi: number) => (u === 'px' ? v : u === 'mm' ? Math.round((v / 25.4) * dpi) : Math.round(v * dpi));
const fromPx = (px: number, u: Unit, dpi: number) => (u === 'px' ? px : u === 'mm' ? Math.round((px / dpi) * 25.4 * 10) / 10 : Math.round((px / dpi) * 100) / 100);
const GROUPS: SizePreset['group'][] = ['social', 'video', 'print', 'screen', 'document'];

export default function ResizePanel() {
  const d = doc.value;
  const [q, setQ] = useState('');
  const [scale, setScale] = useState(true);
  const [unit, setUnit] = useState<Unit>(d?.size.unit ?? 'px');
  const dpi = unit === 'px' ? 96 : 300;
  const [w, setW] = useState(0);
  const [h, setH] = useState(0);
  useEffect(() => { if (d) { setW(fromPx(d.size.w, unit, d.size.dpi ?? dpi)); setH(fromPx(d.size.h, unit, d.size.dpi ?? dpi)); } }, [d?.size.w, d?.size.h, unit]);
  const l = locale.value;
  const list = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return PRESETS.filter((p) => !ql || p.name.en.toLowerCase().includes(ql) || p.name.bn.includes(ql) || p.id.includes(ql));
  }, [q]);
  if (!d) return null;
  const apply = (p: { w: number; h: number; unit: Unit; dpi: number; presetId?: string }) => {
    exec({ type: 'doc.resize', w: p.w, h: p.h, unit: p.unit, dpi: p.dpi, presetId: p.presetId, scaleContent: scale });
    if (p.presetId) rememberPreset(p.presetId);
    requestAnimationFrame(() => engine.value?.zoomToFit());
  };
  return (
    <div class="sf-pn sf-pn--scroll">
      <p class="sf-hint">{t('rs.current')}: <strong>{num(d.size.w)} × {num(d.size.h)} px</strong></p>
      <Section title={t('rs.custom')}>
        <form class="sf-custom" onSubmit={(e) => { e.preventDefault(); const pw = toPx(w, unit, dpi), ph = toPx(h, unit, dpi); if (pw > 0 && ph > 0 && pw <= 20000 && ph <= 20000) apply({ w: pw, h: ph, unit, dpi }); }}>
          <label class="sf-numf"><span>{t('rs.width')}</span><input type="number" min={1} step="any" value={w} onInput={(e) => setW(Number((e.currentTarget as HTMLInputElement).value))} /></label>
          <label class="sf-numf"><span>{t('rs.height')}</span><input type="number" min={1} step="any" value={h} onInput={(e) => setH(Number((e.currentTarget as HTMLInputElement).value))} /></label>
          <label class="sf-numf"><span>{t('rs.unit')}</span>
            <select value={unit} onChange={(e) => setUnit((e.currentTarget as HTMLSelectElement).value as Unit)}><option value="px">px</option><option value="mm">mm</option><option value="in">in</option></select>
          </label>
          <button type="submit" class="sf-btn sf-btn--primary has-text">{t('rs.apply')}</button>
        </form>
        <Toggle label={t('rs.scale')} checked={scale} onChange={setScale} />
      </Section>
      <SearchBox value={q} onInput={setQ} placeholder={t('rs.search')} />
      {GROUPS.map((g) => {
        const ps = list.filter((p) => p.group === g);
        if (!ps.length) return null;
        return (
          <Section title={t(`grp.${g}` as Key)}>
            <div class="sf-presets">
              {ps.map((p) => {
                const on = d.size.presetId === p.id;
                const ar = p.w / p.h;
                return (
                  <button type="button" class={`sf-preset${on ? ' is-on' : ''}`} onClick={() => apply({ w: p.w, h: p.h, unit: p.unit, dpi: p.dpi, presetId: p.id })} data-preset={p.id}>
                    <span class="sf-preset__box"><span style={{ width: `${ar >= 1 ? 26 : 26 * ar}px`, height: `${ar >= 1 ? 26 / ar : 26}px` }} /></span>
                    <span class="sf-preset__txt"><strong>{p.name[l]}</strong><em>{p.display ?? `${num(p.w)} × ${num(p.h)} px`}</em></span>
                  </button>
                );
              })}
            </div>
          </Section>
        );
      })}
    </div>
  );
}
