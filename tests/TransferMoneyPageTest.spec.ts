import { test, expect } from "@playwright/test";
import { LoginPageObjects } from "../pages/LoginPageObjects";
import { AccountSummaryPageObjects } from "../pages/AccountSummaryPageObjects";
import { TransferMoneyPageObjects } from "../pages/TransferMoneyPageObjects";

test("Verify Transfer Money Page Elements", async ({ page }) => {
  const loginPageObjects = new LoginPageObjects(page);
  const accountSummaryPageObjects = new AccountSummaryPageObjects(page);
  const transferMoneyPageObjects = new TransferMoneyPageObjects(page);
  await page.goto("/");
  expect(await loginPageObjects.verifyChildHeaderOnlineBanking()).toBe(
    "Online Banking",
  );
  await loginPageObjects.successfullyLoginToApplication("Admin", "admin123");
  expect(await accountSummaryPageObjects.verifyWelcomeMessage()).toBe(
    "Welcome, Admin!",
  );
  await accountSummaryPageObjects.clickOnTransferMoneyButton();
  expect(await transferMoneyPageObjects.verifyTransferMoneyHeader()).toBe(
    "Transfer Money",
  );
  expect(
    await transferMoneyPageObjects.isToAccountNumberTextFieldEnabled(),
  ).toBe(true);
  expect(await transferMoneyPageObjects.isAmountTextFieldEnabled()).toBe(true);
  expect(await transferMoneyPageObjects.verifySubmitTransferButtonLabel()).toBe(
    "Submit Transfer",
  );
  expect(await transferMoneyPageObjects.verifyBackButtonLabel()).toBe("Back");
});
test("Successfully Money Transfer Test", async ({ page }) => {
  const loginPageObjects = new LoginPageObjects(page);
  const accountSummaryPageObjects = new AccountSummaryPageObjects(page);
  const transferMoneyPageObjects = new TransferMoneyPageObjects(page);
  await page.goto("/");
  expect(await loginPageObjects.verifyChildHeaderOnlineBanking()).toBe(
    "Online Banking",
  );
  await loginPageObjects.successfullyLoginToApplication("Admin", "admin123");
  expect(await accountSummaryPageObjects.verifyWelcomeMessage()).toBe(
    "Welcome, Admin!",
  );
  await accountSummaryPageObjects.clickOnTransferMoneyButton();
  expect(await transferMoneyPageObjects.verifyTransferMoneyHeader()).toBe(
    "Transfer Money",
  );
  await transferMoneyPageObjects.submitMoneyTransfer("1234567890", "100");
  expect(await transferMoneyPageObjects.success_TransferSuccessful).toHaveText(
    "Transfer successful!",
  );
});
