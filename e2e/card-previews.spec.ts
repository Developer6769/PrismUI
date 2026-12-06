import { expect, test } from "@playwright/test";

test("card previews stay still until hovered, then play", async ({ page }) => {
  await page.goto("/components?category=Dashboard");
  const card = page.locator("article").filter({ hasText: "Statistics cards" }).first();
  const value = card.locator("strong").first();

  const initial = await value.innerText();
  await page.waitForTimeout(3000);
  expect(await value.innerText()).toBe(initial);

  await card.hover();
  await expect(value).not.toHaveText(initial, { timeout: 6000 });
});

test("the detail page preview plays on its own", async ({ page }) => {
  await page.goto("/components/statistics-cards");
  const value = page.locator(".preview-frame strong").first();
  const initial = await value.innerText();
  await expect(value).not.toHaveText(initial, { timeout: 6000 });
});
