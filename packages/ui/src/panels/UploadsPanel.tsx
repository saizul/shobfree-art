import { useRef, useState } from 'preact/hooks';
import { addFiles, assetUrl, palettes, uploads } from '../lib/assets';
import { addImage } from '../lib/actions';
import { dragEnd, dragStart } from '../lib/dnd';
import { t } from '../i18n';
import { Icon } from '../components/Icon';
import { Section, VGrid } from '../components/ui';
import { isMobile, panel, toast } from '../state/store';
import { pushRecent } from '../lib/color';

export async function handleFiles(files: Iterable<File>, place = true) {
  const { ok, bad } = await addFiles(files);
  if (bad) toast(t('up.bad'));
  if (place) ok.forEach((a) => addImage(a));
  if (ok.length) toast(t('up.added'));
  return ok;
}

export default function UploadsPanel() {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const list = uploads.value;
  return (
    <div class="sf-pn sf-pn--scroll">
      <input ref={input} type="file" accept="image/*" multiple hidden data-testid="upload-input"
        onChange={async (e) => { const el = e.currentTarget as HTMLInputElement; if (el.files?.length) await handleFiles([...el.files]); el.value = ''; if (isMobile.value) panel.value = null; }} />
      <div
        class={`sf-drop${over ? ' is-over' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={async (e) => { e.preventDefault(); setOver(false); if (e.dataTransfer?.files.length) await handleFiles([...e.dataTransfer.files]); }}
      >
        <button type="button" class="sf-btn sf-btn--primary has-text sf-wide" onClick={() => input.current?.click()}><Icon name="uploads" />{t('up.button')}</button>
        <p class="sf-hint sf-center">{t('up.drop')}</p>
        <p class="sf-hint sf-center">{t('dnd.tip')}</p>
      </div>
      <Section title={t('up.yours')}>
        {!list.length && <p class="sf-empty">{t('up.none')}</p>}
        {list.length > 0 && (
          <VGrid class="sf-upgrid" label={t('up.yours')} items={list} minCell={92} gap={8} keyOf={(a) => a.id}
            render={(a) => (
              <button type="button" class="sf-upcell" aria-label={a.name ?? 'image'} onClick={() => addImage(a)} draggable
                onDragStart={(e) => dragStart(e as DragEvent, { kind: 'asset', asset: a })} onDragEnd={dragEnd} data-testid="upload-item">
                <img src={assetUrl(a)} alt="" loading="lazy" decoding="async" />
              </button>
            )} />
        )}
      </Section>
      {list.slice(0, 1).map((a) => palettes.value[a.id] && (
        <Section title={t('up.palette')}>
          <div class="sf-swatches">
            {palettes.value[a.id]!.map((c) => <button type="button" class="sf-swatch" style={{ background: c }} aria-label={c} data-tip={c} onClick={() => { pushRecent(c); toast(c); }} />)}
          </div>
        </Section>
      ))}
    </div>
  );
}
