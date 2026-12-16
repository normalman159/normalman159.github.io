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

test("opens the MAPR publication project and copies its citation", async ({ page, context }, testInfo) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/publications/");
  const headingFont = await page.getByRole("heading", { level: 1 }).evaluate((heading) => getComputedStyle(heading).fontFamily);
  const bodyFont = await page.locator("body").evaluate((body) => getComputedStyle(body).fontFamily);
  const footerText = await page.getByRole("contentinfo").innerText();
  const entry = page.locator('[id="nhan2026retrieval"]');
  await expect(entry.getByRole("link", { name: "Paper", exact: true })).toHaveAttribute("href", "https://doi.org/10.1109/mapr72750.2026.11685790");
  await entry.getByRole("link", { name: "Website", exact: true }).click();

  await expect(page).toHaveURL(/\/research\/vietnamese-medical-qa\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Reasoning Distillation");
  await expect(page.locator("#navbar")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toHaveText(footerText);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("font-family", headingFont);
  await expect(page.locator(".publication-content p").first()).toHaveCSS("font-family", bodyFont);
  const authors = page.getByRole("list", { name: "Authors", exact: true });
  await expect(authors.getByRole("listitem")).toHaveText(["Tran Phuoc Thanh Nhan,", "Huynh Nguyen Phu,", "Truong Quoc Truong,", "Dang Van Thin"]);
  await expect(authors.locator("sup")).toHaveCount(0);
  await expect(page.getByText("Indicates Equal Contribution")).toHaveCount(0);
  await expect(page.getByRole("list", { name: "Three stages of RAFT training" })).toHaveCSS("display", "grid");
  await expect(page.getByRole("table")).toContainText("93.64%");
  await expect(page.getByRole("heading", { name: "Qualitative Analysis and Case Study", exact: true })).toBeVisible();
  const overExtrapolation = page.getByRole("region", { name: "Mitigating Over-extrapolation in Medical QA" });
  const discrimination = page.getByRole("region", { name: "Internal Context Discrimination" });
  await expect(overExtrapolation.getByText("Option D — incorrect", { exact: true })).toBeVisible();
  await expect(overExtrapolation.getByText("Option A — correct", { exact: true })).toBeVisible();
  await expect(discrimination.getByText("Option A — correct", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize().width);

  await page.getByRole("link", { name: "Cite", exact: true }).click();
  await expect(page).toHaveURL(/#bibtex$/);
  const copyButton = page.getByRole("button", { name: "Copy BibTeX" });
  await copyButton.focus();
  await copyButton.press("Enter");
  await expect(page.getByRole("status")).toHaveText("BibTeX copied.");
  const citation = await page.evaluate(() => navigator.clipboard.readText());
  expect(citation).toContain("@inproceedings{nhan2026retrieval,");
  expect(citation).toContain("author    = {Nhan, Tran Phuoc Thanh and Huynh, Nguyen Phu and Truong, Truong Quoc and Thin, Dang Van}");
  expect(citation).toContain("doi       = {10.1109/mapr72750.2026.11685790}");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.screenshot({ path: testInfo.outputPath(`mapr-${testInfo.project.name}.png`), fullPage: true, animations: "disabled" });

  await page.getByRole("link", { name: "Back to Publications" }).click();
  await expect(page).toHaveURL(/\/publications\/$/);

  await page.goto("/research/");
  await page.getByRole("link", { name: "Vietnamese Medical Question Answering", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Reasoning Distillation");
});
