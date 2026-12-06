import { components } from "../data/components";
import { type LibraryComponent } from "../types/LibraryComponent";
import { getComponentCode } from "../utils/componentCode";
import { categoryGuide } from "./categoryGuide";
import { inspect } from "./helpers/inspect";
import { withImports } from "./helpers/withImports";

const list = (items: string[]) => (items.length ? items.map((item) => `\`${item}\``).join(", ") : "none");

export function getComponentMarkdown(component: LibraryComponent) {
  const code = getComponentCode(component);
  const facts = inspect(code);
  const guide = categoryGuide[component.category];
  const related = components.filter((item) => item.category === component.category && item.slug !== component.slug).slice(0, 4);

  return `# ${component.name}

${component.description}

| | |
| --- | --- |
| Slug | \`${component.slug}\` |
| Category | ${component.category} |
| Kind | \`${component.kind}\` |
| Tags | ${component.tags.join(", ")} |
| Live preview | \`/components/${component.slug}\` |

## When to use

${guide.when}

## Requirements

- React 19 and TypeScript
- Tailwind CSS 4 (all styling is utility classes; there is no extra CSS to copy)
- ${facts.usesState ? "Local state via `useState`: the example is a client component and keeps its own state." : "No state or extra dependencies: the example is a pure presentational component."}

## Code

\`\`\`tsx
${withImports(code, facts.usesState)}
\`\`\`

## Structure and accessibility

- Elements used: ${list(facts.elements)}
- ARIA roles: ${list(facts.roles)}
- ARIA attributes: ${list(facts.aria)}
- Guidance: ${guide.a11y}

## Customizing

- Colors use Tailwind's \`zinc\` neutrals${facts.accents.length ? ` with a ${facts.accents.map((a) => `\`${a}\``).join(" / ")} accent` : ""}. Swap the palette name to re-theme it; keep the shade numbers to preserve contrast.
- Corner radius comes from the \`rounded-*\` classes. The preview on the site lets you try an accent color, radius, and light/dark theme before you copy.
- Prefer editing classes in place over wrapping the component in overrides.

## Related

${related.map((item) => `- [${item.name}](./${item.slug}.md): ${item.description}`).join("\n") || "- None"}
`;
}
