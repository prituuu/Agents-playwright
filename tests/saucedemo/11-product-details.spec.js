// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Product Details Page', async ({ page }) => {
    // 1. From inventory, click a product name or image to open product details.
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user','secret_sauce');

    const inventory = new InventoryPage(page);
    await inventory.ensureLoaded();

    // Click first product title to open details
    const firstTitle = page.locator('.inventory_item_name').first();
    const name = (await firstTitle.textContent())?.trim();
    await firstTitle.click();

    // 2. Verify product title, description, price and `ADD TO CART` button present.
    await expect(page.locator('.inventory_details_name')).toHaveText(name || /.+/);
    await expect(page.locator('.inventory_details_desc')).toBeVisible();
    await expect(page.locator('.inventory_details_price')).toBeVisible();
    await expect(page.locator('button:has-text("Add to cart")')).toBeVisible();

    // 3. Add item to cart from details page and verify cart badge.
    await page.locator('button:has-text("Add to cart")').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText(/^[0-9]+$/);
  });
});