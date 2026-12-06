import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = ["/", "/components", "/components/buttons", "/components/data-tables", "/components/dialogs", "/templates", "/templates/olive-and-oak", "/docs"];

for (const theme of ["dark", "light"] as const) {
  for (const path of pages) {
    test(`${path} has no detectable accessibility violations (${theme})`, async ({ page }) => {
      await page.addInitScript((value) => localStorage.setItem("prism-theme", value), theme);
      await page.goto(path);
      await page.waitForTimeout(1200); // let entrance animations settle before measuring contrast
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes[0].target.join(" ")}`)).toEqual([]);
    });
  }
}
