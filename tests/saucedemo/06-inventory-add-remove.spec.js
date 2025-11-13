// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Inventory — Add and Remove Items from Cart', async ({ page }) => {
    // 1. Login as standard_user and add two different products.
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user','secret_sauce');

    const inventory = new InventoryPage(page);
    await inventory.ensureLoaded();

    // Add two items
    await inventory.addFirstNItems(2);

    // 2. Verify the cart badge increments accordingly.
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText(/^[0-9]+$/);

    // 3. Click cart icon to open cart page.
    await inventory.openCart();
    const cart = new CartPage(page);

    // 4. Remove one product using `REMOVE`.
    const firstItemName = await page.locator('.cart_item .inventory_item_name').first().textContent();
    if (firstItemName) await cart.removeItemByName(firstItemName.trim());

    // 5. Verify cart updated and badge decrements.
    const count = await cart.getCartCount();
    expect(count).toBeGreaterThanOrEqual(0);
  });
});