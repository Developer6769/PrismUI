import { expect, test } from "@playwright/test";

test.use({ permissions: ["clipboard-read", "clipboard-write"] });

test.describe("component detail page", () => {
  test("switches between preview and code and copies the code", async ({ page }) => {
    await page.goto("/components/ratings");
    await page.getByRole("button", { name: "Code", exact: true }).click();
    await expect(page.locator("pre")).toContainText("const [rating, setRating] = useState(5);");
    await page.getByRole("button", { name: "Copy code", exact: true }).click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toContain("export function Ratings()");
    expect(copied).toContain("useState(5)");
  });

  test("Copy for AI copies a prompt-ready doc", async ({ page }) => {
    await page.goto("/components/ratings");
    await page.getByRole("button", { name: "Copy for AI" }).click();
    await expect(page.getByRole("button", { name: /Copied for your AI tool/ })).toBeVisible();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toContain("# Ratings");
    expect(copied).toContain("## Code");
    expect(copied).toContain("**Avoid:**");
  });

  test("shows the real creation date", async ({ page }) => {
    await page.goto("/components/buttons");
    await expect(page.getByText("Created 5 Dec 2026")).toBeVisible();
  });

  test("customization: accent swatch, invalid hex error, and a valid hex", async ({ page }) => {
    await page.goto("/components/buttons");
    await page.getByRole("button", { name: "Coral accent" }).click();
    const stage = page.locator(".preview-frame > div").first();
    await expect(stage).toHaveCSS("--demo-accent", "#fb8b75");

    const hex = page.getByLabel("Custom accent color hex code");
    await hex.fill("zzz");
    await page.getByRole("button", { name: "Apply" }).click();
    await expect(page.getByRole("alert")).toContainText("3- or 6-digit hex code");

    await hex.fill("#00ff88");
    await page.getByRole("button", { name: "Apply" }).click();
    await expect(page.getByRole("alert")).toHaveCount(0);
    await expect(stage).toHaveCSS("--demo-accent", "#00ff88");
  });

  test("the preview can be switched to the light theme and a narrower viewport", async ({ page }) => {
    await page.goto("/components/buttons");
    await page.getByRole("button", { name: /^Light$/ }).click();
    await expect(page.locator(".light-canvas")).toBeVisible();
    await page.getByRole("button", { name: "Mobile preview" }).click();
    await expect(page.getByText("390 PX")).toBeVisible();
  });

  test("navigating between components resets the customization", async ({ page }) => {
    await page.goto("/components/buttons");
    await page.getByRole("button", { name: "Coral accent" }).click();
    await page.getByRole("link", { name: /Badges/ }).first().click();
    await expect(page).toHaveURL(/\/components\/badges$/);
    await expect(page.getByRole("button", { name: "Iris accent" })).toBeVisible();
  });
});
