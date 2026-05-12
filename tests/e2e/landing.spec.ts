import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('landing renders name, pitch, CTAs and full nav', async ({ page }) => {
  await page.goto('/');

  const h1 = page.locator('h1');
  await expect(h1).toContainText(/.+/);

  await expect(page.getByRole('link', { name: 'See projects' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Get in touch' })).toBeVisible();

  const nav = page.getByRole('navigation', { name: 'Primary' });
  for (const label of ['Home', 'About', 'Projects', 'Writing', 'Contact']) {
    await expect(nav.getByRole('link', { name: label })).toHaveCount(1);
  }
});

test('landing has no serious or critical a11y violations', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((v) =>
    ['serious', 'critical'].includes(v.impact ?? ''),
  );
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
});

test('skip link is the first focusable element', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const focused = await page.evaluate(() => document.activeElement?.textContent ?? '');
  expect(focused.toLowerCase()).toContain('skip');
});
