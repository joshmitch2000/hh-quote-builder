import { defineConfig } from "@playwright/test";

/**
 * E2E against a real site, read-only (never submits the form).
 * BASE_URL=https://himandhermusic.com npx playwright test
 */
export default defineConfig({
  testDir: "./e2e",
  timeout: 30000,
  retries: 1,
  use: { baseURL: process.env.BASE_URL || "https://staging.himandhermusic.com" },
});
