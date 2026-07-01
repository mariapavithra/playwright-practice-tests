# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A Playwright + TypeScript end-to-end test suite targeting the public demo site https://www.saucedemo.com/ (Swag Labs). There is no application source code here — only test code that drives a remote site. No `package.json` scripts are defined; use the `npx playwright` CLI directly.

## Commands

- Run all tests: `npx playwright test`
- Run a single test file: `npx playwright test tests/saucedemo.spec.ts`
- Run a single test by name: `npx playwright test -g "Login with valid credentials"`
- Run in a specific browser project: `npx playwright test --project=chromium` (also `firefox`, `webkit`)
- Debug/headed mode: `npx playwright test --headed` or `npx playwright test --debug`
- View the last HTML report: `npx playwright show-report`
- Install browser binaries (first-time setup): `npx playwright install`

There is no linter or type-check script configured; TypeScript is compiled implicitly by Playwright's test runner using `tsconfig.json`.

## Architecture

The suite follows the Page Object Model, wired together with Playwright fixtures:

- `pages/` — Page Object classes wrapping a Playwright `Page`. Each exposes a `goto()` and domain actions/locators (e.g. `pages/login.ts`'s `LoginPage.login()`, `pages/product.ts`'s `ProductPage`).
- `fixtures/` — custom Playwright fixtures (`test.extend`) that instantiate page objects and perform setup before yielding to the test, e.g. `fixtures/login.ts` provides a `loggedInPage` fixture that logs in as `standard_user` before handing back the `Page`; `fixtures/product.ts` provides a `productPage` fixture that navigates to the inventory page first.
- `tests/` — spec files import `test`/`expect` from the relevant fixture module (not directly from `@playwright/test`) so the custom fixtures are available, e.g. `import { test } from '../fixtures/login'`.

When adding a new test area, follow the existing pattern: add a Page Object in `pages/`, a fixture in `fixtures/` that wires it up, then a spec in `tests/` that imports `test`/`expect` from that fixture module.

Note: `pages/product.ts` (`addToCart`) and its usage are currently stubbed with `TODO` comments and not yet implemented.

## Configuration notes (`playwright.config.ts`)

- `testDir` is `./tests`; tests run `fullyParallel`.
- Three browser projects are configured: chromium, firefox, webkit (mobile/branded-browser projects are present but commented out).
- `trace: 'on'` — traces are always collected (view with `npx playwright show-report` or `npx playwright show-trace`).
- No `baseURL` is set, so specs call `page.goto()` with full URLs.
- CI (`.github/workflows/playwright.yml`) runs on push/PR to `main`/`master` via `npx playwright test` after `npm ci` and `npx playwright install --with-deps`, and uploads the HTML report as an artifact.
