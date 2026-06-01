import { expect, test } from "@playwright/test";

test("sign in, create product, analyze, edit listing, and export", async ({ page }) => {
  await page.goto("/signin");
  await page.getByLabel("Email").fill("demo@solelens.ai");
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await page.getByRole("link", { name: "+ New product" }).click();

  await page.getByLabel("Product title").fill("Nike Air Max 90");
  await page.getByLabel("Notes").fill("Minor outsole wear");
  await page.getByRole("button", { name: "Create product" }).click();

  await expect(page.getByRole("button", { name: "Run AI analysis" })).toBeVisible();
  await page.getByRole("button", { name: "Run AI analysis" }).click();
  await expect(page.getByText("used_good")).toBeVisible();

  await page.getByRole("button", { name: "Generate listing draft" }).click();
  await expect(page.getByRole("heading", { name: "Listing Editor" })).toBeVisible();

  await page.getByLabel("SEO title").fill("Updated SEO Title");
  await page.getByRole("button", { name: "Save listing" }).click();
  await expect(page.getByText("Saved.")).toBeVisible();

  const [downloadResponse] = await Promise.all([
    page.waitForResponse((response) => response.url().includes("/api/listings/") && response.url().includes("/export") && response.status() === 200),
    page.getByRole("link", { name: "Export CSV" }).click(),
  ]);

  expect(downloadResponse.headers()["content-type"]).toContain("text/csv");
});

test("mobile capture page renders", async ({ page, browserName }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium", "mobile-only test");

  await page.goto("/signin");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.goto("/products/new");

  await expect(page.getByRole("heading", { name: "New Product Capture" })).toBeVisible();
  expect(browserName).toBeTruthy();
});
