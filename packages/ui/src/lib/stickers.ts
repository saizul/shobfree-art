/**
 * Stickers / illustrations: our own vector motifs from the template generator (tools/templates/src/art.ts),
 * offered as elements. Each sticker is one or more coloured `shape: 'path'` parts (grouped when > 1).
 * NOTE for the lead: imported by relative path (read-only); an `@art/tool-templates/art` subpath export would be cleaner.
 */
import { uid, type GroupObj, type Obj, type ShapeObj } from '@art/schema';
import { mapPath } from '@art/engine/core';
import * as art from '../../../../tools/templates/src/art';

export interface Sticker { id: string; name: string; tags: string; w: number; h: number; parts: { d: string; c: string; o?: number }[] }

function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

let cache: Sticker[] | null = null;
export function stickers(): Sticker[] {
  if (cache) return cache;
  const S = (id: string, name: string, tags: string, w: number, h: number, parts: Sticker['parts']): Sticker => ({ id, name, tags, w, h, parts });
  const [ros1, ros2] = art.rosette(200, 200, 12);
  const [h1, h2] = art.hills(300, 140);
  cache = [
    S('blob-teal', 'Blob', 'organic shape abstract', 200, 200, [{ d: art.blob(200, 200, rng(3)), c: '#08cabf' }]),
    S('blob-lime', 'Soft blob', 'organic shape abstract', 200, 200, [{ d: art.blob(200, 200, rng(11), 9, 0.3), c: '#a7da55' }]),
    S('sparkle', 'Sparkle', 'star shine magic', 160, 160, [{ d: art.sparkle(160, 160), c: '#facc15' }]),
    S('sparkles', 'Sparkles', 'stars shine magic confetti', 240, 160, [{ d: art.sparkleField(240, 160, rng(7), 9, 14, 40), c: '#f59e0b' }]),
    S('sunburst', 'Sunburst', 'rays sun retro', 240, 240, [{ d: art.sunburst(240, 240, 24, 0), c: '#fde68a' }]),
    S('crescent', 'Crescent moon', 'moon eid ramadan night', 200, 200, [{ d: art.crescent(200, 200), c: '#facc15' }]),
    S('rosette', 'Alpana rosette', 'alpana flower pohela boishakh mandala', 200, 200, [{ d: ros1, c: '#dc2626' }, { d: ros2, c: '#f59e0b' }]),
    S('lotus', 'Lotus', 'flower water lily bangladesh', 240, 160, [{ d: art.lotus(240, 160), c: '#ec4899' }]),
    S('lantern', 'Lantern', 'eid ramadan light', 120, 220, [{ d: art.lantern(120, 220), c: '#0738ca' }]),
    S('diya', 'Diya lamp', 'diwali puja light lamp', 200, 140, [{ d: art.diya(200, 140), c: '#f97316' }]),
    S('flame', 'Flame', 'fire light candle', 100, 160, [{ d: art.flame(100, 160), c: '#f59e0b' }]),
    S('shaheed-minar', 'Shaheed Minar', 'bangladesh 21 february language monument', 260, 200, [{ d: art.shaheedMinar(260, 200), c: '#111827' }]),
    S('memorial', 'Memorial', 'monument victory independence bangladesh', 220, 220, [{ d: art.memorial(220, 220), c: '#047857' }]),
    S('skyline', 'Mosque skyline', 'eid mosque city silhouette', 300, 160, [{ d: art.skyline(300, 160), c: '#06185a' }]),
    S('fish', 'Fish', 'hilsa ilish food sea', 220, 110, [{ d: art.fish(220, 110), c: '#64748b' }]),
    S('balloon', 'Balloon', 'birthday party celebration', 120, 200, [{ d: art.balloon(120, 200), c: '#ef4444' }, { d: art.stringLine(120, 200), c: '#111827' }]),
    S('confetti', 'Confetti', 'party celebration birthday', 260, 180, [{ d: art.confetti(260, 180, rng(5), 26, 12), c: '#7c3aed' }]),
    S('kash', 'Kash flowers', 'autumn sharat puja grass', 260, 200, [{ d: art.kashFlowers(260, 200, rng(9), 7), c: '#cbd5e1' }]),
    S('flourish', 'Corner flourish', 'ornament decoration corner wedding', 200, 200, [{ d: art.cornerFlourish(200, 200), c: '#b45309' }]),
    S('sprig', 'Leafy sprig', 'leaf plant nature branch', 120, 240, [{ d: art.sprig(120, 240, 6), c: '#16a34a' }]),
    S('paisley', 'Paisley', 'ornament pattern traditional', 160, 220, [{ d: art.paisley(160, 220), c: '#be123c' }, { d: art.paisleyInner(160, 220), c: '#fda4af' }]),
    S('ribbon', 'Ribbon banner', 'banner label title', 320, 90, [{ d: art.ribbon(320, 90), c: '#dc2626' }]),
    S('scallop', 'Scalloped badge', 'badge sale seal sticker', 200, 200, [{ d: art.scallop(200, 200, 28), c: '#f97316' }]),
    S('hills', 'Hills', 'landscape mountains nature', 300, 140, [{ d: h1, c: '#86efac' }, { d: h2, c: '#16a34a' }]),
    S('wave', 'Wave band', 'water sea divider', 320, 100, [{ d: art.waveBand(320, 100, 18, 2), c: '#0696ff' }]),
    S('mourning', 'Black ribbon', 'mourning remembrance', 140, 200, [{ d: art.mourningRibbon(140, 200), c: '#111827' }]),
    S('flag-wave', 'Waving band', 'flag wave', 300, 180, [{ d: art.wavingFlag(300, 180, 14), c: '#006a4e' }]),
    S('dots', 'Dot grid', 'pattern dots decoration', 200, 120, [{ d: art.dotGrid(200, 120, 8, 5, 5), c: '#0738ca' }]),
    S('ring', 'Ring', 'circle outline', 200, 200, [{ d: art.ring(200, 200, 0.12), c: '#08cabf' }]),
    S('arch', 'Arch frame', 'frame arch window', 200, 260, [{ d: art.archFrame(200, 260, 12), c: '#b45309' }]),
  ];
  return cache;
}

/** Sticker → object(s) centred in `box` (scaled to fit, aspect kept). */
export function stickerObj(s: Sticker, box: { x: number; y: number; w: number; h: number }): Obj {
  const k = Math.min(box.w / s.w, box.h / s.h);
  const w = Math.round(s.w * k), h = Math.round(s.h * k);
  const x = Math.round(box.x + (box.w - w) / 2), y = Math.round(box.y + (box.h - h) / 2);
  const part = (p: Sticker['parts'][number], name: string): ShapeObj => ({
    id: uid(), type: 'shape', shape: 'path', name, x, y, w, h, rot: 0, opacity: p.o ?? 1,
    d: mapPath(p.d, k, k), fill: { t: 'solid', c: p.c },
  });
  if (s.parts.length === 1) return part(s.parts[0]!, s.name);
  const g: GroupObj = { id: uid(), type: 'group', name: s.name, x, y, w, h, rot: 0, opacity: 1, children: s.parts.map((p, i) => part(p, `${s.name} ${i + 1}`)) };
  return g;
}

