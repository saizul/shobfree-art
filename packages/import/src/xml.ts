/**
 * Tiny, safe XML parser (no DOM needed, so it runs in Web Workers and in Node tests).
 * - DOCTYPE / internal subsets are skipped: custom entities are never expanded (no "billion laughs", no XXE).
 * - Only the 5 predefined entities and numeric character references are decoded.
 * - Processing instructions and comments are dropped; CDATA becomes text.
 * Namespaces are kept as written in the name (`a:off`); `local()` strips the prefix.
 */

export interface XNode {
  /** Qualified name as written, e.g. `svg`, `p:sp`. */
  name: string;
  attrs: Record<string, string>;
  children: XNode[];
  /** Text content directly inside this element, in order with `children` via `parts`. */
  text: string;
  /** Mixed content in document order (strings = text, XNode = element). */
  parts: (string | XNode)[];
  parent?: XNode;
}

const ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

export function decodeEntities(s: string): string {
  if (s.indexOf('&') < 0) return s;
  return s.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (m, e: string) => {
    if (e[0] === '#') {
      const cp = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(cp) && cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : '';
    }
    return ENT[e] ?? m;
  });
}

export class XmlError extends Error {}

/** Parses an XML string into a tree. Returns the document element. Throws XmlError on badly broken input. */
export function parseXml(src: string, maxNodes = 400_000): XNode {
  const root: XNode = { name: '#document', attrs: {}, children: [], text: '', parts: [] };
  let cur = root;
  let i = 0;
  let count = 0;
  const n = src.length;
  const pushText = (t: string) => {
    if (!t) return;
    cur.text += t;
    const last = cur.parts[cur.parts.length - 1];
    if (typeof last === 'string') cur.parts[cur.parts.length - 1] = last + t;
    else cur.parts.push(t);
  };
  while (i < n) {
    const lt = src.indexOf('<', i);
    if (lt < 0) {
      if (cur !== root) pushText(decodeEntities(src.slice(i)));
      break;
    }
    if (lt > i && cur !== root) pushText(decodeEntities(src.slice(i, lt)));
    i = lt;
    if (src.startsWith('<!--', i)) {
      const e = src.indexOf('-->', i + 4);
      i = e < 0 ? n : e + 3;
      continue;
    }
    if (src.startsWith('<![CDATA[', i)) {
      const e = src.indexOf(']]>', i + 9);
      pushText(src.slice(i + 9, e < 0 ? n : e));
      i = e < 0 ? n : e + 3;
      continue;
    }
    if (src.startsWith('<?', i)) {
      const e = src.indexOf('?>', i + 2);
      i = e < 0 ? n : e + 2;
      continue;
    }
    if (src.startsWith('<!', i)) {
      // DOCTYPE (possibly with an internal subset [...]) — skipped, entities are NOT defined
      let j = i + 2;
      let depth = 0;
      for (; j < n; j++) {
        const c = src[j];
        if (c === '[') depth++;
        else if (c === ']') depth--;
        else if (c === '>' && depth <= 0) break;
      }
      i = j + 1;
      continue;
    }
    if (src[i + 1] === '/') {
      const e = src.indexOf('>', i);
      const name = src.slice(i + 2, e < 0 ? n : e).trim();
      // close up to the matching element (tolerates small nesting errors)
      let k: XNode | undefined = cur;
      while (k && k !== root && k.name !== name) k = k.parent;
      if (k && k !== root) cur = k.parent ?? root;
      i = e < 0 ? n : e + 1;
      continue;
    }
    // start tag
    let j = i + 1;
    while (j < n && !/[\s/>]/.test(src[j]!)) j++;
    const name = src.slice(i + 1, j);
    if (!name) throw new XmlError('bad tag at ' + i);
    const attrs: Record<string, string> = {};
    for (;;) {
      while (j < n && /\s/.test(src[j]!)) j++;
      const c = src[j];
      if (c === undefined) throw new XmlError('unexpected end of file');
      if (c === '>' || (c === '/' && src[j + 1] === '>')) break;
      let k = j;
      while (k < n && !/[\s=/>]/.test(src[k]!)) k++;
      const an = src.slice(j, k);
      j = k;
      while (j < n && /\s/.test(src[j]!)) j++;
      if (src[j] === '=') {
        j++;
        while (j < n && /\s/.test(src[j]!)) j++;
        const q = src[j];
        if (q === '"' || q === "'") {
          const e = src.indexOf(q, j + 1);
          if (e < 0) throw new XmlError('unterminated attribute');
          attrs[an] = decodeEntities(src.slice(j + 1, e));
          j = e + 1;
        } else {
          let e = j;
          while (e < n && !/[\s>]/.test(src[e]!)) e++;
          attrs[an] = decodeEntities(src.slice(j, e));
          j = e;
        }
      } else if (an) attrs[an] = '';
      if (!an) j++;
    }
    const selfClose = src[j] === '/';
    i = j + (selfClose ? 2 : 1);
    const node: XNode = { name, attrs, children: [], text: '', parts: [], parent: cur };
    if (++count > maxNodes) throw new XmlError('file has too many elements');
    cur.children.push(node);
    cur.parts.push(node);
    if (!selfClose) cur = node;
  }
  const doc = root.children[0];
  if (!doc) throw new XmlError('no root element');
  for (const c of root.children) c.parent = undefined;
  return doc;
}

/** Name without namespace prefix. */
export const local = (x: XNode | string) => {
  const nm = typeof x === 'string' ? x : x.name;
  const k = nm.indexOf(':');
  return k < 0 ? nm : nm.slice(k + 1);
};

/** First child with this (qualified) name. */
export function child(x: XNode | undefined, name: string): XNode | undefined {
  if (!x) return undefined;
  for (const c of x.children) if (c.name === name) return c;
  return undefined;
}

export function childrenNamed(x: XNode | undefined, name: string): XNode[] {
  return x ? x.children.filter((c) => c.name === name) : [];
}

/** Follows a path of child names: path(sp, 'p:spPr', 'a:xfrm', 'a:off'). */
export function path(x: XNode | undefined, ...names: string[]): XNode | undefined {
  let c = x;
  for (const nm of names) c = child(c, nm);
  return c;
}

/** Depth-first search for the first descendant with this name. */
export function find(x: XNode | undefined, name: string): XNode | undefined {
  if (!x) return undefined;
  for (const c of x.children) {
    if (c.name === name) return c;
    const r = find(c, name);
    if (r) return r;
  }
  return undefined;
}

export function findAll(x: XNode | undefined, name: string, out: XNode[] = []): XNode[] {
  if (!x) return out;
  for (const c of x.children) {
    if (c.name === name) out.push(c);
    findAll(c, name, out);
  }
  return out;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Serialises a node back to XML. `keep` can drop elements/attributes (used by the SVG sanitiser). */
export function serialize(
  x: XNode,
  keep: { el?: (x: XNode) => boolean; attr?: (name: string, value: string, x: XNode) => string | null } = {},
): string {
  if (keep.el && !keep.el(x)) return '';
  let s = '<' + x.name;
  for (const [k, v] of Object.entries(x.attrs)) {
    const val = keep.attr ? keep.attr(k, v, x) : v;
    if (val !== null) s += ` ${k}="${esc(val)}"`;
  }
  if (!x.parts.length) return s + '/>';
  s += '>';
  for (const p of x.parts) s += typeof p === 'string' ? esc(p) : serialize(p, keep);
  return s + `</${x.name}>`;
}
