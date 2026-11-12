import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { newDoc, clone, type DesignDoc } from '@art/schema';
import sample from '@art/schema/samples/sample-doc.json';
import {
  closeStore,
  saveDesign,
  getDesign,
  listDesigns,
  countDesigns,
  deleteDesign,
  restoreDesign,
  emptyTrash,
  purgeExpiredTrash,
  duplicateDesign,
  renameDesign,
  listVersions,
  getVersion,
  restoreVersion,
  putAsset,
  getAsset,
  hasAsset,
  gc,
  exportProject,
  importProject,
  projectFileName,
  createAutosaver,
  getPrefs,
  setPrefs,
  pushRecent,
  getRecents,
  storageNotice,
  storageEstimate,
  StorageError,
  blobToDataUrl,
  dataUrlToBlob,
  MAX_VERSIONS,
  TRASH_TTL_MS,
  type SaveStatus,
} from '../src';
import { openStore } from '../src/db';

const T0 = Date.UTC(2026, 10, 12, 10, 0, 0);
let now = T0;
const tick = (ms: number) => {
  now += ms;
  vi.setSystemTime(now);
};

beforeEach(async () => {
  await closeStore();
  globalThis.indexedDB = new IDBFactory();
  now = T0;
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(now);
});
afterEach(() => {
  vi.useRealTimers();
});

const png = (n = 1) => new Blob([new Uint8Array([0x89, 0x50, 0x4e, 0x47, n, n + 1, n + 2])], { type: 'image/png' });
const webp = (n = 1) => new Blob([new Uint8Array([0x52, 0x49, 0x46, 0x46, n])], { type: 'image/webp' });

function docWithImage(key: string, name = 'With image'): DesignDoc {
  const d = newDoc({ name });
  d.assets.img1 = { id: 'img1', mime: 'image/png', w: 10, h: 10, blobKey: key, name: 'photo.png' };
  d.pages[0]!.objects.push({ id: 'o1', type: 'image', asset: 'img1', x: 0, y: 0, w: 10, h: 10, rot: 0, opacity: 1 });
  return d;
}

describe('designs', () => {
  it('saves, gets and lists newest first without docs', async () => {
    const a = newDoc({ name: 'A' });
    const b = newDoc({ name: 'B' });
    await saveDesign(a);
    tick(1000);
    await saveDesign(b, webp());
    tick(1000);
    await saveDesign({ ...a, name: 'A2' });
    const list = await listDesigns();
    expect(list.map((d) => d.name)).toEqual(['A2', 'B']);
    expect(list[0]).not.toHaveProperty('doc');
    expect(list[0]!.updatedAt).toBe(now);
    expect(list[0]!.createdAt).toBe(a.createdAt);
    expect(list[0]!.bytes).toBeGreaterThan(50);
    expect(list[1]!.thumbKey).toMatch(/^sha256-[0-9a-f]{64}$/);
    const got = await getDesign(a.id);
    expect(got!.doc.name).toBe('A2');
    expect(got!.doc.updatedAt).toBe(now);
    expect(await getDesign('nope')).toBeUndefined();
  });

  it('paginates with limit/offset', async () => {
    for (let i = 0; i < 7; i++) {
      await saveDesign(newDoc({ name: `d${i}` }));
      tick(10);
    }
    expect((await listDesigns({ limit: 3 })).map((d) => d.name)).toEqual(['d6', 'd5', 'd4']);
    expect((await listDesigns({ limit: 3, offset: 3 })).map((d) => d.name)).toEqual(['d3', 'd2', 'd1']);
    expect((await listDesigns({ limit: 3, offset: 6 })).map((d) => d.name)).toEqual(['d0']);
    expect(await countDesigns()).toBe(7);
  });

  it('keeps thumbnail when saved without one', async () => {
    const d = newDoc();
    const s1 = await saveDesign(d, webp(3));
    tick(10);
    const s2 = await saveDesign(d);
    expect(s2.thumbKey).toBe(s1.thumbKey);
    const t = await getAsset(s2.thumbKey!);
    expect(t?.type).toBe('image/webp');
    expect(t?.size).toBe(5);
  });

  it('versions: at most one per 60 s, snapshots always, max 20 kept', async () => {
    const d = newDoc();
    await saveDesign(d);
    tick(10_000);
    await saveDesign(d);
    tick(10_000);
    await saveDesign(d);
    expect(await listVersions(d.id)).toHaveLength(1);
    tick(41_000);
    await saveDesign(d);
    expect(await listVersions(d.id)).toHaveLength(2);
    await saveDesign(d, undefined, { snapshot: true });
    await saveDesign(d, undefined, { snapshot: true }); // same ms -> ts bumped, not overwritten
    expect(await listVersions(d.id)).toHaveLength(4);
    for (let i = 0; i < 30; i++) {
      tick(61_000);
      await saveDesign({ ...d, name: `v${i}` });
    }
    const vs = await listVersions(d.id);
    expect(vs).toHaveLength(MAX_VERSIONS);
    expect(vs[0]!.name).toBe('v29');
    expect(vs[MAX_VERSIONS - 1]!.name).toBe('v10');
    expect(vs[0]!.ts).toBeGreaterThan(vs[1]!.ts);
  });

  it('restoreVersion makes an old version current and snapshots the current state', async () => {
    const d = newDoc({ name: 'first' });
    await saveDesign(d);
    const firstTs = (await listVersions(d.id))[0]!.ts;
    tick(5000);
    await saveDesign({ ...d, name: 'second' });
    const restored = await restoreVersion(d.id, firstTs);
    expect(restored.name).toBe('first');
    expect((await getDesign(d.id))!.doc.name).toBe('first');
    const names = (await listVersions(d.id)).map((v) => v.name);
    expect(names).toEqual(['first', 'second', 'first']);
    expect((await getVersion(d.id, firstTs))!.name).toBe('first');
    await expect(restoreVersion(d.id, 123)).rejects.toMatchObject({ code: 'not-found' });
  });

  it('trash: delete flags, restore, list trash, empty, 30-day purge', async () => {
    const a = newDoc({ name: 'A' });
    const b = newDoc({ name: 'B' });
    await saveDesign(a);
    await saveDesign(b);
    await deleteDesign(a.id);
    expect((await listDesigns()).map((d) => d.name)).toEqual(['B']);
    expect((await listDesigns({ trash: true })).map((d) => d.name)).toEqual(['A']);
    expect((await getDesign(a.id))!.trashedAt).toBe(now);
    await restoreDesign(a.id);
    expect(await countDesigns()).toBe(2);
    await deleteDesign(a.id);
    tick(TRASH_TTL_MS - 1000);
    expect(await purgeExpiredTrash()).toBe(0);
    tick(2000);
    expect(await purgeExpiredTrash()).toBe(1);
    expect(await getDesign(a.id)).toBeUndefined();
    expect(await listVersions(a.id)).toEqual([]);
    await deleteDesign(b.id);
    expect(await emptyTrash()).toBe(1);
    expect(await countDesigns({ trash: true })).toBe(0);
    await expect(deleteDesign('missing')).rejects.toBeInstanceOf(StorageError);
  });

  it('permanent delete removes doc and versions', async () => {
    const a = newDoc();
    await saveDesign(a);
    await deleteDesign(a.id, { permanent: true });
    expect(await getDesign(a.id)).toBeUndefined();
    expect(await listVersions(a.id)).toEqual([]);
  });

  it('duplicate and rename', async () => {
    const a = clone(sample as DesignDoc);
    await saveDesign(a, webp());
    tick(100);
    const c = await duplicateDesign(a.id);
    expect(c.id).not.toBe(a.id);
    expect(c.name).toBe(`${a.name} (copy)`);
    expect(c.thumbKey).toBeDefined();
    const cd = (await getDesign(c.id))!.doc;
    expect(cd.pages).toEqual(a.pages);
    expect(cd.id).toBe(c.id);
    expect(await listVersions(c.id)).toHaveLength(1);
    tick(100);
    const r = await renameDesign(c.id, 'নতুন নাম ক্ষ');
    expect(r.name).toBe('নতুন নাম ক্ষ');
    expect((await getDesign(c.id))!.doc.name).toBe('নতুন নাম ক্ষ');
    expect((await listDesigns())[0]!.id).toBe(c.id);
    await expect(renameDesign('x', 'y')).rejects.toMatchObject({ code: 'not-found' });
  });

  it('saveDesign moves dataUrl assets into the asset store', async () => {
    const d = newDoc();
    d.assets.a = { id: 'a', mime: 'image/png', w: 1, h: 1, dataUrl: await blobToDataUrl(png(7)) };
    await saveDesign(d);
    const stored = (await getDesign(d.id))!.doc.assets.a!;
    expect(stored.dataUrl).toBeUndefined();
    expect(stored.blobKey).toMatch(/^sha256-/);
    expect(d.assets.a!.dataUrl).toBeDefined(); // caller's doc untouched
    expect((await getAsset(stored.blobKey!))!.size).toBe(7);
  });

  it('rejects docs without id', async () => {
    await expect(saveDesign({} as DesignDoc)).rejects.toMatchObject({ code: 'invalid' });
  });
});

describe('assets', () => {
  it('content-hashes and dedupes', async () => {
    const a = await putAsset(png(1));
    const b = await putAsset(png(1));
    const c = await putAsset(png(2));
    expect(a.key).toBe(b.key);
    expect(a.key).not.toBe(c.key);
    // known SHA-256 of "abc"
    const abc = await putAsset(new Blob(['abc'], { type: 'text/plain' }));
    expect(abc.key).toBe('sha256-ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    const db = await openStore();
    expect(await db.count('assets')).toBe(3);
    const got = await getAsset(a.key);
    expect(got!.type).toBe('image/png');
    expect(new Uint8Array(await got!.arrayBuffer())).toEqual(new Uint8Array(await png(1).arrayBuffer()));
    expect(await getAsset('sha256-none')).toBeUndefined();
  });

  it('gc removes only unreferenced assets past the grace period', async () => {
    const used = await putAsset(png(1));
    const thumb = await putAsset(webp(1));
    const inVersionOnly = await putAsset(png(2));
    const orphan = await putAsset(png(3));
    const d = docWithImage(inVersionOnly.key);
    await saveDesign(d); // version 1 references inVersionOnly
    await saveDesign({ ...docWithImage(used.key), id: d.id }, webp(1)); // current doc references used
    const fresh = await gc();
    expect(fresh.removed).toBe(0); // all within grace
    tick(11 * 60 * 1000);
    const late = await putAsset(png(4)); // fresh again
    const r = await gc();
    expect(r.removed).toBe(1);
    expect(await hasAsset(orphan.key)).toBe(false);
    for (const k of [used.key, thumb.key, inVersionOnly.key, late.key]) expect(await hasAsset(k)).toBe(true);
    // dropping the design frees its assets (permanent delete runs gc itself)
    await deleteDesign(d.id, { permanent: true });
    for (const k of [used.key, thumb.key, inVersionOnly.key]) expect(await hasAsset(k)).toBe(false);
    expect(await hasAsset(late.key)).toBe(true); // still in grace
    const r2 = await gc({ graceMs: 0 });
    expect(r2).toEqual({ removed: 1, bytes: 7, kept: 0 });
  });

  it('trashed designs keep their assets until the trash is emptied', async () => {
    const k = (await putAsset(png(9))).key;
    const d = docWithImage(k);
    await saveDesign(d);
    await deleteDesign(d.id);
    await gc({ graceMs: 0 });
    expect(await hasAsset(k)).toBe(true);
    tick(GRACE());
    await emptyTrash();
    expect(await hasAsset(k)).toBe(false);
  });

  it('dataUrl helpers round-trip', async () => {
    const b = png(5);
    const u = await blobToDataUrl(b);
    expect(u.startsWith('data:image/png;base64,')).toBe(true);
    const back = dataUrlToBlob(u);
    expect(back.type).toBe('image/png');
    expect(new Uint8Array(await back.arrayBuffer())).toEqual(new Uint8Array(await b.arrayBuffer()));
    expect(await dataUrlToBlob('data:image/svg+xml,%3Csvg%2F%3E').text()).toBe('<svg/>');
  });
});

const GRACE = () => 11 * 60 * 1000;

describe('project files', () => {
  it('export -> import round trip (plain), assets restored', async () => {
    const k = (await putAsset(png(1))).key;
    const d = docWithImage(k, 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%');
    d.pages.push(...clone((sample as DesignDoc).pages).map((p) => ({ ...p, id: 'p2' })));
    const file = await exportProject(d);
    expect(file.type).toBe('application/json');
    const parsed = JSON.parse(await file.text());
    expect(parsed.format).toBe('shobfree-art');
    expect(parsed.v).toBe(1);
    expect(parsed.doc.assets.img1.dataUrl).toMatch(/^data:image\/png;base64,/);
    expect(parsed.doc.assets.img1.blobKey).toBeUndefined();

    // fresh browser
    await closeStore();
    globalThis.indexedDB = new IDBFactory();
    expect(await hasAsset(k)).toBe(false);
    const back = await importProject(file, { save: false });
    expect(back).toEqual(d);
    expect(await hasAsset(k)).toBe(true);
    expect(await getDesign(d.id)).toBeUndefined();
  });

  it('gzip round trip and import saves with a new id when the design exists', async () => {
    const k = (await putAsset(png(2))).key;
    const d = docWithImage(k);
    await saveDesign(d);
    const gz = await exportProject(d, { gzip: true });
    const head = new Uint8Array(await gz.slice(0, 2).arrayBuffer());
    expect([head[0], head[1]]).toEqual([0x1f, 0x8b]);
    tick(1000);
    const back = await importProject(gz);
    expect(back.id).not.toBe(d.id);
    expect(back.pages).toEqual(d.pages);
    expect(back.assets).toEqual(d.assets);
    expect(back.updatedAt).toBe(now);
    expect((await listDesigns()).map((x) => x.id)).toEqual([back.id, d.id]);
    expect(await listVersions(back.id)).toHaveLength(1);
  });

  it('accepts a bare DesignDoc (template json)', async () => {
    const back = await importProject(new Blob([JSON.stringify(sample)]), { save: false });
    expect(back).toEqual(sample);
  });

  it('rejects bad files with clear errors', async () => {
    const bad = async (x: unknown) => {
      try {
        await importProject(new Blob([typeof x === 'string' ? x : JSON.stringify(x)]));
      } catch (e) {
        expect(e).toBeInstanceOf(StorageError);
        return e as StorageError;
      }
      throw new Error('expected rejection');
    };
    expect((await bad('not json {')).code).toBe('invalid');
    expect((await bad({ ...sample, v: 99 })).message).toMatch(/newer version/);
    expect((await bad({ ...sample, v: 0 })).message).toMatch(/Unsupported/);
    expect((await bad({ format: 'shobfree-art', v: 2, doc: sample })).message).toMatch(/project file version/);
    const broken = clone(sample as DesignDoc);
    broken.pages = [];
    const e = await bad({ format: 'shobfree-art', v: 1, savedAt: '', doc: broken });
    expect(e.details.join()).toMatch(/pages must be a non-empty array/);
    expect(e.text('bn')).toMatch(/প্রজেক্ট/);
    expect((await bad(null)).code).toBe('invalid');
    const gzBad = new Blob([new Uint8Array([0x1f, 0x8b, 1, 2, 3])]);
    await expect(importProject(gzBad)).rejects.toMatchObject({ code: 'invalid' });
  });

  it('missing asset blob on export -> not-found', async () => {
    const d = docWithImage('sha256-missing');
    await expect(exportProject(d)).rejects.toMatchObject({ code: 'not-found' });
  });

  it('projectFileName', () => {
    expect(projectFileName({ name: 'My poster: v2/final' })).toBe('My-poster-v2-final.shobfree.json');
    expect(projectFileName({ name: 'ঈদ মোবারক' }, true)).toBe('ঈদ-মোবারক.shobfree.json.gz');
    expect(projectFileName({ name: '' })).toBe('design.shobfree.json');
  });
});

describe('autosave', () => {
  beforeEach(() => vi.useRealTimers());
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

  it('debounces, coalesces, never overlaps writes, reports status', async () => {
    let doc = newDoc({ name: 'auto' });
    const statuses: SaveStatus[] = [];
    let thumbs = 0;
    const saver = createAutosaver(
      () => doc,
      () => (thumbs++, webp(thumbs)),
      { debounceMs: 20, thumbIntervalMs: 0, onStatus: (s) => statuses.push(s), persistAfterFirstSave: false },
    );
    for (let i = 0; i < 5; i++) {
      doc = { ...doc, name: `auto ${i}` };
      saver.notifyChange();
      await wait(2);
    }
    expect(saver.status).toBe('pending');
    await wait(80);
    expect(statuses.filter((s) => s === 'saving')).toHaveLength(1);
    expect(saver.status).toBe('saved');
    expect((await getDesign(doc.id))!.name).toBe('auto 4');

    // changes during a write -> exactly one follow-up write
    statuses.length = 0;
    saver.notifyChange();
    const f = saver.flush();
    doc = { ...doc, name: 'during' };
    saver.notifyChange();
    saver.notifyChange();
    await f;
    await saver.flush();
    expect(statuses.filter((s) => s === 'saving').length).toBeLessThanOrEqual(2);
    expect((await getDesign(doc.id))!.name).toBe('during');
    expect(saver.status).toBe('saved');
    expect(saver.lastSavedAt).toBeTypeOf('number');
    saver.dispose();
  });

  it('flush with nothing pending is a no-op; errors are reported and retried', async () => {
    const statuses: [SaveStatus, string | undefined][] = [];
    let fail = true;
    const doc = newDoc();
    const saver = createAutosaver(() => (fail ? ({ ...doc, id: '' } as DesignDoc) : doc), undefined, {
      debounceMs: 5,
      onStatus: (s, e) => statuses.push([s, e?.code]),
      persistAfterFirstSave: false,
    });
    await saver.flush();
    expect(statuses).toEqual([]);
    saver.notifyChange();
    await expect(saver.flush()).rejects.toBeInstanceOf(StorageError);
    expect(saver.status).toBe('error');
    expect(statuses.at(-1)).toEqual(['error', 'invalid']);
    fail = false;
    await saver.flush(); // still dirty -> retried
    expect(saver.status).toBe('saved');
    expect(await getDesign(doc.id)).toBeDefined();
    saver.dispose();
  });

  it('thumbnail only every thumbIntervalMs, always on explicit flush', async () => {
    const doc = newDoc();
    let thumbs = 0;
    const saver = createAutosaver(() => doc, () => (thumbs++, webp(thumbs)), { debounceMs: 1, thumbIntervalMs: 60_000, persistAfterFirstSave: false });
    saver.notifyChange();
    await wait(30);
    saver.notifyChange();
    await wait(30);
    expect(thumbs).toBe(1);
    saver.notifyChange();
    await saver.flush();
    expect(thumbs).toBe(2);
    saver.notifyChange();
    await saver.flush({ thumb: false });
    expect(thumbs).toBe(2);
    saver.dispose();
  });
});

describe('quota errors', () => {
  it('maps QuotaExceededError to code quota with en/bn text', async () => {
    const db = await openStore();
    const spy = vi.spyOn(db, 'transaction').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    const err = await saveDesign(newDoc()).catch((e) => e);
    spy.mockRestore();
    expect(err).toBeInstanceOf(StorageError);
    expect(err.code).toBe('quota');
    expect(err.message).toMatch(/project file/);
    expect(err.text('bn')).toMatch(/জায়গা শেষ/);
  });
});

describe('prefs and recents', () => {
  it('defaults, merge, remove', async () => {
    expect(await getPrefs()).toEqual({ locale: 'en', grid: false, snap: true });
    await setPrefs({ locale: 'bn', lastPreset: 'fb-post' });
    await setPrefs({ grid: true });
    expect(await getPrefs()).toEqual({ locale: 'bn', grid: true, snap: true, lastPreset: 'fb-post' });
    await setPrefs({ lastPreset: undefined });
    expect((await getPrefs()).lastPreset).toBeUndefined();
  });

  it('recents: unique, newest first, max 24, per kind', async () => {
    for (let i = 0; i < 30; i++) await pushRecent('font', `f${i}`);
    await pushRecent('font', 'f10');
    const fonts = await getRecents('font');
    expect(fonts).toHaveLength(24);
    expect(fonts[0]).toBe('f10');
    expect(fonts.filter((f) => f === 'f10')).toHaveLength(1);
    await pushRecent('color', '#FF0000');
    await pushRecent('color', '#ff0000 ');
    expect(await getRecents('color')).toEqual(['#ff0000']);
    expect(await getRecents('icon')).toEqual([]);
  });
});

describe('notices', () => {
  it('honest en/bn text', () => {
    const en = storageNotice('en', { safari: true, persisted: false });
    expect(en.title).toMatch(/only in this browser/);
    expect(en.lines.join(' ')).toMatch(/7 days/);
    expect(en.lines.join(' ')).toMatch(/\.shobfree\.json/);
    expect(en.level).toBe('info');
    const bn = storageNotice('bn', { privateLikely: true, safari: false, persisted: true });
    expect(bn.level).toBe('warn');
    expect(bn.lines[0]).toMatch(/প্রাইভেট/);
    expect(bn.lines.join(' ')).not.toMatch(/৭ দিন/);
    expect(storageNotice('en', { ratio: 0.9, safari: false }).lines[0]).toMatch(/nearly full/);
  });
  it('storageEstimate never throws', async () => {
    const r = await storageEstimate();
    expect(typeof r.persisted).toBe('boolean');
  });
});
