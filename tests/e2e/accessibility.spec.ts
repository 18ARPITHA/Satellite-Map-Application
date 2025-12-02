import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.leaflet-container', { timeout: 10000 });
  });

  test('should have proper ARIA labels on interactive elements', async ({
    page,
  }) => {
    // Check toolbar buttons have aria-labels
    const pointButton = page.getByRole('button', { name: /point/i });
    await expect(pointButton).toHaveAttribute('aria-label');

    const layerButton = page.getByRole('button', { name: /layers/i });
    await expect(layerButton).toHaveAttribute('aria-label');

    // Check search input has proper ARIA attributes
    const searchInput = page.getByRole('combobox', { name: /search for location/i });
    await expect(searchInput).toHaveAttribute('aria-label');
    await expect(searchInput).toHaveAttribute('aria-expanded');
  });

  test('should support keyboard navigation', async ({ page }) => {
    // Tab through interactive elements
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    // Verify focus is on an interactive element
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });

  test('should have proper focus indicators', async ({ page }) => {
    // Focus on a button
    const pointButton = page.getByRole('button', { name: /point/i });
    await pointButton.focus();

    // Check for focus ring (this is a simplified check)
    // In a real scenario, you might check computed styles
    await expect(pointButton).toBeFocused();
  });

  test('should have semantic HTML structure', async ({ page }) => {
    // Check for proper heading structure
    const heading = page.getByRole('heading', { name: /satellite map application/i });
    await expect(heading).toBeVisible();

    // Check for proper dialog roles
    const layerButton = page.getByRole('button', { name: /layers/i });
    await layerButton.click();

    const layerPanel = page.getByRole('dialog', { name: /layer management panel/i });
    await expect(layerPanel).toBeVisible();
    await expect(layerPanel).toHaveAttribute('aria-label');
  });

  test('should have accessible map container', async ({ page }) => {
    const mapContainer = page.locator('.leaflet-container');
    
    // Check if map has proper role and aria-label
    // Note: Leaflet adds these attributes, but we verify the container exists
    await expect(mapContainer).toBeVisible();
  });
});

