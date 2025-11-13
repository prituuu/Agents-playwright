// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Login — Invalid Credentials', async ({ page }) => {
    // 1. Navigate to login page.
    const login = new LoginPage(page);
    await login.goto();

    // 2. Enter username `bad_user` and password `bad_pass`.
    // 3. Click `LOGIN`.
    await login.login('bad_user', 'bad_pass');

    // Expected: error message displayed and remain on login page
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
    const errorText = await login.getErrorText();
    await expect(errorText).toBeTruthy();
  });
});