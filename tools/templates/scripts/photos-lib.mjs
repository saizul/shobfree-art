/**
 * Shared helpers for the CC0 photo scripts (WP10-A).
 * Sources: Wikimedia Commons (CC0 / public domain, verified per file from the API's extmetadata) and
 * Openverse (license cc0 / pdm, verified per image from the API response).
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const HERE = dirname(fileURLToPath(import.meta.url));
export const TOOL = join(HERE, '..');
export const ART = join(TOOL, '..', '..');
export const CREDITS = join(ART, 'data', 'photos-credits.json');
export const ASSETS = join(ART, 'apps', 'site', 'public', 'templates', 'assets');
export const CACHE = join(TOOL, '.cache', 'photos');

export const UA = { 'User-Agent': 'ShobFreeArt/1.0 (https://art.shobfree.com; free template gallery build script)' };
const COMMONS = 'https://commons.wikimedia.org/w/api.php';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const strip = (html) =>
  String(html ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export async function getJson(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(45000) });
      if (r.ok) return await r.json();
      if (r.status === 429 || r.status >= 500) { await sleep(2000 * (i + 1)); continue; }
      throw new Error(`${r.status} ${url}`);
    } catch (e) {
      if (i === tries - 1) throw e;
      await sleep(2000 * (i + 1));
    }
  }
  throw new Error(`gave up after ${tries} tries: ${url}`);
}

export async function getBuffer(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(90000) });
      if (r.ok) return Buffer.from(await r.arrayBuffer());
      if (r.status === 429 || r.status >= 500) { await sleep(3000 * (i + 1)); continue; }
      throw new Error(`${r.status} ${url}`);
    } catch (e) {
      if (i === tries - 1) throw e;
      await sleep(3000 * (i + 1));
    }
  }
  throw new Error(`gave up after ${tries} tries: ${url}`);
}

const IIPROPS = 'url|size|mime|extmetadata';
const EXT = 'License|LicenseShortName|LicenseUrl|Artist|Credit|ObjectName|ImageDescription|Restrictions|UsageTerms|Categories';

/** Licence verdict for a Commons file from its extmetadata. Only CC0 and plain public domain pass. */
export function commonsLicence(ext) {
  const lic = String(ext?.License?.value ?? '').toLowerCase();
  const short = String(ext?.LicenseShortName?.value ?? '');
  const restr = strip(ext?.Restrictions?.value ?? '');
  if (restr) return { ok: false, why: `restrictions: ${restr}` };
  if (lic === 'cc0') return { ok: true, license: 'CC0-1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };
  if (lic === 'pd' && /^public domain$/i.test(short)) return { ok: true, license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/Help:Public_domain' };
  return { ok: false, why: `licence ${lic || '?'} / ${short || '?'}` };
}

/** Normalise one Commons page (from prop=imageinfo) into a candidate record. */
export function commonsRecord(p) {
  const ii = p.imageinfo?.[0];
  if (!ii) return null;
  const ext = ii.extmetadata ?? {};
  return {
    provider: 'wikimedia-commons',
    key: p.title,
    pageid: p.pageid,
    title: strip(ext.ObjectName?.value) || p.title.replace(/^File:/, '').replace(/\.\w+$/, ''),
    creator: strip(ext.Artist?.value) || 'Unknown',
    credit: strip(ext.Credit?.value),
    description: strip(ext.ImageDescription?.value).slice(0, 300),
    categories: String(ext.Categories?.value ?? ''),
    licence: commonsLicence(ext),
    source: ii.descriptionurl,
    w: ii.width,
    h: ii.height,
    mime: ii.mime,
    thumb: ii.thumburl,
  };
}

/** Commons full-text search restricted to files; returns candidate records (thumb at `thumbW` px wide). */
export async function commonsSearch(q, { limit = 40, thumbW = 320, offset = 0 } = {}) {
  const u = new URL(COMMONS);
  const params = {
    action: 'query', format: 'json', generator: 'search', gsrnamespace: '6', gsrlimit: String(limit), gsroffset: String(offset),
    gsrsearch: q, prop: 'imageinfo', iiprop: IIPROPS, iiextmetadatafilter: EXT, iiurlwidth: String(thumbW),
  };
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  const d = await getJson(u);
  const pages = Object.values(d?.query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  return pages.map(commonsRecord).filter(Boolean);
}

/** Fresh metadata + a resized download URL for one Commons file title. */
export async function commonsFile(title, thumbW = 1600) {
  const u = new URL(COMMONS);
  const params = { action: 'query', format: 'json', titles: title, prop: 'imageinfo', iiprop: IIPROPS, iiextmetadatafilter: EXT, iiurlwidth: String(thumbW) };
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  const d = await getJson(u);
  const p = Object.values(d?.query?.pages ?? {})[0];
  return p ? commonsRecord(p) : null;
}

/** Openverse search (anonymous). license must be cc0 or pdm per result. */
export async function openverseSearch(q, { pageSize = 20 } = {}) {
  const u = new URL('https://api.openverse.org/v1/images/');
  u.searchParams.set('q', q);
  u.searchParams.set('license', 'cc0,pdm');
  u.searchParams.set('page_size', String(pageSize));
  u.searchParams.set('mature', 'false');
  const d = await getJson(u, 2);
  return (d?.results ?? []).map((r) => ({
    provider: 'openverse',
    key: r.id,
    title: r.title || 'Untitled',
    creator: r.creator || 'Unknown',
    description: '',
    categories: (r.tags ?? []).map((t) => t.name).join('|'),
    licence: ['cc0', 'pdm'].includes(r.license)
      ? { ok: true, license: r.license === 'cc0' ? 'CC0-1.0' : 'Public Domain Mark 1.0', licenseUrl: r.license_url }
      : { ok: false, why: `licence ${r.license}` },
    source: r.foreign_landing_url,
    w: r.width ?? 0,
    h: r.height ?? 0,
    mime: r.filetype ? `image/${r.filetype}` : 'image/jpeg',
    thumb: r.thumbnail,
    url: r.url,
  }));
}

export async function openverseImage(id) {
  const r = await getJson(`https://api.openverse.org/v1/images/${id}/`, 3);
  return r;
}
