// Exposes @art/assets-client on window for Playwright, and renders a small visual demo.
import * as ac from '../../../../packages/assets-client/src/index';

(window as any).ac = ac;

async function demo() {
  const hits = [
    ...(await ac.searchIcons('mosque', { limit: 8 })),
    ...(await ac.searchIcons('মসজিদ', { limit: 4 })),
    ...(await ac.searchIcons('arrow', { limit: 12 })),
    ...(await ac.searchIcons('', { category: 'celebration', limit: 12 })),
  ];
  const box = document.getElementById('icons')!;
  for (const h of hits) {
    const d = await ac.loadIcon(h.ref);
    const el = document.createElement('div');
    el.title = h.ref;
    el.innerHTML = ac.iconSvg(d);
    box.appendChild(el);
  }
  const m = await ac.loadFontsManifest();
  const fonts = document.getElementById('fonts')!;
  const sample = 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০% আমার সোনার বাংলা';
  const picks = ['hind-siliguri', 'noto-serif-bengali', 'galada', 'anek-bangla', 'poppins', 'playfair-display', 'pacifico', 'bebas-neue'];
  for (const id of picks) {
    const fam = m.families.find((f) => f.id === id)!;
    const text = fam.script === 'bn' ? `${fam.name}: ${sample}` : `${fam.name}: The quick brown fox · বাংলা ফলব্যাক`;
    await ac.loadFont(id, 700, false, text);
    const p = document.createElement('p');
    p.style.fontFamily = ac.fontStack(id, fam);
    p.style.fontWeight = '700';
    p.textContent = text;
    fonts.appendChild(p);
  }
  const pv = document.getElementById('pv')!;
  for (const f of m.families.slice(0, 6).concat(m.families.slice(60, 64))) {
    const el = document.createElement('div');
    el.className = 'pv';
    el.style.backgroundImage = `url(${f.preview!.sprite})`;
    el.style.backgroundSize = '300px auto';
    el.style.backgroundPosition = `0 -${f.preview!.y}px`;
    pv.appendChild(el);
  }
  document.body.dataset.ready = '1';
}
demo().catch((e) => {
  document.body.dataset.error = String(e);
  console.error(e);
});
