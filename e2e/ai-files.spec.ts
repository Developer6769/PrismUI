import { expect, test } from "@playwright/test";

test("llms.txt indexes every component and template", async ({ request }) => {
  const response = await request.get("/llms.txt");
  expect(response.ok()).toBe(true);
  const text = await response.text();
  expect(text).toContain("# Prism UI");
  expect(text.match(/docs\/components\/.+\.md/g)).toHaveLength(59);
  expect(text.match(/docs\/templates\/.+\.md/g)).toHaveLength(16);
});

test("registry.json describes the catalog", async ({ request }) => {
  const registry = await (await request.get("/registry.json")).json();
  expect(registry.components).toHaveLength(59);
  expect(registry.templates).toHaveLength(16);
  expect(registry.components[0]).toMatchObject({ slug: "buttons", doc: "docs/components/buttons.md", path: "/components/buttons" });
});

test("llms-full.txt contains the code of a stateful component", async ({ request }) => {
  const text = await (await request.get("/llms-full.txt")).text();
  expect(text).toContain("# Ratings");
  expect(text).toContain("const [rating, setRating] = useState(5);");
});
