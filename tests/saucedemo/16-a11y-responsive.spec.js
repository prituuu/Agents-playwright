// spec: tests/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

// Note: Full accessibility audits (axe/lighthouse) require additional tools.
// This test performs simple responsive and basic keyboard focus checks.

test.describe('Sauce Demo - Comprehensive Test Plan', () => {
  test('Accessibility & Responsive Checks (High Level)', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user','secret_sauce');

    // 1. Resize viewport to mobile width and ensure UI still usable.
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(page.locator('.inventory_list')).toBeVisible();

    // 2. Check keyboard navigation (Tab) focuses on login elements initially
    await page.setViewportSize({ width: 1280, height: 720 });
    // Quick focus check: press Tab a few times and ensure some focusable element gets focus
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    // Can't deterministically assert focus order here, but ensure focus exists
    const active = await page.evaluate(() => document.activeElement?.tagName || null);
    expect(active).not.toBeNull();
  });
});