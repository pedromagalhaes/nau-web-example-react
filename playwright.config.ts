import { defineConfig, devices } from '@playwright/test'
export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: 'http://127.0.0.1:4190' },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'mobile', use: devices['Pixel 7'] },
  ],
  webServer: {
    command: 'pnpm run preview --host 127.0.0.1 --port 4190 --strictPort',
    url: 'http://127.0.0.1:4190',
  },
})
