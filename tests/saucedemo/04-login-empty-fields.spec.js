// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Login — Empty Fields Validation', async ({ page }) => {
    // 1. Navigate to login page.
    const login = new LoginPage(page);
    await login.goto();

    // 2. Leave username empty, input `secret_sauce` as password, click `LOGIN`.
    await login.login('', 'secret_sauce');
    let err = await login.getErrorText();
    await expect(err).toBeTruthy();

    // 3. Repeat leaving password empty.
    await login.goto();
    await login.login('standard_user', '');
    err = await login.getErrorText();
    await expect(err).toBeTruthy();
  });
});