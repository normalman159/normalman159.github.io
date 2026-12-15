const { test, expect } = require("@playwright/test");
const { preparePage } = require("./helpers");

const mainPages = [
  { path: "/publications/", content: ".publication-index" },
  { path: "/projects/", content: ".project-index" },
  { path: "/cv/", content: ".personal-cv" },
];

test.beforeEach(async ({ page }) => {
  await preparePage(page);
  const response = await page.goto("/");
  expect(response.status()).toBe(200);
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.locator(".home-overview")).toBeVisible();
});

for (const { path, content } of mainPages) {
  test(`opens ${path} from the main navigation`, async ({ page }, testInfo) => {
    const menu = page.locator("#navbarNav");
    if (testInfo.project.name === "mobile") {
      const toggle = page.getByRole("button", { name: "Toggle navigation" });
      await expect(menu).toBeHidden();
      await toggle.click();
      await expect(toggle).toHaveAttribute("aria-expanded", "true");
    }

    const [response] = await Promise.all([
      page.waitForResponse((response) => response.request().isNavigationRequest() && new URL(response.url()).pathname === path),
      menu.locator(`a[href="${path}"]`).click(),
    ]);
    expect(response.status()).toBe(200);
    await expect(page).toHaveURL(new URL(path, testInfo.project.use.baseURL).href);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.locator(content)).toBeVisible();
  });
}
