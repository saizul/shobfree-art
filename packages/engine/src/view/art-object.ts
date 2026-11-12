import type { Fill, Obj } from '@art/schema';
import { Control, FabricObject, controlsUtils } from 'fabric';
import { drawObj, drawPageBg, effectsPad, textBoxH, type DrawEnv } from './draw';

/* ---------------- flat control styling ---------------- */

export function styleControls(accent: string) {
  const d = FabricObject.ownDefaults as any;
  Object.assign(d, {
    transparentCorners: false,
    cornerColor: '#ffffff',
    cornerStrokeColor: accent,
    borderColor: accent,
    cornerStyle: 'circle',
    cornerSize: 11,
    touchCornerSize: 28,
    borderScaleFactor: 1.5,
    padding: 0,
    borderOpacityWhenMoving: 0.6,
  });
}

let controlSets: Record<string, Record<string, Control>> | undefined;

function makeControlSets() {
  const base = controlsUtils.createObjectDefaultControls();
  const { ml: _ml, mr: _mr, mt: _mt, mb: _mb, ...corners } = base;
  const side = (x: number, y: number, h: any) =>
    new Control({ x, y, actionHandler: h, cursorStyleHandler: controlsUtils.scaleSkewCursorStyleHandler, actionName: 'resizing' });
  const widthCtl = { ml: side(-0.5, 0, controlsUtils.changeWidth), mr: side(0.5, 0, controlsUtils.changeWidth) };
  const heightCtl = { mt: side(0, -0.5, controlsUtils.changeHeight), mb: side(0, 0.5, controlsUtils.changeHeight) };
  // pill-shaped side handles like modern design tools
  for (const c of [...Object.values(widthCtl), ...Object.values(heightCtl)]) {
    const vertical = c.x !== 0;
    c.sizeX = vertical ? 7 : 20;
    c.sizeY = vertical ? 20 : 7;
    c.touchSizeX = 28;
    c.touchSizeY = 28;
    c.render = function (ctx, left, top, _style, obj) {
      ctx.save();
      ctx.translate(left, top);
      ctx.rotate(((obj.getTotalAngle?.() ?? obj.angle) * Math.PI) / 180);
      const w = this.sizeX!,
        h = this.sizeY!;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(w, h) / 2);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = (obj as any).cornerStrokeColor;
      ctx.lineWidth = 1.25;
      ctx.shadowColor = 'rgba(0,0,0,0.15)';
      ctx.shadowBlur = 3;
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.stroke();
      ctx.restore();
    };
  }
  return {
    text: { ...corners, ...widthCtl },
    shape: { ...corners, ...widthCtl, ...heightCtl },
    line: { mtr: base.mtr!, ...widthCtl },
    corners: { ...corners },
    none: {},
  };
}

function controlsFor(o: Obj) {
  controlSets ??= makeControlSets();
  if (o.locked) return controlSets.none!;
  switch (o.type) {
    case 'text':
      return controlSets.text!;
    case 'shape':
      return o.shape === 'line' || o.shape === 'arrow' ? controlSets.line! : controlSets.shape!;
    default:
      return controlSets.corners!;
  }
}

/* ---------------- the view object ---------------- */

/** A disposable Fabric view of one top-level document object. Drawing is done by draw.ts. */
export class ArtObject extends FabricObject {
  declare art: Obj;
  env: DrawEnv;

  constructor(art: Obj, env: DrawEnv) {
    super({
      originX: 'center',
      originY: 'center',
      strokeWidth: 0,
      stroke: null,
      fill: null,
      objectCaching: true,
      lockScalingFlip: true,
      snapAngle: 45,
      snapThreshold: 4,
      minScaleLimit: 0.01,
    } as any);
    this.env = env;
    this.setArt(art);
  }

  /** Box height shown (autoH text follows its layout). */
  boxH(o: Obj = this.art) {
    return o.type === 'text' ? textBoxH(o, this.env) : o.h;
  }

  setArt(art: Obj) {
    this.art = art;
    const h = this.boxH(art);
    const locked = !!art.locked;
    const blend = art.blend && art.blend !== 'normal' ? art.blend : 'source-over';
    this.set({
      left: art.x + art.w / 2,
      top: art.y + h / 2,
      width: Math.max(0.01, art.w),
      height: Math.max(0.01, h),
      angle: art.rot,
      scaleX: 1,
      scaleY: 1,
      skewX: 0,
      skewY: 0,
      flipX: !!art.flipX,
      flipY: !!art.flipY,
      opacity: art.opacity,
      globalCompositeOperation: blend as GlobalCompositeOperation,
      visible: !art.hidden,
      evented: !art.hidden,
      selectable: !art.hidden,
      lockMovementX: locked,
      lockMovementY: locked,
      lockRotation: locked,
      lockScalingX: locked,
      lockScalingY: locked,
      hasControls: !locked,
      hoverCursor: locked ? 'default' : 'move',
    });
    this.controls = controlsFor(art);
    this.dirty = true;
    this.setCoords();
  }

  /** The object with the live (being-resized) box size applied. */
  liveObj(): Obj {
    const a = this.art;
    const w = this.width,
      h = this.height;
    if (Math.abs(w - a.w) < 1e-6 && (a.type === 'text' || Math.abs(h - a.h) < 1e-6)) return a;
    return a.type === 'text' ? { ...a, w } : ({ ...a, w, h } as Obj);
  }

  /** Re-measure the height of autoH text during a live width change. */
  refreshTextHeight() {
    if (this.art.type !== 'text') return;
    const o = this.liveObj();
    const h = this.boxH(o);
    if (Math.abs(h - this.height) > 0.01) {
      const anchor = this.getPointByOrigin('center', 'top');
      this.set({ height: Math.max(0.01, h) });
      this.setPositionByOrigin(anchor, 'center', 'top');
    }
    this.dirty = true;
  }

  override _render(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(-this.width / 2, -this.height / 2);
    drawObj(ctx, this.liveObj(), this.env);
    ctx.restore();
  }

  override _getCacheCanvasDimensions() {
    const d = super._getCacheCanvasDimensions();
    const pad = effectsPad(this.liveObj(), this.env);
    const px = pad * d.zoomX * 2,
      py = pad * d.zoomY * 2;
    return { ...d, width: Math.ceil(d.width + px), height: Math.ceil(d.height + py), x: d.x + px, y: d.y + py };
  }
}

/** Page background, drawn as the canvas backgroundImage (page space, under the viewport transform). */
export class PageBg extends FabricObject {
  fillDef: Fill = { t: 'solid', c: '#ffffff' };
  env: DrawEnv;
  constructor(env: DrawEnv) {
    super({ originX: 'left', originY: 'top', left: 0, top: 0, strokeWidth: 0, objectCaching: false, selectable: false, evented: false } as any);
    this.env = env;
  }
  setPage(bg: Fill, w: number, h: number) {
    this.fillDef = bg;
    this.set({ width: w, height: h });
    this.setCoords();
  }
  override _render(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(-this.width / 2, -this.height / 2);
    // white base so transparent page fills read as white on screen (export keeps them transparent)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, this.width, this.height);
    drawPageBg(ctx, this.fillDef, this.width, this.height, this.env);
    ctx.restore();
  }
}
