import { test, expect } from "@playwright/test";
import { LoginPageObjects } from "../pages/LoginPageObjects";
import { AccountSummaryPageObjects } from "../pages/AccountSummaryPageObjects";

test("Successfully Loging To Application", async ({ page }) => {
  const loginPageObjects = new LoginPageObjects(page);
  const accountSummaryPageObjects = new AccountSummaryPageObjects(page);
  await page.goto("/");
  await expect(page).toHaveTitle("JPMC Banking Login");
  expect(await loginPageObjects.verifyChildHeaderOnlineBanking()).toBe(
    "Online Banking",
  );
  await expect(loginPageObjects.username_input).toBeEnabled();
  await expect(loginPageObjects.password_input).toBeEnabled();
  await expect(loginPageObjects.login_button).toHaveText("Login");
  await loginPageObjects.enterUsername("Admin");
  await loginPageObjects.enterPassword("admin123");
  await loginPageObjects.clickLogin();
  expect(await accountSummaryPageObjects.verifyWelcomeMessage()).toBe(
    "Welcome, Admin!",
  );
});
