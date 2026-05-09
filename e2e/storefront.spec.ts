import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.localStorage.clear());
  await page.reload();
});

test("customer can buy a digital product and admin can audit fulfillment", async ({ page }) => {
  await expect(page.getByRole("heading", { name: /buy vetted digital products/i })).toBeVisible();
  await expect(page.locator(".productCard:has-text('LaunchStack Pro')")).toBeVisible();

  await page.locator(".productCard:has-text('LaunchStack Pro')").getByRole("button", { name: /details/i }).click();
  await expect(page.getByRole("heading", { name: "LaunchStack Pro" })).toBeVisible();
  await page.getByRole("button", { name: /continue to checkout/i }).click();

  await expect(page.getByRole("heading", { name: /sandbox checkout/i })).toBeVisible();
  await page.getByLabel(/customer email/i).fill("buyer@example.com");
  await page.getByTestId("confirm-payment").click();

  await expect(page.getByRole("heading", { name: /customer library/i })).toBeVisible();
  await expect(page.getByText(/private source bundle/i)).toBeVisible();
  await expect(page.getByText(/secure-downloads/i)).toBeVisible();

  await page.getByRole("button", { name: /admin/i }).click();
  await expect(page.getByRole("heading", { name: /operational snapshot/i })).toBeVisible();
  await expect(page.locator(".metric").filter({ hasText: "Orders" })).toBeVisible();

  await page.getByRole("button", { name: /^Audit$/ }).click();
  await expect(page.getByText("sandbox_payment_confirmed")).toBeVisible();
  await expect(page.getByText("fulfillment_created")).toBeVisible();

  await page.getByRole("button", { name: /fulfillment/i }).click();
  await page.getByRole("button", { name: /revoke/i }).click();
  await page.getByRole("button", { name: /^Audit$/ }).click();
  await expect(page.getByText("fulfillment_revoked")).toBeVisible();
});

test("policy-blocked access products do not appear in the public catalog", async ({ page }) => {
  await expect(page.getByText("Legacy Account Transfer")).toHaveCount(0);
  await page.getByRole("button", { name: /admin/i }).click();
  await page.getByRole("button", { name: /policy/i }).click();
  await expect(page.getByText("Legacy Account Transfer")).toBeVisible();
  await expect(page.getByText(/legal transfer evidence/i)).toBeVisible();
});
