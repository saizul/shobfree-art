// Template preview modal (WP15). Cards are plain links to /templates/t/<id>/ (works without JS).
// With JS: click -> modal with the same content fetched from that static page, URL gets ?t=<id> (shareable,
// Back closes it). Also drives the pages strip (arrows / thumbnails / arrow keys) on the static page.
(() => {
  const PARAM = 't';
  let dlg = null;
  let body = null;
  let current = null;
  let opener = null;
  let seq = 0;

  const urlWith = (id) => {
    const u = new URL(location.href);
    if (id) u.searchParams.set(PARAM, id);
    else u.searchParams.delete(PARAM);
    return u.pathname + u.search + u.hash;
  };

  function ensure() {
    if (dlg) return;
    dlg = document.createElement('dialog');
    dlg.className = 'tpm';
    dlg.setAttribute('aria-label', 'Template preview');
    dlg.innerHTML = '<div class="tpm__box"><button class="tpm__x" type="button" aria-label="Close preview"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="tpm__body"></div></div>';
    document.body.append(dlg);
    body = dlg.querySelector('.tpm__body');
    dlg.querySelector('.tpm__x').addEventListener('click', () => requestClose());
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); requestClose(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) requestClose(); });
  }

  async function open(id, push) {
    ensure();
    const my = ++seq;
    current = id;
    if (push) history.pushState({ tpl: id, d: ((history.state && history.state.d) || 0) + 1 }, '', urlWith(id));
    body.innerHTML = '<div class="tpm__load" role="status"><span></span>Loading preview…</div>';
    if (!dlg.open) dlg.showModal();
    dlg.querySelector('.tpm__box').scrollTop = 0;
    try {
      const res = await fetch(`/templates/t/${encodeURIComponent(id)}/`);
      if (!res.ok) throw new Error(String(res.status));
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      const tpv = doc.querySelector('[data-tpv]');
      if (!tpv) throw new Error('no preview');
      if (my !== seq) return;
      const h1 = tpv.querySelector('h1');
      if (h1) h1.outerHTML = `<h2 class="tpv__h" id="tpv-h">${h1.innerHTML}</h2>`;
      tpv.querySelectorAll('img').forEach((im) => { im.removeAttribute('loading'); });
      body.replaceChildren(document.importNode(tpv, true));
      dlg.setAttribute('aria-labelledby', 'tpv-h');
      body.querySelector('[data-edit-btn]')?.focus({ preventScroll: true });
    } catch {
      if (my === seq) location.href = `/templates/t/${encodeURIComponent(id)}/`;
    }
  }

  function close() {
    if (!dlg?.open) return;
    dlg.close();
    current = null;
    seq++;
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    opener = null;
  }

  function requestClose() {
    const d = (history.state && history.state.d) || 0;
    if (d > 0) { closing = true; history.go(-d); }
    else { history.replaceState(null, '', urlWith(null)); close(); }
  }

  let closing = false;
  addEventListener('popstate', () => {
    if (closing) {
      closing = false;
      if (new URL(location.href).searchParams.has(PARAM)) history.replaceState(null, '', urlWith(null));
      close();
      return;
    }
    const id = new URL(location.href).searchParams.get(PARAM);
    if (id) { if (id !== current) open(id, false); }
    else close();
  });

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[data-tpl]');
    if (!a) return;
    e.preventDefault();
    if (!dlg?.open) opener = a;
    open(a.dataset.tpl, true);
  });

  // ---- pages strip (modal and static page) ----
  function show(tpv, i) {
    const imgs = [...tpv.querySelectorAll('.tpv__img')];
    if (imgs.length < 2) return;
    globalThis.SFPlay?.stop(tpv);
    const n = (i + imgs.length) % imgs.length;
    imgs.forEach((im, k) => { im.hidden = k !== n; });
    tpv.querySelectorAll('.tpv__thumb').forEach((b, k) => {
      if (k === n) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      else b.removeAttribute('aria-current');
    });
    tpv.dataset.page = String(n);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-tpv] [data-go], [data-tpv] [data-step]');
    if (!b) return;
    const tpv = b.closest('[data-tpv]');
    const cur = Number(tpv.dataset.page || 0);
    show(tpv, b.dataset.go !== undefined ? Number(b.dataset.go) : cur + Number(b.dataset.step));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    const tpv = (dlg?.open ? dlg : document).querySelector('[data-tpv]');
    if (!tpv || tpv.querySelectorAll('.tpv__img').length < 2) return;
    e.preventDefault();
    show(tpv, Number(tpv.dataset.page || 0) + (e.key === 'ArrowRight' ? 1 : -1));
  });

  // ---- Play preview (WP20): /site-js/play.js is fetched on the first Play click only (see that file) ----
  let playJs = null;
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-tpv] [data-play], [data-tpv] [data-stop]');
    if (!b) return;
    playJs ??= new Promise((ok, bad) => { const s = document.createElement('script'); s.src = '/site-js/play.js'; s.onload = ok; s.onerror = bad; document.head.append(s); });
    playJs.then(() => globalThis.SFPlay.click(b), () => { playJs = null; });
  });

  // ---- deep link: ?t=<id> opens the modal on load (closing it stays on this page) ----
  const first = new URL(location.href).searchParams.get(PARAM);
  if (first && !document.querySelector('[data-tpv]')) {
    history.replaceState({ tpl: first, d: 0 }, '', location.href);
    open(first, false);
  }
})();
