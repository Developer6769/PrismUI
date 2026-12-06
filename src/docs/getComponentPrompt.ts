import { type LibraryComponent } from "../types/LibraryComponent";
import { getComponentMarkdown } from "./getComponentMarkdown";

/** Prompt-ready text for a single component, used by the "Copy for AI" button. */
export function getComponentPrompt(component: LibraryComponent) {
  return `Use this Prism UI component in my React + Tailwind CSS 4 project. Adapt names, copy, and colors to my codebase and keep the accessibility attributes.\n\n${getComponentMarkdown(component)}`;
}
