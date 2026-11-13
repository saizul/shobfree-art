declare module '*?url' {
  const url: string;
  export default url;
}
declare module 'pdfjs-dist/build/pdf.min.mjs' {
  export const GlobalWorkerOptions: { workerSrc: string; workerPort: Worker | null };
  export function getDocument(o: unknown): any;
  export const OPS: Record<string, number>;
}
declare module 'pdfjs-dist/build/pdf.worker.min.mjs';
