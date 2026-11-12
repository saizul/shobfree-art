/**
 * @art/engine — the only package that imports fabric.
 * - `createEngine(opts)` implements the frozen `Engine` interface from @art/schema (plus extras, see ArtEngine).
 * - `./core` exports are DOM-free (commands, history, align maths, text layout, shapes, QR).
 */
export * from './core';
export { createEngine, type ArtEngine, type EngineOptions, type GuideSettings } from './view/engine';
export type { EngineDeps } from './view/resources';
/** Image filter pipeline used by the canvas (also at `@art/engine/filters`): exporters pass it as `filterImage`. */
export { FILTER_PRESETS, applyImageFilters, hasFilters } from './view/filters';
export type { GuideLine, SpacingHint } from './view/snap';
export { defaultFamilyCss, type FamilyCss } from './view/measure';

// compile-time check: createEngine satisfies the frozen factory type from @art/schema
import type { CreateEngine } from '@art/schema';
import { createEngine as _ce } from './view/engine';
const _check: CreateEngine = _ce;
void _check;
