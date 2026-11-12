import { newDoc, type DesignDoc, type ShapeObj } from '@art/schema';
import * as S from '../src';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const log = (m: string) => ($('log').textContent = `${new Date().toLocaleTimeString()} ${m}\n${$('log').textContent}`.slice(0, 2000));
const COLORS = ['#4f46e5', '#ef4444', '#10b981', '#f59e0b', '#0ea5e9', '#ec4899'];

let doc: DesignDoc | null = null;
const urls: string[] = [];

/** Tiny stand-in for engine.renderPage: draws page bg + rect shapes into a webp thumbnail. */
async function thumbOf(d: DesignDoc): Promise<Blob | undefined> {
  const c = document.createElement('canvas');
  const s = 240 / Math.max(d.size.w, d.size.h);
  c.width = Math.round(d.size.w * s);
  c.height = Math.round(d.size.h * s);
  const g = c.getContext('2d')!;
  const page = d.pages[0]!;
  g.fillStyle = page.bg.t === 'solid' ? page.bg.c : '#fff';
  g.fillRect(0, 0, c.width, c.height);
  for (const o of page.objects)
    if (o.type === 'shape' && o.fill.t === 'solid') {
      g.fillStyle = o.fill.c;
      g.fillRect(o.x * s, o.y * s, o.w * s, o.h * s);
    }
  g.fillStyle = '#111827';
  g.font = `${Math.round(18)}px system-ui, sans-serif`;
  g.fillText(d.name.slice(0, 22), 8, c.height - 10);
  return new Promise((r) => c.toBlob((b) => r(b ?? undefined), 'image/webp', 0.8));
}

const saver = S.createAutosaver(
  () => doc,
  () => (doc ? thumbOf(doc) : undefined),
  {
    debounceMs: 800,
    thumbIntervalMs: 0,
    onStatus: (s, e) => {
      const el = $('status');
      el.dataset.s = s;
      el.textContent = e ? `${s}: ${e.text(locale())}` : s;
      if (s === 'saved') void refresh();
    },
  },
);
(window as unknown as { __saver: S.Autosaver }).__saver = saver;

const locale = () => ($<HTMLSelectElement>('locale').value as 'en' | 'bn');

function change(mut: (d: DesignDoc) => void) {
  if (!doc) return;
  mut(doc);
  saver.notifyChange();
}

function shape(c: string): ShapeObj {
  const x = Math.round(Math.random() * 600);
  const y = Math.round(Math.random() * 600);
  return { id: crypto.randomUUID(), type: 'shape', shape: 'rect', x, y, w: 300, h: 300, rot: 0, opacity: 1, fill: { t: 'solid', c } };
}

async function open(id: string) {
  await saver.flush().catch(() => {});
  const r = await S.getDesign(id);
  if (!r) return;
  doc = r.doc;
  $<HTMLInputElement>('name').value = doc.name;
  await S.setPrefs({ lastDesign: id });
  await refresh();
}

function card(d: S.DesignSummary, trash: boolean): HTMLElement {
  const el = document.createElement('div');
  el.className = 'card' + (doc?.id === d.id ? ' active' : '');
  el.dataset.id = d.id;
  const img = document.createElement('img');
  img.alt = '';
  if (d.thumbKey)
    void S.getAsset(d.thumbKey).then((b) => {
      if (!b) return;
      const u = URL.createObjectURL(b);
      urls.push(u);
      img.src = u;
    });
  const name = document.createElement('div');
  name.className = 'name';
  name.textContent = d.name;
  const meta = document.createElement('div');
  meta.className = 'meta';
  meta.textContent = `${d.size.w}×${d.size.h} · ${new Date(d.updatedAt).toLocaleTimeString()} · ${(d.bytes / 1024).toFixed(1)} KB`;
  const row = document.createElement('div');
  row.className = 'row';
  const btn = (label: string, fn: () => Promise<unknown>) => {
    const b = document.createElement('button');
    b.textContent = label;
    b.onclick = (e) => {
      e.stopPropagation();
      fn().then(refresh, (err) => log(String(err)));
    };
    row.append(b);
  };
  if (trash) {
    btn('Restore', () => S.restoreDesign(d.id));
    btn('Delete forever', () => S.deleteDesign(d.id, { permanent: true }));
  } else {
    el.onclick = () => void open(d.id);
    btn('Copy', () => S.duplicateDesign(d.id));
    btn('Trash', async () => {
      if (doc?.id === d.id) doc = null;
      await S.deleteDesign(d.id);
    });
  }
  el.append(img, name, meta, row);
  return el;
}

async function refresh() {
  for (const u of urls.splice(0)) URL.revokeObjectURL(u);
  const [live, trash, n] = await Promise.all([S.listDesigns({ limit: 50 }), S.listDesigns({ trash: true }), S.countDesigns()]);
  $('count').textContent = `(${n})`;
  $('list').replaceChildren(...live.map((d) => card(d, false)));
  $('trash').replaceChildren(...trash.map((d) => card(d, true)));
  const vs = doc ? await S.listVersions(doc.id) : [];
  $('versions').replaceChildren(
    ...vs.map((v) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.textContent = 'Restore';
      b.onclick = async () => {
        await saver.flush().catch(() => {});
        doc = await S.restoreVersion(v.designId, v.ts);
        $<HTMLInputElement>('name').value = doc.name;
        saver.notifyChange(); // refresh thumbnail
        await refresh();
      };
      li.append(`${new Date(v.ts).toLocaleTimeString()} — ${v.name} `, b);
      return li;
    }),
  );
  const est = await S.storageEstimate();
  const priv = await S.isPrivateModeLikely();
  $('estimate').textContent = `usage ${((est.usage ?? 0) / 1048576).toFixed(2)} MB of ${((est.quota ?? 0) / 1048576).toFixed(0)} MB · persisted: ${est.persisted} · private likely: ${priv}`;
  const notice = S.storageNotice(locale(), { persisted: est.persisted, privateLikely: priv, ...(est.ratio !== undefined ? { ratio: est.ratio } : {}) });
  const box = $('notice');
  box.dataset.level = notice.level;
  const h = document.createElement('strong');
  h.textContent = notice.title;
  box.replaceChildren(h, ...notice.lines.map((l) => Object.assign(document.createElement('p'), { textContent: l })));
}

$('new').onclick = async () => {
  await saver.flush().catch(() => {});
  doc = newDoc({ w: 1080, h: 1080, name: `Design ${new Date().toLocaleTimeString()}` });
  doc.pages[0]!.objects.push(shape(COLORS[0]!));
  $<HTMLInputElement>('name').value = doc.name;
  saver.notifyChange();
  await S.setPrefs({ lastDesign: doc.id });
  await saver.flush();
};
$<HTMLInputElement>('name').oninput = (e) => change((d) => void (d.name = (e.target as HTMLInputElement).value));
$('recolor').onclick = () =>
  change((d) => {
    const c = COLORS[Math.floor(Math.random() * COLORS.length)]!;
    d.pages[0]!.objects.push(shape(c));
    void S.pushRecent('color', c);
  });
$('snapshot').onclick = async () => {
  if (!doc) return;
  await S.saveDesign(doc, await thumbOf(doc), { snapshot: true });
  await refresh();
};
$('export').onclick = async () => {
  if (!doc) return;
  await saver.flush().catch(() => {});
  const gz = $<HTMLInputElement>('gz').checked;
  const blob = await S.exportProject(doc, { gzip: gz });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: S.projectFileName(doc, gz) });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  log(`exported ${a.download} (${blob.size} B)`);
};
$<HTMLInputElement>('import').onchange = async (e) => {
  const f = (e.target as HTMLInputElement).files?.[0];
  if (!f) return;
  try {
    const d = await S.importProject(f);
    log(`imported ${d.name} as ${d.id}`);
    await open(d.id);
  } catch (err) {
    log(err instanceof S.StorageError ? `${err.code}: ${err.text(locale())} ${err.details.join('; ')}` : String(err));
  }
};
$('empty').onclick = () => void S.emptyTrash().then((n) => (log(`emptied ${n}`), refresh()));
$('gc').onclick = () => void S.gc().then((r) => (log(`gc ${JSON.stringify(r)}`), refresh()));
$('locale').onchange = () => void refresh();

(async () => {
  const prefs = await S.getPrefs();
  const last = typeof prefs.lastDesign === 'string' ? prefs.lastDesign : undefined;
  if (last) await open(last);
  else await refresh();
  document.body.dataset.ready = '1';
})().catch((e) => log(String(e)));
