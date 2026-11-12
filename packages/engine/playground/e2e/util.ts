import type { Page } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';

export const SHOTS = fileURLToPath(new URL('../../../../../docs/art/shots/WP1/', import.meta.url));
mkdirSync(SHOTS, { recursive: true });
export const SHOTS11 = fileURLToPath(new URL('../../../../../docs/art/shots/WP11/', import.meta.url));
mkdirSync(SHOTS11, { recursive: true });

export async function open(page: Page, doc: string) {
  await page.goto(`/?doc=${doc}`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 20_000 });
  await page.waitForTimeout(150);
}

/** Screen position (page coords) of a doc point. */
export async function screenOf(page: Page, x: number, y: number) {
  return page.evaluate(
    ([x, y]) => {
      const e = (window as any).engine;
      const p = e.toScreen({ x, y });
      const r = document.getElementById('stage')!.getBoundingClientRect();
      return { x: r.left + p.x, y: r.top + p.y };
    },
    [x, y] as const,
  );
}

export const obj = (page: Page, id: string) => page.evaluate((id) => (window as any).engine.getObject(id), id);
