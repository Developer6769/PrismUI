import type { LibraryComponent } from "../types/LibraryComponent";

/** Lowercased text a search query is matched against. */
export const componentSearchText = (component: LibraryComponent) => `${component.name} ${component.category} ${component.description} ${component.tags.join(" ")}`.toLowerCase();
