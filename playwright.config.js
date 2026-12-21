import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./src/tests/e2e",

  use: {
    browserName: "chromium",
    headless: true,
    baseURL: "http://127.0.0.1:5501",
  },

  webServer: {
    command: "npx http-server . -p 5501",
    url: "http://127.0.0.1:5501",
    reuseExistingServer: !process.env.CI,
  },
});
