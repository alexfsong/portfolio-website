import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('projects index lists at least one project', async ({ page }) => {
  await page.goto('/projects/');
  await expect(page.locator('h1')).toContainText('Projects');
  const cards = page.locator('article.project-card');
  expect(await cards.count()).toBeGreaterThan(0);
});

test('project detail page renders title and external links', async ({ page }) => {
  await page.goto('/projects/');
  const firstTitle = page.locator('article.project-card .project-card__title a').first();
  const title = (await firstTitle.textContent())?.trim() ?? '';
  await firstTitle.click();
  await expect(page.locator('h1')).toContainText(title);

  const liveLink = page.getByRole('link', { name: /Live demo/ });
  if (await liveLink.count()) {
    await expect(liveLink.first()).toHaveAttribute('target', '_blank');
    await expect(liveLink.first()).toHaveAttribute('rel', /noopener/);
  }
});

test('projects pages have no serious or critical a11y violations', async ({ page }) => {
  for (const url of ['/projects/', '/projects/example-portfolio/']) {
    await page.goto(url);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) =>
      ['serious', 'critical'].includes(v.impact ?? ''),
    );
    expect(serious, `${url}: ${JSON.stringify(serious, null, 2)}`).toEqual([]);
  }
});
