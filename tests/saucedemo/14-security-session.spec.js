// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Security & Session Handling (Basic)', async ({ page, context }) => {
    // 1. Login as `standard_user`.
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user','secret_sauce');

    // 2. Navigate to inventory then clear cookies and open a fresh tab.
    await page.goto('https://www.saucedemo.com/inventory.html');
    await context.clearCookies();

    // 3. Attempt to open `inventory.html` in a fresh tab without logging in.
    const newPage = await context.newPage();
    await newPage.goto('https://www.saucedemo.com/inventory.html');
    await expect(newPage).toHaveURL(/saucedemo\.com\/?$/);
  });
});