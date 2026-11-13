// Play preview for animated templates (WP20). Loaded by /site-js/tpl.js on the first "Play preview" click only.
// Creates an iframe player (/templates/play/?src=<template json>) laid exactly over the poster image; the player
// loads the engine + animation renderer itself and posts 'ready' (poster fades out, loop plays) or 'error'
// (iframe removed, poster stays). Static templates and page loads never pay for any of this.
(() => {
  const place = (tpv, f) => {
    const img = tpv.querySelector('.tpv__img:not([hidden])') || tpv.querySelector('.tpv__img');
    const v = f.parentNode.getBoundingClientRect(), r = img.getBoundingClientRect();
    Object.assign(f.style, { left: `${r.left - v.left}px`, top: `${r.top - v.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  };
  function stop(tpv) {
    if (!tpv) return;
    tpv.querySelectorAll('.tpv__player').forEach((f) => f.remove());
    tpv.classList.remove('is-playing', 'is-loading');
  }
  function play(tpv, src) {
    stop(tpv);
    const f = document.createElement('iframe');
    f.className = 'tpv__player';
    f.title = 'Animation preview';
    f.setAttribute('scrolling', 'no');
    tpv.querySelector('.tpv__view').append(f);
    place(tpv, f);
    f.src = `/templates/play/?src=${encodeURIComponent(src)}`;
    tpv.classList.add('is-loading');
  }
  /** Click on a [data-play] or [data-stop] button inside a [data-tpv] block. */
  function click(b) {
    const tpv = b.closest('[data-tpv]');
    if (b.dataset.play) play(tpv, b.dataset.play);
    else { stop(tpv); tpv.querySelector('[data-play]')?.focus({ preventScroll: true }); }
  }
  addEventListener('message', (e) => {
    if (e.origin !== location.origin || !e.data || !e.data.sfPlay) return;
    const f = [...document.querySelectorAll('.tpv__player')].find((x) => x.contentWindow === e.source);
    if (!f) return;
    const tpv = f.closest('[data-tpv]');
    tpv.classList.remove('is-loading');
    if (e.data.sfPlay === 'ready') { f.classList.add('is-on'); tpv.classList.add('is-playing'); tpv.querySelector('[data-stop]')?.focus({ preventScroll: true }); }
    else stop(tpv);
  });
  addEventListener('resize', () => document.querySelectorAll('.tpv__player').forEach((f) => place(f.closest('[data-tpv]'), f)));
  globalThis.SFPlay = { click, stop, play };
})();
