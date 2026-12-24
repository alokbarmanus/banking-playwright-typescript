import { Page, Locator } from "@playwright/test";

export class LoginPageObjects {
  page: Page;
  child_header: Locator;
  username_input: Locator;
  password_input: Locator;
  login_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.child_header = page.getByRole("heading", { name: "Online Banking" });
    this.username_input = page.getByPlaceholder("Username");
    this.password_input = page.getByPlaceholder("Password");
    this.login_button = page.getByRole("button", { name: "Login" });
  }

  async verifyChildHeaderOnlineBanking(): Promise<string> {
    await this.child_header.waitFor();
    return (await this.child_header.textContent()) ?? "";
  }

  async enterUsername(username: string) {
    await this.username_input.fill(username);
  }

  async enterPassword(password: string) {
    await this.password_input.fill(password);
  }

  async clickLogin() {
    await this.login_button.click();
  }

  async successfullyLoginToApplication(
    username: string,
    password: string,
  ): Promise<void> {
    await this.username_input.fill(username);
    await this.password_input.fill(password);
    await this.login_button.click();
  }
}
