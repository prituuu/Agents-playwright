# Sauce Demo - Comprehensive Test Plan

## Executive Summary

This test plan covers functional, negative, edge-case, and basic performance tests for the Sauce Demo web application available at `https://www.saucedemo.com`. The goal is to verify core e-commerce flows (login, inventory browsing, adding/removing items, cart, checkout), account-specific behaviors, error handling, and important edge cases for stability and correctness.

## Application Overview

- Public demo application that simulates an online store.
- Core features:
  - User authentication (multiple demo accounts)
  - Product listing (inventory) with sorting/filtering
  - Product details pages
  - Add/Remove items to/from shopping cart
  - Checkout flow (entering shipping information and finishing order)
  - App menu actions: logout, reset app state

## Test Assumptions and Test Data

- Start each scenario from a fresh browser state (clear cookies, localStorage, sessionStorage) unless otherwise stated.
- Base URL: `https://www.saucedemo.com`.
- Known demo accounts:
  - `standard_user` / `secret_sauce` (normal behavior)
  - `locked_out_user` / `secret_sauce` (should be blocked)
  - `problem_user` / `secret_sauce` (shows UI/data problems)
  - `performance_glitch_user` / `secret_sauce` (slow loading)
- Browser: Chromium, Chrome, Firefox — test on at least one modern browser.
- All steps assume desktop viewport unless stated otherwise.

## Test Environment

- Tests should run against the production demo site unless a staging instance is provided.
- Network throttling may be used for performance checks with `performance_glitch_user`.

---

## Test Scenarios

Each scenario includes: Starting state, numbered steps, expected results, success criteria, and failure conditions.

### 1. Login — Happy Path

Assumptions: Fresh browser state.

Steps:
1. Navigate to `https://www.saucedemo.com`.
2. Enter username `standard_user` in the username field.
3. Enter password `secret_sauce` in the password field.
4. Click the `LOGIN` button.

Expected Results:
- User is redirected to the inventory page (`/inventory.html`).
- Inventory items are visible.
- No error messages displayed.

Success Criteria: User reaches inventory page and can see item list.
Failure Conditions: Any error message, redirect to login, or blank inventory.

### 2. Login — Invalid Credentials

Assumptions: Fresh browser state.

Steps:
1. Navigate to login page.
2. Enter username `bad_user` and password `bad_pass`.
3. Click `LOGIN`.

Expected Results:
- Error message displayed (e.g., "Username and password do not match") and user remains on login page.

Success Criteria: Proper error shown; no navigation to inventory.
Failure Conditions: Login succeeds or app crashes.

### 3. Login — Locked Out User

Assumptions: Fresh browser state.

Steps:
1. Navigate to login page.
2. Enter username `locked_out_user` and password `secret_sauce`.
3. Click `LOGIN`.

Expected Results:
- An explicit locked-out error message appears.
- User is not able to access inventory.

Success Criteria: Locked-out message present and no inventory access.
Failure Conditions: Locked user can log in, or ambiguous message.

### 4. Login — Empty Fields Validation

Assumptions: Fresh browser state.

Steps:
1. Navigate to login page.
2. Leave username empty, input `secret_sauce` as password, click `LOGIN`.
3. Repeat leaving password empty.

Expected Results:
- Clear validation/error messages for missing username or password.

Success Criteria: Appropriate validation shown for each empty-field case.
Failure Conditions: No validation or app exhibits unexpected behavior.

### 5. Inventory — Product Listing and Sorting (Happy Path)

Assumptions: Logged in as `standard_user`.

Steps:
1. On inventory page, observe default list order.
2. Open the sort dropdown and select "Price (low to high)".
3. Verify items reorder by ascending price.
4. Select "Price (high to low)" and verify reorder.
5. Select "Name (A to Z)" and "Name (Z to A)" and verify alphabetical order.

Expected Results:
- Sorting behaves as labelled and items reorder accordingly.

Success Criteria: Items reorder consistently and correctly for each option.
Failure Conditions: Incorrect ordering, UI errors, or no-effect sorting.

### 6. Inventory — Add and Remove Items from Cart

Assumptions: Logged in fresh as `standard_user`.

Steps:
1. Click `ADD TO CART` on two different products.
2. Verify the cart badge increments accordingly.
3. Click cart icon to open cart page.
4. Remove one product using `REMOVE`.
5. Verify cart updated and badge decrements.

Expected Results:
- Cart badge reflects number of items.
- Cart displays added items and removal updates UI and badge.

Success Criteria: Accurate item counts and cart contents match actions.
Failure Conditions: Count mismatch, missing items, or stale UI.

### 7. Cart — View, Edit and Persist Items

Assumptions: Items added to cart from previous scenario, or add now.

Steps:
1. Open cart page.
2. Verify each item's name, price, and remove button.
3. Click browser refresh.
4. Verify cart contents persist after refresh.

Expected Results:
- Cart lists current items and persists across refresh.

Success Criteria: Cart data matches expected session state.
Failure Conditions: Items lost unexpectedly on refresh.

### 8. Checkout — Happy Path

Assumptions: Cart contains at least one item and user is `standard_user`.

Steps:
1. On cart page, click `CHECKOUT`.
2. Enter valid `First Name`, `Last Name`, and `Postal Code`.
3. Click `CONTINUE`, then `FINISH`.

Expected Results:
- Order overview shown and final confirmation page displays "THANK YOU FOR YOUR ORDER" or equivalent.
- Cart is emptied after completing checkout.

Success Criteria: Successful order completion and confirmation shown.
Failure Conditions: Validation errors where inputs are valid, or no confirmation.

### 9. Checkout — Missing Shipping Info Validation

Assumptions: Cart contains items.

Steps:
1. Start checkout but leave `First Name` blank; fill others.
2. Click `CONTINUE`.
3. Repeat for `Last Name` and `Postal Code` blank cases.

Expected Results:
- Validation messages shown for each required field and cannot proceed.

Success Criteria: Proper field-level validation and no progression when required data is missing.
Failure Conditions: Progressing with missing data or ambiguous error messages.

### 10. Checkout — Attempt with Empty Cart

Assumptions: Fresh login with empty cart.

Steps:
1. Navigate to cart page with no items.
2. Click `CHECKOUT` (if allowed) or verify button disabled.

Expected Results:
- If checkout is allowed, appropriate handling occurs (preferably prevented with a message).
- Ideally, app prevents checkout and prompts to add items.

Success Criteria: No successful checkout with empty cart.
Failure Conditions: Order completes with zero items or app errors.

### 11. Product Details Page

Assumptions: Logged in as `standard_user`.

Steps:
1. From inventory, click a product name or image to open product details.
2. Verify product title, description, price and `ADD TO CART` button present.
3. Add item to cart from details page and verify cart badge.

Expected Results:
- Product details display accurate info and add-to-cart works.

Success Criteria: Details match inventory and cart reflects addition.
Failure Conditions: Wrong product details, broken add-to-cart.

### 12. App Menu — Logout and Reset App State

Assumptions: Logged in and some items may be in cart.

Steps:
1. Open the left-side menu (burger menu).
2. Click `Reset App State` and observe changes.
3. Click `Logout` and verify redirect to login page.

Expected Results:
- `Reset App State` clears cart and returns inventory to original state.
- `Logout` returns user to login; protected pages require login afterward.

Success Criteria: Menu actions perform expected resets and logout.
Failure Conditions: Menu actions do nothing, or state persists incorrectly.

### 13. Multiple User Types — Problem & Performance Users

Assumptions: Fresh state for each user.

Steps:
1. Login as `problem_user` and explore inventory — note any visual/data errors.
2. Login as `performance_glitch_user` and time page load and key interactions.

Expected Results:
- `problem_user` may show broken images or data anomalies — these should be documented.
- `performance_glitch_user` may be slow; measure and record page load times.

Success Criteria: Behaviors observed and documented; slow performance compared to baseline.
Failure Conditions: Crash or severe app malfunction beyond expected demo behavior.

### 14. Security & Session Handling (Basic)

Assumptions: Fresh login and cookies enabled.

Steps:
1. Login as `standard_user`.
2. Navigate to inventory then manually delete authentication cookie/localStorage entry and refresh.
3. Attempt to open `inventory.html` in a fresh tab without logging in.

Expected Results:
- Deleting session should require re-login; protected pages should not be accessible when unauthenticated.

Success Criteria: Proper session enforcement; no unauthorized access.
Failure Conditions: Protected pages accessible without auth.

### 15. Browser Back/Forward and Deep Linking

Assumptions: Typical user navigation.

Steps:
1. Login and navigate to product details, then to cart, then press browser back.
2. Directly navigate to `https://www.saucedemo.com/inventory.html` when not logged in.

Expected Results:
- Browser history works as expected and protected pages redirect to login when unauthenticated.

Success Criteria: Predictable history behavior and secure deep links.
Failure Conditions: Broken navigation, stale data, or leaks between sessions.

### 16. Accessibility & Responsive Checks (High Level)

Assumptions: Use accessibility tools (axe, Lighthouse) and mobile viewport.

Steps:
1. Run an accessibility audit with axe or Lighthouse.
2. Resize viewport to mobile widths (e.g., 375x812) and verify the UI remains usable.
3. Confirm focus order for keyboard navigation (Tab key) and presence of ARIA labels for major controls.

Expected Results:
- No critical accessibility violations; page remains usable on mobile.

Success Criteria: No critical A11y failures and keyboard navigation works.
Failure Conditions: Critical contrast, missing labels, or unusable mobile layout.

### 17. Edge Cases & Negative Tests

- Rapid add/remove: Add/remove items rapidly to surface race conditions.
- Multi-tab conflicts: Add an item in one tab and refresh another, verify consistency.
- Network flakiness: Simulate intermittent connectivity during checkout and observe recovery.

Expected Results:
- App handles race conditions and provides stable, consistent state.

Success Criteria: No lost updates or crashes; proper retry/error handling.
Failure Conditions: Data corruption, lost cart state, or crashes.

---

## Reporting and Triage Guidance

- For each failing scenario, capture:
  - Steps to reproduce
  - User account used
  - Browser and OS
  - Screenshots and network logs
  - Console errors
- Prioritize regressions by business impact (checkout/login > inventory display > cosmetic issues).

## Next Steps / Automation Suggestions

- Convert high-priority scenarios (login, add-to-cart, checkout) into Playwright tests first.
- Add data-driven tests for invalid inputs. Use the demo accounts for user-type coverage.
- Add lightweight performance checks for `performance_glitch_user`.

---

_End of Plan_
