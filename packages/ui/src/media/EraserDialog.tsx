/** Eraser for photos: brush away (or restore) parts of an image; result = new PNG asset with alpha. */
import { useEffect, useMemo, useState } from 'preact/hooks';
import type { MaskEditor } from '@art/media/bg';
import { closeMedia, imageObj, mediaTarget } from './state';
import { MediaModal } from './MediaModal';
import { BrushEditor } from './BrushEditor';
import { MIcon } from './icons';
import { replaceImage, sourceOf } from './imageEdit';
import type { Asset } from '@art/schema';

export function EraserDialog() {
  const o = useMemo(() => imageObj(mediaTarget.value), []);
  const [ed, setEd] = useState<MaskEditor | null>(null);
  const [asset, setAsset] = useState<Asset | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (!o) return;
    (async () => {
      const [{ MaskEditor }, s] = await Promise.all([import('@art/media/bg'), sourceOf(o)]);
      setAsset(s.asset);
      setEd(new MaskEditor(s.img));
    })().catch((e) => setErr(String(e?.message ?? e)));
  }, []);
  if (!o) return <MediaModal title="Eraser" onClose={closeMedia}><p>Select a photo first.</p></MediaModal>;
  const apply = async () => {
    if (!ed || !asset || saving) return;
    setSaving(true);
    try {
      await replaceImage(o, asset, ed.result(), 'erased', 'Erased');
      closeMedia();
    } catch (e: any) {
      setErr(String(e?.message ?? e));
    } finally {
      setSaving(false);
    }
  };
  return (
    <MediaModal title="Eraser" onClose={closeMedia} wide testid="eraser-dialog">
      <p class="sfm-hint">Paint over the parts you want to remove. Switch to <b>Restore</b> to bring them back.</p>
      {ed ? <BrushEditor ed={ed} /> : !err && <div class="sfm-prep"><span class="sfm-spin" /> Loading the photo…</div>}
      {err && <p class="sfm-err" role="alert">{err}</p>}
      <div class="sfm-row sfm-row--end">
        <button type="button" class="sfm-btn sfm-btn--soft" onClick={closeMedia}>Cancel</button>
        <button type="button" class="sfm-btn sfm-btn--primary" disabled={!ed || saving} onClick={apply} data-testid="eraser-apply">{saving ? <><span class="sfm-spin" /> Saving…</> : <><MIcon name="check" /> Apply</>}</button>
      </div>
    </MediaModal>
  );
}
