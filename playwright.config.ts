import { defineConfig, devices } from "@playwright/test";

/**
 * Browser tests run against the deployed GitHub Pages site after deployment.
 * Keep the desktop and mobile checks on the real public URL.
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  retries: 2,
  reporter: "list",
  timeout: 30_000,
  use: {
    baseURL: "https://torresbig.github.io/wfl-tower/",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop-chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 1000 } },
    },
    {
      name: "mobile-chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
  ],
});
