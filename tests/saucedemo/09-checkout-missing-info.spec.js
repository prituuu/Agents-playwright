// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Checkout — Missing Shipping Info Validation', async ({ page }) => {
    // 1. Add an item to cart and start checkout
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user','secret_sauce');

    const inventory = new InventoryPage(page);
    await inventory.ensureLoaded();
    await inventory.addFirstNItems(1);
    await inventory.openCart();

    const cart = new CartPage(page);
    await cart.proceedToCheckout();

    // 1. Leave First Name blank
    await page.fill('#first-name', '');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    await expect(page.locator('[data-test="error"]')).toBeVisible();

    // Repeat leaving Last Name blank
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', '');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    await expect(page.locator('[data-test="error"]')).toBeVisible();

    // Repeat leaving Postal Code blank
    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '');
    await page.click('#continue');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});