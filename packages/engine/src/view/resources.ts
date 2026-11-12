import type { Asset, DesignDoc, Fill, IconData, Obj, TextObj } from '@art/schema';
import { walk } from '@art/schema';
import { fillColor, layoutCurve, layoutText, spansOf, type CurveLayout, type TextLayout } from '../core';
import { applyImageFilters, hasFilters } from './filters';
import { iconSvgMarkup, parseIcon, type ParsedIcon } from './icon';
import { CanvasMeasurer, defaultFamilyCss, type FamilyCss } from './measure';

export type Drawable = (ImageBitmap | HTMLImageElement | HTMLCanvasElement) & { width: number; height: number };

export interface EngineDeps {
  loadFont: (familyId: string, weight: number, italic: boolean, sampleText: string) => Promise<void>;
  loadIcon: (ref: string) => Promise<IconData>;
  loadAsset: (asset: Asset) => Promise<ImageBitmap | HTMLImageElement>;
  /** CSS font-family for a family id (default: `"<id>", "noto-sans-bengali", "inter", sans-serif`). */
  familyCss?: FamilyCss;
}

const sizeOf = (d: any) => ({ w: d.naturalWidth || d.width, h: d.naturalHeight || d.height });

/** Fonts, icons, images and text layouts used by the renderer. All lookups are sync; ensure*() loads. */
export class Resources {
  readonly measurer: CanvasMeasurer;
  readonly fam: FamilyCss;
  /** Bumped when fonts finish loading so text layouts get recomputed. */
  epoch = 0;
  private fontsDone = new Set<string>();
  private fontsPending = new Map<string, Promise<void>>();
  private fontChars = new Map<string, Set<string>>();
  private icons = new Map<string, ParsedIcon | null>();
  private iconPending = new Map<string, Promise<void>>();
  /** Complex (gradient/mask) colour icons as decoded SVG images, keyed by iconImageKey(). */
  private iconImgs = new Map<string, HTMLImageElement | null>();
  private iconImgPending = new Map<string, Promise<void>>();
  private images = new Map<string, Drawable | null>();
  private imgPending = new Map<string, Promise<void>>();
  private filtered = new Map<string, HTMLCanvasElement>();
  private layouts = new WeakMap<object, { epoch: number; L: TextLayout | CurveLayout }>();
  private onFonts = () => this.fontsChanged();
  listeners = new Set<() => void>();

  constructor(private deps: EngineDeps) {
    this.fam = deps.familyCss ?? defaultFamilyCss;
    this.measurer = new CanvasMeasurer(this.fam);
    (document as any).fonts?.addEventListener?.('loadingdone', this.onFonts);
  }

  destroy() {
    (document as any).fonts?.removeEventListener?.('loadingdone', this.onFonts);
    this.listeners.clear();
  }

  private fontsChanged() {
    this.measurer.clear();
    this.epoch++;
    for (const l of this.listeners) l();
  }

  /* ---------- text ---------- */

  layout(o: TextObj): TextLayout {
    const c = this.layouts.get(o);
    if (c && c.epoch === this.epoch) return c.L as TextLayout;
    const L = layoutText(o, this.measurer);
    this.layouts.set(o, { epoch: this.epoch, L });
    return L;
  }

  curve(o: TextObj): CurveLayout {
    const c = this.layouts.get(o);
    if (c && c.epoch === this.epoch) return c.L as CurveLayout;
    const L = layoutCurve(o, this.measurer);
    this.layouts.set(o, { epoch: this.epoch, L });
    return L;
  }

  /** Height a text object needs (autoH). */
  textHeight(o: TextObj): number {
    return o.curve ? this.curve(o).height : this.layout(o).height;
  }

  /* ---------- sync getters ---------- */

  icon(ref: string): ParsedIcon | undefined {
    return this.icons.get(ref) ?? undefined;
  }

  /** Key of the SVG image of a complex icon: the colour only matters when the body uses currentColor. */
  iconImageKey(ref: string, fill: Fill | undefined): string {
    const ic = this.icons.get(ref);
    return ic && /currentColor/.test(ic.body) ? `${ref}|${fillColor(fill)}` : ref;
  }

  /** Decoded SVG image of a complex icon (undefined until ensure() loaded it). */
  iconImage(ref: string, fill: Fill | undefined): HTMLImageElement | undefined {
    return this.iconImgs.get(this.iconImageKey(ref, fill)) ?? undefined;
  }

  private loadIconImage(ref: string, fill: Fill | undefined): Promise<void> | undefined {
    const ic = this.icons.get(ref);
    if (!ic?.complex) return undefined;
    const key = this.iconImageKey(ref, fill);
    if (this.iconImgs.has(key)) return undefined;
    let p = this.iconImgPending.get(key);
    if (!p) {
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(iconSvgMarkup(ic, fillColor(fill)));
      p = img
        .decode()
        .then(() => void this.iconImgs.set(key, img))
        .catch((e) => {
          console.warn('[engine] icon image failed', ref, e);
          this.iconImgs.set(key, null);
        })
        .finally(() => this.iconImgPending.delete(key));
      this.iconImgPending.set(key, p);
      if (this.iconImgs.size > 300) this.iconImgs.delete(this.iconImgs.keys().next().value!);
    }
    return p;
  }

  image(assetId: string): Drawable | undefined {
    return this.images.get(assetId) ?? undefined;
  }

  filteredImage(assetId: string, f: ImageFiltersArg): Drawable | undefined {
    const src = this.image(assetId);
    if (!src || !hasFilters(f)) return src;
    const key = assetId + '|' + JSON.stringify(f);
    let c = this.filtered.get(key);
    if (!c) {
      try {
        c = applyImageFilters(src, f!);
      } catch (e) {
        console.warn('[engine] filter failed', e);
        return src;
      }
      if (this.filtered.size > 40) this.filtered.delete(this.filtered.keys().next().value!);
      this.filtered.set(key, c);
    }
    return c;
  }

  /* ---------- loading ---------- */

  private fontKey(f: string, w: number, i: boolean) {
    return `${f}|${w}|${i ? 1 : 0}`;
  }

  /** Load everything the given objects need. Resolves true when something new became available. */
  async ensure(doc: DesignDoc, objs: Obj[], bgFills: Fill[] = []): Promise<boolean> {
    const jobs: Promise<unknown>[] = [];
    let changed = false;
    const fontJobs: Promise<void>[] = [];
    const assetIds = new Set<string>();
    const fillAsset = (f: Fill | undefined) => f?.t === 'image' && assetIds.add(f.asset);
    bgFills.forEach(fillAsset);
    for (const o of walk(objs)) {
      if (o.type === 'text') {
        fillAsset(o.fill);
        const sample = o.runs.map((r) => r.text).join('') || 'A';
        const spans = spansOf(o);
        const lm = o.list ? [{ font: o.font, weight: o.weight, italic: !!o.italic }] : [];
        for (const s of [...spans.map((x) => x.st), ...lm]) {
          const base = this.fontKey(s.font, s.weight, !!s.italic);
          // WP19: a face set is keyed by the characters too — text typed later may need other subsets
          // (latin-ext, Bangla fallback …); only characters not requested before trigger a new load.
          let seen = this.fontChars.get(base);
          if (!seen) this.fontChars.set(base, (seen = new Set()));
          let fresh = '';
          for (const ch of sample) if (!seen.has(ch)) fresh += ch;
          if (!fresh && this.fontsDone.has(base)) continue;
          for (const ch of fresh) seen.add(ch);
          const k = fresh ? `${base}|${fresh}` : base;
          let p = this.fontsPending.get(k) ?? this.fontsPending.get(base);
          if (!p) {
            p = this.deps
              .loadFont(s.font, s.weight, !!s.italic, fresh || sample)
              .catch((e) => console.warn('[engine] font failed', s.font, e))
              .then(() => {
                this.fontsDone.add(base);
                this.fontsPending.delete(k);
              });
            this.fontsPending.set(k, p);
          }
          fontJobs.push(p);
        }
      } else if (o.type === 'icon') {
        fillAsset(o.fill);
        const ref0 = o.icon,
          fill = o.fill;
        const imgJob = this.icons.has(ref0) ? this.loadIconImage(ref0, fill) : undefined;
        if (imgJob) {
          changed = true;
          jobs.push(imgJob);
        }
        if (!this.icons.has(o.icon)) {
          let p = this.iconPending.get(o.icon);
          if (!p) {
            const ref = o.icon;
            p = this.deps
              .loadIcon(ref)
              .then((d) => void this.icons.set(ref, parseIcon(d)))
              .catch((e) => {
                console.warn('[engine] icon failed', ref, e);
                this.icons.set(ref, null);
              })
              .finally(() => this.iconPending.delete(ref));
            this.iconPending.set(ref, p);
          }
          changed = true;
          jobs.push(p.then(() => this.loadIconImage(ref0, fill)));
        }
      } else if (o.type === 'image') {
        assetIds.add(o.asset);
      } else if (o.type === 'shape' || o.type === 'path') {
        fillAsset(o.fill);
      }
    }
    for (const id of assetIds) {
      if (this.images.has(id)) continue;
      const asset = doc.assets[id];
      if (!asset) continue;
      let p = this.imgPending.get(id);
      if (!p) {
        p = this.deps
          .loadAsset(asset)
          .then((img) => {
            const s = sizeOf(img);
            this.images.set(id, s.w && s.h ? (img as Drawable) : null);
          })
          .catch((e) => {
            console.warn('[engine] asset failed', id, e);
            this.images.set(id, null);
          })
          .finally(() => this.imgPending.delete(id));
        this.imgPending.set(id, p);
      }
      changed = true;
      jobs.push(p);
    }
    if (fontJobs.length) {
      changed = true;
      jobs.push(
        Promise.all(fontJobs).then(async () => {
          // make sure the faces are really usable by canvas before measuring
          await (document as any).fonts?.ready;
          this.fontsChanged();
        }),
      );
    }
    await Promise.all(jobs);
    return changed;
  }
}

type ImageFiltersArg = import('@art/schema').Filters | undefined;
