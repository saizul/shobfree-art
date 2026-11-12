// Arrow buttons for the home page template rows (mouse users). Scrolling itself is plain CSS and works without JS.
for (const row of document.querySelectorAll('.trow')) {
  const list = row.querySelector('.trow__list');
  const btns = row.querySelectorAll('.trow__btn');
  if (!list) continue;
  const sync = () => {
    const max = list.scrollWidth - list.clientWidth - 2;
    btns.forEach((b) => {
      b.hidden = max <= 0;
      b.disabled = b.dataset.dir === '-1' ? list.scrollLeft <= 2 : list.scrollLeft >= max;
    });
  };
  btns.forEach((b) => b.addEventListener('click', () => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollBy({ left: Number(b.dataset.dir) * list.clientWidth * 0.8, behavior: smooth ? 'smooth' : 'auto' });
  }));
  list.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync);
  sync();
}
