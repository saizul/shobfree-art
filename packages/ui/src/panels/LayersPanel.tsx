import { useState } from 'preact/hooks';
import { textOf, type Obj } from '@art/schema';
import { engine, exec, page, pageId, selection, update } from '../state/store';
import { t, type Key } from '../i18n';
import { Icon } from '../components/Icon';
import { fillCss } from '../lib/color';
import { assetUrl } from '../lib/assets';
import { doc } from '../state/store';

const TYPE_ICON: Record<Obj['type'], string> = { text: 'text', shape: 'shapes', image: 'image', icon: 'sparkle', group: 'group', qr: 'qr', path: 'pen' };

function label(o: Obj) {
  if (o.name) return o.name;
  if (o.type === 'text') return textOf(o).replace(/\s+/g, ' ').slice(0, 40) || t('type.text');
  return t(`type.${o.type}` as Key);
}

function Swatch({ o }: { o: Obj }) {
  if (o.type === 'image') {
    const a = doc.value?.assets[o.asset];
    return <span class="sf-layer__sw"><img src={a ? assetUrl(a) : ''} alt="" /></span>;
  }
  if (o.type === 'shape' || o.type === 'icon' || o.type === 'text') return <span class="sf-layer__sw" style={{ background: o.type === 'text' ? '#f3f4f6' : fillCss(o.fill), color: o.type === 'text' ? fillCss(o.fill) : undefined }}>{o.type === 'text' && 'T'}</span>;
  return <span class="sf-layer__sw"><Icon name={TYPE_ICON[o.type]} size={16} /></span>;
}

function Row({ o, depth, index, onDragStart, onDrop }: { o: Obj; depth: number; index: number; onDragStart: (id: string) => void; onDrop: (index: number) => void }) {
  const on = selection.value.includes(o.id);
  const [over, setOver] = useState(false);
  return (
    <li
      class={`sf-layer${on ? ' is-on' : ''}${o.hidden ? ' is-hidden' : ''}${over ? ' is-over' : ''}`}
      style={{ paddingLeft: `${8 + depth * 18}px` }}
      draggable={depth === 0}
      onDragStart={() => onDragStart(o.id)}
      onDragOver={(e) => { if (depth === 0) { e.preventDefault(); setOver(true); } }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); onDrop(index); }}
      data-testid="layer-row"
    >
      {depth === 0 && <span class="sf-layer__grip" aria-hidden="true" title={t('layers.drag')}><Icon name="grip" size={16} /></span>}
      <button type="button" class="sf-layer__main" aria-pressed={on} onClick={(e) => {
        const ids = (e as MouseEvent).shiftKey ? (on ? selection.value.filter((x) => x !== o.id) : [...selection.value, o.id]) : [o.id];
        engine.value?.select(ids);
      }}>
        <Swatch o={o} />
        <span class="sf-layer__name">{label(o)}</span>
      </button>
      <button type="button" class="sf-btn sf-btn--ghost sf-layer__tg" aria-label={o.hidden ? t('layers.show') : t('layers.hide')} data-tip={o.hidden ? t('layers.show') : t('layers.hide')} onClick={() => update(o.id, { hidden: !o.hidden })}>
        <Icon name={o.hidden ? 'eye-off' : 'eye'} size={18} />
      </button>
      <button type="button" class="sf-btn sf-btn--ghost sf-layer__tg" aria-label={o.locked ? t('layers.unlock') : t('layers.lock')} data-tip={o.locked ? t('layers.unlock') : t('layers.lock')} onClick={() => update(o.id, { locked: !o.locked })}>
        <Icon name={o.locked ? 'lock' : 'unlock'} size={18} />
      </button>
    </li>
  );
}

export default function LayersPanel() {
  const p = page.value;
  const [dragId, setDragId] = useState<string | null>(null);
  if (!p) return null;
  const n = p.objects.length;
  const rows: { o: Obj; depth: number; index: number }[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const o = p.objects[i]!;
    rows.push({ o, depth: 0, index: i });
    if (o.type === 'group') for (let j = o.children.length - 1; j >= 0; j--) rows.push({ o: o.children[j]!, depth: 1, index: i });
  }
  return (
    <div class="sf-pn sf-pn--scroll">
      {!n && <p class="sf-empty">{t('layers.empty')}</p>}
      <ul class="sf-layers" aria-label={t('layers.title')}>
        {rows.map((r) => (
          <Row key={r.o.id} o={r.o} depth={r.depth} index={r.index} onDragStart={setDragId}
            onDrop={(to) => { if (dragId) exec({ type: 'obj.reorder', pageId: pageId.value, id: dragId, to }); setDragId(null); }} />
        ))}
      </ul>
    </div>
  );
}
