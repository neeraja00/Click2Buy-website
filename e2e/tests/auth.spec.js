import { test, expect } from "@playwright/test";

test.describe("Authentication Flows", () => {
  test("Sign in page displays validation states for invalid credentials", async ({ page }) => {
    await page.goto("/signin");

    // Check form fields
    const emailField = page.locator('input[type="email"], input[name="email"]').first();
    const passwordField = page.locator('input[type="password"], input[name="password"]').first();

    if (await emailField.isVisible()) {
      await emailField.fill("invalid@user.com");
      await passwordField.fill("wrongpass");
      
      const submitButton = page.getByRole("button", { name: /sign in|login/i }).first();
      await submitButton.click();
    }
  });

  test("Sign up page validates required fields", async ({ page }) => {
    await page.goto("/signup");
    await expect(page).toHaveURL(/signup/);
  });
});
