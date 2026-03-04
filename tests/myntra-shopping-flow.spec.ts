import { test, expect } from '@playwright/test';

test.describe('Myntra Shopping Flow - Octave T-Shirts', () => {

  test('Search and add product to bag', async ({ page }) => {

    await page.goto('https://www.myntra.com', {
      waitUntil: 'domcontentloaded'
    });

    // Close popup if exists
    const popupClose = page.locator('[aria-label="close"]').first();
    if (await popupClose.isVisible().catch(() => false)) {
      await popupClose.click();
    }

    // Search
    await page.locator('input[placeholder*="Search"]').fill('Octave Tshirts');
    await page.keyboard.press('Enter');

    // Wait for results
    await page.waitForLoadState('networkidle');

    // Click first product
    await page.locator('.product-base').first().click();

    await page.waitForLoadState('domcontentloaded');

    // Select first available size
    const size = page.locator('.size-buttons-size-button:not(.disabled)').first();
    await size.click();

    // Add to bag
    await page.locator('button:has-text("ADD TO BAG")').click();

    // Go to bag
    await page.locator('a[href*="bag"]').click();

    // Validate product exists
    await expect(page.locator('.itemContainer')).toBeVisible();
  });
});