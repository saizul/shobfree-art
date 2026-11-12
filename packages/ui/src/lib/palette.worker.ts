import { kmeans } from './kmeans';

self.onmessage = (e: MessageEvent<{ id: number; data: Uint8ClampedArray; k: number }>) => {
  const { id, data, k } = e.data;
  (self as unknown as Worker).postMessage({ id, colors: kmeans(data, k) });
};
