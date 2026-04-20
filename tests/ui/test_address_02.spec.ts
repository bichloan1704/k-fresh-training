import { test, expect } from '@playwright/test';

test('TC_02 - Add new address with required fields left blank', async ({ page }) => {

  // Step 1: Go to Login Page
  await page.goto(
    'https://ecommerce-playground.lambdatest.io/index.php?route=account/login'
  );

  // Step 2: Login
  await page.fill('#input-email', 'bichloanqb455@gmail.com');
  await page.fill('#input-password', '12345');
  await page.click('input[value="Login"]');

  // Step 3: Go to Address Book
  await page.goto(
    'https://ecommerce-playground.lambdatest.io/index.php?route=account/address'
  );

  // Step 4: Click New Address
  await page.click('a:has-text("New Address")');

  // Step 5: Leave required fields blank
  // Only select Country
  await page.selectOption('#input-country', { label: 'Thailand' });

  // Wait Region load
  await page.waitForTimeout(1000);

  // Do not select Region / State

  // Step 6: Click Continue
  await page.click('input[value="Continue"]');

  // Step 7: Verify validation messages
  await expect(page.locator('body'))
    .toContainText('First Name must be between 1 and 32 characters!');

  await expect(page.locator('body'))
    .toContainText('Last Name must be between 1 and 32 characters!');

  await expect(page.locator('body'))
    .toContainText('Address must be between 3 and 128 characters!');

  await expect(page.locator('body'))
    .toContainText('City must be between 2 and 128 characters!');

  await expect(page.locator('body'))
    .toContainText('Please select a region / state');

  // Step 8: Verify address is not added
  await expect(page).toHaveURL(/address\/add/);

});