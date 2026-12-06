import { expect, test } from "@playwright/test";

test.use({ permissions: ["clipboard-read", "clipboard-write"] });

test("the install command can be copied", async ({ page }) => {
  await page.goto("/docs");
  await page.getByRole("button", { name: "Copy install command" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("npm install tailwindcss @tailwindcss/vite");
});

test("a #hash link scrolls to its section", async ({ page }) => {
  await page.goto("/docs#support");
  await expect(page.locator("#support")).toBeInViewport();
});

test("footer links jump to a docs section from another page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "Support" }).click();
  await expect(page).toHaveURL(/\/docs#support$/);
  await expect(page.locator("#support")).toBeInViewport();
});
