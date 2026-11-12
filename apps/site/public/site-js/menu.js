// Header mega menu helpers. Menus are <details>, so they work by click / Enter without this file.
// This adds: open on hover (mouse only), one menu open at a time, close on Escape and outside click.
(() => {
  const menus = [...document.querySelectorAll('details[data-mm]')];
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const closeAll = (except) => menus.forEach((m) => { if (m !== except) m.open = false; });
  for (const m of menus) {
    m.addEventListener('toggle', () => { if (m.open) closeAll(m); });
    if (m.classList.contains('menu')) continue;
    let t = 0;
    let at = 0;
    m.addEventListener('mouseenter', () => { if (!hover.matches) return; clearTimeout(t); t = setTimeout(() => { m.open = true; at = Date.now(); }, 80); });
    // a click right after hover-opening should not close it again
    m.querySelector('summary')?.addEventListener('click', (e) => { if (m.open && Date.now() - at < 600) e.preventDefault(); });
    m.addEventListener('mouseleave', () => { if (!hover.matches) return; clearTimeout(t); t = setTimeout(() => { m.open = false; }, 160); });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = menus.find((m) => m.open);
    if (open) { open.open = false; open.querySelector('summary')?.focus(); }
  });
  document.addEventListener('click', (e) => { if (!menus.some((m) => m.contains(e.target))) closeAll(null); });
})();
