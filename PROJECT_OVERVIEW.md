# Project Overview

A Playwright + TypeScript end-to-end test suite targeting the public demo site
[saucedemo.com](https://www.saucedemo.com/) (Swag Labs). This repository contains only
test code — there is no application source to build or serve.

## Purpose

Exercise Swag Labs' core flows (login, product inventory, settings) using the
Page Object Model, with Playwright fixtures handling common setup like
authentication so individual specs stay focused on the behavior under test.

## Getting started

```
npm install
npx playwright install   # first-time browser binary setup
npx playwright test
```

No `baseURL` is configured, so specs and page objects call `page.goto()` with
full URLs.

## Running tests

| Task | Command |
|---|---|
| Run all tests | `npx playwright test` |
| Run one file | `npx playwright test tests/saucedemo.spec.ts` |
| Run by test name | `npx playwright test -g "Login with valid credentials"` |
| Run one browser | `npx playwright test --project=chromium` |
| Headed / debug | `npx playwright test --headed` / `npx playwright test --debug` |
| View last report | `npx playwright show-report` |

Traces are collected on every run (`trace: 'on'` in `playwright.config.ts`),
viewable via `npx playwright show-report` or `npx playwright show-trace`.

## Structure

```
pages/       Page Object classes wrapping a Playwright Page
fixtures/    test.extend() fixtures that wire up page objects and do setup
tests/       spec files, importing test/expect from a fixture module
```

### `pages/`

- **`login.ts`** — `LoginPage`: navigates to the site root and performs login
  (`login(username, password)`), waiting for the inventory page to load.
- **`product.ts`** — `ProductPage`: navigates to `/inventory.html`.
  `addToCart()` and `getProductTitle()` are stubbed with `TODO`s and not yet
  implemented.
- **`settings.ts`** — `SettingsPage`: navigates to `/settings.html`.
  `updateUsername()` and `save()` are stubbed with `TODO`s pending the real
  page markup.

### `fixtures/`

- **`login.ts`** — provides a `loggedInPage` fixture that logs in as
  `standard_user` / `secret_sauce` before handing back the `Page`.
- **`product.ts`** — provides a `productPage` fixture that instantiates
  `ProductPage` and navigates to the inventory page before the test runs.

### `tests/`

- **`saucedemo.spec.ts`** — imports `test`/`expect` from `fixtures/login`;
  covers page title verification and login with valid credentials.
- **`product.spec.ts`** — imports `test`/`expect` from `fixtures/product`;
  covers navigation to the inventory page (assertions for product details
  are not yet filled in).
- **`example.spec.ts`** — Playwright's default scaffolded spec against
  playwright.dev, unrelated to Swag Labs; safe to remove or repurpose.

## Adding a new test area

1. Add a Page Object in `pages/` exposing `goto()` plus domain actions/locators.
2. Add a fixture in `fixtures/` that instantiates the page object and performs
   any setup (e.g. navigation, login) before `use()`.
3. Add a spec in `tests/` that imports `test`/`expect` from that fixture
   module (not directly from `@playwright/test`).

## Configuration (`playwright.config.ts`)

- `testDir: './tests'`, tests run `fullyParallel`.
- Three browser projects: `chromium`, `firefox`, `webkit` (mobile and
  branded-browser projects are present but commented out).
- CI retries twice and runs with a single worker; local runs retry once.
- Reporter: `html`.

## CI

`.github/workflows/playwright.yml` runs on push/PR to `main`/`master`:
`npm ci` → `npx playwright install --with-deps` → `npx playwright test`,
then uploads the HTML report as a build artifact.

## Known gaps

- `ProductPage.addToCart()` and `getProductTitle()` are unimplemented.
- `SettingsPage.updateUsername()` and `save()` are unimplemented.
- `tests/example.spec.ts` is unrelated scaffold content from `npm init playwright`.
