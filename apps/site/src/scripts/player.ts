/**
 * Animation player for the template preview (WP20). Runs inside the /templates/play/?src=<template json> iframe
 * that /site-js/tpl.js creates only when the user presses "Play preview", so the engine + renderer cost nothing
 * on page load or for static templates. Renders with the real engine (@art/engine) and @art/media's
 * FrameRenderer, loops every page of the template, and tells the parent 'ready' or 'error' (poster fallback).
 */
import type { Asset, DesignDoc } from '@art/schema';
import { createEngine } from '@art/engine';
import { loadFont, loadIcon } from '@art/assets-client';
import { FrameRenderer } from '@art/media/anim';

const SRC = /^\/templates\/[a-z0-9-]+\/[a-z0-9-]+\.json$/i;
/** Longest side rendered (device pixels): the preview box is never larger, keeps sprites light on phones. */
const MAX_SIDE = 1400;

const post = (sfPlay: 'ready' | 'error', extra: Record<string, unknown> = {}) => {
  if (parent !== window) parent.postMessage({ sfPlay, ...extra }, location.origin);
};

async function loadAsset(a: Asset): Promise<ImageBitmap | HTMLImageElement> {
  const img = new Image();
  img.src = (a.dataUrl ?? a.url)!;
  await img.decode();
  return img;
}

async function main() {
  const src = new URLSearchParams(location.search).get('src') ?? '';
  if (!SRC.test(src)) throw new Error(`bad template src ${src}`);
  const res = await fetch(src);
  if (!res.ok) throw new Error(`template ${res.status}`);
  const doc = ((await res.json()) as { doc: DesignDoc }).doc;
  const cv = document.querySelector('canvas')!;
  const dpr = Math.min(2, devicePixelRatio || 1);
  const box = Math.min(innerWidth * dpr / doc.size.w, innerHeight * dpr / doc.size.h);
  const scale = Math.min(box, MAX_SIDE / Math.max(doc.size.w, doc.size.h), 1);
  const engine = createEngine({ loadFont, loadIcon, loadAsset });
  const r = await FrameRenderer.create(doc, { engine, scale });
  r.drawFrame(0, cv);
  post('ready', { ms: r.durationMs });
  let start = performance.now();
  let raf = 0;
  const tick = (now: number) => {
    r.drawFrame((now - start) % r.durationMs, cv);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  // pause while the tab is hidden, resume from the same moment
  let pausedAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); pausedAt = performance.now(); }
    else { start += performance.now() - pausedAt; raf = requestAnimationFrame(tick); }
  });
  addEventListener('pagehide', () => { cancelAnimationFrame(raf); r.dispose(); });
}

main().catch((e) => {
  console.warn('[play]', e);
  post('error');
});
