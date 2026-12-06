import { type ComponentCategory } from "../types/ComponentCategory";

/** Guidance shared by every component in a category. Per-component facts are derived from the snippet itself. */
export const categoryGuide: Record<ComponentCategory, { when: string; a11y: string }> = {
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
