import { SCHEMA_VERSION, type DesignDoc } from './doc';

/** Upgrade any stored/imported doc to the current schema version. Throws on unknown future versions. */
export function migrate(d: any): DesignDoc {
  if (!d || typeof d !== 'object') throw new Error('Not a design document');
  if (d.v === SCHEMA_VERSION) return d as DesignDoc;
  if (typeof d.v === 'number' && d.v > SCHEMA_VERSION) throw new Error(`Document is from a newer version (${d.v})`);
  throw new Error(`Unsupported document version ${d.v}`);
}
