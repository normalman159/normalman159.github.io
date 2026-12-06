const { test, expect } = require("@playwright/test");
const { preparePage } = require("./helpers");

test.beforeEach(async ({ page }) => {
  await preparePage(page);
});

test("publication abstract opens and closes with the keyboard", async ({ page }) => {
  await page.goto("/publications/");

  const trigger = page.locator(".publications a.abstract").first();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  const panelId = await trigger.getAttribute("aria-controls");
  const panel = page.locator(`[id="${panelId}"]`);

  await trigger.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toHaveClass(/\bopen\b/);

  await trigger.press("Space");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(panel).not.toHaveClass(/\bopen\b/);
});

test("mobile navbar can expand and collapse", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "The navigation toggle is visible on mobile.");

  await page.goto("/");
  const toggle = page.locator(".navbar-toggler");
  const nav = page.locator("#navbarNav");

  await expect(nav).toBeHidden();
  await toggle.click();
  await expect(nav).toBeVisible();
  await toggle.click();
  await expect(nav).toBeHidden();
});

test("repository cards load with deterministic fixtures", async ({ page }) => {
  await page.goto("/repositories/");

  const stats = page.locator(".repositories img").first();
  await expect(stats).toBeVisible();
  await expect.poll(() => stats.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
});
