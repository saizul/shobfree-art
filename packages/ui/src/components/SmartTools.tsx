/** Context toolbar parts for smart elements: tables, charts, elbow/curved connectors, line heads (WP14). */
import { useState } from 'preact/hooks';
import type { GroupObj, Obj, ShapeObj } from '@art/schema';
import { isMobile, update } from '../state/store';
import { t, type Key } from '../i18n';
import { Btn, NumberField, Pop, Section, Segmented, Slider, Toggle } from './ui';
import { Icon } from './Icon';
import { appPatch, type ChartApp, type ChartType, type ConnectorApp, type TableApp } from '../lib/app';
import { buildTable, parseCsv, resizeCells, tableCells, tableTextSize } from '../lib/table';
import { buildChart, CHART_COLORS } from '../lib/chart';
import { connectorD } from '../lib/connector';

function PopBtn({ id, icon, label, text, children, width, testid }: { id: string; icon: string; label: string; text?: string; children: () => preact.ComponentChildren; width?: number; testid?: string }) {
  return (
    <Pop id={id} width={width} trigger={(open, toggle) => <Btn icon={icon} label={label} text={text} active={open} onClick={toggle} aria-expanded={open} aria-haspopup="dialog" data-testid={testid} />}>
      {() => <div class="sf-popbody"><h3 class="sf-popbody__title">{label}</h3>{children()}</div>}
    </Pop>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (c: string) => void }) {
  return (
    <label class="sf-colorfield">
      <span>{label}</span>
      <span class="sf-colorfield__sw" style={{ background: value }}><input type="color" value={value.slice(0, 7)} aria-label={label} onInput={(e) => onChange((e.currentTarget as HTMLInputElement).value)} /></span>
    </label>
  );
}

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div class="sf-stepper">
      <span>{label}</span>
      <button type="button" class="sf-btn sf-btn--outline" aria-label={`${label} −`} disabled={value <= min} onClick={() => onChange(value - 1)}><Icon name="minus" size={16} /></button>
      <output>{value}</output>
      <button type="button" class="sf-btn sf-btn--outline" aria-label={`${label} +`} disabled={value >= max} onClick={() => onChange(value + 1)}><Icon name="plus" size={16} /></button>
    </div>
  );
}

/* ---------------- table ---------------- */
export function TableTools({ g, app }: { g: GroupObj; app: TableApp }) {
  const size = tableTextSize(g, app.size);
  const cur = { ...app, size };
  const rebuild = (next: Partial<TableApp>, cells?: string[][]) => {
    const a = { ...cur, ...next };
    const c = resizeCells(cells ?? tableCells(g, app.rows, app.cols), a.rows, a.cols);
    if (next.cols !== undefined && next.cols !== app.cols) a.colW = undefined;
    const ng = buildTable(a, c, g, g.id);
    update(g.id, { children: ng.children, ...appPatch((ng as GroupObj & { app: TableApp }).app) } as Partial<Obj>);
  };
  return (
    <>
      <PopBtn id="table" icon="table" label={t('table.edit')} text={isMobile.value ? undefined : t('table.edit')} width={300} testid="table-btn">
        {() => (
          <>
            <Stepper label={t('table.rows')} value={app.rows} min={1} max={30} onChange={(rows) => rebuild({ rows })} />
            <Stepper label={t('table.cols')} value={app.cols} min={1} max={12} onChange={(cols) => rebuild({ cols })} />
            <Toggle label={t('table.header')} checked={app.header} onChange={(header) => rebuild({ header })} />
            <div class="sf-colorrow">
              <ColorField label={t('table.headerFill')} value={app.headerFill} onChange={(headerFill) => rebuild({ headerFill })} />
              <ColorField label={t('table.headerText')} value={app.headerText} onChange={(headerText) => rebuild({ headerText })} />
              <ColorField label={t('table.fill')} value={app.fill} onChange={(fill) => rebuild({ fill })} />
              <ColorField label={t('table.text')} value={app.text} onChange={(text) => rebuild({ text })} />
              <ColorField label={t('table.border')} value={app.border.c} onChange={(c) => rebuild({ border: { ...app.border, c } })} />
            </div>
            <Slider label={t('table.borderW')} value={app.border.w} min={0} max={20} onInput={(w) => rebuild({ border: { ...app.border, w } })} />
            <Slider label={t('table.textSize')} value={Math.round(size)} min={6} max={120} onInput={(s) => rebuild({ size: s })} />
            <Segmented label={t('table.align')} value={app.align} onChange={(align) => rebuild({ align })} options={[
              { v: 'left', label: t('tb.alignLeft'), icon: 'align-left' }, { v: 'center', label: t('tb.alignCenter'), icon: 'align-center' }, { v: 'right', label: t('tb.alignRight'), icon: 'align-right' },
            ]} />
          </>
        )}
      </PopBtn>
      <PopBtn id="tablecells" icon="edit" label={t('table.cells')} width={Math.min(560, 120 + app.cols * 120)} testid="table-cells-btn">
        {() => <CellsEditor g={g} app={app} onApply={(cells) => rebuild({ rows: cells.length, cols: Math.max(1, ...cells.map((r) => r.length)) }, cells)} />}
      </PopBtn>
    </>
  );
}

function CellsEditor({ g, app, onApply }: { g: GroupObj; app: TableApp; onApply: (c: string[][]) => void }) {
  const cells = tableCells(g, app.rows, app.cols);
  const [csv, setCsv] = useState('');
  const set = (r: number, c: number, v: string) => { const n = cells.map((row) => row.slice()); n[r]![c] = v; onApply(n); };
  return (
    <div class="sf-cells">
      <div class="sf-cells__grid" style={{ gridTemplateColumns: `repeat(${app.cols}, minmax(80px, 1fr))` }}>
        {cells.map((row, r) => row.map((v, c) => (
          <input key={`${r}-${c}`} class={`sf-cells__in${app.header && r === 0 ? ' is-head' : ''}`} value={v} aria-label={`${r + 1},${c + 1}`} onChange={(e) => set(r, c, (e.currentTarget as HTMLInputElement).value)} data-cell={`${r}-${c}`} />
        )))}
      </div>
      <details class="sf-cells__paste">
        <summary>{t('table.paste')}</summary>
        <textarea rows={4} value={csv} onInput={(e) => setCsv((e.currentTarget as HTMLTextAreaElement).value)} />
        <button type="button" class="sf-btn sf-btn--soft has-text" disabled={!csv.trim()} onClick={() => { const rows = parseCsv(csv); if (rows.length) onApply(rows.slice(0, 30).map((r) => r.slice(0, 12))); }}>{t('table.pasteApply')}</button>
      </details>
    </div>
  );
}

/* ---------------- chart ---------------- */
const CHART_TYPES: { v: ChartType; l: Key; icon: string }[] = [
  { v: 'bar', l: 'chart.bar', icon: 'chart' }, { v: 'hbar', l: 'chart.hbar', icon: 'align-left' }, { v: 'line', l: 'chart.line', icon: 'curves' },
  { v: 'area', l: 'chart.area', icon: 'background' }, { v: 'pie', l: 'chart.pie', icon: 'pie' }, { v: 'donut', l: 'chart.donut', icon: 'frames' },
];

export function ChartEditor({ app, onChange }: { app: ChartApp; onChange: (a: ChartApp) => void }) {
  const pie = app.type === 'pie' || app.type === 'donut';
  const series = pie ? app.series.slice(0, 1) : app.series;
  const setVal = (si: number, i: number, v: string) => onChange({ ...app, series: app.series.map((s, k) => (k === si ? { ...s, values: s.values.map((x, j) => (j === i ? Number(v) || 0 : x)) } : s)) });
  const setLabel = (i: number, v: string) => onChange({ ...app, labels: app.labels.map((x, j) => (j === i ? v : x)) });
  return (
    <div class="sf-charted" data-testid="chart-editor">
      <div class="sf-charttypes" role="radiogroup" aria-label={t('chart.type')}>
        {CHART_TYPES.map((c) => (
          <button type="button" role="radio" aria-checked={app.type === c.v} class={`sf-charttype${app.type === c.v ? ' is-on' : ''}`} onClick={() => onChange({ ...app, type: c.v })} data-chart={c.v}>
            <Icon name={c.icon} size={20} /><span>{t(c.l)}</span>
          </button>
        ))}
      </div>
      <label class="sf-field"><span>{t('chart.title')}</span><input value={app.title} onChange={(e) => onChange({ ...app, title: (e.currentTarget as HTMLInputElement).value })} /></label>
      <Section title={t('chart.data')}>
        <div class="sf-datagrid" style={{ gridTemplateColumns: `minmax(70px, 1.2fr) repeat(${series.length}, minmax(56px, 1fr)) 28px` }}>
          <span class="sf-datagrid__h">{t('chart.label')}</span>
          {series.map((s, si) => (
            <span class="sf-datagrid__h sf-datagrid__sh">
              <span class="sf-colorfield__sw sf-colorfield__sw--sm" style={{ background: s.color }}><input type="color" value={s.color} aria-label={s.name} onInput={(e) => onChange({ ...app, series: app.series.map((x, k) => (k === si ? { ...x, color: (e.currentTarget as HTMLInputElement).value } : x)) })} /></span>
              <input value={s.name} aria-label={t('chart.seriesName')} onChange={(e) => onChange({ ...app, series: app.series.map((x, k) => (k === si ? { ...x, name: (e.currentTarget as HTMLInputElement).value } : x)) })} />
            </span>
          ))}
          <span />
          {app.labels.map((lab, i) => (
            <>
              <input value={lab} aria-label={`${t('chart.label')} ${i + 1}`} onChange={(e) => setLabel(i, (e.currentTarget as HTMLInputElement).value)} />
              {series.map((s, si) => <input type="number" value={s.values[i] ?? 0} aria-label={`${s.name} ${lab}`} onChange={(e) => setVal(si, i, (e.currentTarget as HTMLInputElement).value)} data-val={`${si}-${i}`} />)}
              <button type="button" class="sf-datagrid__x" aria-label={t('chart.removeRow')} disabled={app.labels.length <= 1} onClick={() => onChange({ ...app, labels: app.labels.filter((_, j) => j !== i), series: app.series.map((s) => ({ ...s, values: s.values.filter((_, j) => j !== i) })) })}><Icon name="x" size={14} /></button>
            </>
          ))}
        </div>
        <div class="sf-btnrow">
          <button type="button" class="sf-btn sf-btn--outline has-text" onClick={() => onChange({ ...app, labels: [...app.labels, `Item ${app.labels.length + 1}`], series: app.series.map((s) => ({ ...s, values: [...s.values, 0] })) })} data-testid="chart-add-row"><Icon name="plus" size={16} />{t('chart.addRow')}</button>
          {!pie && <button type="button" class="sf-btn sf-btn--outline has-text" disabled={app.series.length >= 6} onClick={() => onChange({ ...app, series: [...app.series, { name: `Series ${app.series.length + 1}`, values: app.labels.map(() => 0), color: CHART_COLORS[app.series.length % CHART_COLORS.length]! }] })}><Icon name="plus" size={16} />{t('chart.addSeries')}</button>}
          {!pie && app.series.length > 1 && <button type="button" class="sf-btn sf-btn--ghost has-text" onClick={() => onChange({ ...app, series: app.series.slice(0, -1) })}><Icon name="minus" size={16} />{t('chart.removeSeries')}</button>}
        </div>
      </Section>
      <Toggle label={t('chart.values')} checked={app.showValues} onChange={(showValues) => onChange({ ...app, showValues })} />
      <Toggle label={t('chart.legend')} checked={app.showLegend} onChange={(showLegend) => onChange({ ...app, showLegend })} />
      {!pie && <Toggle label={t('chart.grid')} checked={app.showGrid} onChange={(showGrid) => onChange({ ...app, showGrid })} />}
      <ColorField label={t('table.text')} value={app.text} onChange={(text) => onChange({ ...app, text })} />
    </div>
  );
}

export function rebuildChart(g: GroupObj, app: ChartApp) {
  const ng = buildChart(app, g, g.id);
  update(g.id, { children: ng.children, ...appPatch(app) } as Partial<Obj>);
}

export function ChartTools({ g, app }: { g: GroupObj; app: ChartApp }) {
  return (
    <PopBtn id="chart" icon="chart" label={t('chart.edit')} text={isMobile.value ? undefined : t('chart.edit')} width={380} testid="chart-btn">
      {() => <ChartEditor app={app} onChange={(a) => rebuildChart(g, a)} />}
    </PopBtn>
  );
}

/* ---------------- lines ---------------- */
type Head = 'none' | 'arrow' | 'circle' | 'bar';
export function LineTools({ o, app }: { o: ShapeObj; app?: ConnectorApp }) {
  const straight = !app;
  const heads = o.heads ?? (o.shape === 'arrow' ? { end: 'arrow' as const } : {});
  const sw = o.stroke?.w ?? 4;
  const setStyle = (s: 'straight' | 'elbow' | 'curved') => {
    if (s === 'straight') {
      update(o.id, { shape: 'line', d: undefined, heads: { start: app?.start ?? 'none', end: app?.end ?? 'arrow' }, fill: { t: 'solid', c: o.stroke?.c ?? '#111827' }, ...appPatch(undefined) } as Partial<Obj>);
      return;
    }
    const a: ConnectorApp = { kind: 'connector', style: s, start: (app?.start ?? (heads.start === 'arrow' ? 'arrow' : 'none')), end: (app?.end ?? (heads.end === 'arrow' ? 'arrow' : 'none')) };
    const h = Math.max(o.h, o.w / 2);
    update(o.id, { shape: 'path', h, y: o.y + o.h / 2 - h / 2, d: connectorD(a, o.w, h, sw), fill: { t: 'none' }, heads: undefined, stroke: { c: o.stroke?.c ?? '#111827', w: sw, cap: 'round', join: 'round' }, ...appPatch(a) } as Partial<Obj>);
  };
  const setHead = (which: 'start' | 'end', v: Head) => {
    if (straight) update(o.id, { heads: { ...heads, [which]: v } } as Partial<Obj>);
    else { const a = { ...app!, [which]: v === 'none' ? 'none' : 'arrow' } as ConnectorApp; update(o.id, { d: connectorD(a, o.w, o.h, sw), ...appPatch(a) } as Partial<Obj>); }
  };
  const opts: { v: Head; label: string }[] = straight
    ? [{ v: 'none', label: t('line.headNone') }, { v: 'arrow', label: t('line.headArrow') }, { v: 'circle', label: t('line.headCircle') }, { v: 'bar', label: t('line.headBar') }]
    : [{ v: 'none', label: t('line.headNone') }, { v: 'arrow', label: t('line.headArrow') }];
  return (
    <PopBtn id="linetype" icon={app?.style === 'curved' ? 'curved' : app?.style === 'elbow' ? 'elbow' : 'arrow'} label={t('line.type')} width={300} testid="line-type">
      {() => (
        <>
          <Segmented label={t('line.type')} value={app?.style ?? 'straight'} onChange={setStyle} options={[{ v: 'straight', label: t('line.straight') }, { v: 'elbow', label: t('line.elbow') }, { v: 'curved', label: t('line.curved') }]} />
          <p class="sf-seglabel">{t('line.start')}</p>
          <Segmented label={t('line.start')} value={(straight ? heads.start ?? 'none' : app!.start) as Head} onChange={(v) => setHead('start', v)} options={opts} />
          <p class="sf-seglabel">{t('line.end')}</p>
          <Segmented label={t('line.end')} value={(straight ? heads.end ?? 'none' : app!.end) as Head} onChange={(v) => setHead('end', v)} options={opts} />
          <div class="sf-xywh"><NumberField label={t('tb.borderWidth')} value={sw} min={1} onChange={(w) => { if (straight) update(o.id, { stroke: { ...(o.stroke ?? { c: '#111827' }), w } } as Partial<Obj>); else update(o.id, { stroke: { ...o.stroke!, w }, d: connectorD(app!, o.w, o.h, w) } as Partial<Obj>); }} /></div>
        </>
      )}
    </PopBtn>
  );
}
