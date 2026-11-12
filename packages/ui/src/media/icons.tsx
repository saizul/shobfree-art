/** Media icons (our own, 24-unit stroke icons). */
const P: Record<string, string> = {
  animate: 'M4 17c3-1 4-4 5-7s3-6 6-6M14 20c2-.5 3.5-2 4.5-4M3 12h3M5 7h3M17 9.5a2.5 2.5 0 1 0 0-.01',
  play: 'M8 5.5v13l11-6.5z',
  pause: 'M8 5v14M16 5v14',
  video: 'M3.5 6.5h12v11h-12zM15.5 10.5l5-3v9l-5-3',
  magic: 'M5 19 15 9M13 7l4 4M17 3v3M15.5 4.5h3M20 9v2M19 10h2M8 4v2M7 5h2',
  eraser: 'M8 20h12M5.5 14.5l7.5-7.5 5 5-6 6H9z M10.5 9.5l5 5',
  brush: 'M14 4l6 6-8 8H6v-6zM4 20h4',
  undo: 'M9 8H5V4M5.5 8.5A8 8 0 1 1 6 17',
  redo: 'M15 8h4V4M18.5 8.5A8 8 0 1 0 18 17',
  close: 'M6 6l12 12M18 6 6 18',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  download: 'M12 4v11M7 10.5l5 5 5-5M5 20h14',
  restore: 'M12 4v4M12 16v4M4 12h4M16 12h4M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
};
export function MIcon({ name, size = 18 }: { name: keyof typeof P | string; size?: number }) {
  const fill = name === 'play';
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" stroke-width={fill ? 0 : 1.8} stroke-linecap="round" stroke-linejoin="round">
      <path d={P[name] ?? ''} />
    </svg>
  );
}

/** Range fill (the editor's range track paints up to --p). */
export const pv = (v: number, min: number, max: number) => ({ '--p': `${max > min ? ((v - min) / (max - min)) * 100 : 0}%` }) as Record<string, string>;
