import { Page, Locator } from "@playwright/test";

export class AccountSummaryPageObjects {
  page: Page;
  message_welcome: Locator;
  label_account_number: Locator;
  value_account_number: Locator;
  label_available_balance: Locator;
  value_available_balance: Locator;
  button_Transfer_Money: Locator;
  button_View_Transactions: Locator;
  button_Logout: Locator;

  constructor(page: Page) {
    this.page = page;
    this.message_welcome = page.getByRole("heading", {
      name: "Welcome, Admin!",
    });
    this.label_account_number = page.getByText("Account Number");
    this.value_account_number = page.locator("#accountNumber");
    this.label_available_balance = page.getByText("Available Balance");
    this.value_available_balance = page.locator("#accountBalance");
    this.button_Transfer_Money = page.getByRole("button", {
      name: "Transfer Money",
    });
    this.button_View_Transactions = page.getByRole("button", {
      name: "View Transactions",
    });
    this.button_Logout = page.getByRole("button", { name: "Logout" });
  }
  async verifyWelcomeMessage(): Promise<string | null> {
    return await this.message_welcome.textContent();
  }
  async verifyAccountNumberLabel(): Promise<string> {
    return (await this.label_account_number.textContent()) ?? "";
  }
  async verifyAccountNumberValue(): Promise<string> {
    return (await this.value_account_number.textContent()) ?? "";
  }
  async verifyAvailableBalanceLabel(): Promise<string> {
    return (await this.label_available_balance.textContent()) ?? "";
  }
  async verifyAvailableBalanceValue(): Promise<string> {
    return (await this.value_available_balance.textContent()) ?? "";
  }
  async verifyTransferMoneyButtonLabel(): Promise<string> {
    return (await this.button_Transfer_Money.textContent()) ?? "";
  }
  async verifyViewTransactionsButtonLabel(): Promise<string> {
    return (await this.button_View_Transactions.textContent()) ?? "";
  }
  async verifyLogoutButtonLabel(): Promise<string> {
    return (await this.button_Logout.textContent()) ?? "";
  }
  async clickOnTransferMoneyButton() {
    await this.button_Transfer_Money.click();
  }
  async clickOnViewTransactionsButton() {
    await this.button_View_Transactions.click();
  }
  async clickOnLogoutButton() {
    await this.button_Logout.click();
  }
}
