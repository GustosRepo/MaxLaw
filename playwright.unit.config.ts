import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/contact-server.spec.ts',
  workers: 1,
  reporter: 'list',
});
