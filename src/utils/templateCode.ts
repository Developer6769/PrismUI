import type { templates } from "../data/templates";
import { templateSnippets } from "../snippets/templates/index";

type Template = (typeof templates)[number];

export function getTemplateCode(template: Template) {
  return `export function ${template.title.replace(/[^a-zA-Z0-9]/g, "")}Template() {\n  return (\n    ${templateSnippets[template.kind].split("\n").join("\n    ")}\n  );\n}`;
}
