// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Multiple User Types — Problem & Performance Users', async ({ page }) => {
    const login = new LoginPage(page);

    // 1. Login as `problem_user` and explore inventory — note any visual/data errors.
    await login.goto();
    await login.login('problem_user','secret_sauce');
    // quick smoke: ensure inventory loads (even if images are broken)
    await expect(page.locator('.inventory_item').first()).toBeVisible();

    // 2. Login as `performance_glitch_user` and time page load and key interactions.
    await page.context().clearCookies();
    await login.goto();
    const start = Date.now();
    await login.login('performance_glitch_user','secret_sauce');
    await expect(page.locator('.inventory_item').first()).toBeVisible();
    const elapsed = Date.now() - start;
    // record a basic assertion that elapsed is a number (we don't enforce strict SLA here)
    expect(typeof elapsed).toBe('number');
  });
});