import type { LibraryComponent } from "../types/LibraryComponent";
import { componentSnippets } from "../snippets/components/index";

export function getComponentCode(component: LibraryComponent) {
  const source = componentSnippets[component.kind] ?? `<div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 text-white">${component.name}</div>`;
  const name = component.name.replace(/[^a-zA-Z0-9]/g, "") || "Component";
  // Snippets that need state start with hook calls; those belong above the returned JSX, not inside it.
  const jsxStart = source.search(/^</m);
  const hooks = jsxStart > 0 ? source.slice(0, jsxStart).trimEnd() : "";
  const body = jsxStart > 0 ? source.slice(jsxStart) : source;
  const prelude = hooks ? `  ${hooks.split("\n").join("\n  ")}\n\n` : "";
  return `export function ${name}() {\n${prelude}  return (\n    ${body.split("\n").join("\n    ")}\n  );\n}`;
}
