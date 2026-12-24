import { Page, Locator } from "@playwright/test";

export class ViewTransactionsPageObject {
  page: Page;
  header_TransactionHistory: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header_TransactionHistory = page.getByRole("heading", {
      name: "Transaction History",
    });
  }
}
