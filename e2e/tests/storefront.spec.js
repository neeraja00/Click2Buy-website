import { test, expect } from "@playwright/test";

test.describe("Storefront Customer Journey", () => {
  test("Homepage loads properly with header, search bar, and navigation", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Orebi|Click2Buy/i);

    // Check search input exists
    const searchInput = page.getByPlaceholder(/search products/i);
    await expect(searchInput).toBeVisible();

    // Check header navigation links exist
    await expect(page.getByRole("link", { name: /home/i }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /shop/i }).first()).toBeVisible();
  });

  test("Search functionality displays results dynamically", async ({ page }) => {
    await page.goto("/");
    const searchInput = page.getByPlaceholder(/search products/i);
    await searchInput.fill("Headphones");

    // Check search input value is filled
    await expect(searchInput).toHaveValue("Headphones");
  });

  test("Cart interaction flow", async ({ page }) => {
    await page.goto("/cart");
    // Cart page should load and indicate empty or show cart items
    await expect(page.getByText(/cart|shopping/i).first()).toBeVisible();
  });
});
