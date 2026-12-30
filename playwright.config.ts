import { defineConfig } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL;

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: baseURL || "http://127.0.0.1:4321",
    channel: process.env.PLAYWRIGHT_CHANNEL,
  },
  webServer: baseURL ? undefined : {
    command: "npm run dev -- --host 127.0.0.1 --port 4321",
    port: 4321,
    reuseExistingServer: !process.env.CI,
  },
});
