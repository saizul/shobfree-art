import { engine, guides } from '../state/store';
import { t, type Key } from '../i18n';
import { Section, Toggle } from '../components/ui';
import { Icon } from '../components/Icon';
import { StorageInfo } from '../components/TopBar';
import { savePrefs } from '../lib/session';

const SOON: [string, Key][] = [['pen', 'adv.pen'], ['boolean', 'adv.boolean'], ['curves', 'adv.curves'], ['brand', 'adv.brand'], ['table', 'adv.tables'], ['csv', 'adv.bulk']];

function setG(p: Partial<typeof guides.value>) {
  guides.value = { ...guides.value, ...p };
  engine.value?.setGuides({ rulers: guides.value.rulers, snap: guides.value.snap, grid: guides.value.grid, smartGuides: guides.value.snap });
  if ('snap' in p || 'grid' in p) savePrefs({ snap: guides.value.snap, grid: !!guides.value.grid });
}

export default function MorePanel() {
  const g = guides.value;
  return (
    <div class="sf-pn sf-pn--scroll">
      <Section title={t('adv.view')}>
        <Toggle label={t('adv.rulers')} checked={g.rulers} onChange={(v) => setG({ rulers: v })} />
        <Toggle label={t('adv.snap')} checked={g.snap} onChange={(v) => setG({ snap: v })} />
        <Toggle label={t('adv.grid')} checked={!!g.grid} onChange={(v) => setG({ grid: v ? 40 : 0 })} />
      </Section>
      <Section title={t('adv.soon')}>
        <ul class="sf-soon">
          {SOON.map(([i, k]) => <li><Icon name={i} /><span>{t(k)}</span><em>{t('adv.soon')}</em></li>)}
        </ul>
      </Section>
      <Section title={t('adv.storage')}>
        <div class="sf-notice--inline"><StorageInfo /></div>
      </Section>
    </div>
  );
}
