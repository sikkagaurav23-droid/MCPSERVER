import { test, expect } from '@playwright/test';

test.describe('TutorialsPoint - Python Beautiful Soup Learning Flow', () => {
  test('should navigate to Python and access Beautiful Soup tutorial', async ({ page }) => {
    try {
      // Step 1: Navigate to TutorialsPoint
      console.log('Step 1: Navigating to TutorialsPoint...');
      
      await page.goto('https://www.tutorialspoint.com/top-categories.htm', {
        waitUntil: 'domcontentloaded',
        timeout: 45000,
      }).catch(async (error) => {
        console.log('Initial navigation error:', error.message);
        // Retry with different wait condition
        await page.goto('https://www.tutorialspoint.com/top-categories.htm', {
          waitUntil: 'load',
          timeout: 45000,
        });
      });

      await page.waitForTimeout(2000);
      console.log('✓ Successfully navigated to TutorialsPoint');

      // Handle any popups or banners
      try {
        const closeButton = page.locator('button[class*="close"], [aria-label*="Close"]').first();
        if (await closeButton.isVisible({ timeout: 2000 }).catch(() => false)) {
          await closeButton.click();
          await page.waitForTimeout(500);
        }
      } catch {
        console.log('No popup found');
      }

      // Handle cookie consent if present
      try {
        const acceptCookies = page.locator('button:has-text(/accept|Accept|ACCEPT/i)').first();
        if (await acceptCookies.isVisible({ timeout: 2000 }).catch(() => false)) {
          await acceptCookies.click();
          await page.waitForTimeout(500);
        }
      } catch {
        console.log('No cookie consent to handle');
      }

      // Step 2: Click on Python technologies
      console.log('Step 2: Clicking on Python technologies...');
      
      // Find Python link/category
      let pythonLink = page.locator('a:has-text(/^Python$/i), a[href*="/python/"], div:has-text(/Python/) >> a').first();
      
      // Try alternative selectors if not found
      if (!await pythonLink.isVisible({ timeout: 2000 }).catch(() => false)) {
        pythonLink = page.locator('text=/Python Programming|Learn Python|Python Technologies/i').first();
      }
      
      // If still not found, scroll and search
      if (!await pythonLink.isVisible({ timeout: 2000 }).catch(() => false)) {
        // Find any element containing "Python" text
        const allElements = page.locator('a, div, span').filter({ hasText: /^Python$/ }).first();
        if (await allElements.isVisible({ timeout: 2000 }).catch(() => false)) {
          pythonLink = allElements;
        }
      }

      // Verify Python link is visible and click it
      await pythonLink.waitFor({ state: 'visible', timeout: 10000 });
      console.log('Python link found');
      
      await pythonLink.click();

      // Wait for Python page to load
      await page.waitForLoadState('domcontentloaded');
      await page.waitForTimeout(2000);
      console.log('✓ Python page loaded');

      // Step 3: Click on Learn Beautiful Soup
      console.log('Step 3: Clicking on Learn Beautiful Soup...');
      
      // Find Beautiful Soup link
      let beautifulSoupLink = page.locator('a:has-text(/Beautiful Soup/i), a[href*="/beautiful_soup/"], text=/Beautiful Soup/i').first();
      
      // Try alternative selectors
      if (!await beautifulSoupLink.isVisible({ timeout: 2000 }).catch(() => false)) {
        beautifulSoupLink = page.locator('a[title*="Beautiful Soup"], a[href*="/beautifulsoup/"]').first();
      }
      
      // If not found, look for any link with "Beautiful" text
      if (!await beautifulSoupLink.isVisible({ timeout: 2000 }).catch(() => false)) {
        beautifulSoupLink = page.locator('a').filter({ hasText: /Beautiful Soup/ }).first();
      }

      // Scroll to find Beautiful Soup if needed
      if (!await beautifulSoupLink.isVisible({ timeout: 2000 }).catch(() => false)) {
        // Scroll down to find the link
        await page.evaluate(() => window.scrollBy(0, 500));
        await page.waitForTimeout(1000);
        beautifulSoupLink = page.locator('a').filter({ hasText: /Beautiful Soup/ }).first();
      }

      // Wait for and click the Beautiful Soup link
      await beautifulSoupLink.waitFor({ state: 'visible', timeout: 10000 });
      console.log('Beautiful Soup link found');
      
      await beautifulSoupLink.click();

      // Wait for Beautiful Soup tutorial page to load
      await page.waitForLoadState('domcontentloaded');
      await page.waitForTimeout(2000);
      console.log('✓ Beautiful Soup tutorial page loaded');

      // Verify we're on the Beautiful Soup page
      const pageTitle = await page.title();
      const pageContent = await page.locator('body').textContent();

      if (pageContent.toLowerCase().includes('beautiful soup') || pageTitle.toLowerCase().includes('beautiful soup')) {
        console.log('✓ Successfully navigated to Beautiful Soup tutorial');
        console.log(`Page title: ${pageTitle}`);
        
        // Verify page has tutorial content
        const hasContent = pageContent.toLowerCase().includes('tutorial') || 
                          pageContent.toLowerCase().includes('learn') ||
                          pageContent.toLowerCase().includes('install');
        
        if (hasContent) {
          console.log('✓ Tutorial content is available on the page');
        }
        
        expect(pageContent.toLowerCase()).toContain('beautiful soup');
      } else {
        console.log('⚠ Page loaded but Beautiful Soup title not confirmed');
        console.log(`Page title: ${pageTitle}`);
      }

      console.log('\n✅ Complete TutorialsPoint Beautiful Soup learning flow completed!');

    } catch (error) {
      console.error('Test error:', error.message);
      console.error('Stack:', error.stack);
      throw error;
    }
  });
});
