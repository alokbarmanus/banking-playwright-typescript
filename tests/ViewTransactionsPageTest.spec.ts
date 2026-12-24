import { test, expect } from "@playwright/test";
import { LoginPageObjects } from "../pages/LoginPageObjects";
import { AccountSummaryPageObjects } from "../pages/AccountSummaryPageObjects";
import { ViewTransactionsPageObject } from "../pages/ViewTransactionsPageObject";

test("verify transaction history table", async ({ page }) => {
  const loginPage = new LoginPageObjects(page);
  const accountPage = new AccountSummaryPageObjects(page);
  const transactionsPage = new ViewTransactionsPageObject(page);

  await page.goto("/");
  await loginPage.successfullyLoginToApplication("Admin", "admin123");
  await accountPage.clickOnViewTransactionsButton();

  expect(await transactionsPage.verifyPageHeader()).toBe("Transaction History");

  const headers = await transactionsPage.getColumnHeaders();
  expect(headers).toEqual(["ID", "Type", "Amount", "Date"]);

  const row1 = await transactionsPage.getRowData(1);
  expect(row1).toEqual(["TXN001", "Transfer", "$100.00", "2026-12-20"]);

  const row2 = await transactionsPage.getRowData(2);
  expect(row2).toEqual(["TXN002", "Deposit", "$500.00", "2026-12-19"]);
});
