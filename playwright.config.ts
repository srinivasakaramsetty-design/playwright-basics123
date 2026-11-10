import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,

  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },

  reporter: [
    ['list'],
    ['html'],
    ['allure-playwright']
  ],

  projects: [
    {
      name: 'login',
      testMatch: 'login.spec.ts'
    },
    {
      name: 'contact',
      testMatch: 'contact.spec.ts',
      dependencies: ['login']
    },
    {
      name: 'add-cart',
      testMatch: 'addcart.spec.ts',
      dependencies: ['contact']
    }
  ]
});