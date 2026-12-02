import { defineConfig, devices } from '@playwright/test';

// End-to-end tests run against the production build, served under the same
// sub-path GitHub Pages uses. Run `npm run build` first.
// Set PW_CHANNEL=chrome to use an installed Google Chrome instead of the
// Chromium that `npx playwright install chromium` downloads.
const PORT = 4173;
export default defineConfig({
  testDir: 'e2e',
  timeout: 30_000,
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}/roadie-smartstack/`,
    ...devices['Pixel 7'],
    channel: process.env.PW_CHANNEL || undefined,
    serviceWorkers: 'allow',
  },
  webServer: {
    command: 'node scripts/serve-subpath.mjs',
    url: `http://localhost:${PORT}/roadie-smartstack/`,
    reuseExistingServer: !process.env.CI,
    env: { PORT: String(PORT) },
  },
});
