import { uid, type Obj, type TextObj } from '@art/schema';
import { addText } from '../lib/actions';
import { cssFont } from '../lib/fonts';
import { t } from '../i18n';
import { Section } from '../components/ui';
import { Icon } from '../components/Icon';
import { doc, engine, exec, isMobile, pageId, panel } from '../state/store';
import { fontsManifest } from '../lib/content';

void fontsManifest();

const COMBOS: { a: [string, string, number, number]; b: [string, string, number, number]; c: string }[] = [
  { a: ['Big Summer Sale', 'bebas-neue', 120, 400], b: ['Everything 30% off this week', 'inter', 36, 500], c: '#111827' },
  { a: ['শুভ জন্মদিন', 'galada', 120, 400], b: ['অনেক অনেক শুভেচ্ছা ও ভালোবাসা', 'hind-siliguri', 40, 500], c: '#9d174d' },
  { a: ['The Weekly Journal', 'playfair-display', 88, 700], b: ['Stories, ideas and notes', 'merriweather', 34, 400], c: '#1f2937' },
  { a: ['স্বাগতম', 'baloo-da-2', 120, 700], b: ['Welcome to our shop', 'poppins', 36, 500], c: '#0f766e' },
  { a: ['Thank you', 'great-vibes', 120, 400], b: ['FOR BEING WITH US', 'montserrat', 30, 700], c: '#78350f' },
  { a: ['নতুন অফার', 'anek-bangla', 110, 700], b: ['সীমিত সময়ের জন্য', 'noto-sans-bengali', 40, 400], c: '#b91c1c' },
];

function addCombo(i: number) {
  const d = doc.value;
  const e = engine.value;
  if (!d || !e) return;
  const cb = COMBOS[i]!;
  const k = Math.min(d.size.w, d.size.h) / 1080;
  const w = Math.round(d.size.w * 0.8);
  const mk = ([text, font, size, weight]: [string, string, number, number], y: number, letterSp = 0): TextObj => ({
    id: uid(), type: 'text', x: Math.round((d.size.w - w) / 2), y: Math.round(y), w, h: Math.round(size * k * 1.2), rot: 0, opacity: 1,
    runs: [{ text }], font, size: Math.round(size * k), weight, align: 'center', lineH: 1.2, letterSp, fill: { t: 'solid', c: cb.c }, autoH: true,
  });
  const a = mk(cb.a, d.size.h / 2 - cb.a[2] * k * 0.9);
  const b = mk(cb.b, d.size.h / 2 + cb.a[2] * k * 0.4, cb.b[1] === 'montserrat' ? 0.2 : 0);
  exec({ type: 'batch', label: 'font combo', cmds: [a, b].map((obj: Obj) => ({ type: 'obj.add' as const, pageId: pageId.value, obj })) });
  e.select([a.id, b.id]);
  if (isMobile.value) panel.value = null;
}

export default function TextPanel() {
  const close = () => { if (isMobile.value) panel.value = null; };
  return (
    <div class="sf-pn sf-pn--scroll">
      <button type="button" class="sf-btn sf-btn--primary has-text sf-wide" onClick={() => { addText('heading'); close(); }} data-testid="add-text">
        <Icon name="plus" size={18} /> {t('sc.text')}
      </button>
      <Section title={t('text.default')}>
        <div class="sf-textstyles">
          <button type="button" class="sf-textstyle sf-textstyle--h" onClick={() => { addText('heading'); close(); }}>{t('text.heading')}</button>
          <button type="button" class="sf-textstyle sf-textstyle--s" onClick={() => { addText('subheading'); close(); }}>{t('text.subheading')}</button>
          <button type="button" class="sf-textstyle sf-textstyle--b" onClick={() => { addText('body'); close(); }}>{t('text.body')}</button>
          <button type="button" class="sf-textstyle sf-textstyle--h" lang="bn" style={{ fontFamily: cssFont('hind-siliguri') }} onClick={() => { addText('bn'); close(); }}>{t('text.bnHeading')}</button>
        </div>
      </Section>
      <Section title={t('text.combos')}>
        <div class="sf-combos">
          {COMBOS.map((c, i) => (
            <button type="button" class="sf-combo" onClick={() => addCombo(i)} aria-label={`${c.a[0]} — ${c.b[0]}`}>
              <span style={{ fontFamily: cssFont(c.a[1]), fontWeight: String(c.a[3]), color: c.c }} class="sf-combo__a">{c.a[0]}</span>
              <span style={{ fontFamily: cssFont(c.b[1]), fontWeight: String(c.b[3]), color: c.c }} class="sf-combo__b">{c.b[0]}</span>
            </button>
          ))}
        </div>
      </Section>
    </div>
  );
}
