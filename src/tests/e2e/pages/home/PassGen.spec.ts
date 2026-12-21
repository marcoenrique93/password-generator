import { test, expect } from "@playwright/test";

test.describe("Password generator", () => {
  test("generates passwords on form submission", async ({ page }) => {
    await page.goto("/");

    const passGenEl = page.locator("#pass-gen");

    const password1El = passGenEl.locator("[data-password-1]");
    const password2El = passGenEl.locator("[data-password-2]");

    await passGenEl.locator("[data-length]").fill("10");

    await passGenEl
      .locator("[data-form]")
      .evaluate((form) => (form as HTMLFormElement).requestSubmit());

    await expect(password1El).toHaveText(/\S{10}/);
    await expect(password2El).toHaveText(/\S{10}/);
  });
});
