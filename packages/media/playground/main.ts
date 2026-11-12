import type { Asset, DesignDoc } from '@art/schema';
import { createEngine } from '@art/engine';
import { loadFont, loadIcon } from '@art/assets-client';
import { exportVideo, estimateVideoBytes, sampleGifBytesPerFrame, videoSupport, type VideoFormat } from '@art/export';
import { FrameRenderer, motionFraction, renderFrame } from '../src/anim';
import { MODELS, loadSegmenter, cutout, refine, MaskEditor, coverage, alphaBounds, type SessionLike } from '../src/bg';
import { animDoc } from './fixtures';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

async function loadAsset(a: Asset): Promise<ImageBitmap | HTMLImageElement> {
  const img = new Image();
  img.src = (a.dataUrl ?? a.url)!;
  await img.decode();
  return img;
}

// helper engine: never mounted, only renderPage (sprites)
const helper = createEngine({ loadFont, loadIcon, loadAsset });
let doc: DesignDoc = animDoc();
let fr: FrameRenderer | null = null;
const view = $<HTMLCanvasElement>('view');

async function prepare(scale = 0.5) {
  const t0 = performance.now();
  fr = await FrameRenderer.create(doc, { engine: helper, scale });
  view.width = fr.width;
  view.height = fr.height;
  $('status').textContent = `prepared in ${Math.round(performance.now() - t0)} ms — ${fr.durationMs} ms`;
  return Math.round(performance.now() - t0);
}

function show(t: number) {
  if (!fr) return;
  const c = fr.drawFrame(t);
  view.getContext('2d')!.drawImage(c, 0, 0);
  $('time').textContent = `${(t / 1000).toFixed(2)} s`;
}

let playing = 0;
$('play').onclick = () => {
  if (playing) { cancelAnimationFrame(playing); playing = 0; return; }
  const t0 = performance.now();
  const loop = () => {
    const t = (performance.now() - t0) % fr!.durationMs;
    show(t);
    ($('scrub') as HTMLInputElement).value = String(Math.round((t / fr!.durationMs) * 1000));
    playing = requestAnimationFrame(loop);
  };
  loop();
};
$('scrub').oninput = (e) => show((Number((e.target as HTMLInputElement).value) / 1000) * fr!.durationMs);

async function exportAs(format: VideoFormat, o: { fps?: number; scale?: number } = {}) {
  const r = await FrameRenderer.create(doc, { engine: helper, scale: o.scale ?? 0.5 });
  const fps = o.fps ?? (format === 'gif' ? 12 : 24);
  const est = estimateVideoBytes({
    format, w: r.width, h: r.height, fps, durationMs: r.durationMs,
    gifBytesPerFrame: format === 'gif' ? await sampleGifBytesPerFrame({ width: r.width, height: r.height, durationMs: r.durationMs, frame: (t) => r.drawFrame(t) }) : undefined,
    motionFraction: motionFraction(doc, r.timeline),
  });
  const res = await exportVideo({ format, width: r.width, height: r.height, fps, durationMs: r.durationMs, frame: (t) => r.drawFrame(t) });
  r.dispose();
  const url = URL.createObjectURL(res.blob);
  const el = format === 'gif' ? Object.assign(document.createElement('img'), { src: url }) : Object.assign(document.createElement('video'), { src: url, controls: true, muted: true });
  el.style.maxWidth = '320px';
  $('out').append(el);
  const b64 = await new Promise<string>((ok) => {
    const fr2 = new FileReader();
    fr2.onload = () => ok(String(fr2.result).split(',')[1] ?? '');
    fr2.readAsDataURL(res.blob);
  });
  return { ...res, blob: undefined, estimate: est, url, b64 };
}
for (const f of ['gif', 'mp4', 'webm'] as VideoFormat[]) $(f).onclick = async () => { const r = await exportAs(f); $('status').textContent = `${f}: ${r.bytes} B, ${r.frames} frames, ${r.ms} ms, ${r.codec}`; };

/* ---------- background remover hooks ---------- */
async function photo(id = 'flowers-01') {
  const img = new Image();
  img.src = `/templates/assets/${id}.webp`;
  await img.decode();
  return img;
}
/** Fake session: a centred ellipse (CI never downloads a model). */
const fakeSession = async (): Promise<SessionLike> => ({
  inputNames: ['in'], outputNames: ['out'],
  async run(feeds) {
    const t = feeds.in as { dims: number[] };
    const S = t.dims[2]!;
    const d = new Float32Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) d[y * S + x] = ((x - S / 2) / (S * 0.35)) ** 2 + ((y - S / 2) / (S * 0.42)) ** 2 < 1 ? 0.97 : 0.02;
    return { out: { data: d, dims: [1, 1, S, S] } };
  },
});
async function bgRemove(modelId: string, real: boolean, photoId?: string) {
  const model = MODELS.find((m) => m.id === modelId)!;
  const img = await photo(photoId);
  const stages: string[] = [];
  const t0 = performance.now();
  const seg = await loadSegmenter(model, { createSession: real ? undefined : fakeSession, skipCardCheck: !real, onProgress: (s) => { if (stages[stages.length - 1] !== s) stages.push(s); } });
  const tLoad = performance.now() - t0;
  const t1 = performance.now();
  const raw = await seg.run(img);
  const tRun = performance.now() - t1;
  const m = refine(raw, { feather: 1, harden: 0.2 });
  const c = cutout(img, m);
  c.className = 'view';
  c.style.maxWidth = '320px';
  $('out').append(c);
  // eraser: erase a stroke then restore half of it
  const ed = new MaskEditor(img, m);
  ed.begin(ed.w * 0.4, ed.h / 2, { size: 40, softness: 0.3, mode: 'erase' });
  ed.move(ed.w * 0.6, ed.h / 2, { size: 40, softness: 0.3, mode: 'erase' });
  ed.end();
  const afterErase = coverage(ed.mask);
  ed.undo();
  const afterUndo = coverage(ed.mask);
  await seg.dispose();
  return { stages, loadMs: Math.round(tLoad), runMs: Math.round(tRun), coverage: coverage(m), bounds: alphaBounds(m), w: c.width, h: c.height, afterErase, afterUndo, center: m.a[Math.floor(m.h / 2) * m.w + Math.floor(m.w / 2)], corner: m.a[0] };
}

(window as any).__media = {
  ready: prepare(),
  prepare,
  load: async (d: DesignDoc) => { doc = d; return prepare(); },
  frameData: (t: number, x: number, y: number) => {
    const c = fr!.drawFrame(t);
    return [...c.getContext('2d')!.getImageData(Math.round(x * fr!.scale), Math.round(y * fr!.scale), 1, 1).data];
  },
  frameHash: (t: number) => {
    const d = fr!.drawFrame(t).getContext('2d')!.getImageData(0, 0, fr!.width, fr!.height).data;
    let h = 2166136261;
    for (let i = 0; i < d.length; i += 7) h = Math.imul(h ^ d[i]!, 16777619);
    return h >>> 0;
  },
  show,
  renderFrameOnce: async (pid: string, t: number) => { const c = await renderFrame(doc, pid, t, 0.25, helper); return [c.width, c.height]; },
  exportAs,
  support: videoSupport,
  bgRemove,
  timeline: () => fr!.timeline,
};
(window as any).__media.ready.then(() => show(1500));
