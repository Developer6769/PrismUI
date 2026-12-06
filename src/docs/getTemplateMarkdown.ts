import { templates } from "../data/templates";
import { getTemplateCode } from "../utils/templateCode";
import { inspect } from "./helpers/inspect";
import { withImports } from "./helpers/withImports";

type Template = (typeof templates)[number];

export function getTemplateMarkdown(template: Template) {
  const code = getTemplateCode(template);
  const usesState = inspect(code).usesState;
  return `# ${template.title}

${template.description}

| | |
| --- | --- |
| Slug | \`${template.slug}\` |
| Category | ${template.category} |
| Kind | \`${template.kind}\` |
| Tags | ${template.tags.join(", ")} |
| Live preview | \`/templates/${template.slug}\` |

## Requirements

- React 19, TypeScript and Tailwind CSS 4.
- A full-page layout: render it as the page's main content and replace the placeholder copy and links with your own.

## Code

\`\`\`tsx
${withImports(code, usesState)}
\`\`\`
`;
}
