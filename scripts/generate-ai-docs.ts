/**
 * Generates the AI-facing docs from the catalog and example code:
 *   docs/components/*.md, docs/templates/*.md, docs/README.md, public/llms.txt, public/llms-full.txt, public/registry.json
 *
 * Usage: npm run docs:generate   (write files)
 *        npm run docs:check      (exit 1 if any generated file is out of date)
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

import { components } from "../src/data/components.ts";
import { templates } from "../src/data/templates.ts";
import { getComponentMarkdown } from "../src/docs/getComponentMarkdown.ts";
import { getLlmsFullTxt } from "../src/docs/getLlmsFullTxt.ts";
import { getLlmsTxt } from "../src/docs/getLlmsTxt.ts";
import { getRegistry } from "../src/docs/getRegistry.ts";
import { getTemplateMarkdown } from "../src/docs/getTemplateMarkdown.ts";

const check = process.argv.includes("--check");
const files = new Map<string, string>();

for (const item of components) files.set(`docs/components/${item.slug}.md`, getComponentMarkdown(item));
for (const item of templates) files.set(`docs/templates/${item.slug}.md`, getTemplateMarkdown(item));
files.set("docs/README.md", `# Prism UI docs

Generated from \`src/data/components.ts\` and the example code in \`src/utils\`. Do not edit by hand: run \`npm run docs:generate\`.

## Components (${components.length})

${components.map((item) => `- [${item.name}](components/${item.slug}.md) · ${item.category}`).join("\n")}

## Templates (${templates.length})

${templates.map((item) => `- [${item.title}](templates/${item.slug}.md) · ${item.category}`).join("\n")}
`);
files.set("public/llms.txt", getLlmsTxt());
files.set("public/llms-full.txt", getLlmsFullTxt());
files.set("public/registry.json", `${JSON.stringify(getRegistry(), null, 2)}\n`);

const normalize = (text: string) => text.replace(/\r\n/g, "\n");
const stale: string[] = [];

for (const [path, content] of files) {
  const current = existsSync(path) ? normalize(readFileSync(path, "utf8")) : null;
  if (current === content) continue;
  stale.push(path);
  if (!check) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
}

// Remove docs for components that no longer exist.
for (const dir of ["docs/components", "docs/templates"]) {
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name).replace(/\\/g, "/");
    if (files.has(path)) continue;
    stale.push(path);
    if (!check) rmSync(path);
  }
}

if (check && stale.length) {
  console.error(`Generated docs are out of date (${stale.length} files). Run "npm run docs:generate".\n${stale.slice(0, 10).join("\n")}`);
  process.exit(1);
}
console.log(check ? "Docs are up to date." : `Wrote ${stale.length} changed file(s), ${files.size} total.`);
