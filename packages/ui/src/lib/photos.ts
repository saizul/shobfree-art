/**
 * The CC0 / public-domain photo set shipped with the templates (served from /templates/assets/<id>.webp,
 * small preview <id>-s.webp). Loaded lazily (the list is only needed by the Elements → Photos section).
 * Photos are URL assets, so they also travel in share links.
 */
import type { Asset } from '@art/schema';

export interface Photo { id: string; themes: string[]; title: string; w: number; h: number }

let p: Promise<Photo[]> | null = null;
export function loadPhotos(): Promise<Photo[]> {
  p ??= import('../../../../data/photos-credits.json').then((m) =>
    ((m.default ?? m) as { photos: Photo[] }).photos.map((x) => ({ id: x.id, themes: x.themes, title: x.title, w: x.w, h: x.h })),
  );
  return p;
}

export const photoThumb = (ph: Photo) => `/templates/assets/${ph.id}-s.webp`;
export const photoAsset = (ph: Photo): Asset => ({ id: `photo-${ph.id}`, mime: 'image/webp', w: ph.w, h: ph.h, url: `/templates/assets/${ph.id}.webp`, name: ph.title });

export function searchPhotos(list: Photo[], q: string): Photo[] {
  const ql = q.trim().toLowerCase();
  if (!ql) return list;
  return list.filter((x) => x.title.toLowerCase().includes(ql) || x.themes.some((t) => t.includes(ql)));
}
