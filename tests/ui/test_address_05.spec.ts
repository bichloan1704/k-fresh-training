import { test, expect } from '@playwright/test';

test('Add new address', async ({ page }) => {
  // Step 1: Open login page
  await page.goto(
    'https://ecommerce-playground.lambdatest.io/index.php?route=account/login'
  );

  // Step 2: Login account
  await page.getByRole('textbox', { name: 'E-Mail Address' }).fill(
    'bichloanqb455@gmail.com'
  );

  await page.getByRole('textbox', { name: 'Password' }).fill('12345');

  await page.getByRole('button', { name: 'Login' }).click();

  // Step 3: Go to Address Book
  await page.getByRole('link', { name: ' Address Book' }).click();

  // Step 4: Click New Address
  await page.getByRole('link', { name: 'New Address' }).click();

  // Step 5: Fill address form
  await page.getByRole('textbox', { name: 'First Name*' }).fill('Nguyen');

  await page.getByRole('textbox', { name: 'Last Name*' }).fill('Loan');

  await page.getByRole('textbox', { name: 'Company' }).fill('kyanon');

  await page.getByRole('textbox', { name: 'Address 1*' }).fill('123 ho ty');

  await page.getByRole('textbox', { name: 'Address 2' }).fill('23 hcm');

  await page.getByRole('textbox', { name: 'City*' }).fill('dn');

  await page.getByRole('textbox', { name: 'Post Code*' }).fill('45');

  // Step 6: Select country and region
  await page.getByLabel('Country').selectOption('219');

  await page.getByLabel('Region / State').selectOption('3468');

    await page.getByLabel('Country').selectOption('223');

  await page.getByLabel('Region / State').selectOption('3630');

});