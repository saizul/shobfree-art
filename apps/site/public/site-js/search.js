// Template search results page (/templates/search/?q=&p=) — WP15. Needs /site-js/search-core.js (SFSearch).
// Lazily loads the compact index /site-data/templates.json, filters in the browser, 30 results per page,
// cards are preview links (tpl.js opens the modal). Never shows an empty page. Also keeps active filter chips visible.
(() => {
  for (const a of document.querySelectorAll('.chips a[aria-current="page"]')) {
    const ul = a.closest('ul');
    if (ul) ul.scrollLeft = a.offsetLeft - ul.offsetLeft - 24;
  }
  const root = document.querySelector('[data-search-page]');
  if (!root || !globalThis.SFSearch) return;
  const PER = 30;
  const input = document.querySelector('#search-q');
  const out = root.querySelector('[data-search-out]');
  const head = document.querySelector('[data-search-head]');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let data = null;
  let last = '';

  function card(t) {
    const [id, title, cat, w, h, pages, , , anim] = t;
    const ar = w / h;
    const iw = ar >= 1 ? 400 : Math.round(400 * ar);
    const ih = ar >= 1 ? Math.round(400 / ar) : 400;
    const shape = ar >= 1.7 ? 'wide' : ar <= 0.62 ? 'tall' : 'std';
    return `<a class="tcard tcard--${shape}" href="/templates/t/${esc(id)}/" data-tpl="${esc(id)}" data-result="${esc(id)}"${anim ? ` data-clip="/templates/clips/${esc(id)}.webp"` : ''}><span class="tcard__mat"><img src="/templates/thumbs/${esc(id)}.webp" alt="" width="${iw}" height="${ih}" loading="lazy" decoding="async">${pages > 1 ? `<span class="tcard__pg" aria-hidden="true">${pages}</span>` : ''}<span class="tcard__go" aria-hidden="true">Preview</span>${anim ? '<span class="tcard__anim"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>Animated</span>' : ''}</span><span class="tcard__t">${esc(title)}</span><span class="tcard__s">${esc(data.c[cat] || cat)}${pages > 1 ? ` · ${pages} pages` : ''}</span></a>`;
  }
  const url = (q, p) => `/templates/search/?q=${encodeURIComponent(q)}${p > 1 ? `&p=${p}` : ''}`;
  function pager(q, p, pages) {
    if (pages < 2) return '';
    const btn = (n, label, rel) => `<a class="pager__step" href="${url(q, n)}" data-p="${n}"${rel ? ` rel="${rel}"` : ''}>${label}</a>`;
    const off = (label) => `<span class="pager__step is-off" aria-disabled="true">${label}</span>`;
    return `<nav class="pager" aria-label="Result pages">${p > 1 ? btn(p - 1, 'Previous', 'prev') : off('Previous')}<span class="pager__of" style="display:block">Page ${p} of ${pages}</span>${p < pages ? btn(p + 1, 'Next', 'next') : off('Next')}</nav>`;
  }

  function render(push) {
    const u = new URL(location.href);
    const q = (u.searchParams.get('q') || '').trim();
    last = `${q}|${u.searchParams.get('p') || ''}`;
    const r = globalThis.SFSearch.search(data, q);
    const pages = Math.max(1, Math.ceil(r.items.length / PER));
    const p = Math.min(pages, Math.max(1, Number(u.searchParams.get('p')) || 1));
    const n = r.items.length;
    let line;
    if (!q) line = "Popular templates — type a word above to search them all.";
    else if (r.kind === "match") line = `Templates for “${esc(q)}”`;
    else if (r.kind === "partial") line = `No design matches every word of “${esc(q)}” — here are the closest ones.`;
    else if (r.kind === 'near') line = `No exact match for “${esc(q)}” — showing ${esc(r.note)} templates instead.`;
    else line = `No exact match for “${esc(q)}” — here are designs you might like.`;
    head.innerHTML = q ? `Results for “${esc(q)}”` : 'Search templates';
    document.title = q ? `“${q}” templates — search | ShobFree Art` : 'Search templates | ShobFree Art';
    out.innerHTML = `<p class="gallery__count" role="status" data-search-kind="${r.kind}">${line}</p><div class="tgrid">${r.items.slice((p - 1) * PER, p * PER).map(card).join('')}</div>${pager(q, p, pages)}`;
    if (push) scrollTo({ top: 0 });
  }

  input.value = new URL(location.href).searchParams.get('q') || '';
  // Two shards (WP20): the first rows with titles/formats/themes (results at once), then the rest + tag words (results refine).
  const tagsP = fetch('/site-data/templates-more.json').then((r) => (r.ok ? r.json() : null)).catch(() => null);
  fetch('/site-data/templates.json').then((r) => r.json()).then((d) => {
    data = globalThis.SFSearch.unpack(d);
    render(false);
    tagsP.then((tags) => {
      const merged = globalThis.SFSearch.withTags(data, tags);
      if (merged === data) return;
      data = merged;
      root.dataset.tags = '1';
      render(false);
    });
  });
  let timer = 0;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!data) return;
      history.replaceState(history.state, '', url(input.value.trim(), 1));
      render(false);
    }, 120);
  });
  input.form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!data) return;
    history.pushState(null, '', url(input.value.trim(), 1));
    render(true);
  });
  out.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[data-p]');
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    history.pushState(null, '', a.getAttribute('href'));
    render(true);
  });
  addEventListener('popstate', () => {
    const u = new URL(location.href);
    if (!data || `${(u.searchParams.get('q') || '').trim()}|${u.searchParams.get('p') || ''}` === last) return;
    input.value = new URL(location.href).searchParams.get('q') || '';
    render(false);
  });
})();
