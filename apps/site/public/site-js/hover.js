// WP22 hover previews for [data-clip] cards (mouse hover / touch in view). See docs/art/notes/WP22.md
(() => {
  const mq = (q) => matchMedia(q).matches;
  const c = navigator.connection;
  if (mq('(prefers-reduced-motion: reduce)') || (c && (c.saveData || /2g/.test(c.effectiveType)))) return;
  const blobs = new Map();
  let cur = null, timer = 0;

  const get = (u) => {
    let p = blobs.get(u);
    if (!p) {
      blobs.set(u, (p = fetch(u).then((r) => (r.ok ? r.blob() : Promise.reject()))));
      p.catch(() => {});
      if (blobs.size > 40) blobs.delete(blobs.keys().next().value);
    }
    return p;
  };

  const stop = () => {
    clearTimeout(timer);
    if (!cur) return;
    const { a, im } = cur;
    cur = null;
    a.removeAttribute('data-clip-on');
    if (im) { URL.revokeObjectURL(im.src); im.remove(); }
  };

  const play = (a) => {
    if (cur && cur.a === a) return;
    stop();
    const p = a.querySelector('img');
    if (!p) return;
    const me = (cur = { a, im: null });
    get(a.dataset.clip).then((b) => {
      if (cur !== me) return;
      const im = (me.im = new Image());
      im.className = 'clip';
      im.alt = '';
      im.style.cssText = `position:absolute;left:${p.offsetLeft}px;top:${p.offsetTop}px;width:${p.offsetWidth}px;height:${p.offsetHeight}px;max-width:none;max-height:none;pointer-events:none`;
      im.src = URL.createObjectURL(b);
      im.decode().then(() => { if (cur === me) { p.after(im); a.setAttribute('data-clip-on', ''); } }, stop);
    }, () => cur === me && stop());
  };

  const card = (e) => e.target.closest && e.target.closest('[data-clip]');
  if (mq('(hover:hover) and (pointer:fine)')) {
    document.addEventListener('pointerover', (e) => {
      const a = card(e);
      if (!a || a === (cur && cur.a) || e.pointerType !== 'mouse') return;
      clearTimeout(timer);
      timer = setTimeout(() => play(a), 150);
    });
    document.addEventListener('pointerout', (e) => {
      const a = card(e);
      if (!a || a.contains(e.relatedTarget)) return;
      clearTimeout(timer);
      if (cur && cur.a === a) stop();
    });
    return;
  }

  const seen = new Set();
  const io = new IntersectionObserver((list) => {
    for (const e of list) e.intersectionRatio >= 0.75 ? seen.add(e.target) : seen.delete(e.target);
    if (cur && !seen.has(cur.a)) stop();
    clearTimeout(timer);
    timer = setTimeout(() => {
      let best = null, d = 1e9;
      for (const a of seen) {
        const r = a.getBoundingClientRect(), k = Math.abs(r.top + r.height / 2 - innerHeight / 2);
        if (k < d) { d = k; best = a; }
      }
      if (best) { play(best); timer = setTimeout(stop, 6000); }
    }, 500);
  }, { threshold: [0, 0.75] });
  const watch = (n) => n.nodeType === 1 && (n.matches('[data-clip]') ? [n] : n.querySelectorAll('[data-clip]')).forEach((a) => io.observe(a));
  watch(document.body);
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(watch))).observe(document.body, { childList: true, subtree: true });
})();
