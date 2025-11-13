// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Cart — View, Edit and Persist Items', async ({ page }) => {
    // 1. Add an item to cart (login first).
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user','secret_sauce');

    const inventory = new InventoryPage(page);
    await inventory.ensureLoaded();
    await inventory.addFirstNItems(1);

    // 2. Open cart page and verify item name, price, remove button.
    await inventory.openCart();
    const cart = new CartPage(page);
    await expect(page.locator('.cart_item .inventory_item_name').first()).toBeVisible();
    await expect(page.locator('.cart_item .inventory_item_price').first()).toBeVisible();
    await expect(page.locator('.cart_item button:has-text("Remove")').first()).toBeVisible();

    // 3. Click browser refresh.
    await page.reload();

    // 4. Verify cart contents persist after refresh.
    await expect(page.locator('.cart_item .inventory_item_name').first()).toBeVisible();
  });
});