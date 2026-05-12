import { test, expect } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('landing primary content renders without JS', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('h1')).toBeVisible();
  await expect(page.getByRole('link', { name: 'See projects' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Get in touch' })).toBeVisible();

  const nav = page.getByRole('navigation', { name: 'Primary' });
  for (const label of ['Home', 'About', 'Projects', 'Writing', 'Contact']) {
    const link = nav.getByRole('link', { name: label });
    await expect(link).toHaveAttribute('href', /.+/);
  }
});

test('contact page primary content renders without JS', async ({ page }) => {
  await page.goto('/contact/');
  await expect(page.locator('h1', { hasText: 'Contact' })).toBeVisible();
  await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
});
