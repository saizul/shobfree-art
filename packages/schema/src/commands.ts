import type { Asset, DesignDoc, Fill, Obj, Page } from './doc';

/**
 * Every mutation of a document goes through a Command so undo/redo, autosave and
 * collaboration-free history work the same everywhere. The engine applies commands
 * to the DesignDoc (source of truth) and then syncs its view.
 *
 * Commands are plain JSON (serialisable). A "patch" is a partial object; for nested
 * values (fill, stroke, filters, runs) the whole nested value is replaced.
 */
export type Command =
  | { type: 'obj.add'; pageId: string; obj: Obj; index?: number }
  | { type: 'obj.update'; pageId: string; id: string; patch: Partial<Obj> }
  | { type: 'obj.updateMany'; pageId: string; patches: { id: string; patch: Partial<Obj> }[] }
  | { type: 'obj.remove'; pageId: string; ids: string[] }
  | { type: 'obj.reorder'; pageId: string; id: string; to: 'front' | 'back' | 'forward' | 'backward' | number }
  | { type: 'obj.group'; pageId: string; ids: string[]; groupId: string }
  | { type: 'obj.ungroup'; pageId: string; id: string }
  | { type: 'obj.align'; pageId: string; ids: string[]; to: 'left' | 'hcenter' | 'right' | 'top' | 'vcenter' | 'bottom'; relativeTo: 'selection' | 'page' }
  | { type: 'obj.distribute'; pageId: string; ids: string[]; axis: 'h' | 'v' }
  | { type: 'page.add'; page: Page; index?: number }
  | { type: 'page.duplicate'; pageId: string; newId: string }
  | { type: 'page.remove'; pageId: string }
  | { type: 'page.reorder'; pageId: string; to: number }
  | { type: 'page.update'; pageId: string; patch: Partial<Omit<Page, 'objects' | 'id'>> }
  | { type: 'page.bg'; pageId: string; bg: Fill }
  | { type: 'doc.resize'; w: number; h: number; unit?: DesignDoc['size']['unit']; dpi?: number; presetId?: string; scaleContent: boolean }
  | { type: 'doc.rename'; name: string }
  | { type: 'asset.add'; asset: Asset } // v1.1: no-op if id exists
  | { type: 'asset.remove'; id: string } // v1.1: only if unreferenced, else no-op
  | { type: 'doc.replace'; doc: DesignDoc } // e.g. apply template; one undo step
  | { type: 'batch'; label?: string; cmds: Command[] }; // applied and undone as ONE step

export type CommandType = Command['type'];
