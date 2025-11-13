// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Inventory — Product Listing and Sorting (Happy Path)', async ({ page }) => {
    // 1. Login as `standard_user` and navigate to inventory.
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');

    const inventory = new InventoryPage(page);
    await inventory.ensureLoaded();

    // 2. Open the sort dropdown and select "Price (low to high)".
    await inventory.sortBy('Price (low to high)');
    // Basic verification: first item price should be <= last item price
    const prices = await page.locator('.inventory_item_price').allTextContents();
    const numeric = prices.map(p => Number(p.replace('$','')));
    for (let i = 1; i < numeric.length; i++) expect(numeric[i]).toBeGreaterThanOrEqual(numeric[i-1]);

    // 4. Select "Price (high to low)" and verify reorder.
    await inventory.sortBy('Price (high to low)');
    const prices2 = await page.locator('.inventory_item_price').allTextContents();
    const numeric2 = prices2.map(p => Number(p.replace('$','')));
    for (let i = 1; i < numeric2.length; i++) expect(numeric2[i]).toBeLessThanOrEqual(numeric2[i-1]);

    // 5. Name sorts
    await inventory.sortBy('Name (A to Z)');
    const namesA = await page.locator('.inventory_item_name').allTextContents();
    const sorted = [...namesA].sort((a,b)=>a.localeCompare(b));
    expect(namesA).toEqual(sorted);

    await inventory.sortBy('Name (Z to A)');
    const namesZ = await page.locator('.inventory_item_name').allTextContents();
    const sortedZ = [...namesZ].sort((a,b)=>b.localeCompare(a));
    expect(namesZ).toEqual(sortedZ);
  });
});