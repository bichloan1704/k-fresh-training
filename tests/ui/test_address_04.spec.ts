import { test, expect } from '@playwright/test';

test('TC_AB_004 - Delete existing address', async ({ page }) => {

  // Step 1: Go to Login Page
  await page.goto(
    'https://ecommerce-playground.lambdatest.io/index.php?route=account/login'
  );

  // Step 2: Login
  await page.fill('#input-email', 'bichloanqb455@gmail.com');
  await page.fill('#input-password', '12345');
  await page.click('input[value="Login"]');

  // Step 3: Go to Address Book page
  await page.goto(
    'https://ecommerce-playground.lambdatest.io/index.php?route=account/address'
  );

  await page.waitForLoadState('networkidle');

  // Step 4: Verify Delete button exists
  const deleteBtn = page.locator('a[href*="address/delete"]').first();

  await expect(deleteBtn).toBeVisible();

  // Step 5: Click Delete button
  await deleteBtn.click();

  // If confirm popup appears
  page.on('dialog', async dialog => {
    await dialog.accept();
  });

  // Step 6: Verify success message
  await expect(page.locator('body'))
    .toContainText('Your address has been successfully deleted');

  // Step 7: Refresh page
  await page.reload();

  // Step 8: Verify deleted address removed
//   await expect(page.locator('body'))
//     .not.toContainText('Loan');

});