import { components, templates, type ComponentCategory, type LibraryComponent } from "../data/components";
import { REPO_URL } from "../data/site";
import { getComponentCode } from "./componentCode";
import { getTemplateCode } from "./templateCode";

type Template = (typeof templates)[number];

/** Guidance shared by every component in a category. Per-component facts are derived from the snippet itself. */
const categoryGuide: Record<ComponentCategory, { when: string; a11y: string }> = {
  Basic: {
    when: "A small building block. Compose it inside larger layouts instead of restyling it per screen.",
    a11y: "Keep visible text or an `aria-label` on every interactive element and preserve the focus ring.",
  },
  Forms: {
    when: "Collecting input from a person. Keep one field per label and show validation next to the field it belongs to.",
    a11y: "Every control needs a programmatically associated `<label>`; announce errors with `role=\"alert\"` or `aria-describedby`.",
  },
  Navigation: {
    when: "Moving between pages or sections. Mark the current location so it is clear where the visitor is.",
    a11y: "Wrap link groups in `<nav aria-label=\"…\">` and use `aria-current` on the active item.",
  },
  Overlays: {
    when: "Content that appears above the page (dialogs, menus, toasts). Use sparingly and always give a way out.",
    a11y: "Manage focus on open/close, support `Escape`, and use the correct role (`dialog`, `menu`, `status`, `alert`).",
  },
  Sections: {
    when: "A full-width page section for marketing or product pages. Stack sections to build a page.",
    a11y: "Use one `<h1>` per page, keep heading levels in order, and make sure link text makes sense out of context.",
  },
  Dashboard: {
    when: "Showing product data and activity. Prefer clear labels and units over decoration.",
    a11y: "Charts and statistics need a text alternative (`role=\"img\"` with `aria-label`, or a table); do not rely on color alone.",
  },
  Animations: {
    when: "Motion and loading states that support the interface rather than decorate it.",
    a11y: "Respect `prefers-reduced-motion` (Tailwind: `motion-reduce:`) and keep loading states announced with `role=\"status\"`.",
  },
};

function unique<T>(values: Iterable<T>) {
  return [...new Set(values)];
}

/** Facts read straight from the example code, so the docs cannot drift from it. */
function inspect(code: string) {
  return {
    usesState: /useState\(/.test(code),
    roles: unique([...code.matchAll(/role="([\w-]+)"/g)].map((m) => m[1])),
    aria: unique([...code.matchAll(/\b(aria-[\w-]+)=/g)].map((m) => m[1])),
    accents: unique([...code.matchAll(/\b(?:bg|text|border|ring|from|to)-(violet|indigo|sky|emerald|rose|amber|orange|pink)-\d{2,3}/g)].map((m) => m[1])),
    elements: unique([...code.matchAll(/<(button|input|textarea|select|form|details|dialog|nav|table|svg|img|a)\b/g)].map((m) => m[1])),
  };
}

const withImports = (code: string, usesState: boolean) => (usesState ? `import { useState } from "react";\n\n${code}` : code);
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

const docUrl = (path: string) => `${REPO_URL}/blob/main/docs/${path}`;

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

/** Every doc concatenated, for agents that prefer a single fetch. */
export function getLlmsFullTxt() {
  const parts = [...components.map(getComponentMarkdown), ...templates.map(getTemplateMarkdown)];
  return `${getLlmsTxt()}\n---\n\n${parts.join("\n---\n\n")}`;
}

export function getRegistry() {
  return {
    name: "prism-ui",
    homepage: REPO_URL,
    components: components.map(({ slug, name, category, description, tags, kind }) => ({ slug, name, category, description, tags, kind, doc: `docs/components/${slug}.md`, path: `/components/${slug}` })),
    templates: templates.map(({ slug, title, category, description, tags, kind }) => ({ slug, name: title, category, description, tags, kind, doc: `docs/templates/${slug}.md`, path: `/templates/${slug}` })),
  };
}

/** Prompt-ready text for a single component, used by the "Copy for AI" button. */
export function getComponentPrompt(component: LibraryComponent) {
  return `Use this Prism UI component in my React + Tailwind CSS 4 project. Adapt names, copy, and colors to my codebase and keep the accessibility attributes.\n\n${getComponentMarkdown(component)}`;
}
