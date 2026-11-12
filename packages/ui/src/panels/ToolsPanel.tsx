import { useState } from 'preact/hooks';
import { panel, tool } from '../state/store';
import { t } from '../i18n';
import { Icon } from '../components/Icon';
import { Section } from '../components/ui';
import { ElCells } from '../components/ElCells';
import { LINES, SHAPES } from '../lib/elements';
import { addSticky, addTable, addText, STICKY_COLORS } from '../lib/actions';

/** Rows × columns picker (hover to size, click to insert). */
function TablePicker() {
  const [hv, setHv] = useState<[number, number]>([3, 3]);
  const N = 8;
  return (
    <div class="sf-tablepick">
      <div class="sf-tablepick__grid" role="grid" aria-label={t('tools.table')} onPointerLeave={() => setHv([3, 3])}>
        {Array.from({ length: N * N }, (_, i) => {
          const r = Math.floor(i / N) + 1, c = (i % N) + 1;
          const on = r <= hv[0] && c <= hv[1];
          return <button type="button" class={`sf-tablepick__cell${on ? ' is-on' : ''}`} aria-label={`${r} × ${c}`} onPointerEnter={() => setHv([r, c])} onFocus={() => setHv([r, c])} onClick={() => addTable(r, c)} data-rc={`${r}x${c}`} />;
        })}
      </div>
      <p class="sf-hint">{t('tools.tableSize', { r: hv[0], c: hv[1] })}</p>
    </div>
  );
}

export default function ToolsPanel() {
  const go = (id: typeof tool.value) => { panel.value = 'draw'; tool.value = id; };
  return (
    <div class="sf-pn sf-pn--scroll" data-testid="tools-panel">
      <div class="sf-toolgrid sf-toolgrid--4">
        <button type="button" class="sf-tooltile" onClick={() => addText('heading')}><Icon name="text" size={24} /><span>{t('tools.text')}</span></button>
        <button type="button" class="sf-tooltile" onClick={() => go('pen')}><Icon name="pen" size={24} /><span>{t('draw.pen')}</span></button>
        <button type="button" class="sf-tooltile" onClick={() => addSticky()}><Icon name="sticky" size={24} /><span>{t('tools.sticky')}</span></button>
        <button type="button" class="sf-tooltile" onClick={() => go('signature')}><Icon name="signature" size={24} /><span>{t('draw.signature')}</span></button>
      </div>
      <Section title={t('el.shapes')}><ElCells items={SHAPES} /></Section>
      <Section title={t('el.lines')}><ElCells items={LINES} testid="tools-lines" /></Section>
      <Section title={t('tools.sticky')}>
        <div class="sf-dots">
          {STICKY_COLORS.map((c) => <button type="button" class="sf-sticky" style={{ background: c }} aria-label={t('tools.addSticky')} onClick={() => addSticky(c)} />)}
        </div>
      </Section>
      <Section title={t('tools.table')}><TablePicker /></Section>
    </div>
  );
}
