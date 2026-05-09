import { expect, test } from "@playwright/test";

test("customer can browse, buy, and see PostgreSQL-backed fulfillment", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /kho sản phẩm số/i })).toBeVisible();
  await expect(page.getByText("LaunchStack Pro").first()).toBeVisible();

  await page.getByRole("link", { name: /xem launchstack pro/i }).first().click();
  await expect(page).toHaveURL(/\/san-pham\/launchstack-pro$/);
  await expect(page.getByRole("heading", { level: 1, name: "LaunchStack Pro" })).toBeVisible();
  await page.getByRole("button", { name: /thanh toán sandbox/i }).click();

  await expect(page.getByRole("heading", { name: /tài khoản & đơn hàng/i })).toBeVisible();
  await expect(page.getByText(/LaunchStack Pro/).first()).toBeVisible();
  await expect(page.getByText(/secure-downloads/i).first()).toBeVisible();
});

test("admin can inspect orders, policy queue, and audit events", async ({ page }) => {
  await page.goto("/admin");
  await page.getByRole("button", { name: /đăng nhập admin demo/i }).click();

  await expect(page.getByText(/đã đăng nhập admin@launchcart.test/i)).toBeVisible();
  await expect(page.getByText("Policy queue")).toBeVisible();
  await expect(page.getByText("Legacy Account Transfer")).toBeVisible();
  await expect(
    page
      .locator(".adminPanel")
      .filter({ has: page.getByRole("heading", { name: "Audit Log" }) })
      .getByText(/login/i)
      .first()
  ).toBeVisible();
});
