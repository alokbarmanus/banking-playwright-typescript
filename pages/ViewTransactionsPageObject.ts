import { Page, Locator } from "@playwright/test";

export class ViewTransactionsPageObject {
  page: Page;
  header_TransactionHistory: Locator;
  table_columnHeaders: Locator;
  table_rows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header_TransactionHistory = page.getByRole("heading", {
      name: "Transaction History",
    });
    this.table_columnHeaders = page.getByRole("columnheader");
    this.table_rows = page.getByRole("row");
  }

  async verifyPageHeader(): Promise<string> {
    await this.header_TransactionHistory.waitFor();
    return (await this.header_TransactionHistory.textContent()) ?? "";
  }

  async getColumnHeaders(): Promise<string[]> {
    return await this.table_columnHeaders.allTextContents();
  }

  async getRowData(rowIndex: number): Promise<string[]> {
    return await this.table_rows.nth(rowIndex).getByRole("cell").allTextContents();
  }
}
