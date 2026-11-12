import type { Fill } from '@art/schema';
import { DEFAULT_COLORS, GRADIENTS, fillCss, pushRecent } from '../lib/color';
import { setBackground } from '../lib/actions';
import { assetUrl, uploads } from '../lib/assets';
import { t } from '../i18n';
import { Section } from '../components/ui';
import { ColorPicker } from '../components/ColorPicker';
import { page } from '../state/store';
import { useState } from 'preact/hooks';

const PATTERNS: Fill[] = [
  { t: 'pattern', id: 'dots', c1: '#c7d2fe', c2: '#ffffff', scale: 1 },
  { t: 'pattern', id: 'grid', c1: '#e5e7eb', c2: '#ffffff', scale: 1.5 },
  { t: 'pattern', id: 'stripes', c1: '#fde68a', c2: '#fffbeb', scale: 1 },
  { t: 'pattern', id: 'checks', c1: '#fecaca', c2: '#ffffff', scale: 1.5 },
  { t: 'pattern', id: 'waves', c1: '#99f6e4', c2: '#f0fdfa', scale: 1.5 },
  { t: 'pattern', id: 'dots', c1: '#1f2937', c2: '#111827', scale: 1 },
];

const patternCss = (f: Extract<Fill, { t: 'pattern' }>) => {
  const a = f.c1 ?? '#e5e7eb', b = f.c2 ?? '#fff';
  switch (f.id) {
    case 'dots': return `radial-gradient(${a} 22%, transparent 24%) 0 0/14px 14px, ${b}`;
    case 'grid': return `linear-gradient(${a} 1px, transparent 1px) 0 0/16px 16px, linear-gradient(90deg, ${a} 1px, ${b} 1px) 0 0/16px 16px`;
    case 'stripes': return `repeating-linear-gradient(45deg, ${a} 0 6px, ${b} 6px 14px)`;
    case 'checks': return `conic-gradient(${a} 25%, ${b} 0 50%, ${a} 0 75%, ${b} 0) 0 0/20px 20px`;
    default: return `radial-gradient(circle at 50% 120%, ${a} 30%, ${b} 32%) 0 0/20px 14px`;
  }
};

export default function BackgroundPanel() {
  const p = page.value;
  const [custom, setCustom] = useState(false);
  if (!p) return null;
  const bg = p.bg;
  return (
    <div class="sf-pn sf-pn--scroll">
      <Section title={t('bg.colour')} action={<button type="button" class="sf-link" onClick={() => setCustom(!custom)} aria-expanded={custom}>{t('bg.custom')}</button>}>
        {custom ? (
          <ColorPicker value={bg.t === 'image' || bg.t === 'pattern' || bg.t === 'none' ? { t: 'solid', c: '#ffffff' } : bg} onChange={(f) => setBackground(f)} />
        ) : (
          <div class="sf-swatches sf-swatches--lg">
            {DEFAULT_COLORS.map((c) => (
              <button type="button" class={`sf-swatch${bg.t === 'solid' && bg.c.toLowerCase() === c ? ' is-on' : ''}`} style={{ background: c }} aria-label={c} data-tip={c} onClick={() => { setBackground({ t: 'solid', c }); pushRecent(c); }} data-testid="bg-swatch" />
            ))}
          </div>
        )}
      </Section>
      <Section title={t('bg.gradients')}>
        <div class="sf-swatches sf-swatches--lg">
          {GRADIENTS.map((g, i) => <button type="button" class="sf-swatch" style={{ background: fillCss(g) }} aria-label={`${t('bg.gradients')} ${i + 1}`} onClick={() => setBackground(g)} />)}
        </div>
      </Section>
      <Section title={t('bg.patterns')}>
        <div class="sf-swatches sf-swatches--lg">
          {PATTERNS.map((f, i) => <button type="button" class="sf-swatch" style={{ background: patternCss(f as any) }} aria-label={`${t('bg.patterns')} ${i + 1}`} onClick={() => setBackground(f)} />)}
        </div>
      </Section>
      <Section title={t('bg.images')}>
        {!uploads.value.length && <p class="sf-hint">{t('bg.imagesHint')}</p>}
        <div class="sf-bgimgs">
          {uploads.value.map((a) => (
            <button type="button" class="sf-upcell" aria-label={a.name ?? 'image'} onClick={() => setBackground({ t: 'image', asset: a.id, fit: 'cover' }, a)}>
              <img src={assetUrl(a)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </Section>
    </div>
  );
}
