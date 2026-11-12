/**
 * Text layout (pure): rich runs -> lines/segments with positions. Measurement is injected so the
 * same code runs with canvas measureText (view, exporters) or a fake measurer (unit tests).
 *
 * Segments are drawn with ONE fillText call per same-style run of text, so the browser's shaper
 * (HarfBuzz) sees whole words: Bangla conjuncts and reph forms are never broken.
 * All offsets are UTF-16 offsets into the plain text (concatenated run texts).
 */
import type { TextObj } from '@art/schema';
import { graphemeBoundaries, graphemes, plainText, transformText } from './runs';

export interface TStyle {
  font: string;
  size: number;
  weight: number;
  italic: boolean;
  underline: boolean;
  strike: boolean;
  /** Per-run solid colour; undefined = object fill. */
  fill?: string;
  /** em multiple */
  letterSp: number;
}

export interface Measurer {
  /** Advance width of `text` drawn in one fillText with this style (incl. letter spacing). */
  width(text: string, st: TStyle): number;
  /** Font ascent/descent in px for this style. */
  metrics(st: TStyle): { asc: number; desc: number };
}

export interface LSeg {
  text: string;
  start: number;
  end: number;
  x: number;
  w: number;
  st: TStyle;
}

export interface LLine {
  top: number;
  h: number;
  baseline: number;
  /** Content width without trailing spaces. */
  w: number;
  /** Left of the content (after alignment). */
  x: number;
  segs: LSeg[];
  start: number;
  end: number;
  para: number;
  /** Last line of its paragraph. */
  last: boolean;
  marker?: { text: string; x: number; st: TStyle };
}

export interface TextLayout {
  lines: LLine[];
  height: number;
  /** Widest line incl. list indent. */
  width: number;
  /** Display text (after case transform; same length as plain text). */
  text: string;
  boxW: number;
}

export type TextLike = Pick<
  TextObj,
  'runs' | 'font' | 'size' | 'weight' | 'italic' | 'underline' | 'strike' | 'align' | 'lineH' | 'letterSp' | 'list' | 'transform' | 'w'
>;

interface Span {
  start: number;
  end: number;
  st: TStyle;
}

export function baseStyle(o: TextLike): TStyle {
  return {
    font: o.font,
    size: o.size,
    weight: o.weight,
    italic: !!o.italic,
    underline: !!o.underline,
    strike: !!o.strike,
    letterSp: o.letterSp || 0,
  };
}

export function spansOf(o: TextLike): Span[] {
  const base = baseStyle(o);
  const out: Span[] = [];
  let pos = 0;
  for (const r of o.runs) {
    const st: TStyle = {
      font: r.font ?? base.font,
      size: r.size ?? base.size,
      weight: r.weight ?? base.weight,
      italic: r.italic ?? base.italic,
      underline: r.underline ?? base.underline,
      strike: r.strike ?? base.strike,
      letterSp: r.letterSp ?? base.letterSp,
      ...(r.fill ? { fill: r.fill } : {}),
    };
    out.push({ start: pos, end: pos + r.text.length, st });
    pos += r.text.length;
  }
  if (!out.length) out.push({ start: 0, end: 0, st: base });
  return out;
}

function styleAt(spans: Span[], i: number): TStyle {
  for (const s of spans) if (i < s.end) return s.st;
  return spans[spans.length - 1]!.st;
}

interface Piece {
  start: number;
  end: number;
  st: TStyle;
  w: number;
}
interface Token {
  start: number;
  end: number;
  pieces: Piece[];
  w: number;
  /** width without trailing whitespace */
  tw: number;
}

const WS = /\s/;

function pieces(text: string, spans: Span[], a: number, b: number, m: Measurer): Piece[] {
  const out: Piece[] = [];
  for (const s of spans) {
    const x0 = Math.max(a, s.start),
      x1 = Math.min(b, s.end);
    if (x1 > x0) out.push({ start: x0, end: x1, st: s.st, w: m.width(text.slice(x0, x1), s.st) });
  }
  return out;
}

function makeToken(text: string, spans: Span[], a: number, b: number, m: Measurer): Token {
  const ps = pieces(text, spans, a, b, m);
  let e = b;
  while (e > a && WS.test(text[e - 1]!)) e--;
  const w = ps.reduce((s, p) => s + p.w, 0);
  const tw = e === b ? w : pieces(text, spans, a, e, m).reduce((s, p) => s + p.w, 0);
  return { start: a, end: b, pieces: ps, w, tw };
}

/** Split an over-long word into tokens that fit, at grapheme boundaries. */
function splitLong(text: string, spans: Span[], t: Token, avail: number, m: Measurer): Token[] {
  const bounds = graphemeBoundaries(text.slice(t.start, t.end)).map((x) => x + t.start);
  const out: Token[] = [];
  let a = t.start;
  let k = 1;
  while (a < t.end) {
    let best = -1;
    for (; k < bounds.length; k++) {
      const tok = makeToken(text, spans, a, bounds[k]!, m);
      if (tok.tw > avail && best >= 0) break;
      best = k;
    }
    const end = bounds[best]!;
    out.push(makeToken(text, spans, a, end, m));
    a = end;
    k = best + 1;
  }
  return out;
}

export function layoutText(o: TextLike, m: Measurer, boxW = o.w): TextLayout {
  const raw = plainText(o.runs);
  const text = transformText(raw, o.transform);
  const spans = spansOf(o);
  const lineH = o.lineH || 1.2;
  const lines: LLine[] = [];
  let top = 0;
  let widest = 0;
  let paraStart = 0;
  let para = 0;
  let num = 0;
  const paras = text.split('\n');

  for (const ptext of paras) {
    const pa = paraStart,
      pb = paraStart + ptext.length;
    paraStart = pb + 1;
    const pStyle = styleAt(spans, pa);
    let marker: { text: string; st: TStyle; w: number } | undefined;
    let indent = 0;
    if (o.list) {
      num++;
      const mt = o.list === 'bullet' ? '•' : `${num}.`;
      const mw = m.width(mt, pStyle);
      marker = { text: mt, st: pStyle, w: mw };
      indent = Math.max(mw + pStyle.size * 0.45, pStyle.size * 1.1);
    }
    const avail = Math.max(1, boxW - indent);

    // tokens = word + trailing spaces (break opportunities after whitespace)
    const toks: Token[] = [];
    const re = /\S+\s*|\s+/gu;
    let mm: RegExpExecArray | null;
    while ((mm = re.exec(ptext))) {
      const t = makeToken(text, spans, pa + mm.index, pa + mm.index + mm[0].length, m);
      if (t.tw > avail) toks.push(...splitLong(text, spans, t, avail, m));
      else toks.push(t);
    }

    // greedy line fill
    const lineToks: Token[][] = [];
    let cur: Token[] = [];
    let curW = 0;
    for (const t of toks) {
      if (cur.length && curW + t.tw > avail + 0.01) {
        lineToks.push(cur);
        cur = [];
        curW = 0;
      }
      cur.push(t);
      curW += t.w;
    }
    lineToks.push(cur);

    lineToks.forEach((lt, li) => {
      const isLast = li === lineToks.length - 1;
      const start = lt[0]?.start ?? pa,
        end = lt[lt.length - 1]?.end ?? pa;
      const contentW = lt.length ? lt.slice(0, -1).reduce((s, t) => s + t.w, 0) + lt[lt.length - 1]!.tw : 0;
      const justify = o.align === 'justify' && !isLast && lt.length > 1;
      let x0 = indent;
      if (o.align === 'center') x0 = indent + (avail - contentW) / 2;
      else if (o.align === 'right') x0 = indent + avail - contentW;
      const segs: LSeg[] = [];
      if (justify) {
        const gap = (avail - contentW) / (lt.length - 1);
        let x = x0;
        lt.forEach((t, ti) => {
          for (const p of t.pieces) {
            segs.push({ text: text.slice(p.start, p.end), start: p.start, end: p.end, x, w: p.w, st: p.st });
            x += p.w;
          }
          if (ti < lt.length - 1) x += gap;
        });
      } else {
        // merge same-style pieces across tokens so whole phrases are shaped together
        const merged: { start: number; end: number; st: TStyle }[] = [];
        for (const t of lt)
          for (const p of t.pieces) {
            const last = merged[merged.length - 1];
            if (last && last.st === p.st && last.end === p.start) last.end = p.end;
            else merged.push({ start: p.start, end: p.end, st: p.st });
          }
        let x = x0;
        for (const g of merged) {
          const s = text.slice(g.start, g.end);
          const w = m.width(s, g.st);
          segs.push({ text: s, start: g.start, end: g.end, x, w, st: g.st });
          x += w;
        }
      }
      // vertical metrics
      const sts = segs.length ? segs.map((s) => s.st) : [styleAt(spans, start)];
      let maxSize = 0,
        asc = 0,
        desc = 0;
      for (const st of sts) {
        maxSize = Math.max(maxSize, st.size);
        const mt = m.metrics(st);
        asc = Math.max(asc, mt.asc);
        desc = Math.max(desc, mt.desc);
      }
      const h = maxSize * lineH;
      const baseline = top + (h - (asc + desc)) / 2 + asc;
      lines.push({
        top,
        h,
        baseline,
        w: justify ? avail : contentW,
        x: x0,
        segs,
        start,
        end,
        para,
        last: isLast,
        ...(marker && li === 0 ? { marker: { text: marker.text, x: indent - marker.w - pStyle.size * 0.3, st: marker.st } } : {}),
      });
      widest = Math.max(widest, indent + (justify ? avail : contentW));
      top += h;
    });
    para++;
  }
  return { lines, height: top, width: widest, text, boxW };
}

/* ---------------- caret & hit testing ---------------- */

/** Line index that shows the caret for offset o. */
export function lineIndexOf(L: TextLayout, o: number): number {
  for (let i = 0; i < L.lines.length; i++) {
    const ln = L.lines[i]!;
    if (o >= ln.start && (o < ln.end || (o === ln.end && ln.last))) return i;
  }
  return Math.max(0, L.lines.length - 1);
}

export function caretX(L: TextLayout, li: number, o: number, m: Measurer): number {
  const ln = L.lines[li]!;
  if (!ln.segs.length) return ln.x;
  for (const s of ln.segs) {
    if (o >= s.start && o <= s.end) return s.x + (o === s.start ? 0 : o === s.end ? s.w : m.width(s.text.slice(0, o - s.start), s.st));
  }
  const first = ln.segs[0]!,
    last = ln.segs[ln.segs.length - 1]!;
  return o < first.start ? first.x : last.x + last.w;
}

export function caretRect(L: TextLayout, o: number, m: Measurer) {
  const li = lineIndexOf(L, o);
  const ln = L.lines[li]!;
  return { x: caretX(L, li, o, m), y: ln.top, h: ln.h, line: li };
}

/** Selection highlight rectangles (box space) between offsets a and b. */
export function selectionRects(L: TextLayout, a: number, b: number, m: Measurer) {
  const lo = Math.min(a, b),
    hi = Math.max(a, b);
  const out: { x: number; y: number; w: number; h: number }[] = [];
  if (lo === hi) return out;
  L.lines.forEach((ln, i) => {
    const s = Math.max(lo, ln.start),
      e = Math.min(hi, ln.end);
    if (e < s || (e === s && !(hi > ln.end && ln.last))) return;
    const x0 = caretX(L, i, s, m);
    let x1 = caretX(L, i, e, m);
    if (hi > ln.end && ln.last) x1 += (ln.segs[0]?.st.size ?? 10) * 0.3; // newline marker
    out.push({ x: x0, y: ln.top, w: Math.max(1, x1 - x0), h: ln.h });
  });
  return out;
}

/** Text offset (grapheme boundary) nearest to a point in box space. */
export function offsetAt(L: TextLayout, x: number, y: number, m: Measurer): number {
  if (!L.lines.length) return 0;
  let li = L.lines.findIndex((ln) => y < ln.top + ln.h);
  if (li < 0) li = L.lines.length - 1;
  const ln = L.lines[li]!;
  const rel = L.text.slice(ln.start, ln.end);
  let end = ln.end;
  if (!ln.last) while (end > ln.start && /\s/.test(L.text[end - 1]!)) end--; // caret before soft-wrap spaces
  let best = ln.start,
    bd = Infinity;
  for (const b of graphemeBoundaries(rel)) {
    const o = ln.start + b;
    if (o > end) break;
    const d = Math.abs(caretX(L, li, o, m) - x);
    if (d < bd) {
      bd = d;
      best = o;
    }
  }
  return best;
}

/* ---------------- curved text ---------------- */

export interface CurveGlyph {
  text: string;
  st: TStyle;
  /** Baseline centre position in box space. */
  x: number;
  y: number;
  /** radians */
  rot: number;
  w: number;
  start: number;
  end: number;
}

export interface CurveLayout {
  glyphs: CurveGlyph[];
  width: number;
  height: number;
  radius: number;
}

/**
 * Lay grapheme clusters along an arc. curve in -100..100 (100 = almost a full circle, arching up).
 * Each cluster is placed whole, so Bangla conjuncts never split.
 */
export function layoutCurve(o: TextLike & { curve?: number }, m: Measurer, boxW = o.w): CurveLayout {
  const raw = plainText(o.runs);
  const text = transformText(raw, o.transform).replace(/\n/g, ' ');
  const spans = spansOf(o);
  const c = Math.max(-100, Math.min(100, o.curve ?? 0));
  const cl: { text: string; st: TStyle; w: number; start: number }[] = [];
  let pos = 0;
  for (const g of graphemes(text)) {
    const st = styleAt(spans, pos);
    cl.push({ text: g, st, w: m.width(g, st), start: pos });
    pos += g.length;
  }
  const L = cl.reduce((s, g) => s + g.w, 0);
  let asc = 0,
    desc = 0;
  for (const g of cl) {
    const mt = m.metrics(g.st);
    asc = Math.max(asc, mt.asc);
    desc = Math.max(desc, mt.desc);
  }
  if (!cl.length) {
    const mt = m.metrics(baseStyle(o));
    asc = mt.asc;
    desc = mt.desc;
  }
  const theta = (Math.abs(c) / 100) * 2 * Math.PI * 0.97;
  const R = theta > 1e-6 ? L / theta : 1e7;
  const up = c >= 0;
  const glyphs: CurveGlyph[] = [];
  let s = -L / 2;
  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;
  for (const g of cl) {
    const mid = s + g.w / 2;
    s += g.w;
    const phi = mid / R;
    const x = R * Math.sin(phi);
    const y = up ? R - R * Math.cos(phi) : -R + R * Math.cos(phi);
    const rot = up ? phi : -phi;
    glyphs.push({ text: g.text, st: g.st, x, y, rot, w: g.w, start: g.start, end: g.start + g.text.length });
    const cos = Math.cos(rot),
      sin = Math.sin(rot);
    for (const [lx, ly] of [
      [-g.w / 2, -asc],
      [g.w / 2, -asc],
      [g.w / 2, desc],
      [-g.w / 2, desc],
    ] as const) {
      const px = x + lx * cos - ly * sin,
        py = y + lx * sin + ly * cos;
      minX = Math.min(minX, px);
      maxX = Math.max(maxX, px);
      minY = Math.min(minY, py);
      maxY = Math.max(maxY, py);
    }
  }
  if (!glyphs.length) {
    minX = 0;
    maxX = 0;
    minY = -asc;
    maxY = desc;
  }
  const dx = boxW / 2 - (minX + maxX) / 2,
    dy = -minY;
  for (const g of glyphs) {
    g.x += dx;
    g.y += dy;
  }
  return { glyphs, width: maxX - minX, height: maxY - minY, radius: R };
}

/** Height a text object should have when autoH is on. */
export function autoHeight(o: TextLike & { curve?: number }, m: Measurer): number {
  return o.curve ? layoutCurve(o, m).height : layoutText(o, m).height;
}
