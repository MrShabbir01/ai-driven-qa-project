// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { requireToolshopBaseUrl } from './src/config/environment.js';

const envFilePath = fileURLToPath(new URL('./.env', import.meta.url));
if (existsSync(envFilePath)) {
  process.loadEnvFile(envFilePath);
}

const baseURL = process.env.TOOLSHOP_BASE_URL
  ? requireToolshopBaseUrl()
  : undefined;
const authenticationSetupFlag = process.env.TOOLSHOP_AUTH_SETUP_ENABLED?.trim().toLowerCase();
if (authenticationSetupFlag && !['true', 'false'].includes(authenticationSetupFlag)) {
  throw new Error('TOOLSHOP_AUTH_SETUP_ENABLED must be true or false.');
}

const authenticationSetupEnabled = authenticationSetupFlag === 'true';
if (authenticationSetupEnabled && !baseURL) {
  throw new Error('TOOLSHOP_BASE_URL is required when TOOLSHOP_AUTH_SETUP_ENABLED=true.');
}

const authenticationStorageStatePath = fileURLToPath(
  new URL('./playwright/.auth/toolshop-user.json', import.meta.url),
);

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    ...(baseURL ? { baseURL } : {}),

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    ...(authenticationSetupEnabled
      ? [
          {
            name: 'auth-setup',
            testMatch: /auth\.setup\.js/,
            retries: 0,
            use: {
              ...devices['Desktop Chrome'],
              trace: 'off',
              screenshot: 'off',
              video: 'off',
            },
          },
          {
            name: 'authenticated-chromium',
            testMatch: '**/authenticated/**/*.spec.js',
            dependencies: ['auth-setup'],
            use: {
              ...devices['Desktop Chrome'],
              storageState: authenticationStorageStatePath,
            },
          },
        ]
      : []),
    {
      name: 'api',
      testMatch: '**/api/**/*.spec.js',
      retries: 0,
    },
    {
      name: 'chromium',
      testIgnore: [/auth\.setup\.js/, '**/api/**/*.spec.js', '**/authenticated/**/*.spec.js'],
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      testIgnore: [/auth\.setup\.js/, '**/api/**/*.spec.js', '**/authenticated/**/*.spec.js'],
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      testIgnore: [/auth\.setup\.js/, '**/api/**/*.spec.js', '**/authenticated/**/*.spec.js'],
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

