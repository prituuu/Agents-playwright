// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Login — Locked Out User', async ({ page }) => {
    // 1. Navigate to login page.
    const login = new LoginPage(page);
    await login.goto();

    // 2. Enter username `locked_out_user` and password `secret_sauce`.
    // 3. Click `LOGIN`.
    await login.login('locked_out_user', 'secret_sauce');

    // Expected: locked-out error message and no inventory access
    const err = await login.getErrorText();
    await expect(err).toContain('locked out');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });
});