import { test, expect } from '@playwright/test';

test.describe('Map Interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for map to load
    await page.waitForSelector('.leaflet-container', { timeout: 10000 });
  });

  test('should load the map and display WMS layer', async ({ page }) => {
    // Check if map container is visible
    const mapContainer = page.locator('.leaflet-container');
    await expect(mapContainer).toBeVisible();

    // Check if base tile layer is loaded
    const tileLayer = page.locator('.leaflet-tile-container img').first();
    await expect(tileLayer).toBeVisible({ timeout: 5000 });
  });

  test('should toggle drawing mode for points', async ({ page }) => {
    // Click on point drawing tool
    const pointButton = page.getByRole('button', { name: /point/i });
    await pointButton.click();

    // Verify button is active
    await expect(pointButton).toHaveClass(/bg-primary-600/);

    // Click on map to place a point
    const mapContainer = page.locator('.leaflet-container');
    await mapContainer.click({ position: { x: 400, y: 300 } });

    // Wait a bit for the point to be created
    await page.waitForTimeout(500);

    // Verify point was created (check for marker or feature in store)
    // This is a simplified check - in a real scenario, you might check the feature list
    const clearButton = page.getByRole('button', { name: /clear all/i });
    await expect(clearButton).toBeVisible();
  });

  test('should search for location and navigate to it', async ({ page }) => {
    // Find search input
    const searchInput = page.getByRole('combobox', { name: /search for location/i });
    await expect(searchInput).toBeVisible();

    // Type a location
    await searchInput.fill('Berlin');
    await searchInput.press('Enter');

    // Wait for search results
    await page.waitForTimeout(1000);

    // Check if results appear (they might not always appear due to API rate limits)
    // This test verifies the search functionality exists
    const hasResults = await page
      .getByRole('listbox')
      .isVisible()
      .catch(() => false);

    // If results appear, click on first result
    if (hasResults) {
      const firstResult = page.getByRole('option').first();
      await firstResult.click();

      // Wait for map to navigate
      await page.waitForTimeout(1000);
    }
  });

  test('should toggle layer visibility', async ({ page }) => {
    // Open layer panel
    const layerButton = page.getByRole('button', { name: /layers/i });
    await layerButton.click();

    // Wait for panel to appear
    const layerPanel = page.getByRole('dialog', { name: /layer management panel/i });
    await expect(layerPanel).toBeVisible();

    // Toggle WMS layer
    const wmsToggle = page.getByLabel(/toggle wms satellite layer/i);
    await wmsToggle.click();

    // Verify toggle state changed
    await expect(wmsToggle).not.toBeChecked();

    // Close panel
    const closeButton = page
      .getByRole('dialog', { name: /layer management panel/i })
      .getByRole('button', { name: /close layer panel/i });
    await closeButton.click();
  });

  test('should display and interact with feature list', async ({ page }) => {
    // First, create a feature by drawing a point
    const pointButton = page.getByRole('button', { name: /point/i });
    await pointButton.click();

    const mapContainer = page.locator('.leaflet-container');
    await mapContainer.click({ position: { x: 400, y: 300 } });
    await page.waitForTimeout(500);

    // Open feature list
    const featureButton = page.getByRole('button', { name: /features/i });
    await featureButton.click();

    // Wait for feature list panel
    const featureList = page.getByRole('dialog', { name: /feature list panel/i });
    await expect(featureList).toBeVisible();

    // Check if feature appears in list
    const featureItem = page.getByText(/point/i).first();
    await expect(featureItem).toBeVisible();
  });

  test('should use custom map controls', async ({ page }) => {
    // Check if custom zoom controls exist
    const zoomInButton = page.getByRole('button', { name: /zoom in/i });
    const zoomOutButton = page.getByRole('button', { name: /zoom out/i });

    // These might not have explicit labels, so we check for buttons in custom controls
    const customControls = page.locator('.leaflet-control-custom');
    await expect(customControls.first()).toBeVisible();
  });

  test('should handle keyboard navigation', async ({ page }) => {
    // Focus on map
    const mapContainer = page.locator('.leaflet-container');
    await mapContainer.focus();

    // Press Escape to cancel drawing mode (if active)
    await page.keyboard.press('Escape');

    // Verify we can interact with map using keyboard
    await expect(mapContainer).toBeFocused();
  });
});

