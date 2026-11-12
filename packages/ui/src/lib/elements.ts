/** Shape / line catalogue shared by the Elements and Tools panels (our own 48×48 previews). */
import type { Key } from '../i18n';
import { addConnector, addDoubleArrow, addShape } from './actions';

export interface ElItem { id: string; l: Key; svg: string; run: () => void; tags?: string }

export const SHAPES: ElItem[] = [
  { id: 'rect', l: 'shape.rect', svg: '<rect x="4" y="8" width="40" height="32" fill="currentColor"/>', run: () => addShape('rect'), tags: 'square box' },
  { id: 'rounded', l: 'shape.rounded', svg: '<rect x="4" y="8" width="40" height="32" rx="8" fill="currentColor"/>', run: () => addShape('rounded'), tags: 'button card' },
  { id: 'ellipse', l: 'shape.ellipse', svg: '<circle cx="24" cy="24" r="18" fill="currentColor"/>', run: () => addShape('ellipse'), tags: 'oval round dot' },
  { id: 'tri', l: 'shape.tri', svg: '<path d="M24 6l20 36H4z" fill="currentColor"/>', run: () => addShape('tri') },
  { id: 'star', l: 'shape.star', svg: '<path d="M24 4l5.9 12.2 13.4 1.9-9.7 9.4 2.3 13.3L24 34.5l-11.9 6.3 2.3-13.3-9.7-9.4 13.4-1.9z" fill="currentColor"/>', run: () => addShape('star') },
  { id: 'poly', l: 'shape.poly', svg: '<path d="M24 4l17.3 10v20L24 44 6.7 34V14z" fill="currentColor"/>', run: () => addShape('poly'), tags: 'polygon' },
  { id: 'heart', l: 'shape.heart', svg: '<path d="M24 42S6 31 4 21C2.6 13.8 7 8 13.5 8c4.5 0 7.6 2.6 10.5 6 2.9-3.4 6-6 10.5-6C41 8 45.4 13.8 44 21c-2 10-20 21-20 21z" fill="currentColor"/>', run: () => addShape('heart'), tags: 'love' },
  { id: 'speech', l: 'shape.speech', svg: '<path d="M8 6h32a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H20l-9 8v-8H8a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="currentColor"/>', run: () => addShape('speech'), tags: 'bubble chat callout' },
];

const ST = 'stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"';
export const LINES: ElItem[] = [
  { id: 'line', l: 'shape.line', svg: `<path d="M4 24h40" ${ST}/>`, run: () => addShape('line') },
  { id: 'dashed', l: 'shape.dashed', svg: `<path d="M4 24h40" ${ST} stroke-dasharray="6 5"/>`, run: () => addShape('dashed') },
  { id: 'arrow', l: 'shape.arrow', svg: `<path d="M4 24h38M32 14l10 10-10 10" ${ST}/>`, run: () => addShape('arrow') },
  { id: 'double', l: 'shape.double', svg: `<path d="M6 24h36M16 14L6 24l10 10M32 14l10 10-10 10" ${ST}/>`, run: addDoubleArrow },
  { id: 'elbow', l: 'shape.elbow', svg: `<path d="M4 38h20V10h18M34 4l8 6-8 6" ${ST}/>`, run: () => addConnector('elbow'), tags: 'connector' },
  { id: 'curved', l: 'shape.curved', svg: `<path d="M4 40C20 40 22 10 42 10M34 4l8 6-8 6" ${ST}/>`, run: () => addConnector('curved'), tags: 'connector' },
  { id: 'elbow-line', l: 'shape.elbowLine', svg: `<path d="M4 38h20V10h20" ${ST}/>`, run: () => addConnector('elbow', 'none'), tags: 'connector' },
  { id: 'curved-line', l: 'shape.curvedLine', svg: `<path d="M4 40C20 40 22 10 44 10" ${ST}/>`, run: () => addConnector('curved', 'none'), tags: 'connector wave' },
];

