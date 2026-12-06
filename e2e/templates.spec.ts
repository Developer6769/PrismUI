import { expect, test } from "@playwright/test";

test.use({ permissions: ["clipboard-read", "clipboard-write"] });

test("the templates page lists all 16 designs", async ({ page }) => {
  await page.goto("/templates");
  await expect(page.getByRole("link", { name: /^Preview / })).toHaveCount(16);
});

test("a template opens, shows its code and copies it", async ({ page }) => {
  await page.goto("/templates");
  await page.getByRole("link", { name: "Preview Quiet sign in" }).click();
  await expect(page).toHaveURL(/\/templates\/quiet-signin$/);

  await page.getByRole("button", { name: "Code", exact: true }).click();
  await expect(page.locator("pre")).toContainText("export function QuietsigninTemplate()");
  await page.getByRole("button", { name: "Copy code", exact: true }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("QuietsigninTemplate");
});

test("the viewport switcher resizes the template preview", async ({ page }) => {
  await page.goto("/templates/clear-pricing");
  await page.getByRole("button", { name: "Tablet preview" }).click();
  await expect(page.getByText("TABLET PREVIEW · 768 PX")).toBeVisible();
});
