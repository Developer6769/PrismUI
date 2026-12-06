import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: /Build faster/ },
  { path: "/components", heading: /Small details/ },
  { path: "/components/buttons", heading: /Buttons/ },
  { path: "/templates", heading: /Good ideas/ },
  { path: "/templates/quiet-signin", heading: /Quiet sign in/ },
  { path: "/docs", heading: /Good things/ },
];

for (const { path, heading } of routes) {
  test(`${path} renders without console errors or horizontal scroll`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) errors.push(message.text());
    });
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("unknown routes show the not-found page", async ({ page }) => {
  await page.goto("/nope");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Nothing here");
  await page.getByRole("link", { name: /Back home/ }).click();
  await expect(page).toHaveURL("/");
});

test("unknown component and template slugs show a friendly message", async ({ page }) => {
  await page.goto("/components/zzz");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("has wandered off");
  await page.goto("/templates/zzz");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("isn’t here yet");
});
