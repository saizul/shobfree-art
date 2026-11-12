declare module 'wawoff2' {
  const wawoff: {
    compress(src: Uint8Array): Promise<Uint8Array>;
    decompress(src: Uint8Array): Promise<Uint8Array>;
  };
  export default wawoff;
}
