import { test, expect } from "@playwright/test";

test.describe("Admin Portal Journey", () => {
  test.use({ baseURL: "http://localhost:5174" });

  test("Admin login page renders successfully with credential inputs", async ({ page }) => {
    await page.goto("/login");

    const emailInput = page.getByPlaceholder(/name@company.com|email/i);
    const passwordInput = page.getByPlaceholder(/password/i);
    const signInBtn = page.getByRole("button", { name: /sign in/i });

    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(signInBtn).toBeVisible();
  });
});
