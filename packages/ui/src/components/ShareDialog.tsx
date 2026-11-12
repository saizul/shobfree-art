import { useEffect, useRef, useState } from 'preact/hooks';
import { encodeShare, shareHash, type EncodedShare, type ShareMode } from '@art/storage';
import { dialog, engine } from '../state/store';
import { t } from '../i18n';
import { Icon } from './Icon';
import { Modal } from './Dialogs';
import { blobOf } from '../lib/assets';
import { saveToDevice } from '../lib/session';
import { dataUrlToBlob } from '@art/storage';

export const fmtBytes = (n: number) => (n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1024 / 1024).toFixed(2)} MB`);

export function shareLink(payload: string, mode: ShareMode): string {
  return `${location.origin}/editor/${shareHash(payload, mode)}`;
}

async function copyText(s: string, input?: HTMLInputElement | null): Promise<boolean> {
  try { await navigator.clipboard.writeText(s); return true; } catch { /* fall back */ }
  if (!input) return false;
  input.value = s;
  input.select();
  try { return document.execCommand('copy'); } catch { return false; }
}

/** Share → copy an edit link or a view-only link. The design is inside the URL fragment; nothing is uploaded. */
export function ShareDialog() {
  const [enc, setEnc] = useState<EncodedShare | null>(null);
  const [err, setErr] = useState(false);
  const [copied, setCopied] = useState<ShareMode | null>(null);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const e = engine.value;
    if (!e) return;
    let alive = true;
    encodeShare(e.toDoc(), {
      resolveBlob: async (a) => (a.blobKey ? blobOf(a.blobKey) : a.dataUrl ? dataUrlToBlob(a.dataUrl) : undefined),
    }).then((r) => alive && setEnc(r), () => alive && setErr(true));
    return () => { alive = false; };
  }, []);
  const copy = async (mode: ShareMode) => {
    if (!enc) return;
    const ok = await copyText(shareLink(enc.payload, mode), field.current);
    setCopied(ok ? mode : null);
    if (ok) setTimeout(() => setCopied((c) => (c === mode ? null : c)), 2500);
  };
  const link = enc ? shareLink(enc.payload, 'edit') : '';
  return (
    <Modal title={t('share.title')} onClose={() => (dialog.value = null)} testid="share-dialog">
      <p class="sf-hint sf-share__lead"><Icon name="info" size={16} />{t('share.lead')}</p>
      {!enc && !err && <p class="sf-share__busy" role="status"><span class="sf-spinner" />{t('share.preparing')}</p>}
      {err && <p class="sf-msg sf-msg--err" role="alert">{t('share.failed')}</p>}
      {enc && (
        <>
          <label class="sf-share__field">
            <Icon name="link" size={18} />
            <input ref={field} readOnly value={link} aria-label={t('share.editLink')} onFocus={(e) => (e.currentTarget as HTMLInputElement).select()} data-testid="share-link" />
          </label>
          <p class="sf-share__size" data-testid="share-size">{t('share.length', { size: fmtBytes(link.length), n: link.length.toLocaleString('en') })}</p>
          <div class="sf-share__btns">
            <button type="button" class="sf-btn sf-btn--primary has-text" onClick={() => void copy('edit')} disabled={enc.tooBig} data-testid="share-copy-edit">
              <Icon name={copied === 'edit' ? 'check' : 'copy'} />{copied === 'edit' ? t('share.copied') : t('share.copyEdit')}
            </button>
            <button type="button" class="sf-btn sf-btn--outline has-text" onClick={() => void copy('view')} disabled={enc.tooBig} data-testid="share-copy-view">
              <Icon name={copied === 'view' ? 'check' : 'eye'} />{copied === 'view' ? t('share.copied') : t('share.copyView')}
            </button>
          </div>
          <ul class="sf-share__notes">
            <li>{t('share.noteEdit')}</li>
            <li>{t('share.noteView')}</li>
            {enc.embedded > 0 && <li>{t('share.noteImages', { n: enc.embedded, px: enc.imageMax })}</li>}
          </ul>
          {(enc.dropped.length > 0 || enc.tooBig) && (
            <div class="sf-msg sf-msg--info sf-share__warn" role="status" data-testid="share-warn">
              <p>{enc.tooBig ? t('share.tooBig') : t('share.dropped', { n: enc.dropped.length })}</p>
              <button type="button" class="sf-btn sf-btn--outline has-text" onClick={() => void saveToDevice()}><Icon name="download" />{t('file.saveDevice')}</button>
            </div>
          )}
        </>
      )}
    </Modal>
  );
}
