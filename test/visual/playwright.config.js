const path = require("path");
const { devices } = require("@playwright/test");

const repoRoot = path.resolve(__dirname, "../..");

const siteURL = "http://127.0.0.1:4000";
const prebuilt = process.env.PLAYWRIGHT_PREBUILT === "true";

module.exports = {
  testDir: __dirname,
  timeout: 120000,
  expect: {
    timeout: 10000,
    toHaveScreenshot: {
      animations: "disabled",
      maxDiffPixelRatio: 0.02,
    },
  },
  use: {
    baseURL: siteURL,
    ...(prebuilt ? { browserName: "chromium" } : {}),
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: {
    command: prebuilt
      ? "python -m http.server 4000 --bind 127.0.0.1 --directory _site"
      : 'bundle exec jekyll serve --host 127.0.0.1 --port 4000 --baseurl "" --no-watch --quiet',
    cwd: repoRoot,
    url: siteURL,
    reuseExistingServer: !process.env.CI,
    timeout: 300000,
  },
  projects: [
    {
      name: "desktop",
      use: {
        viewport: { width: 1366, height: 1800 },
      },
    },
    {
      name: "mobile",
      use: {
        ...devices["iPhone 12"],
      },
    },
  ],
};
