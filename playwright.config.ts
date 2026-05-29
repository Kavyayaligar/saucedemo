import { defineConfig } from '@playwright/test';

export default defineConfig({

  testDir: './src/tests',

  fullyParallel: true,

  reporter: 'html',

  use: {

    headless: false,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'on-first-retry'
  }
});