import { test, expect } from '@playwright/test';

test.describe('Drawing Tools', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.leaflet-container', { timeout: 10000 });
  });

  test('should draw a point on the map', async ({ page }) => {
    // Activate point drawing mode
    const pointButton = page.getByRole('button', { name: /point/i });
    await pointButton.click();
    await expect(pointButton).toHaveClass(/bg-primary-600/);

    // Click on map to place point
    const mapContainer = page.locator('.leaflet-container');
    await mapContainer.click({ position: { x: 400, y: 300 } });
    await page.waitForTimeout(500);

    // Verify drawing mode is deactivated after placing point
    await expect(pointButton).not.toHaveClass(/bg-primary-600/);

    // Verify clear button appears (indicating features exist)
    const clearButton = page.getByRole('button', { name: /clear all/i });
    await expect(clearButton).toBeVisible();
  });

  test('should draw a line on the map', async ({ page }) => {
    // Activate line drawing mode
    const lineButton = page.getByRole('button', { name: /line/i });
    await lineButton.click();
    await expect(lineButton).toHaveClass(/bg-primary-600/);

    const mapContainer = page.locator('.leaflet-container');

    // Click multiple points to create a line
    await mapContainer.click({ position: { x: 300, y: 300 } });
    await page.waitForTimeout(200);
    await mapContainer.click({ position: { x: 400, y: 400 } });
    await page.waitForTimeout(200);
    await mapContainer.click({ position: { x: 500, y: 300 } });
    await page.waitForTimeout(200);

    // Double-click to finish line
    await mapContainer.dblclick({ position: { x: 500, y: 300 } });
    await page.waitForTimeout(500);

    // Verify line was created
    const clearButton = page.getByRole('button', { name: /clear all/i });
    await expect(clearButton).toBeVisible();
  });

  test('should draw a polygon on the map', async ({ page }) => {
    // Activate polygon drawing mode
    const polygonButton = page.getByRole('button', { name: /polygon/i });
    await polygonButton.click();
    await expect(polygonButton).toHaveClass(/bg-primary-600/);

    const mapContainer = page.locator('.leaflet-container');

    // Click multiple points to create a polygon
    await mapContainer.click({ position: { x: 300, y: 300 } });
    await page.waitForTimeout(200);
    await mapContainer.click({ position: { x: 400, y: 300 } });
    await page.waitForTimeout(200);
    await mapContainer.click({ position: { x: 400, y: 400 } });
    await page.waitForTimeout(200);
    await mapContainer.click({ position: { x: 300, y: 400 } });
    await page.waitForTimeout(200);

    // Double-click to finish polygon
    await mapContainer.dblclick({ position: { x: 300, y: 400 } });
    await page.waitForTimeout(500);

    // Verify polygon was created
    const clearButton = page.getByRole('button', { name: /clear all/i });
    await expect(clearButton).toBeVisible();
  });

  test('should cancel drawing mode with Escape key', async ({ page }) => {
    // Activate point drawing mode
    const pointButton = page.getByRole('button', { name: /point/i });
    await pointButton.click();
    await expect(pointButton).toHaveClass(/bg-primary-600/);

    // Press Escape
    await page.keyboard.press('Escape');

    // Verify drawing mode is deactivated
    await expect(pointButton).not.toHaveClass(/bg-primary-600/);
  });

  test('should clear all features', async ({ page }) => {
    // Create a point first
    const pointButton = page.getByRole('button', { name: /point/i });
    await pointButton.click();
    const mapContainer = page.locator('.leaflet-container');
    await mapContainer.click({ position: { x: 400, y: 300 } });
    await page.waitForTimeout(500);

    // Verify clear button is visible
    const clearButton = page.getByRole('button', { name: /clear all/i });
    await expect(clearButton).toBeVisible();

    // Click clear button
    await clearButton.click();
    await page.waitForTimeout(500);

    // Verify clear button is no longer visible
    await expect(clearButton).not.toBeVisible();
  });
});

