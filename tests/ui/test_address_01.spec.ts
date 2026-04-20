import { test, expect } from '@playwright/test';

test('TC_01 - Add new address successfully', async ({ page }) => {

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

  // Step 5: Fill Address Form
  await page.fill('#input-firstname', 'Loan');
  await page.fill('#input-lastname', 'Bich');
  await page.fill('#input-company', 'ABC Corp');
  await page.fill('#input-address-1', '123 Nguyen Van Linh');
  await page.fill('#input-address-2', 'Apt 5');
  await page.fill('#input-city', 'Da Nang');
  await page.fill('#input-postcode', '550000');

  // Step 6: Select Country
  await page.selectOption('#input-country', { label: 'United States' });

  // Wait for Region/State load
  await page.waitForTimeout(1000);

  // Step 7: Select Region / State
  await page.selectOption('#input-zone', { label: 'California' });

  // Step 8: Choose Default Address = Yes
  await page.check('input[value="1"]');

  // Step 9: Click Continue
  await page.click('input[value="Continue"]');

  // Step 10: Verify success message
  await expect(page.locator('.alert-success'))
    .toContainText('Your address has been successfully added');

  // Step 11: Verify new address appears
  await expect(page.locator('body')).toContainText('Loan');
  await expect(page.locator('body')).toContainText('Bich');
  await expect(page.locator('body')).toContainText('Da Nang');
  await expect(page.locator('body')).toContainText('123 Nguyen Van Linh');

});