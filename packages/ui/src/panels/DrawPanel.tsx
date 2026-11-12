import { useEffect, useState } from 'preact/hooks';
import { drawStyle, tool, type ToolId } from '../state/store';
import { t, type Key } from '../i18n';
import { Icon } from '../components/Icon';
import { Section, Segmented, Slider } from '../components/ui';
import { addText } from '../lib/actions';
import { cssFont } from '../lib/fonts';
import { loadFont } from '../lib/content';
import { endSignature } from '../components/DrawLayer';

const TOOLS: { id: ToolId; icon: string; l: Key }[] = [
  { id: 'select', icon: 'cursor', l: 'draw.select' },
  { id: 'pen', icon: 'pen', l: 'draw.pen' },
  { id: 'marker', icon: 'marker', l: 'draw.marker' },
  { id: 'highlighter', icon: 'highlighter', l: 'draw.highlighter' },
  { id: 'eraser', icon: 'eraser', l: 'draw.eraser' },
];
export const DRAW_COLORS = ['#111827', '#ffffff', '#ef4444', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#0a57d6', '#7c3aed', '#ec4899'];
const SIG_FONTS = ['great-vibes', 'sacramento', 'alex-brush', 'homemade-apple', 'allura', 'dancing-script', 'yellowtail', 'pinyon-script'];

export function ColorDots({ value, onPick, colors = DRAW_COLORS }: { value: string; onPick: (c: string) => void; colors?: string[] }) {
  return (
    <div class="sf-dots" role="radiogroup" aria-label={t('tb.colour')}>
      {colors.map((c) => (
        <button type="button" role="radio" aria-checked={value.toLowerCase() === c} aria-label={c} class={`sf-dot${value.toLowerCase() === c ? ' is-on' : ''}`} style={{ background: c }} onClick={() => onPick(c)} />
      ))}
      <label class="sf-dot sf-dot--custom" data-tip={t('draw.custom')}>
        <input type="color" value={value} aria-label={t('draw.custom')} onInput={(e) => onPick((e.currentTarget as HTMLInputElement).value)} />
      </label>
    </div>
  );
}

export default function DrawPanel() {
  const st = drawStyle.value;
  const tl = tool.value;
  const [sigMode, setSigMode] = useState<'draw' | 'type'>('draw');
  const [name, setName] = useState('');
  const [font, setFont] = useState(SIG_FONTS[0]!);
  useEffect(() => { SIG_FONTS.forEach((f) => void loadFont(f, 400, false, 'Signature').catch(() => {})); }, []);
  // leaving the Draw panel goes back to the select tool
  useEffect(() => () => { tool.value = 'select'; endSignature(); }, []);
  const set = (id: ToolId) => {
    if (id === 'highlighter' && tool.value !== 'highlighter' && st.c === '#111827') drawStyle.value = { ...st, c: '#facc15' };
    if (id !== 'highlighter' && tool.value === 'highlighter' && st.c === '#facc15') drawStyle.value = { ...st, c: '#111827' };
    tool.value = id;
    if (id !== 'signature') endSignature();
  };
  return (
    <div class="sf-pn sf-pn--scroll" data-testid="draw-panel">
      <div class="sf-toolgrid">
        {TOOLS.map((x) => (
          <button type="button" class={`sf-tooltile${tl === x.id ? ' is-on' : ''}`} aria-pressed={tl === x.id} onClick={() => set(x.id)} data-tool={x.id}>
            <Icon name={x.icon} size={24} />
            <span>{t(x.l)}</span>
          </button>
        ))}
      </div>
      <Section title={t('tb.colour')}>
        <ColorDots value={st.c} onPick={(c) => (drawStyle.value = { ...st, c })} />
      </Section>
      <Slider label={t('draw.size')} value={st.w} min={1} max={40} onInput={(w) => (drawStyle.value = { ...st, w })} />
      <p class="sf-hint">{tl === 'eraser' ? t('draw.eraserHint') : t('draw.hint')}</p>
      {tl !== 'select' && <button type="button" class="sf-btn sf-btn--soft has-text sf-wide" onClick={() => set('select')} data-testid="draw-done"><Icon name="check" />{t('draw.done')}</button>}

      <Section title={t('draw.signature')}>
        <Segmented label={t('draw.signature')} value={sigMode} onChange={setSigMode} options={[{ v: 'draw', label: t('draw.sigDraw') }, { v: 'type', label: t('draw.sigType') }]} />
        {sigMode === 'draw' ? (
          <>
            <p class="sf-hint">{t('draw.sigDrawHint')}</p>
            <button type="button" class={`sf-btn ${tl === 'signature' ? 'sf-btn--primary' : 'sf-btn--outline'} has-text sf-wide`} onClick={() => set(tl === 'signature' ? 'select' : 'signature')} data-testid="sig-draw">
              <Icon name="signature" />{tl === 'signature' ? t('draw.sigFinish') : t('draw.sigStart')}
            </button>
          </>
        ) : (
          <>
            <input class="sf-input" value={name} placeholder={t('draw.sigName')} aria-label={t('draw.sigName')} onInput={(e) => setName((e.currentTarget as HTMLInputElement).value)} maxLength={60} />
            <div class="sf-sigfonts">
              {SIG_FONTS.map((f) => (
                <button type="button" class={`sf-sigfont${font === f ? ' is-on' : ''}`} aria-pressed={font === f} onClick={() => setFont(f)} style={{ fontFamily: cssFont(f), color: st.c }}>{name || t('draw.sigSample')}</button>
              ))}
            </div>
            <button type="button" class="sf-btn sf-btn--primary has-text sf-wide" disabled={!name.trim()} onClick={() => addText('heading', { runs: [{ text: name.trim() }], font, weight: 400, size: 96, fill: { t: 'solid', c: st.c }, name: 'Signature' })} data-testid="sig-add">
              <Icon name="plus" />{t('draw.sigAdd')}
            </button>
          </>
        )}
      </Section>
    </div>
  );
}
