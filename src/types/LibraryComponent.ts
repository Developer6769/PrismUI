import type { ComponentCategory } from "./ComponentCategory";

export interface LibraryComponent {
  slug: string;
  name: string;
  category: ComponentCategory;
  description: string;
  tags: string[];
  kind: string;
  featured?: boolean;
  added?: boolean;
}
