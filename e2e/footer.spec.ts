import { expect, test } from "@playwright/test";

test("the About dialog credits both authors and shows live source stats", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/Made by Aleksandar Ovcharov & Angel Angelov\./).first()).toBeVisible();

  await page.getByRole("button", { name: "About this site" }).click();
  const dialog = page.getByRole("dialog", { name: "About this site" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(/lines across \d+ files/)).toBeVisible();
  await expect(dialog.getByText("59")).toBeVisible();
  await expect(dialog.getByText("16")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Get in touch links to the issue tracker", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Get in touch/ })).toHaveAttribute("href", /github\.com\/.*\/issues/);
});
