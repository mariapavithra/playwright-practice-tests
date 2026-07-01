import { Page } from '@playwright/test';

export class SettingsPage {
  constructor(public page: Page) {}

  async goto() {
    await this.page.goto('https://www.saucedemo.com/settings.html');
  }

  async updateUsername(username: string) {
    // TODO: fill in the username field once the settings page markup is known.
  }

  async save() {
    // TODO: click the save button once the settings page markup is known.
  }
}
