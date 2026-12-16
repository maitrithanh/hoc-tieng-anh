import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./test/e2e",
  workers: 1,
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  outputDir: "../.qa-agent/logs/playwright",
  reporter: [
    ["list"],
    ["json", { outputFile: "../.qa-agent/logs/playwright/results.json" }],
  ],
  webServer: [
    {
      command: "php artisan serve",
      cwd: "../server",
      url: "http://127.0.0.1:8000/up",
      reuseExistingServer: true,
      timeout: 60_000,
    },
    {
      command: "npm run dev",
      url: "http://localhost:3000",
      reuseExistingServer: true,
      timeout: 120_000,
    },
  ],
});