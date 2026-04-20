import { test, expect } from '@playwright/test';

test('TC_AB_003 - Edit existing address information', async ({ page }) => {

  // Step 1: Go to website
  await page.goto('https://ecommerce-playground.lambdatest.io/');

  // Step 2: Open My Account and Login
  await page.getByRole('button', { name: ' My account' }).click();
  await page.getByRole('button', { name: ' My account' }).click();

  // Step 3: Enter login credentials
  await page.getByRole('textbox', { name: 'E-Mail Address' })
    .fill('bichloanqb455@gmail.com');

  await page.getByRole('textbox', { name: 'Password' })
    .fill('12345');

  await page.getByRole('button', { name: 'Login' }).click();

  // Step 4: Go to Address Book
  await page.getByRole('link', { name: ' Address Book' }).click();

  // Step 5: Click first Edit button
  await page.getByRole('link', { name: 'Edit' }).first().click();

  // Step 6: Update address information
  await page.getByRole('textbox', { name: 'First Name*' })
    .fill('Bíchdbbb');

  await page.getByRole('textbox', { name: 'Last Name*' })
    .fill('Loanutt');

  await page.getByRole('textbox', { name: 'Company' })
    .fill('VKUdc');

  await page.getByRole('textbox', { name: 'Address 1*' })
    .fill('123 nguyen van linh');

  await page.getByRole('textbox', { name: 'Address 2' })
    .fill('hcm');

  await page.getByRole('textbox', { name: 'City*' })
    .fill('da nang ct');

  await page.getByRole('textbox', { name: 'Post Code*' })
    .fill('7290');

  // Step 7: Select Country and Region
  await page.getByLabel('Country').selectOption('220');
  await page.getByLabel('Region / State').selectOption('3495');

  // Step 8: Click Continue
  await page.getByRole('button', { name: 'Continue' }).click();

  // Step 9: Verify success message
  await expect(page.locator('body'))
    .toContainText('Your address has been successfully updated');

});