# Playwright + Appium Integrated Framework

This is a starter framework that allows you to use the **Playwright Test Runner** to execute **Appium (Mobile)** tests.

## Why this architecture?
- **Runner**: Playwright (`@playwright/test`) handles execution (parallelism, retries, reporting, VS Code extension).
- **Driver**: WebdriverIO (`webdriverio`) handles the communication with the Mobile Device via Appium.

## Prerequisites
1. **Node.js**: Installed.
2. **Appium**: Installed globally (`npm install -g appium`).
3. **Appium Driver**: Installed (e.g., `appium driver install uiautomator2` for Android).
4. **Java (JDK)**: Required for Android.
5. **Android SDK**: Configured (ANDROID_HOME set).

## Setup
1. Unzip this project.
2. Open terminal in this folder.
3. Install dependencies:
   ```bash
   npm install
   ```

## Configuration
Open `src/fixtures/base.ts` and update the `capabilities` object:
- **`appium:deviceName`**: Run `adb devices` to get your ID.
- **`appium:appPackage`**: The package name of the app you want to test.
- **`appium:appActivity`**: The main activity of the app.
- OR provide `appium:app` path to an APK file.

## Running Tests
1. Start the Appium server in a separate terminal:
   ```bash
   appium
   ```
2. Run the tests using Playwright:
   ```bash
   npx playwright test
   ```

## Writing Tests
Look at `src/tests/mobile.spec.ts`.
You use the `driver` object which is a WebdriverIO browser object.
- Selectors: `await driver.$('~accessibility-id')` or `await driver.$('//xpath')`
- Actions: `.click()`, `.setValue()`, `.getText()`
- Assertions: You can use Playwright's `expect(val).toBe(...)`.
