import { presetById, type SizePreset } from '@art/schema';
import { num, type Lang } from './i18n';

export interface SizeInfo {
  id: string;
  name: string;
  px: string;
  real?: string;
  ratio: string;
  w: number;
  h: number;
}

function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : a;
}

function ratio(p: SizePreset): string {
  const g = gcd(p.w, p.h);
  const a = p.w / g;
  const b = p.h / g;
  if (a <= 32 && b <= 32) return `${a}:${b}`;
  const r = p.w / p.h;
  return r >= 1 ? `${r.toFixed(2)}:1` : `1:${(1 / r).toFixed(2)}`;
}

export function sizeInfo(id: string, lang: Lang): SizeInfo {
  const p = presetById(id);
  if (!p) throw new Error(`Unknown preset ${id}`);
  const unitPx = lang === 'bn' ? 'পিক্সেল' : 'px';
  const real = p.display
    ? lang === 'bn'
      ? `${num('bn', p.display).replace('mm', 'মিমি').replace('in', 'ইঞ্চি')}, ${num('bn', p.dpi)} ডিপিআই`
      : `${p.display} at ${p.dpi} dpi`
    : undefined;
  return {
    id: p.id,
    name: p.name[lang],
    px: `${num(lang, p.w)} × ${num(lang, p.h)} ${unitPx}`,
    real,
    ratio: num(lang, ratio(p)),
    w: p.w,
    h: p.h,
  };
}
