import { test, expect } from "@playwright/test";
import { LoginPageObjects } from "../pages/LoginPageObjects";
import { AccountSummaryPageObjects } from "../pages/AccountSummaryPageObjects";

test("verify account summary page elements", async ({ page }) => {
  const loginPageObjects = new LoginPageObjects(page);
  const accountSummaryPageObjects = new AccountSummaryPageObjects(page);

  await page.goto("/");
  expect(await loginPageObjects.verifyChildHeaderOnlineBanking()).toBe(
    "Online Banking",
  );
  await loginPageObjects.successfullyLoginToApplication("Admin", "admin123");
  expect(await accountSummaryPageObjects.verifyWelcomeMessage()).toBe(
    "Welcome, Admin!",
  );
  expect(await accountSummaryPageObjects.verifyAccountNumberLabel()).toBe(
    "Account Number",
  );
  expect(await accountSummaryPageObjects.verifyAccountNumberValue()).toBe(
    "ACC-00123456",
  );
  expect(await accountSummaryPageObjects.verifyAvailableBalanceLabel()).toBe(
    "Available Balance",
  );
  expect(await accountSummaryPageObjects.verifyAvailableBalanceValue()).toBe(
    "$5,250.00",
  );
  expect(await accountSummaryPageObjects.verifyTransferMoneyButtonLabel()).toBe(
    "Transfer Money",
  );
  expect(
    await accountSummaryPageObjects.verifyViewTransactionsButtonLabel(),
  ).toBe("View Transactions");
  expect(await accountSummaryPageObjects.verifyLogoutButtonLabel()).toBe(
    "Logout",
  );
});
