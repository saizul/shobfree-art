/** Per-template QA checks (run in the harness page; pure apart from the injected services). */
import type { DesignDoc, FontsManifest, TemplateFile, TextObj } from '@art/schema';
import { hasBangla, textOf, validateDoc, walk, presetById } from '@art/schema';
import { contrast, rgbToHex } from './color.ts';
const contrastHex = contrast;
import { catById } from './categories.ts';
import { minFontFor } from './sizes.ts';

export interface Issue { level: 'error' | 'warn'; check: string; msg: string; obj?: string }

interface LineBox { x: number; y: number; w: number; h: number }
interface Services {
  manifest: FontsManifest;
  renders: { full: ImageData; bg: ImageData; scale: number }[];
  iconErrors: string[];
  engineDoc: DesignDoc;
  allow: Set<string>;
  layout: (o: TextObj) => { lines: { top: number; h: number; x: number; w: number }[]; height: number };
  wordW: (o: TextObj, w: string) => number;
  conjunct: (font: string) => boolean;
}

const BN_TEST = 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%';

export function runChecks(f: TemplateFile, s: Services): Issue[] {
  const out: Issue[] = [];
  const err = (check: string, msg: string, obj?: string) => out.push({ level: 'error', check, msg, ...(obj ? { obj } : {}) });
  const warn = (check: string, msg: string, obj?: string) => out.push({ level: 'warn', check, msg, ...(obj ? { obj } : {}) });
  const doc = f.doc;

  // 1. structural
  for (const e of validateDoc(doc)) err('schema', e);
  const cat = catById(f.category);
  const pid = f.size.presetId ?? doc.size.presetId;
  const p = pid ? presetById(pid) : undefined;
  if (!p) err('preset', `unknown preset ${pid}`);
  else {
    if (!cat.presets.includes(p.id)) err('preset', `preset ${p.id} not allowed for ${f.category}`);
    if (p.w !== doc.size.w || p.h !== doc.size.h || f.size.w !== p.w || f.size.h !== p.h) err('preset', 'size does not match preset');
  }
  if (doc.meta?.templateId !== f.id || doc.id !== f.id) err('ids', 'doc.id / meta.templateId must equal template id');
  if (f.pages !== doc.pages.length) err('pages', 'pages count mismatch');
  const fams = new Map(s.manifest.families.map((x) => [x.id, x]));
  for (const id of f.fonts) if (!fams.has(id)) err('fonts', `font ${id} not in manifest`);
  for (const ic of s.iconErrors) err('icons', `icon ${ic} does not resolve`);
  const minFont = p ? minFontFor(p) : 0;

  // photo placeholder art must sit exactly on its placeholder
  for (const pg of doc.pages) {
    const isArt = (n?: string) => !!n && n.startsWith('Photo placeholder art');
    const phs = pg.objects.filter((o) => !!o.name?.startsWith('Photo placeholder') && !isArt(o.name));
    for (const a of pg.objects.filter((o) => isArt(o.name)))
      if (!phs.some((p) => Math.abs(p.x - a.x) < 1 && Math.abs(p.y - a.y) < 1 && Math.abs(p.w - a.w) < 1 && Math.abs(p.h - a.h) < 1)) err('photo', 'placeholder art detached from its placeholder', a.id);
  }

  // text checks
  const texts: { o: TextObj; page: number; lines: LineBox[] }[] = [];
  doc.pages.forEach((pg, pi) => {
    for (const o of walk(pg.objects)) {
      if (!o.name) err('names', `object ${o.id} has no layer name`, o.id);
      if (o.type !== 'text') continue;
      const fam = fams.get(o.font);
      if (fam && !fam.weights.includes(o.weight)) warn('fonts', `${o.font} has no weight ${o.weight}`, o.id);
      if (o.autoH === false) warn('text', 'autoH off', o.id);
      const L = s.layout(o);
      if (!o.curve && Math.abs(L.height - o.h) > Math.max(2, o.size * 0.05)) err('fit', `"${o.name}" h ${o.h} != layout ${Math.round(L.height)}`, o.id);
      const eo = s.engineDoc.pages[pi] && [...walk(s.engineDoc.pages[pi]!.objects)].find((x) => x.id === o.id);
      if (eo && Math.abs(eo.h - o.h) > Math.max(2, o.size * 0.05)) err('fit', `"${o.name}" engine autoH ${Math.round(eo.h)} != ${o.h}`, o.id);
      const words = textOf(o).split(/\s+/).filter(Boolean);
      for (const w of words) {
        const ww = s.wordW(o, o.transform === 'upper' && !hasBangla(w) ? w.toUpperCase() : w);
        if (ww > o.w + 1) err('fit', `"${o.name}": word "${w}" (${Math.round(ww)}px) wider than box ${o.w}`, o.id);
      }
      const W = doc.size.w, H = doc.size.h;
      if (o.rot === 0 && (o.x < -0.5 || o.y < -0.5 || o.x + o.w > W + 0.5 || o.y + o.h > H + 0.5)) err('bounds', `"${o.name}" outside the page`, o.id);
      const sizes = [o.size, ...o.runs.map((r) => r.size ?? o.size)];
      if (Math.min(...sizes) < minFont - 0.01) err('min-size', `"${o.name}" ${Math.min(...sizes)}px < ${minFont}px`, o.id);
      // Bangla in a Bangla font
      for (const r of o.runs) {
        if (!hasBangla(r.text)) continue;
        const fid = r.font ?? o.font;
        if (fams.get(fid)?.script !== 'bn') err('bangla', `Bangla text "${r.text.slice(0, 16)}" set in non-Bangla font ${fid}`, o.id);
      }
      texts.push({ o, page: pi, lines: L.lines.filter((l) => l.w > 0).map((l) => ({ x: o.x + l.x, y: o.y + l.top, w: l.w, h: l.h })) });
    }
  });

  // overlaps between text objects (line boxes, shrunk 8 % vertically to ignore line-gap touches)
  for (let i = 0; i < texts.length; i++)
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i]!, b = texts[j]!;
      if (a.page !== b.page || s.allow.has(a.o.id) || s.allow.has(b.o.id)) continue;
      const hit = a.lines.some((la) => b.lines.some((lb) => inter(shrink(la), shrink(lb))));
      if (hit) err('overlap', `"${a.o.name}" overlaps "${b.o.name}"`, a.o.id);
    }

  // contrast + blank render
  const short = Math.min(doc.size.w, doc.size.h);
  texts.forEach(({ o, page }) => {
    const r = s.renders[page];
    if (!r || o.hollow || o.opacity < 0.5) return;
    const col = o.fill.t === 'solid' ? o.fill.c : o.fill.t === 'linear' || o.fill.t === 'radial' ? o.fill.stops[0]!.c : null;
    if (!col) return;
    const large = o.size >= short * 0.033 || (o.weight >= 600 && o.size >= short * 0.025);
    const need = large ? 3 : 4.5;
    const c = o.bgBox
      ? contrastHex(col.slice(0, 7), o.bgBox.c.slice(0, 7))
      : o.curve || o.rot
        ? glyphContrast(r.full, r.bg, r.scale, o, col.slice(0, 7))
        : sampleContrast(r.bg, r.scale, o, col.slice(0, 7), s.layout(o));
    if (c !== null && c < need - 0.05) err('contrast', `"${o.name}" contrast ${c.toFixed(2)} < ${need}`, o.id);
  });
  s.renders.forEach((r, i) => {
    if (isBlank(r.full)) err('blank', `page ${i + 1} renders blank`);
  });

  // Bangla templates
  const allText = texts.map((t) => textOf(t.o)).join(' ');
  if ((f.locale === 'bn' || f.locale === 'both') && !hasBangla(allText)) err('bangla', 'Bangla template without Bangla text');
  if (f.locale === 'en' && hasBangla(allText.replace(/৳/g, ''))) warn('bangla', 'English template contains Bangla');
  if (f.locale === 'both' && !/[A-Za-z]{3}/.test(allText)) warn('bangla', 'bilingual template without English text');
  const bnFonts = new Set(texts.filter((t) => hasBangla(textOf(t.o))).map((t) => t.o.font));
  for (const font of bnFonts) if (!s.conjunct(font)) err('conjunct', `conjuncts do not form in ${font} (${BN_TEST})`);
  return out;
}

const shrink = (b: LineBox): LineBox => ({ x: b.x + 1, y: b.y + b.h * 0.08, w: b.w - 2, h: b.h * 0.84 });
const inter = (a: LineBox, b: LineBox) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** 10th-percentile contrast of the text colour against the background pixels under its lines. */
function sampleContrast(img: ImageData, sc: number, o: TextObj, col: string, L: { lines: { top: number; h: number; x: number; w: number }[] }): number | null {
  if (o.rot) return null;
  const vals: number[] = [];
  for (const l of L.lines) {
    if (l.w <= 0) continue;
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 3; j++) {
        const x = Math.floor((o.x + l.x + ((i + 0.5) / 12) * l.w) * sc);
        const y = Math.floor((o.y + l.top + l.h * (0.3 + j * 0.2)) * sc);
        if (x < 0 || y < 0 || x >= img.width || y >= img.height) continue;
        const k = (y * img.width + x) * 4;
        if (img.data[k + 3]! < 10) continue;
        vals.push(contrast(col, rgbToHex([img.data[k]!, img.data[k + 1]!, img.data[k + 2]!])));
      }
  }
  if (!vals.length) return null;
  vals.sort((a, b) => a - b);
  return vals[Math.floor(vals.length * 0.1)]!;
}

/**
 * Curved / rotated text: find the glyph pixels inside the (rotated) box by comparing the full render with the
 * text-less render, and take the 10th-percentile contrast of the text colour against the background there.
 */
function glyphContrast(full: ImageData, bg: ImageData, sc: number, o: TextObj, col: string): number | null {
  const pad = o.size * 0.6;
  const cx = o.x + o.w / 2, cy = o.y + o.h / 2, a = ((o.rot ?? 0) * Math.PI) / 180;
  const hw = o.w / 2 + pad, hh = o.h / 2 + pad;
  const ex = Math.abs(hw * Math.cos(a)) + Math.abs(hh * Math.sin(a)), ey = Math.abs(hw * Math.sin(a)) + Math.abs(hh * Math.cos(a));
  const x0 = Math.max(0, Math.floor((cx - ex) * sc)), x1 = Math.min(full.width - 1, Math.ceil((cx + ex) * sc));
  const y0 = Math.max(0, Math.floor((cy - ey) * sc)), y1 = Math.min(full.height - 1, Math.ceil((cy + ey) * sc));
  const vals: number[] = [];
  const boxVals: number[] = [];
  const tc = [1, 3, 5].map((i) => parseInt(col.slice(i, i + 2), 16));
  const step = Math.max(1, Math.floor(Math.min(x1 - x0, y1 - y0) / 60));
  for (let y = y0; y <= y1; y += step)
    for (let x = x0; x <= x1; x += step) {
      const k = (y * full.width + x) * 4;
      const d = Math.abs(full.data[k]! - bg.data[k]!) + Math.abs(full.data[k + 1]! - bg.data[k + 1]!) + Math.abs(full.data[k + 2]! - bg.data[k + 2]!);
      // glyph pixel = changed by the text layer AND close to the text colour (ignores other texts' boxes)
      const near = Math.abs(full.data[k]! - tc[0]!) + Math.abs(full.data[k + 1]! - tc[1]!) + Math.abs(full.data[k + 2]! - tc[2]!);
      if (bg.data[k + 3]! < 10) continue;
      if (d < 60 || near > 90) { boxVals.push(contrast(col, rgbToHex([bg.data[k]!, bg.data[k + 1]!, bg.data[k + 2]!]))); continue; }
      vals.push(contrast(col, rgbToHex([bg.data[k]!, bg.data[k + 1]!, bg.data[k + 2]!])));
    }
  // text nearly invisible on its background (no distinct glyph pixels): judge by the background in the box
  const use = vals.length >= 8 ? vals : boxVals.length >= 8 ? boxVals : null;
  if (!use) return null;
  use.sort((p, q) => p - q);
  return use[Math.floor(use.length * (use === vals ? 0.1 : 0.5))]!;
}

function isBlank(img: ImageData): boolean {
  const d = img.data;
  let n = 0, s = 0, s2 = 0;
  for (let i = 0; i < d.length; i += 4 * 37) {
    const v = d[i]! * 0.3 + d[i + 1]! * 0.59 + d[i + 2]! * 0.11;
    s += v; s2 += v * v; n++;
  }
  const mean = s / n;
  return s2 / n - mean * mean < 4;
}
