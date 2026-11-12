/**
 * @art/engine/core — DOM-free document logic. Safe to import from Node (export, template QA, tests).
 */
export { applyCommand, applyAll, patchObj, reId, type ApplyResult } from './apply';
export { History, coalesceKey, type HistoryOptions } from './history';
export { alignPatches, distributePatches, type AlignTo, type MovePatch } from './align';
export * as alignMath from './align';
export { aabb, union, corners, rotatePt, centerOf, boxMapper, normDeg, r3, type Rect, type Box } from './geom';
export { scaleProps, transformObj, scaleObjAbout } from './scale';
export { CommandError, locate, findObj, getPage } from './tree';
export { shapeGeometry, rectPath, ellipsePath, polyPath, radialPoints, lineWidthOf, type ShapeGeometry } from './shapes';
export { FRAMES, maskPath, PATTERNS, PATTERN_DEFAULTS, linearPoints, radialGeom, fillColor, type PatternDef } from './paint';
export { qrMatrix, qrPath, QR_MARGIN, type QrMatrix } from './qr';
export { cropStart, cropDrag, cropHit, cropPatch, localToPage, pageToLocal, pageVecToLocal, type CropState, type CropHandle } from './crop';
export {
  graphemes,
  graphemeBoundaries,
  snapToGrapheme,
  plainText,
  spliceRuns,
  normalizeRuns,
  transformText,
} from './text/runs';
export {
  layoutText,
  layoutCurve,
  autoHeight,
  caretRect,
  caretX,
  selectionRects,
  offsetAt,
  lineIndexOf,
  baseStyle,
  spansOf,
  type TStyle,
  type Measurer,
  type TextLayout,
  type LLine,
  type LSeg,
  type CurveLayout,
  type CurveGlyph,
  type TextLike,
} from './text/layout';
export { parsePath, serializePath, mapPath, scalePathD, samplePath, distToPath, pathBounds, simplify, smoothPathD, type PSeg } from './pathd';
