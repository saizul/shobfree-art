/**
 * Motion QA for animated templates (WP20; rules from WP17 + WP21). Pure: runs in the harness page (`__qa`) and in
 * vitest. Errors: unknown preset / wrong kind / unknown easing or transition, page length outside 0.5–60 s, the
 * 50 % rule (every entrance finished and no exit started before half of the page, transitions in the first half),
 * a poster moment that is not settled. Warnings: page length outside 3–15 s, missing `animated` tag, a
 * Video & animation template that does not move, typewriter on long text, anim on group children (ignored).
 */
import { groupOfCategory, textOf, type Obj, type TemplateFile } from '@art/schema';
import { EASINGS, PRESET_BY_ID, TRANSITIONS, buildTimeline, docHasMotion, posterTime } from '@art/media/anim';
import type { Issue } from '../src/qa-checks.ts';

const TRANSITION_IDS = new Set<string>(TRANSITIONS.map((t) => t.id));
const KINDS = ['enter', 'exit', 'emphasis'] as const;

/** Any page transition or object animation spec (known or not — unknown ids are reported, not skipped). */
const moves = (f: TemplateFile) => f.doc.pages.some((p) => (p.transition && p.transition.type !== 'none') || p.objects.some((o) => !!(o.anim && (o.anim.enter || o.anim.exit || o.anim.emphasis))));

export function motionIssues(f: TemplateFile): Issue[] {
  const out: Issue[] = [];
  const err = (msg: string, obj?: string) => out.push({ level: 'error', check: 'motion', msg, obj });
  const warn = (msg: string, obj?: string) => out.push({ level: 'warn', check: 'motion', msg, obj });
  const inMotionGroup = groupOfCategory(f.category)?.id === 'motion';
  if (!moves(f)) {
    if (inMotionGroup && !['stream', 'virtual-background'].includes(f.category)) warn(`category ${f.category} is in Video & animation but nothing moves`);
    return out;
  }
  if (!f.tags.includes('animated')) warn('animated template without the "animated" tag');
  f.doc.pages.forEach((p, pi) => {
    const where = `page ${pi + 1}`;
    const D = p.durationMs;
    if (D === undefined) err(`${where}: no durationMs (animated pages need an explicit length)`);
    else if (D < 500 || D > 60_000) err(`${where}: durationMs ${D} outside 0.5–60 s`);
    else if (D < 1000 || D > 15_000) warn(`${where}: ${D / 1000} s (aim for 3–15 s per page; short beats such as countdown steps ≥ 1 s)`);
    const half = (D ?? 5000) / 2;
    if (p.transition && p.transition.type !== 'none') {
      if (!TRANSITION_IDS.has(p.transition.type)) err(`${where}: unknown transition "${p.transition.type}"`);
      if (p.transition.ms > half) err(`${where}: transition ${p.transition.ms} ms runs past the middle of the page`);
    }
    const check = (o: Obj, nested: boolean) => {
      const a = o.anim;
      if (!a) return;
      const name = o.name ?? o.id;
      if (nested && (a.enter || a.exit || a.emphasis)) warn(`${where}: "${name}" is inside a group — its animation is ignored (animate the group)`, o.id);
      for (const k of KINDS) {
        const s = a[k];
        if (!s) continue;
        const preset = PRESET_BY_ID[s.type];
        if (!preset) { err(`${where}: "${name}" ${k} preset "${s.type}" is unknown`, o.id); continue; }
        if (!preset.kinds.includes(k)) err(`${where}: "${name}" preset "${s.type}" cannot be used as ${k}`, o.id);
        if (!(s.ms > 0)) err(`${where}: "${name}" ${k} has no duration`, o.id);
        if ('easing' in s && s.easing && !EASINGS[s.easing]) err(`${where}: "${name}" ${k} easing "${s.easing}" is unknown`, o.id);
      }
      if (nested) return;
      if (a.enter && (a.enter.delayMs ?? 0) + a.enter.ms > half) err(`${where}: "${name}" entrance ends at ${(a.enter.delayMs ?? 0) + a.enter.ms} ms, after 50 % (${half} ms)`, o.id);
      if (a.exit && (D ?? 5000) - (a.exit.delayMs ?? 0) - a.exit.ms < half) err(`${where}: "${name}" exit starts before 50 % of the page`, o.id);
      if ((a.enter?.type === 'typewriter' || a.exit?.type === 'typewriter') && o.type === 'text' && textOf(o).length > 40) warn(`${where}: typewriter on a long text (${textOf(o).length} chars) — use it on short lines`, o.id);
    };
    const walkObjs = (objs: Obj[], nested: boolean) => {
      for (const o of objs) {
        check(o, nested);
        if (o.type === 'group') walkObjs(o.children, true);
      }
    };
    walkObjs(p.objects, false);
  });
  if (!out.some((x) => x.level === 'error') && docHasMotion(f.doc)) {
    const tl = buildTimeline(f.doc);
    const t = posterTime(f.doc, tl);
    if (t < tl.total * 0.5 || t >= tl.total) err(`poster moment ${Math.round(t)} ms is not a settled frame in the second half (total ${tl.total} ms)`);
  }
  return out;
}
