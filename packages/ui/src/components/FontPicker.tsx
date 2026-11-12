import { useEffect, useMemo, useState } from 'preact/hooks';
import type { FontFamily } from '@art/schema';
import { fontsManifest, loadFont } from '../lib/content';
import { cssFont } from '../lib/fonts';
import { locale, t } from '../i18n';
import { Icon } from './Icon';
import { SearchBox, Segmented } from './ui';
import { recentFonts } from '../lib/recents';

type Filter = 'all' | 'bn' | 'latin';

export function FontPicker({ value, onPick, sample }: { value: string; onPick: (f: FontFamily) => void; sample: string }) {
  const [fams, setFams] = useState<FontFamily[]>([]);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<Filter>(/[ঀ-৿]/.test(sample) || locale.value === 'bn' ? 'bn' : 'all');
  useEffect(() => { fontsManifest().then((m) => setFams(m.families)); }, []);
  const list = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return fams
      .filter((f) => (filter === 'all' || f.script === filter) && (!ql || f.name.toLowerCase().includes(ql) || f.category.includes(ql)))
      .sort((a, b) => (b.popular ?? 0) - (a.popular ?? 0) || a.name.localeCompare(b.name));
  }, [fams, q, filter]);
  const recent = useMemo(() => (q.trim() ? [] : recentFonts.value.slice(0, 5).map((id) => fams.find((f) => f.id === id)).filter((f): f is FontFamily => !!f && (filter === 'all' || f.script === filter))), [fams, q, filter, recentFonts.value]);
  return (
    <div class="sf-fontpick">
      <SearchBox value={q} onInput={setQ} placeholder={t('tb.fontSearch')} />
      <Segmented<Filter> label={t('tb.font')} value={filter} onChange={setFilter} options={[{ v: 'all', label: t('tb.fontsAll') }, { v: 'bn', label: t('tb.fontsBn') }, { v: 'latin', label: t('tb.fontsLatin') }]} />
      <div class="sf-fontpick__list" role="listbox" aria-label={t('tb.font')}>
        {recent.length > 0 && <div class="sf-fontpick__group">{t('tb.fontsRecent')}</div>}
        {recent.map((f) => <FontRow f={f} on={f.id === value} onPick={onPick} />)}
        {recent.length > 0 && <div class="sf-fontpick__group">{t('tb.fontsAll')}</div>}
        {list.map((f) => <FontRow f={f} on={f.id === value} onPick={onPick} />)}
        {!list.length && fams.length > 0 && <p class="sf-empty">{t('panel.empty')}</p>}
      </div>
    </div>
  );
}

function FontRow({ f, on, onPick }: { f: FontFamily; on: boolean; onPick: (f: FontFamily) => void }) {
  const preview = f.preview;
  return (
    <button
      type="button"
      role="option"
      aria-selected={on}
      class={`sf-fontrow${on ? ' is-on' : ''}`}
      onPointerEnter={() => { if (!preview) loadFont(f.id, f.weights.includes(400) ? 400 : f.weights[0]!, false, f.sample ?? f.name).catch(() => {}); }}
      onClick={() => onPick(f)}
    >
      {preview ? (
        <span class="sf-fontrow__sprite" role="img" aria-label={f.name} style={{ backgroundImage: `url(${preview.sprite})`, backgroundPosition: `0 -${preview.y}px`, height: `${preview.h}px` }} />
      ) : (
        <span class="sf-fontrow__name" style={{ fontFamily: cssFont(f.id) }}>{f.script === 'bn' ? `${f.name} · ${f.sample ?? 'বাংলা'}` : f.name}</span>
      )}
      {on && <Icon name="check" size={18} />}
    </button>
  );
}
