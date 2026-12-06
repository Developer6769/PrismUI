import { expect, test } from "@playwright/test";

test.describe("header", () => {
  test("search suggests components and opens one", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Search components" }).click();
    await page.getByPlaceholder("Search components…").fill("modal");
    await page.getByRole("button", { name: /Modals/ }).click();
    await expect(page).toHaveURL(/\/components\/modals$/);
  });

  test("Enter in the search box opens the filtered library", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Search components" }).click();
    await page.getByPlaceholder("Search components…").fill("form");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/components\?q=form/);
  });

  test("Ctrl+K opens search and Escape closes it", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Control+k");
    await expect(page.getByPlaceholder("Search components…")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByPlaceholder("Search components…")).toHaveCount(0);
  });

  test("the mobile menu opens, navigates, and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Docs" }).click();
    await expect(page).toHaveURL(/\/docs$/);
    await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });
});
