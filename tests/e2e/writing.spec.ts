import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('writing index lists at least one post', async ({ page }) => {
  await page.goto('/writing/');
  await expect(page.locator('h1')).toContainText('Writing');
  const items = page.locator('article.post-item');
  expect(await items.count()).toBeGreaterThan(0);
});

test('post page renders title, date, and prose elements', async ({ page }) => {
  await page.goto('/writing/');
  const firstLink = page.locator('article.post-item a').first();
  await firstLink.click();
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('time')).toBeVisible();
  await expect(page.locator('.prose h2').first()).toBeVisible();
});

test('writing pages have no serious or critical a11y violations', async ({ page }) => {
  for (const url of ['/writing/', '/writing/2026-05-hello-world/']) {
    await page.goto(url);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) =>
      ['serious', 'critical'].includes(v.impact ?? ''),
    );
    expect(serious, `${url}: ${JSON.stringify(serious, null, 2)}`).toEqual([]);
  }
});
