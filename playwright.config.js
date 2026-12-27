const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: ".",
  testMatch: ["e2e/*.spec.js", "server.integration.test.js"],
  use: {
    baseURL: "http://127.0.0.1:4173",
    browserName: "chromium",
  },
  webServer: {
    command: "./start-server.sh",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !process.env.CI,
  },
});
