/** Tables as a group of cell rectangles + cell texts (native objects: they export everywhere). Pure. */
import { textOf, uid, type GroupObj, type Obj, type ShapeObj, type TextObj } from '@art/schema';
import { withApp, type TableApp } from './app';

export const TABLE_DEFAULTS: TableApp = {
  kind: 'table', rows: 3, cols: 3, header: true, border: { c: '#cbd5e1', w: 2 }, fill: '#ffffff', headerFill: '#0738ca', headerText: '#ffffff',
  text: '#111827', font: 'inter', size: 28, align: 'left',
};

type Box = { x: number; y: number; w: number; h: number };
const cellId = (gid: string, r: number, c: number, part: 'b' | 't') => `${gid}-${part}${r}x${c}`;

/** Cell texts of an existing table group (by deterministic child ids); missing cells are ''. */
export function tableCells(g: GroupObj, rows: number, cols: number): string[][] {
  const byId = new Map(g.children.map((c) => [c.id, c]));
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      const t = byId.get(cellId(g.id, r, c, 't'));
      return t && t.type === 'text' ? textOf(t) : '';
    }),
  );
}

/** Current text size of the table (the user may have scaled the group). */
export function tableTextSize(g: GroupObj, fallback: number): number {
  const t = g.children.find((c) => c.type === 'text') as TextObj | undefined;
  return t?.size ?? fallback;
}

export function normWidths(n: number, w?: number[]): number[] {
  if (!w || w.length !== n || w.some((x) => !(x > 0))) return Array.from({ length: n }, () => 1 / n);
  const s = w.reduce((a, b) => a + b, 0);
  return w.map((x) => x / s);
}

/** Builds (or rebuilds) a table group in `box` from the model and cell texts. */
export function buildTable(app: TableApp, cells: string[][], box: Box, id = uid()): GroupObj {
  const { rows, cols } = app;
  const widths = normWidths(cols, app.colW);
  const rh = box.h / rows;
  const pad = Math.max(4, Math.round(app.size * 0.45));
  const children: Obj[] = [];
  for (let r = 0; r < rows; r++) {
    let x = box.x;
    for (let c = 0; c < cols; c++) {
      const cw = box.w * widths[c]!;
      const head = app.header && r === 0;
      const rect: ShapeObj = {
        id: cellId(id, r, c, 'b'), type: 'shape', shape: 'rect', name: `Cell ${r + 1},${c + 1}`,
        x: r3(x), y: r3(box.y + r * rh), w: r3(cw), h: r3(rh), rot: 0, opacity: 1,
        fill: { t: 'solid', c: head ? app.headerFill : app.fill },
        ...(app.border.w > 0 ? { stroke: { c: app.border.c, w: app.border.w } } : {}),
      };
      const txt: TextObj = {
        id: cellId(id, r, c, 't'), type: 'text', name: `Cell text ${r + 1},${c + 1}`,
        x: r3(x + pad), y: r3(box.y + r * rh + 2), w: r3(Math.max(4, cw - pad * 2)), h: r3(Math.max(4, rh - 4)), rot: 0, opacity: 1,
        runs: [{ text: cells[r]?.[c] ?? '' }], font: app.font, size: app.size, weight: head ? 700 : 400,
        align: app.align, vAlign: 'middle', lineH: 1.2, letterSp: 0, fill: { t: 'solid', c: head ? app.headerText : app.text }, autoH: false,
      };
      children.push(rect, txt);
      x += cw;
    }
  }
  const g: GroupObj = { id, type: 'group', name: 'Table', x: r3(box.x), y: r3(box.y), w: r3(box.w), h: r3(box.h), rot: 0, opacity: 1, children };
  return withApp(g, { ...app, colW: widths.map((v) => Math.round(v * 1e4) / 1e4) });
}

/** Resizes the cell matrix (keeps existing text). */
export function resizeCells(cells: string[][], rows: number, cols: number): string[][] {
  return Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => cells[r]?.[c] ?? ''));
}

/** Default content for a new table. */
export function defaultCells(rows: number, cols: number, header: boolean): string[][] {
  return Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => (header && r === 0 ? `Heading ${c + 1}` : '')));
}

/** Parses pasted CSV/TSV (quotes supported) into rows of cells. */
export function parseCsv(text: string): string[][] {
  const sep = text.includes('\t') && !text.split('\n')[0]!.includes(',') ? '\t' : ',';
  const rows: string[][] = [];
  let row: string[] = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (q) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') q = false;
      else cell += ch;
    } else if (ch === '"' && cell === '') q = true;
    else if (ch === sep) { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((x) => x !== '') || row.length > 1) rows.push(row);
      row = [];
    } else cell += ch;
  }
  if (cell !== '' || row.length) { row.push(cell); if (row.some((x) => x !== '')) rows.push(row); }
  return rows;
}

const r3 = (v: number) => Math.round(v * 1000) / 1000;
