import { Page, Locator } from "@playwright/test";

export class TransferMoneyPageObjects {
  page: Page;
  header_TransferMoney: Locator;
  input_ToAccountNumber: Locator;
  input_Amount: Locator;
  button_SubmitTransfer: Locator;
  button_Back: Locator;
  success_TransferSuccessful: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header_TransferMoney = page.getByRole("heading", {
      name: "Transfer Money",
    });
    this.input_ToAccountNumber = page.getByRole("textbox", {
      name: "To Account Number",
    });
    this.input_Amount = page.getByPlaceholder("Amount");
    this.button_SubmitTransfer = page.getByRole("button", {
      name: "Submit Transfer",
    });
    this.button_Back = page.getByRole("button", { name: "Back" });
    this.success_TransferSuccessful = page.locator("#transferSuccess");
  }

  async verifyTransferMoneyHeader(): Promise<string> {
    return (await this.header_TransferMoney.textContent()) ?? "";
  }

  async isToAccountNumberTextFieldEnabled(): Promise<boolean> {
    return await this.input_ToAccountNumber.isEnabled();
  }

  async isAmountTextFieldEnabled(): Promise<boolean> {
    return await this.input_Amount.isEnabled();
  }

  async verifySubmitTransferButtonLabel(): Promise<string> {
    return (await this.button_SubmitTransfer.textContent()) ?? "";
  }

  async verifyBackButtonLabel(): Promise<string> {
    return (await this.button_Back.textContent()) ?? "";
  }

  async clickOnSubmitTransferButton() {
    await this.button_SubmitTransfer.click();
  }

  async clickOnBackButton() {
    await this.button_Back.click();
  }

  async submitMoneyTransfer(accountNumber: string, amount: string) {
    await this.input_ToAccountNumber.fill(accountNumber);
    await this.input_Amount.fill(amount);
    await this.button_SubmitTransfer.click();
  }

  async verifyTransferSuccessfulMessage(): Promise<string> {
    return (await this.success_TransferSuccessful.textContent()) ?? "";
  }
}
