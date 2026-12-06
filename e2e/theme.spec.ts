import { expect, test } from "@playwright/test";

test("dark is the default and the choice is remembered", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/light-mode/);

  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveClass(/light-mode/);

  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light-mode/);
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).not.toHaveClass(/light-mode/);
});

test("the OS color-scheme preference does not override the dark default", async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: "light" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/light-mode/);
  await context.close();
});
