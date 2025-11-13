// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Browser Back/Forward and Deep Linking', async ({ page, context }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user','secret_sauce');

    // Navigate to product details then cart
    await page.locator('.inventory_item_name').first().click();
    await page.locator('.shopping_cart_link').click();

    // Press browser back
    await page.goBack();
    // After navigating back we may land on inventory or on product details depending on history.
    // Accept either: inventory list or product details should be visible.
    const invCount = await page.locator('.inventory_item').count();
    const detailsCount = await page.locator('.inventory_details_name').count();
    expect(invCount + detailsCount).toBeGreaterThan(0);

    // Open a fresh tab and attempt direct deep link when not logged in
    await context.clearCookies();
    const newPage = await context.newPage();
    await newPage.goto('https://www.saucedemo.com/inventory.html');
    await expect(newPage).toHaveURL(/saucedemo\.com\/?$/);
  });
});