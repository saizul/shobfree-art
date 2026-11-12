declare module 'wawoff2/decompress.js' {
  const decompress: (b: Uint8Array) => Promise<Uint8Array>;
  export default decompress;
}
declare module '*?url' {
  const url: string;
  export default url;
}
