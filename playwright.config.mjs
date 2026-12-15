import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.mjs',
  // the visual suite compares with a local baseline build (npm run baseline); not on CI
  testIgnore: process.env.CI ? ['visual.spec.mjs'] : [],
  fullyParallel: true,
  workers: process.env.CI ? 4 : 6,
  timeout: 90_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  globalSetup: './tests/support/global-setup.mjs',
  use: {
    browserName: 'chromium',
    // GitHub's ubuntu-latest runners pre-install Google Chrome, avoiding a 20s+ browser download.
    channel: process.env.CI ? 'chrome' : undefined,
    deviceScaleFactor: 1,
  },
  webServer: [
    {
      command: 'node tests/support/static-server.mjs _site 8080',
      port: 8080,
      reuseExistingServer: !process.env.CI,
    },
    ...(process.env.CI ? [] : [{
      command: 'node tests/support/static-server.mjs .baseline/_site 8081',
      port: 8081,
      reuseExistingServer: true,
    }]),
  ],
});
