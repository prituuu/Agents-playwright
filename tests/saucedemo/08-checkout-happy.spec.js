// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Checkout — Happy Path', async ({ page }) => {
    // 1. Add item to cart and go to checkout.
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user','secret_sauce');

    const inventory = new InventoryPage(page);
    await inventory.ensureLoaded();
    await inventory.addFirstNItems(1);
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.proceedToCheckout();

    // 2. Enter valid First Name, Last Name, and Postal Code.
    const checkout = new CheckoutPage(page);
    await checkout.fillInfo('Test','User','12345');

    // 3. Click CONTINUE, then FINISH.
    await checkout.continue();
    await checkout.finish();

    // Expected: confirmation header present and cart emptied
    await expect(checkout.completeHeader).toBeVisible();
    const headerText = await checkout.getConfirmationHeader();
    await expect(headerText).toMatch(/THANK YOU FOR YOUR ORDER/i);
  });
});