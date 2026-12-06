import type { ComponentCategory } from "../types/ComponentCategory";
import { components } from "./components";

const categoryNames: ComponentCategory[] = ["Basic", "Forms", "Navigation", "Overlays", "Sections", "Dashboard", "Animations"];

export const categories: { name: ComponentCategory; count: number }[] = categoryNames.map((name) => ({
  name,
  count: components.filter((component) => component.category === name).length,
}));
