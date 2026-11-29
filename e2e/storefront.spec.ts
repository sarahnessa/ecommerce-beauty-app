import { test, expect } from '@playwright/test';

test.describe('Daze & Dewy Storefront', () => {
  test.beforeEach(async ({ page }) => {
    // Uses baseURL ('http://localhost:3000') from playwright.config.ts
    await page.goto('/');

    // Check if the private preview password gate is visible
    const passwordInput = page.getByPlaceholder(/password/i);
    if (await passwordInput.isVisible()) {
      await passwordInput.click();
      await passwordInput.fill('MySecret123');
      await expect(passwordInput).toHaveValue('MySecret123');

      await page.getByRole('button', { name: /access storefront/i }).click();
      await expect(passwordInput).toBeHidden();
    }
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

    // Scroll down to the Skincare section and verify its heading is visible
    const skincareSection = page
      .locator('section.category-story')
      .filter({ hasText: /the skincare shelf/i });

    // Scroll specifically to the copy block inside the section
    await skincareSection.locator('.story-copy').scrollIntoViewIfNeeded();

    await expect(skincareSection).toHaveClass(/is-visible/);
    await expect(skincareSection.locator('.story-copy')).toHaveCSS(
      'opacity',
      '1'
    );
  });

  test('adds product to shopping bag and updates free shipping progress', async ({
    page,
  }) => {
    // Daily Cloud Cream costs $42 ($75 threshold - $42 = $33 remaining)
    const quickAddBtn = page
      .getByRole('button', { name: /quick add/i })
      .first();
    await quickAddBtn.click();

    await expect(page.getByRole('button', { name: /open bag/i })).toContainText(
      'Bag (1)'
    );

    const cartDrawer = page.getByRole('dialog', { name: 'Shopping bag' });
    await expect(cartDrawer).toHaveClass(/open/);
    await expect(cartDrawer).toBeVisible();

    await expect(cartDrawer.getByText('Daily Cloud Cream')).toBeVisible();
    await expect(
      cartDrawer.getByText("You're $33 away from complimentary shipping.")
    ).toBeVisible();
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
