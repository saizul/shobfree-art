/**
 * W6-D resumes (A4) and matching cover letters. Each resume layout has a plan row: tier, style name + words,
 * tone/type combos and the professions it is used for. Cover letters re-use the people of the matching resume
 * layout (same name, contacts, look) so a resume and letter can be used as a set.
 */
import type { Entry } from '../catalog.ts';
import type { Copy, Job } from '../copy.ts';
import { PROFS, NAMES, TOWNS, type Prof } from './w6d-data.ts';
import { entry, F_CV, F_CL, type Tier } from './w6d-tags.ts';

interface Row { layout: string; tier: Tier; style: string; words: string[]; combos: string[]; profs: string[]; anim?: number[]; cl?: { layout: string; n: number; anim?: number[] } }
const R = (layout: string, tier: Tier, style: string, words: string, combos: string, profs: string, more: Partial<Row> = {}): Row =>
  ({ layout, tier, style, words: words.split(','), combos: combos.split(' '), profs: profs.split(' '), ...more });

export const CV_PLAN: Row[] = [
  // premium
  R('d6CvAtelier', 'premium', 'Atelier Arch', 'arch frame,photo resume,serif,two column,editorial', 'navy/cormorant sage/prata clay/bodoni plum/spectral espresso/dmserif forest/playfair', 'ux brand arch interior photo fashion', { cl: { layout: 'd6ClAtelier', n: 5 } }),
  R('d6CvFolio', 'premium', 'Folio Frame', 'framed,border,photo resume,sidebar,classic', 'navy/libre bordeaux/prata forest/cormorant slate/spectral plum/bodoni', 'law consult hotel doctor journo', { cl: { layout: 'd6ClFolio', n: 5, anim: [2] } }),
  R('d6CvMonolith', 'premium', 'Monolith Monogram', 'monogram,initials,centered,minimal luxury,serif', 'graphite/bodoni navy/playfair sage/cormorant clay/dmserif slate/prata', 'exec fin copy events realtor', { cl: { layout: 'd6ClMonolith', n: 5 } }),
  R('d6CvSalon', 'premium', 'Salon Portrait', 'photo resume,round photo,cards,soft,friendly', 'blush/yeseva sage/urbanist teal/dmserif lilac/outfit clay/prata', 'nurse teacher physio vet fit', { anim: [0] }),
  R('d6CvSignature', 'premium', 'Signature Script', 'script name,double border,ornament,elegant,classic', 'navy/cormorant blush/prata forest/spectral espresso/dmserif bordeaux/eb', 'hr ngo pharm chef mkt'),
  R('d6CvLedger', 'premium', 'Ledger Editorial', 'editorial,margin labels,roman numerals,magazine,typographic', 'graphite/spectral navy/libre redline/bodoni espresso/eb slate/playfair sage/vollkorn', 'journo prof law acct consult copy', { cl: { layout: 'd6ClLedger', n: 5 } }),
  R('d6CvEmboss', 'premium', 'Emboss Ribbon', 'ribbon,bookmark tab,card,monogram,layered', 'slate/sora teal/urbanist plum/outfit navy/grotesk forest/vollkorn', 'pm sales cs proj grad'),
  R('d6CvArchway', 'premium', 'Archway Sidebar', 'arch,sidebar,photo resume,two column,elegant', 'clay/prata sage/dmserif navy/cormorant plum/yeseva espresso/bodoni', 'arch photo hotel social brand'),
  R('d6CvDeco', 'premium', 'Deco Sunburst', 'art deco,sunburst,gatsby,plaque,vintage luxury', 'navy/josefin forest/josefin bordeaux/cormorant noir/josefin midnight/prata espresso/josefin', 'events exec realtor chef fashion interior', { anim: [3], cl: { layout: 'd6ClDeco', n: 5 } }),
  // professional
  R('d6CvExecutive', 'professional', 'Executive Results', 'executive,key results,metrics,leadership,two column', 'navy/sora slate/grotesk graphite/urbanist teal/redhat bordeaux/libre forest/sora', 'exec sales fin logistics proj cs', { cl: { layout: 'd6ClExecutive', n: 5 } }),
  R('d6CvAts', 'professional', 'Clean ATS', 'ats friendly,single column,simple,applicant tracking,traditional', 'graphite/libre navy/spectral slate/grotesk cobalt/sora graphite/eb teal/vollkorn', 'swe acct civil mech electric nurse', { cl: { layout: 'd6ClAts', n: 5 } }),
  R('d6CvTimeline', 'professional', 'Timeline Track', 'timeline,career path,dates,split header,structured', 'cobalt/urbanist teal/sora plum/grotesk slate/outfit harbor/redhat', 'pm mkt data hr consult', { cl: { layout: 'd6ClTimeline', n: 5 } }),
  R('d6CvMatrix', 'professional', 'Skill Matrix', 'skill matrix,table,technical,engineering,grid', 'slate/mono teal/mono graphite/mono cobalt/grotesk forest/mono', 'devops cyber swe mech civil'),
  R('d6CvRail', 'professional', 'Icon Rail', 'icons,side rail,healthcare,clear sections,structured', 'teal/sora cobalt/urbanist sage/grotesk plum/outfit slate/libre', 'doctor pharm physio vet teacher', { cl: { layout: 'd6ClRail', n: 5, anim: [1] } }),
  R('d6CvCompact', 'professional', 'Compact Two-Column', 'compact,two column,banded headings,efficient,tidy', 'harbor/outfit tangerine/urbanist cobalt/redhat sage/sora graphite/grotesk', 'logistics ngo grad cs electric'),
  R('d6CvConsult', 'professional', 'Impact Cards', 'impact,results cards,achievements,numbers,consulting', 'navy/grotesk bordeaux/sora harbor/urbanist slate/redhat forest/outfit', 'sales mkt social realtor ngo'),
  R('d6CvAcademic', 'professional', 'Academic', 'academic cv,publications,research,scholarly,faculty', 'graphite/eb navy/libre forest/spectral bordeaux/eb slate/vollkorn', 'prof data doctor pharm teacher'),
  // modern
  R('d6CvSwiss', 'modern', 'Swiss Grid', 'swiss,international style,grid,bold sans,red', 'redline/grotesk redline/archivo cobalt/redhat graphite/archivo tangerine/grotesk', 'brand ux arch copy journo', { anim: [0], cl: { layout: 'd6ClSwiss', n: 5 } }),
  R('d6CvBrutal', 'modern', 'Neo-Brutalist', 'neo brutalism,brutalist,outlined boxes,hard shadow,bold', 'lime/archivo tangerine/redhat lilac/outfit blush/archivo cobalt/urbanist', 'social mkt grad events fit', { anim: [0], cl: { layout: 'd6ClBrutal', n: 5, anim: [0] } }),
  R('d6CvGlass', 'modern', 'Glass Gradient', 'glassmorphism,gradient mesh,frosted glass,colorful,tech', 'lilac/sora teal/outfit cobalt/urbanist plum/redhat tangerine/sora', 'pm ux data cs photo', { anim: [0], cl: { layout: 'd6ClGlass', n: 5 } }),
  R('d6CvVertical', 'modern', 'Vertical Type', 'vertical name,big type,poster style,creative,bold', 'graphite/barlowc clay/abril lime/barlowc lilac/abril redline/barlowc', 'fashion fit chef social interior'),
  R('d6CvTerminal', 'modern', 'Terminal', 'developer,code editor,dark mode,programmer,monospace', 'midnight/mono noir/mono emerald/mono graphite/mono oxblood/mono', 'swe devops cyber data ux'),
  R('d6CvVisual', 'modern', 'Infographic', 'infographic,visual resume,charts,skill rings,timeline bars', 'harbor/outfit cobalt/sora tangerine/urbanist teal/redhat lilac/grotesk', 'mkt sales hr proj logistics', { anim: [0] }),
];

const PROPER = new Set(['Go', 'Python', 'Excel', 'Figma', 'Kubernetes', 'Terraform', 'AWS', 'PostgreSQL', 'TypeScript', 'SQL', 'IFRS', 'CAD', 'FEA', 'Pilates', 'CI/CD', 'Linux', 'Power', 'dbt', 'SEO', 'SIEM', 'FF&E', 'EV', 'M&A', 'CRM', 'KPIs', 'P&L']);
const lc = (s: string) => { const w = s.split(' ')[0]!; return PROPER.has(w) || /^[A-Z]{2}/.test(w) ? s : s[0]!.toLowerCase() + s.slice(1); };
const IRREG = new Set(['Led', 'Built', 'Cut', 'Ran', 'Grew', 'Won', 'Wrote', 'Took', 'Sold', 'Shot', 'Taught', 'Broke', 'Brought', 'Made', 'Set', 'Kept', 'Held', 'Drove', 'Care', 'Teach', 'Lead', 'Run', 'Shipped']);
const verb = (b: string) => { const w = b.split(' ')[0]!; return /ed$/.test(w) || IRREG.has(w) || (/s$/.test(w) && !/ss$/.test(w) && w !== 'Rotations'); };
const base = (b: string) => { const [w, ...r] = b.split(' '); let v = w!; if (!/ed$/.test(v) && !IRREG.has(v)) v = /(ch|sh|x)es$/.test(v) ? v.slice(0, -2) : /s$/.test(v) && !/ss$/.test(v) ? v.slice(0, -1) : v; return lc([v, ...r].join(' ')); };
const job = (s: string): Job => { const [role, org, when, text] = s.split('|'); return { role: role!, org: org!, when: when!, ...(text ? { text } : {}) }; };
export const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z]+/g, '');
export const prof = (id: string) => { const p = PROFS.find((x) => x.id === id); if (!p) throw new Error(`no prof ${id}`); return p; };

export function cvCopy(p: Prof, name: string, i: number): Copy {
  const f = slug(name.split(' ')[0]!), l = slug(name.split(' ').slice(-1)[0]!);
  const web = i % 3 === 0 ? `${f}${l}.example` : i % 3 === 1 ? `${f}-${l}.example` : undefined;
  return {
    name, role: p.role, sub: p.sum,
    phone: `+1 555 01${String((i * 7) % 100).padStart(2, '0')}`, email: `${f}.${l}@mail.example`, ...(web ? { web } : {}), place: TOWNS[i % TOWNS.length]!,
    jobs: p.jobs.map(job), edu: p.edu.map(job), skills: p.skills.split(';'), langs: p.langs.split(';'),
    labels: { certs: p.certs, awards: p.awards, interests: p.interests, tools: p.tools, stats: p.stats, ...(p.pubs ? { pubs: p.pubs } : {}), ...(p.projects ? { projects: p.projects } : {}) },
  };
}

/* ---------------- cover letters ---------------- */
const ORGS = ['Brightwater Group|14 Harbour Street|Port Ellery, PE 20114', 'Lumen & Vale|220 Market Road|Riverton, RV 10221', 'Northfield Partners|8 Station Square|Northgate, NG 40118', 'Cedarline Co.|91 Mill Lane|Millbrook, MB 31107', 'Aster Health Trust|5 Garden Row|Lakeview, LV 52010', 'Kestrel Works|300 Quay Road|Bayport, BP 61203', 'Willow & Stone|17 Orchard Way|Halden, HD 70118', 'Silverline Studio|42 Canal Walk|Westmere, WM 80412'];
const MGRS = ['Laura Finch|Head of Talent', 'Daniel Osei|Hiring Manager', 'Dr. Helen Moss|Director', 'Marta Kowal|People Lead', 'James Whitlock|Head of Department', 'Priya Sen|Recruitment Partner', 'Tom Adeyemi|Team Lead', 'Claire Dunmore|Managing Partner'];
const ENDS = [
  (o: string) => `Thank you for considering my application. I would welcome the chance to talk about how I could help ${o} in the year ahead.`,
  (o: string) => `I would love to bring this energy to ${o}. Thank you for your time, and I look forward to hearing from you.`,
  (o: string) => `My resume gives more detail, and I am happy to share examples of my work. I hope we can speak soon about the role at ${o}.`,
  (o: string) => `I can start within four weeks and am available for an interview whenever suits you. Thank you for considering me for ${o}.`,
  (o: string) => `It would be a pleasure to grow with ${o}. Thank you for reading, and I hope to meet you soon.`,
];
const CLOSES = ['Kind regards,', 'Sincerely,', 'With thanks,', 'Best regards,', 'Warm regards,'];
const DATES = ['12 March 2027', 'April 4, 2027', '18 May 2027', 'June 9, 2027', '2 September 2027', 'October 14, 2027'];
export function clCopy(p: Prof, name: string, i: number): Copy {
  const k = cvCopy(p, name, i);
  const [org, street, city] = ORGS[i % ORGS.length]!.split('|');
  const [mgr, mt] = MGRS[(i * 3) % MGRS.length]!.split('|');
  const j0 = k.jobs![0]!, j1 = k.jobs![1]!;
  const b0 = (j0.text ?? '').split(';').filter(verb), b1 = (j1.text ?? '').split(';').filter(verb);
  const sk = k.skills!;
  const mid = `In my current role as ${j0.role} at ${j0.org}, I ${base(b0[0] ?? 'work across the whole team')}${b0[1] ? ` and ${base(b0[1])}` : ''}.${b1[0] ? ` Before that, at ${j1.org}, I ${base(b1[0])}.` : ''}`;
  const third = `What draws me to ${org} is ${p.why} I would bring ${lc(sk[0]!)}, ${lc(sk[1]!)} and a habit of ${p.habit}.`;
  const last = mgr!.replace(/^(Dr\.\s)?(\w+)\s(.+)$/, (_m, dr, f2, l2) => (dr ? `Dr. ${l2}` : `${f2} ${l2}`));
  return {
    ...k, date: DATES[i % DATES.length],
    body: [`I am writing to apply for the ${p.role} role at ${org}. ${p.hook}`, mid, third, ENDS[i % ENDS.length]!(org!)].join('\n'),
    labels: { ...k.labels, to: `${mgr}|${mt}|${org}|${street}|${city}`, dear: `Dear ${last},`, close: CLOSES[i % CLOSES.length]!, re: `${p.role} application` },
  };
}

/* ---------------- build ---------------- */
const CV: Entry[] = [], CL: Entry[] = [];
let ni = 0;
CV_PLAN.forEach((row, ri) => {
  const ids = new Set<string>();
  row.profs.forEach((pid, j) => {
    const p = prof(pid);
    const name = NAMES[ni % NAMES.length]!;
    const [tone, type] = row.combos[j % row.combos.length]!.split('/') as [string, string];
    const anim = row.anim?.includes(j);
    const short = row.layout.replace('d6Cv', '').toLowerCase();
    const id = `cv6d-${short}-${pid}`;
    if (ids.has(id)) throw new Error(`dup ${id}`);
    ids.add(id);
    const title = row.layout === 'd6CvAcademic' ? `${p.role} Academic CV` : `${row.style} ${p.role} Resume`;
    CV.push(entry('resume', 'resume', F_CV, id, row.layout, title, p.topics, { tier: row.tier, style: row.words, words: p.words, tone, type, anim }, cvCopy(p, name, ni)));
    if (row.cl && j < row.cl.n) {
      const cl = row.cl;
      const cid = `cl6d-${short}-${pid}`;
      const us = (ri + j) % 3 === 0;
      CL.push(entry('cover-letter', us ? 'letter' : 'a4', [...F_CL, us ? 'us letter' : 'a4'], cid, cl.layout, `${row.style} Cover Letter for ${/^[AEIOU]/.test(p.role) ? 'an' : 'a'} ${p.role}`, p.topics,
        { tier: row.tier, style: [...row.words.filter((w) => !/resume|cv/.test(w)), 'matching resume', 'resume set'], words: p.words, tone, type, anim: cl.anim?.includes(j) }, clCopy(p, name, ni)));
    }
    ni++;
  });
});
export const W6D_CV = CV;
export const W6D_CL = CL;
