import { Page, Locator } from '@playwright/test';

export class OrdersPage {
  readonly page: Page;
  readonly ordersTable: Locator;
  readonly errorAlert: Locator;
  readonly newOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.ordersTable = page.locator('[data-testid="orders-table"]');
    this.newOrderButton = page.locator('[data-testid="new-order-btn"]');

    this.errorAlert = page.locator('[data-testid="nyxn-alert-error"]');
  }

  async goto() {
    await this.page.goto('/orders');
  }

  async getAlertText(): Promise<string | null> {
    return this.errorAlert.textContent();
  }
}