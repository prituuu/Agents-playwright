// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Login — Happy Path', async ({ page }) => {
    // 1. Navigate to `https://www.saucedemo.com`.
    const login = new LoginPage(page);
    await login.goto();

    // 2. Enter username `standard_user` in the username field.
    // 3. Enter password `secret_sauce` in the password field.
    // 4. Click the `LOGIN` button.
    await login.login('standard_user', 'secret_sauce');

    // Expected: redirected to inventory and items visible
    await expect(page).toHaveURL(/inventory.html/);
    const inventory = new InventoryPage(page);
    await inventory.ensureLoaded();
    await expect(inventory.items.first()).toBeVisible();
  });
});