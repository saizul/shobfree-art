import { useEffect, useState } from 'preact/hooks';
import { listDesigns, type DesignSummary } from '@art/storage';
import { doc } from '../state/store';
import { t } from '../i18n';
import { Icon } from '../components/Icon';
import { SearchBox } from '../components/ui';
import { thumbUrl } from '../components/Home';
import { listVersion, openDesign, showHome } from '../lib/session';
import { relTime } from '../lib/urlstate';

function Card({ d, current }: { d: DesignSummary; current: boolean }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => { let alive = true; if (d.thumbKey) thumbUrl(d.thumbKey).then((u) => alive && setSrc(u)); return () => { alive = false; }; }, [d.thumbKey]);
  return (
    <button type="button" class={`sf-projcard${current ? ' is-current' : ''}`} onClick={() => !current && void openDesign(d.id)} aria-label={d.name} data-testid="project-card">
      <span class="sf-projcard__thumb" style={{ aspectRatio: `${d.size.w}/${d.size.h}` }}>{src ? <img src={src} alt="" /> : <Icon name="image" />}</span>
      <span class="sf-projcard__name">{d.name}</span>
      <span class="sf-projcard__meta">{current ? t('proj.open') : relTime(d.updatedAt, 'en')}</span>
    </button>
  );
}

/** "Projects": the designs saved in this browser (open one, or the full manager on the start screen). */
export default function ProjectsPanel() {
  const [list, setList] = useState<DesignSummary[] | null>(null);
  const [q, setQ] = useState('');
  useEffect(() => { listDesigns({ limit: 200 }).then(setList, () => setList([])); }, [listVersion.value]);
  const ql = q.trim().toLowerCase();
  const items = (list ?? []).filter((d) => !ql || d.name.toLowerCase().includes(ql));
  return (
    <div class="sf-pn sf-pn--scroll" data-testid="projects-panel">
      <SearchBox value={q} onInput={setQ} placeholder={t('proj.search')} />
      <button type="button" class="sf-btn sf-btn--soft has-text sf-wide" onClick={() => void showHome()}><Icon name="projects" />{t('proj.manage')}</button>
      {list && !items.length && <p class="sf-empty">{list.length ? t('panel.empty') : t('proj.none')}</p>}
      <div class="sf-projgrid">{items.map((d) => <Card d={d} current={d.id === doc.value?.id} />)}</div>
      <p class="sf-hint">{t('proj.note')}</p>
    </div>
  );
}
