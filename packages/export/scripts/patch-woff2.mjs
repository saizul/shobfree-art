#!/usr/bin/env node
// Builds src/vendor/wawoff2-decompress_binding.js: wawoff2 2.0.1's emscripten binding with its two
// runtime code generators (embind createNamedFunction + craftInvokerFunction, both `new Function`)
// replaced by plain closures, so WOFF2 -> TTF works under a CSP without 'unsafe-eval'.
// Run after upgrading wawoff2:  node packages/export/scripts/patch-woff2.mjs   (test/woff2-csp.test.ts checks it)
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

export const NAMED_OLD =
  'return new Function("body","return function "+name+"() {\\n"+\'    "use strict";\'+"    return body.apply(this, arguments);\\n"+"};\\n")(body)';
export const NAMED_NEW =
  'var f=function(){"use strict";return body.apply(this,arguments)};try{Object.defineProperty(f,"name",{value:name})}catch(e){}return f';
export const INVOKER_NEW = `function craftInvokerFunction(humanName,argTypes,classType,cppInvokerFunc,cppTargetFunc){var argCount=argTypes.length;if(argCount<2){throwBindingError("argTypes array size mismatch! Must at least get return value and 'this' types!")}var isClassMethodFunc=argTypes[1]!==null&&classType!==null;var needsDestructorStack=false;for(var i=1;i<argTypes.length;++i){if(argTypes[i]!==null&&argTypes[i].destructorFunction===undefined){needsDestructorStack=true;break}}var returns=argTypes[0].name!=="void";var expected=argCount-2;return function(){if(arguments.length!==expected){throwBindingError("function "+humanName+" called with "+arguments.length+" arguments, expected "+expected+" args!")}var destructors=needsDestructorStack?[]:null;var thisWired;var wired=[];var call=[cppTargetFunc];if(isClassMethodFunc){thisWired=argTypes[1].toWireType(destructors,this);call.push(thisWired)}for(var i=0;i<expected;++i){wired[i]=argTypes[i+2].toWireType(destructors,arguments[i]);call.push(wired[i])}var rv=cppInvokerFunc.apply(null,call);if(needsDestructorStack){runDestructors(destructors)}else{for(var i=isClassMethodFunc?1:2;i<argTypes.length;++i){var p=i===1?thisWired:wired[i-2];if(argTypes[i].destructorFunction!==null){argTypes[i].destructorFunction(p)}}}if(returns){return argTypes[0].fromWireType(rv)}}}`;

export function patch(src) {
  if (src.split(NAMED_OLD).length !== 2) throw new Error('wawoff2 binding changed: createNamedFunction not found exactly once');
  let out = src.replace(NAMED_OLD, NAMED_NEW);
  const start = out.indexOf('function craftInvokerFunction(');
  const end = out.indexOf('function ensureOverloadTable(');
  if (start < 0 || end < start) throw new Error('wawoff2 binding changed: craftInvokerFunction not found');
  out = out.slice(0, start) + INVOKER_NEW + out.slice(end);
  if (/new Function|new_\(Function/.test(out)) throw new Error('code generation left in the patched binding');
  return '/* wawoff2 2.0.1 decompress_binding.js (MIT), patched by scripts/patch-woff2.mjs: no runtime code generation (CSP without unsafe-eval). */\n' + out;
}

export const upstreamPath = () => createRequire(import.meta.url).resolve('wawoff2/build/decompress_binding.js');
export const vendorPath = fileURLToPath(new URL('../src/vendor/wawoff2-decompress_binding.js', import.meta.url));

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  writeFileSync(vendorPath, patch(readFileSync(upstreamPath(), 'utf8')));
  console.log('wrote', vendorPath);
}
