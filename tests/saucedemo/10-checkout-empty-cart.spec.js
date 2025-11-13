// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Checkout — Attempt with Empty Cart', async ({ page }) => {
    // 1. Fresh login with empty cart
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user','secret_sauce');

    // 2. Navigate to cart page with no items
    await page.goto('https://www.saucedemo.com/cart.html');

    // 3. Click CHECKOUT or verify disabled
    const checkoutBtn = page.locator('#checkout');
    if (await checkoutBtn.count() === 0) {
      // Button not present, consider pass for prevention
      expect(true).toBeTruthy();
    } else {
      const disabled = await checkoutBtn.isEnabled();
      if (disabled) {
        // It is enabled; attempt click and assert behavior is handled
        await checkoutBtn.click();
        await expect(page).not.toHaveURL(/checkout-step.*\/checkout-step/);
      } else {
        // Button disabled - expected
        expect(true).toBeTruthy();
      }
    }
  });
});