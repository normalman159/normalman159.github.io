const { test, expect } = require("@playwright/test");
const { preparePage, stabilizeVisuals } = require("./helpers");

const pages = [
  { path: "/", id: "home" },
  { path: "/projects/", id: "projects" },
  { path: "/publications/", id: "publications" },
  { path: "/cv/", id: "cv" },
  { path: "/repositories/", id: "repositories" },
];

for (const theme of ["light", "dark"]) {
  for (const { path, id } of pages) {
    test(`${id} (${theme})`, async ({ page }) => {
      await preparePage(page, theme);
      const response = await page.goto(path);
      expect(response.ok()).toBeTruthy();
      await expect(page.getByRole("main")).toBeVisible();
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await stabilizeVisuals(page);

      await expect(page).toHaveScreenshot(`${id}-${theme}.png`, { fullPage: true });
    });
  }
}
