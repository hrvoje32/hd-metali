import { expect, test } from '@playwright/test';

test('homepage provides navigation and sample search', async ({ page, isMobile }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'hr');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('VE ZA');
  if (isMobile) {
    await page.locator('.home-mobile summary').click();
    await expect(page.getByRole('navigation', { name: 'Mobilna navigacija' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.home-mobile')).not.toHaveAttribute('open', '');
  } else {
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect(page.locator('.home-header')).toHaveClass(/is-scrolled/);
    await page.locator('.home-mobile summary').click();
    await expect(page.getByRole('navigation', { name: 'Mobilna navigacija' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.home-mobile summary')).toBeFocused();
  }
  const search = page.getByLabel('Pretražite ogledne pojmove');
  await search.scrollIntoViewIfNeeded();
  await search.fill('saraf');
  await expect(page.getByRole('link', { name: /Vijci i matice/ })).toBeVisible();
  if (isMobile) {
    await page.getByRole('button', { name: '04 / KONTAKT' }).click();
    await expect(page.getByRole('button', { name: '04 / KONTAKT' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.enquiry-card strong')).toHaveText('04');
    await expect(page.locator('.enquiry-stage:visible h2')).toContainText('Pošaljite');
  }
});

test('homepage fits the viewport with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
