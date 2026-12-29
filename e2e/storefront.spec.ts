import { test, expect } from '@playwright/test';

test.describe('Daze & Dewy Storefront', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForFunction(() => {
      const button = document.querySelector('.quick-add');
      return (
        button !== null &&
        Object.keys(button).some((key) => key.startsWith('__reactProps$'))
      );
    });
  });

  test('renders brand identity and primary navigation', async ({ page }) => {
    // Check page title and main storefront heading
    await expect(page).toHaveTitle(/Daze & Dewy/i);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // Verify mood-based navigation links exist
    await expect(
      page.getByRole('link', { name: /skincare/i }).first()
    ).toBeVisible();

    // Verify the hero image is visible and fully decoded across all browsers
    const heroImage = page.getByAltText(
      'Young woman resting among sunflowers in warm daylight'
    );
    await expect(heroImage).toBeVisible();
    await expect(async () => {
      const naturalWidth = await heroImage.evaluate(
        (img: HTMLImageElement) => img.naturalWidth
      );
      expect(naturalWidth).toBeGreaterThan(0);
    }).toPass();

    const skincareSection = page
      .locator('section.category-story')
      .filter({ hasText: /the skincare shelf/i });
    await expect(skincareSection).toContainText('The skincare shelf');
  });

  test('adds product to shopping bag and updates free shipping progress', async ({
    page,
  }) => {
    // Daily Cloud Cream costs $42 ($75 threshold - $42 = $33 remaining)
    const productCard = page
      .locator('.product-card')
      .filter({ hasText: 'Daily Cloud Cream' })
      .first();
    await productCard.hover();
    await productCard.getByRole('button', { name: /quick add/i }).click();

    await expect(page.getByRole('button', { name: /open bag/i })).toContainText(
      'Bag (1)'
    );

    const cartDrawer = page.getByRole('dialog', { name: 'Shopping bag' });
    await expect(cartDrawer).toHaveClass(/open/);
    await expect(cartDrawer).toBeVisible();

    await expect(cartDrawer.getByText('Daily Cloud Cream')).toBeVisible();
    await expect(cartDrawer.locator('.shipping-meter')).toContainText(
      '$33 away from complimentary shipping.'
    );
  });

  test('navigates cleanly on mobile and desktop viewports', async ({
    page,
    isMobile,
  }) => {
    if (isMobile) {
      const menuButton = page.getByRole('button', { name: /menu/i });
      if (await menuButton.isVisible()) {
        await menuButton.click();
        // Verify primary navigation links appear once the mobile menu opens
        await expect(
          page.getByRole('link', { name: /^shop$/i }).first()
        ).toBeVisible();
      } else {
        await expect(
          page.getByRole('navigation', { name: /secondary navigation/i })
        ).toBeVisible();
      }
    } else {
      await expect(
        page.getByRole('navigation', { name: /main navigation/i })
      ).toBeVisible();
    }
  });
});
