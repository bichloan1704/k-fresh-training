import { Page, expect } from '@playwright/test';
import { addressLocator } from '../locators/address.locators';

export class AddressPage {
  constructor(private page: Page) {}

  async gotoAddressBook() {
    await this.page.goto(
      'https://ecommerce-playground.lambdatest.io/index.php?route=account/address'
    );
  }

  async clickNewAddress() {
    await this.page.click(addressLocator.newAddressBtn);
  }

  async fillAddressForm(data: any) {
    await this.page.fill(addressLocator.firstName, data.firstName);
    await this.page.fill(addressLocator.lastName, data.lastName);
    await this.page.fill(addressLocator.company, data.company);
    await this.page.fill(addressLocator.address1, data.address1);
    await this.page.fill(addressLocator.address2, data.address2);
    await this.page.fill(addressLocator.city, data.city);
    await this.page.fill(addressLocator.postCode, data.postCode);

    await this.page.selectOption(addressLocator.country, {
      label: data.country
    });

    await this.page.waitForTimeout(1000);

    await this.page.selectOption(addressLocator.region, {
      label: data.region
    });
  }

  async clickContinue() {
    await this.page.click(addressLocator.continueBtn);
  }

  async verifySuccessMessage() {
    await expect(this.page.locator(addressLocator.successMessage))
      .toContainText('Your address has been successfully added');
  }
}