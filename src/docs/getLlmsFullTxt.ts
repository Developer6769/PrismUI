import { components } from "../data/components";
import { templates } from "../data/templates";
import { getComponentMarkdown } from "./getComponentMarkdown";
import { getLlmsTxt } from "./getLlmsTxt";
import { getTemplateMarkdown } from "./getTemplateMarkdown";

/** Every doc concatenated, for agents that prefer a single fetch. */
export function getLlmsFullTxt() {
  const parts = [...components.map(getComponentMarkdown), ...templates.map(getTemplateMarkdown)];
  return `${getLlmsTxt()}\n---\n\n${parts.join("\n---\n\n")}`;
}
