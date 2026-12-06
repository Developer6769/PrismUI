import { expect, test } from "@playwright/test";

test.describe("component library", () => {
  test("search narrows the results and can be cleared", async ({ page }) => {
    await page.goto("/components");
    await page.getByLabel("Search library").fill("tabs");
    await expect(page).toHaveURL(/q=tabs/);
    await expect(page.getByRole("heading", { name: "Tabs", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Buttons", exact: true })).toHaveCount(0);
    await page.getByRole("button", { name: "Clear search" }).click();
    await expect(page).not.toHaveURL(/q=/);
    await expect(page.getByRole("heading", { name: "Buttons", exact: true })).toBeVisible();
  });

  test("a collection filters by category and is kept in the URL", async ({ page }) => {
    await page.goto("/components");
    await page.getByRole("navigation", { name: "Collections" }).getByRole("button", { name: /Forms/ }).click();
    await expect(page).toHaveURL(/category=Forms/);
    await expect(page.getByText("12 components")).toBeVisible();
  });

  test("no matches shows an empty state with a way back", async ({ page }) => {
    await page.goto("/components?q=zzzzzz");
    await expect(page.getByText("Nothing here just yet.")).toBeVisible();
    await page.getByRole("button", { name: /Clear filters/ }).click();
    await expect(page).toHaveURL(/\/components$/);
  });

  test("sorting A to Z orders cards alphabetically", async ({ page }) => {
    await page.goto("/components");
    await page.getByLabel("Sort components").selectOption("A to Z");
    await expect(page.locator("main h3").first()).toHaveText("Accordions");
  });
});
