import type { ElItem } from '../lib/elements';
import { t } from '../i18n';
import { dragEnd, dragStart } from '../lib/dnd';

/** Grid of shape / line tiles (click to add; drag onto the page to place). */
export function ElCells({ items, testid }: { items: ElItem[]; testid?: string }) {
  return (
    <div class="sf-shapegrid" data-testid={testid}>
      {items.map((s) => (
        <button type="button" class="sf-shapecell" aria-label={t(s.l)} data-tip={t(s.l)} onClick={s.run} data-shape={s.id} draggable onDragStart={(e) => dragStart(e as DragEvent, { kind: 'el', run: s.run })} onDragEnd={dragEnd}>
          <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.svg }} />
        </button>
      ))}
    </div>
  );
}
