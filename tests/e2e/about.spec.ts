import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('about page has bio, skills, and background sections', async ({ page }) => {
  await page.goto('/about/');
  await expect(page.locator('h1', { hasText: 'About' })).toBeVisible();
  await expect(page.locator('#bio-heading')).toBeVisible();
  await expect(page.locator('#skills-heading')).toBeVisible();
  await expect(page.locator('#background-heading')).toBeVisible();
  const skillItems = page.locator('ul.skills li');
  expect(await skillItems.count()).toBeGreaterThan(0);
});

test('about page has no serious or critical a11y violations', async ({ page }) => {
  await page.goto('/about/');
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((v) =>
    ['serious', 'critical'].includes(v.impact ?? ''),
  );
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
});
