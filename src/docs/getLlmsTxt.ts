import { components } from "../data/components";
import { templates } from "../data/templates";
import { type ComponentCategory } from "../types/ComponentCategory";
import { REPO_URL } from "../data/site";
import { docsBaseUrl } from "./docsBaseUrl";
import { unique } from "./helpers/unique";

const docUrl = (path: string) => `${docsBaseUrl}/${path}`;

/** The compact index served at /llms.txt, following the llms.txt convention. */
export function getLlmsTxt() {
  const byCategory = (category: ComponentCategory) =>
    components.filter((item) => item.category === category).map((item) => `- [${item.name}](${docUrl(`components/${item.slug}.md`)}): ${item.description}`).join("\n");
  const categories = unique(components.map((item) => item.category));
  return `# Prism UI

> A React + Tailwind CSS 4 library of ${components.length} copy-paste components and ${templates.length} page templates. Every component has a Markdown doc with its full code, requirements, and accessibility notes.

Each component is a self-contained TSX snippet styled only with Tailwind utility classes. There is no package to install: copy the code into your project.

- Machine-readable catalog: \`/registry.json\`
- Everything in one file: \`/llms-full.txt\`
- Conventions for working in this repo: [AGENTS.md](${REPO_URL}/blob/main/AGENTS.md)

${categories.map((category) => `## ${category}\n\n${byCategory(category)}`).join("\n\n")}

## Templates

${templates.map((item) => `- [${item.title}](${docUrl(`templates/${item.slug}.md`)}): ${item.description}`).join("\n")}
`;
}
