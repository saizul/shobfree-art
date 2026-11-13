import { SCHEMA_VERSION, type DesignDoc, type Fill, type Obj } from './doc';

/** Lightweight structural validation (no deps). Returns a list of problems; empty = valid. */
export function validateDoc(d: unknown): string[] {
  const errs: string[] = [];
  const doc = d as DesignDoc;
  if (!doc || typeof doc !== 'object') return ['doc is not an object'];
  if (doc.v !== SCHEMA_VERSION) errs.push(`v must be ${SCHEMA_VERSION}`);
  if (typeof doc.id !== 'string' || !doc.id) errs.push('id missing');
  if (!doc.size || !(doc.size.w > 0) || !(doc.size.h > 0)) errs.push('size.w/h must be > 0');
  if (!Array.isArray(doc.pages) || doc.pages.length === 0) errs.push('pages must be a non-empty array');
  if (!doc.assets || typeof doc.assets !== 'object') errs.push('assets must be an object');
  const ids = new Set<string>();
  doc.pages?.forEach((p, pi) => {
    if (!p.id) errs.push(`pages[${pi}].id missing`);
    checkFill(p.bg, `pages[${pi}].bg`, errs, doc);
    const visit = (objs: Obj[], path: string) =>
      objs.forEach((o, i) => {
        const at = `${path}[${i}]`;
        if (!o.id) errs.push(`${at}.id missing`);
        else if (ids.has(o.id)) errs.push(`${at}.id duplicate ${o.id}`);
        else ids.add(o.id);
        for (const k of ['x', 'y', 'w', 'h', 'rot', 'opacity'] as const)
          if (typeof o[k] !== 'number' || !Number.isFinite(o[k])) errs.push(`${at}.${k} must be a finite number`);
        if (o.w < 0 || o.h < 0) errs.push(`${at} negative size`);
        switch (o.type) {
          case 'text':
            if (!Array.isArray(o.runs) || o.runs.length === 0) errs.push(`${at}.runs empty`);
            if (!o.font) errs.push(`${at}.font missing`);
            if (!(o.size > 0)) errs.push(`${at}.size must be > 0`);
            checkFill(o.fill, `${at}.fill`, errs, doc);
            break;
          case 'shape':
          case 'icon':
          case 'path':
            checkFill(o.fill, `${at}.fill`, errs, doc);
            if (o.type === 'icon' && !/^[a-z0-9-]+:[a-z0-9-]+$/.test(o.icon)) errs.push(`${at}.icon must be "set:name"`);
            break;
          case 'image':
            if (!hasAsset(doc, o.asset)) errs.push(`${at}.asset ${o.asset} not in doc.assets`);
            break;
          case 'group':
            visit(o.children, `${at}.children`);
            break;
          case 'qr':
            if (typeof o.text !== 'string') errs.push(`${at}.text missing`);
            break;
          default:
            errs.push(`${at}.type unknown`);
        }
      });
    visit(p.objects ?? [], `pages[${pi}].objects`);
  });
  return errs;
}

function checkFill(f: Fill | undefined, at: string, errs: string[], doc: DesignDoc) {
  if (!f || typeof f !== 'object') return void errs.push(`${at} missing`);
  switch (f.t) {
    case 'solid':
      if (typeof f.c !== 'string') errs.push(`${at}.c missing`);
      break;
    case 'linear':
    case 'radial':
      if (!Array.isArray(f.stops) || f.stops.length < 2) errs.push(`${at}.stops needs >= 2`);
      break;
    case 'image':
      if (!hasAsset(doc, f.asset)) errs.push(`${at}.asset not in doc.assets`);
      break;
    case 'pattern':
    case 'none':
      break;
    default:
      errs.push(`${at}.t unknown`);
  }
}

/** Own-property lookup: keys like "__proto__" or "toString" must not count as assets. */
function hasAsset(doc: { assets?: Record<string, unknown> }, key: unknown): boolean {
  return typeof key === 'string' && !!doc.assets && Object.prototype.hasOwnProperty.call(doc.assets, key) && !!doc.assets[key];
}
