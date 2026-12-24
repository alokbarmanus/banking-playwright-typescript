# Banking Playwright TypeScript

UI test automation suite for a Banking web application using **Playwright** and **TypeScript** with Page Object Model design pattern.

## Tech Stack

- Playwright (TypeScript)
- TypeScript
- Node.js
- Page Object Model (POM)

## Project Structure

```
banking-playwright-typescript/
├── pages/
│   ├── LoginPageObjects.ts
│   ├── AccountSummaryPageObjects.ts
│   ├── TransferMoneyPageObjects.ts
│   └── ViewTransactionsPageObject.ts
├── tests/
│   ├── loginPageTest.spec.ts
│   ├── AccountSummaryPageTest.spec.ts
│   ├── TransferMoneyPageTest.spec.ts
│   └── ViewTransactionsPageTest.spec.ts
├── playwright.config.ts
└── package.json
```

## Test Coverage

| Test File | Scenario |
|---|---|
| loginPageTest.spec.ts | Verify login page elements and successful login |
| AccountSummaryPageTest.spec.ts | Verify account summary page elements and values |
| TransferMoneyPageTest.spec.ts | Verify transfer money flow and success message |
| ViewTransactionsPageTest.spec.ts | Verify transaction history table headers and row data |

## Prerequisites

1. Node.js installed
2. WireMock running on port 8089
3. Banking web app running on port 3000

## Setup

```bash
npm install
npx playwright install chromium
```

## Run Tests

```bash
npx playwright test
```

## Key Concepts Demonstrated

- Page Object Model — locators and actions separated from test logic
- AriaRole locators — `getByRole()` aligned with accessibility standards
- Auto-wait — Playwright waits for elements automatically
- Table iteration — `getByRole("columnheader")`, `getByRole("row")`, `getByRole("cell")`
- TypeScript async/await with Promise return types
- `toEqual()` for array assertions

## Related Repositories

- [banking-selenium-api-java](https://github.com/alokbarmanus/banking-selenium-api-java) — Selenium + Java + WireMock + REST Assured
- [banking-playwright-java](https://github.com/alokbarmanus/banking-playwright-java) — Playwright + Java
