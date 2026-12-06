import type { Template } from "../types/Template";
import { templateSnippets } from "../snippets/templates/index";


export function getTemplateCode(template: Template) {
  return `export function ${template.title.replace(/[^a-zA-Z0-9]/g, "")}Template() {\n  return (\n    ${templateSnippets[template.kind].split("\n").join("\n    ")}\n  );\n}`;
}
