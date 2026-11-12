// Self-hosted onnxruntime-web wasm (MIT): Vite emits it as a hashed asset of OUR site, fetched only when the
// background remover runs, then kept in Cache Storage for offline use.
import url from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url';
export default url;
