// Template search engine (WP15), plain script: defines globalThis.SFSearch. Pure functions, no DOM (unit-tested in
// tools/seo/search.test.ts). Unpacked index (built at build time; v3 shards: apps/site/src/lib/search-index.ts):
//   { c: {catId: name}, o: {topicId: name}, t: [[id, title, catId, w, h, pages, "topic ids", "tags", animated 0|1], ...] }
// Order of matching: exact/prefix words (title > category > topic > tags), substring, synonyms, typo-tolerant fuzzy
// words; then nearest categories/topics; then popular templates. Never returns an empty list for a non-empty index.
(() => {
  /** Synonyms: query word -> words to look for as well. Bangla words map to English terms. */
  const SYN = {
    cv: ['resume', 'cv'], resume: ['cv'], biodata: ['resume', 'biodata'],
    bday: ['birthday'], bd: ['birthday'], birth: ['birthday'], hbd: ['birthday'],
    promo: ['sale', 'offer', 'discount', 'promo'], offer: ['sale', 'discount'], discount: ['sale', 'offer'], deal: ['sale', 'offer'],
    ig: ['instagram'], insta: ['instagram'], fb: ['facebook'], yt: ['youtube'], tweet: ['x'], twitter: ['x'],
    rip: ['memorial', 'condolence', 'tribute'], funeral: ['condolence', 'memorial'], death: ['condolence', 'memorial'],
    xmas: ['christmas'], marriage: ['wedding'], wedding: ['marriage', 'wedding'], shaadi: ['wedding'], biye: ['wedding'],
    card: ['greeting', 'business', 'card'], invite: ['invitation'], invitations: ['invitation'], party: ['celebration', 'party'],
    ppt: ['presentation'], slides: ['presentation'], deck: ['presentation'], slide: ['presentation'],
    thumb: ['thumbnail'], thumbnail: ['youtube'], logo: ['logo', 'brand'], brand: ['logo', 'business'],
    restaurant: ['menu', 'food'], cafe: ['coffee', 'food'], food: ['menu', 'restaurant'], job: ['hiring', 'career'], hiring: ['job'],
    school: ['education'], class: ['education', 'school'], study: ['education'], quote: ['quote', 'motivation'], quotes: ['quote'],
    love: ['valentine', 'love'], valentines: ['valentine'], mom: ['mother'], mum: ['mother'], dad: ['father'],
    ramzan: ['ramadan'], ramadhan: ['ramadan'], iftaar: ['iftar'], eid: ['eid'], puja: ['durga'], boishakh: ['boishakh', 'pohela'],
    // animated templates (WP20): rows with motion carry the word "animated" (from the index flag)
    animated: ['animated'], animation: ['animated'], animations: ['animated'], animate: ['animated'], motion: ['animated'],
    moving: ['animated'], gif: ['animated', 'gif'], gifs: ['animated', 'gif'], video: ['video', 'animated'], videos: ['video', 'animated'],
    reel: ['reel', 'animated'], reels: ['reel', 'animated'], tiktok: ['reel', 'animated'], shorts: ['reel', 'animated'],
    certificate: ['certificate', 'award'], award: ['certificate'], poster: ['poster', 'flyer'], flyer: ['flyer', 'poster'],
    'ঈদ': ['eid'], 'বিয়ে': ['wedding'], 'বিয়ের': ['wedding'], 'জন্মদিন': ['birthday'], 'সিভি': ['resume'], 'পোস্টার': ['poster'],
    'বৈশাখ': ['boishakh'], 'নববর্ষ': ['boishakh', 'new year'], 'রমজান': ['ramadan'], 'ইফতার': ['iftar'], 'শোক': ['condolence'],
    'দাওয়াত': ['invitation'], 'আমন্ত্রণ': ['invitation'], 'অফার': ['sale'], 'ছাড়': ['sale'], 'খাবার': ['food'], 'স্কুল': ['school'],
    'ব্যবসা': ['business'], 'পূজা': ['durga'], 'বিজয়': ['victory'], 'একুশে': ['ekushey'], 'স্বাধীনতা': ['independence'],
    'নোটিশ': ['notice'], 'সার্টিফিকেট': ['certificate'], 'মেনু': ['menu'], 'লোগো': ['logo'], 'কার্ড': ['card'],
  };
  const norm = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');
  const words = (s) => norm(s).split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);

  /** Optimal string alignment distance with an early exit above `max`. */
  function dist(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const prev2 = new Array(b.length + 1), prev = new Array(b.length + 1), cur = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      cur[0] = i;
      let rowMin = i;
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
        cur[j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
      for (let j = 0; j <= b.length; j++) { prev2[j] = prev[j]; prev[j] = cur[j]; }
    }
    return prev[b.length];
  }
  const isSub = (q, w) => { let i = 0; for (const ch of w) if (ch === q[i]) i++; return i === q.length; };
  const allowed = (len) => (len <= 3 ? 0 : len <= 6 ? 1 : 2);

  /** How well query word `q` matches word `w`: 1 exact, .85 prefix, .6 substring, .45/.4 typo, .35 dropped letters, 0 none. */
  function wordMatch(q, w) {
    if (w === q) return 1;
    if (w.startsWith(q)) return 0.85;
    if (q.length >= 3 && w.includes(q)) return 0.6;
    const k = allowed(q.length);
    if (k && w.length >= 3) {
      if (dist(q, w, k) <= k) return 0.45;
      if (w.length > q.length && dist(q, w.slice(0, q.length), k) <= k) return 0.4; // typo in a prefix
    }
    // dropped letters ("biday" -> birthday): same first letter, query is a subsequence of the word
    if (q.length >= 4 && w[0] === q[0] && w.length <= q.length * 2 && isSub(q, w)) return 0.35;
    return 0;
  }

  const prepCache = new WeakMap();
  /** Per-template word lists (cached per index object). */
  function prep(data) {
    let p = prepCache.get(data);
    if (p) return p;
    p = data.t.map((t) => ({
      t,
      f: [
        [5, words(t[1])],
        [4, words(`${data.c[t[2]] || ''} ${t[2]}`)],
        [3, words(`${t[6].split(' ').map((x) => data.o[x] || x).join(' ')} ${t[6]}`)],
        [2, words(t[7])],
      ],
    }));
    prepCache.set(data, p);
    return p;
  }

  function scoreTerm(entry, variants) {
    let best = 0;
    for (const [weight, list] of entry.f) {
      for (const w of list) {
        for (const [q, factor] of variants) {
          const m = wordMatch(q, w);
          if (m) { const s = weight * m * factor; if (s > best) best = s; }
        }
      }
    }
    return best;
  }

  /**
   * Search the index. Returns { kind, items, note } where kind is 'match' | 'partial' | 'near' | 'popular'.
   * items are index rows (arrays), best first. Empty query -> popular.
   */
  function search(data, query) {
    const q = words(query);
    const rows = prep(data);
    if (!q.length) return { kind: 'popular', items: data.t.slice(), note: '' };
    // "animated" as a synonym is an intent (gif, video, reel …): it outranks look-alike words such as "gift"
    const terms = q.map((w) => [[w, 1], ...(SYN[w] || []).flatMap((s) => words(s)).filter((s) => s !== w).map((s) => [s, s === 'animated' ? 3 : 0.9])]);
    const full = [], partial = [];
    rows.forEach((r, i) => {
      let sum = 0, hit = 0;
      for (const v of terms) { const s = scoreTerm(r, v); if (s) { sum += s; hit++; } }
      if (!hit) return;
      (hit === terms.length ? full : partial).push({ r: r.t, s: sum, h: hit, i });
    });
    const order = (a, b) => b.h - a.h || b.s - a.s || a.i - b.i;
    if (full.length) return { kind: 'match', items: [...full.sort(order), ...partial.sort(order)].map((x) => x.r), note: '' };
    if (partial.length) return { kind: 'partial', items: partial.sort(order).map((x) => x.r), note: '' };
    // nearest categories / topics by name distance
    const names = [
      ...Object.entries(data.c).map(([id, n]) => ({ kind: 'c', id, ws: words(`${n} ${id}`) })),
      ...Object.entries(data.o).map(([id, n]) => ({ kind: 'o', id, ws: words(`${n} ${id}`) })),
    ];
    const near = [];
    for (const n of names) {
      let d = Infinity;
      for (const w of q) for (const x of n.ws) d = Math.min(d, dist(w, x.slice(0, Math.max(w.length, 3)), 3));
      if (d <= Math.min(3, Math.max(1, Math.floor(q.join('').length / 2)))) near.push({ n, d });
    }
    near.sort((a, b) => a.d - b.d);
    if (near.length) {
      const pick = near.slice(0, 3).map((x) => x.n);
      const items = data.t.filter((t) => pick.some((n) => (n.kind === 'c' ? t[2] === n.id : t[6].split(' ').includes(n.id))));
      if (items.length) return { kind: 'near', items, note: pick.map((n) => (n.kind === 'c' ? data.c[n.id] : data.o[n.id])).join(', ') };
    }
    return { kind: 'popular', items: data.t.slice(), note: '' };
  }

  /** v3 row -> unpacked row, using the first shard's category/topic/size tables (`tab`). */
  const row3 = (tab, r) => {
    const [w, h] = tab.s[r[3]] || [1, 1];
    const anim = r[6] & 1 ? 1 : 0;
    return [r[0], r[1], typeof r[2] === 'number' ? tab.c[r[2]][0] : r[2], w, h, r[4], String(r[5]).split(' ').filter(Boolean).map((i) => tab.o[Number(i)][0]).join(' '), anim ? 'animated' : '', anim];
  };

  /** Expand a compact index into the shape search() uses: v2 (one file) or v3 (first shard; the rest via withTags). */
  function unpack(raw) {
    if (raw.v === 3) {
      const tab = { c: raw.c, o: raw.o, s: raw.s };
      return { c: Object.fromEntries(raw.c), o: Object.fromEntries(raw.o), t: raw.t.map((r) => row3(tab, r)), tab, n: raw.n };
    }
    if (raw.v !== 2) return raw;
    const c = Object.fromEntries(raw.c), o = Object.fromEntries(raw.o);
    const t = raw.t.map((r) => [r[0], r[1], typeof r[2] === 'number' ? raw.c[r[2]][0] : r[2], r[3], r[4], r[5], String(r[6]).split(' ').filter(Boolean).map((i) => raw.o[Number(i)][0]).join(' '), r[7], 0]);
    return { c, o, t };
  }

  /**
   * New index object with the second shard merged in: the remaining rows appended, tag words set on every row (same
   * order as the build). A shard that does not belong to this first shard keeps `data` unchanged.
   */
  function withTags(data, more) {
    if (!more || more.v !== 3 || !data.tab || more.n !== data.n || data.t.length + more.t.length !== more.n || more.g.length !== more.n) return data;
    const t = [...data.t, ...more.t.map((r) => row3(data.tab, r))].map((r, i) => { const x = r.slice(); x[7] = `${r[8] ? 'animated ' : ''}${more.g[i] || ''}`.trim(); return x; });
    return { c: data.c, o: data.o, t, n: data.n };
  }

  globalThis.SFSearch = { search, unpack, withTags, wordMatch, dist, words, SYN };
})();
