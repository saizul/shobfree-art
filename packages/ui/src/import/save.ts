/** Stores an import result (images → IndexedDB, design → designs store) and opens it in the editor. */
import { validateDoc, walk, type DesignDoc, type TextObj } from '@art/schema';
import { putAsset, saveDesign } from '@art/storage';
import type { ImportResult } from '@art/import';
import { flushSafe, listVersion, openDesign } from '../lib/session';
import { loadFont } from '../lib/content';
import { cssFont } from '../lib/fonts';

/**
 * Replacement fonts are often wider than the originals (Times → Noto Serif): measure every imported text box with
 * the real font and widen boxes whose longest line would otherwise wrap (keeping the alignment anchor).
 */
export async function fitTextBoxes(doc: DesignDoc): Promise<void> {
  const texts = doc.pages.flatMap((p) => [...walk(p.objects)]).filter((o): o is TextObj => o.type === 'text');
  if (!texts.length || typeof document === 'undefined') return;
  const faces = new Map<string, { id: string; w: number; i: boolean; s: string }>();
  for (const t of texts)
    for (const r of t.runs) {
      const id = r.font ?? t.font, w = r.weight ?? t.weight, i = r.italic ?? !!t.italic;
      const k = `${id}|${w}|${i}`;
      const f = faces.get(k);
      if (f) f.s += r.text.slice(0, 200);
      else faces.set(k, { id, w, i, s: r.text.slice(0, 200) });
    }
  await Promise.all([...faces.values()].map((f) => loadFont(f.id, f.w, f.i, f.s).catch(() => {})));
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return;
  for (const t of texts) {
    // split runs into lines and measure each piece with its own style
    let line = 0, widest = 0;
    for (const r of t.runs) {
      const parts = r.text.split('\n');
      parts.forEach((part, i) => {
        if (i) { widest = Math.max(widest, line); line = 0; }
        if (!part) return;
        const size = r.size ?? t.size;
        ctx.font = `${(r.italic ?? t.italic) ? 'italic ' : ''}${r.weight ?? t.weight} ${size}px ${cssFont(r.font ?? t.font)}`;
        line += ctx.measureText(part).width + [...part].length * (r.letterSp ?? t.letterSp) * size;
      });
    }
    widest = Math.max(widest, line);
    const need = widest + t.size * 0.4;
    if (need <= t.w) continue;
    const grow = need - t.w;
    if (t.align === 'center') t.x -= grow / 2;
    else if (t.align === 'right') t.x -= grow;
    t.w = Math.round(need * 100) / 100;
  }
}

export async function saveImported(r: ImportResult): Promise<DesignDoc> {
  await flushSafe();
  // PDF/SVG lines are hard line breaks (widen boxes); PowerPoint text wraps inside its box by design (keep it)
  if (r.kind !== 'pptx') await fitTextBoxes(r.doc);
  const assets: DesignDoc['assets'] = {};
  for (const [id, a] of Object.entries(r.doc.assets)) {
    const b = r.blobs[id];
    if (!b) continue;
    const { key } = await putAsset(b);
    assets[id] = { ...a, blobKey: key };
  }
  const doc: DesignDoc = { ...r.doc, assets, updatedAt: Date.now() };
  const errs = validateDoc(doc);
  if (errs.length) throw new Error('The imported design is not valid: ' + errs.slice(0, 2).join('; '));
  await saveDesign(doc, undefined, { snapshot: true });
  listVersion.value++;
  if (!(await openDesign(doc.id))) throw new Error('The imported design could not be opened.');
  return doc;
}

/** "Imported 3 pages — fonts replaced: Arial → Inter, Calibri → Open Sans" */
export function summaryText(r: ImportResult): string {
  const n = r.doc.pages.length;
  const what = r.kind === 'pptx' ? (n === 1 ? '1 slide' : `${n} slides`) : n === 1 ? '1 page' : `${n} pages`;
  let s = `Imported ${what}`;
  const f = r.fonts.filter((x) => x.from.toLowerCase() !== x.to.toLowerCase());
  if (f.length) {
    const shown = f.slice(0, 3).map((x) => `${x.from} → ${x.to}`).join(', ');
    s += ` — fonts replaced: ${shown}${f.length > 3 ? ` and ${f.length - 3} more` : ''}`;
  }
  return s;
}
