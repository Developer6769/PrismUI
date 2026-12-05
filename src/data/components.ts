export type ComponentCategory =
  | "Basic"
  | "Forms"
  | "Navigation"
  | "Overlays"
  | "Sections"
  | "Dashboard"
  | "Animations";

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

export const categories: { name: ComponentCategory; count: number }[] = [
  { name: "Basic", count: 5 },
  { name: "Forms", count: 5 },
  { name: "Navigation", count: 5 },
  { name: "Overlays", count: 5 },
  { name: "Sections", count: 5 },
  { name: "Dashboard", count: 4 },
  { name: "Animations", count: 5 },
];

export const components: LibraryComponent[] = [
  { slug: "buttons", name: "Buttons", category: "Basic", kind: "button", description: "A considered collection of button styles for every action and state.", tags: ["action", "interactive", "cta"], featured: true },
  { slug: "badges", name: "Badges", category: "Basic", kind: "badge", description: "Small status indicators with just the right amount of personality.", tags: ["label", "status", "pill"], featured: true },
  { slug: "avatars", name: "Avatars", category: "Basic", kind: "avatar", description: "A simple way to put a face to a name, from solo to stacked.", tags: ["profile", "user", "image"], added: true },
  { slug: "cards", name: "Cards", category: "Basic", kind: "card", description: "Flexible containers for bringing related content together.", tags: ["container", "surface", "content"], featured: true },
  { slug: "inputs", name: "Inputs", category: "Basic", kind: "input", description: "Accessible text fields with labels, hints, and validation states.", tags: ["field", "text", "form"], added: true },
  { slug: "login-forms", name: "Login forms", category: "Forms", kind: "login", description: "A welcoming sign-in experience with all the essentials.", tags: ["authentication", "email", "password"] },
  { slug: "signup-forms", name: "Signup forms", category: "Forms", kind: "signup", description: "A low-friction first step for your next new user.", tags: ["register", "create account", "authentication"], added: true },
  { slug: "search-bars", name: "Search bars", category: "Forms", kind: "search", description: "Find what you need with a clear, keyboard-friendly search.", tags: ["query", "filter", "input"] },
  { slug: "checkboxes", name: "Checkboxes", category: "Forms", kind: "checkbox", description: "Straightforward selection controls for forms and settings.", tags: ["select", "form", "control"] },
  { slug: "toggles", name: "Toggles", category: "Forms", kind: "toggle", description: "A tactile on/off switch for preferences that take effect instantly.", tags: ["switch", "settings", "control"] },
  { slug: "navbar", name: "Navbar", category: "Navigation", kind: "navbar", description: "A lightweight responsive navigation bar for product interfaces.", tags: ["header", "links", "navigation"], featured: true },
  { slug: "sidebar", name: "Sidebar", category: "Navigation", kind: "sidebar", description: "A compact, scannable way to move around a larger product.", tags: ["menu", "dashboard", "navigation"] },
  { slug: "breadcrumbs", name: "Breadcrumbs", category: "Navigation", kind: "breadcrumb", description: "Show people exactly where they are in a nested journey.", tags: ["path", "hierarchy", "navigation"] },
  { slug: "tabs", name: "Tabs", category: "Navigation", kind: "tabs", description: "Switch between related views without losing your place.", tags: ["toggle", "navigation", "content"], added: true },
  { slug: "pagination", name: "Pagination", category: "Navigation", kind: "pagination", description: "Move through long lists with a clear sense of progress.", tags: ["pages", "table", "navigation"] },
  { slug: "modals", name: "Modals", category: "Overlays", kind: "modal", description: "A focused layer for decisions that deserve the full attention.", tags: ["dialog", "overlay", "focus"] },
  { slug: "dialogs", name: "Dialogs", category: "Overlays", kind: "dialog", description: "Ask for confirmation with a clear, deliberate prompt.", tags: ["confirm", "alert", "overlay"] },
  { slug: "dropdowns", name: "Dropdowns", category: "Overlays", kind: "dropdown", description: "A tidy menu for secondary actions and contextual choices.", tags: ["menu", "actions", "popover"] },
  { slug: "tooltips", name: "Tooltips", category: "Overlays", kind: "tooltip", description: "Helpful context, right where it is needed and nowhere else.", tags: ["hint", "hover", "help"] },
  { slug: "toast-notifications", name: "Toast notifications", category: "Overlays", kind: "toast", description: "Brief, reassuring feedback for actions across your product.", tags: ["alert", "feedback", "notification"] },
  { slug: "hero-sections", name: "Hero sections", category: "Sections", kind: "hero", description: "A confident opening for products with something to say.", tags: ["landing page", "marketing", "headline"], featured: true },
  { slug: "pricing-tables", name: "Pricing tables", category: "Sections", kind: "pricing", description: "Make the right plan easy to understand and even easier to choose.", tags: ["plans", "saas", "billing"] },
  { slug: "testimonials", name: "Testimonials", category: "Sections", kind: "testimonial", description: "Put thoughtful customer stories front and center.", tags: ["quote", "social proof", "reviews"] },
  { slug: "feature-grids", name: "Feature grids", category: "Sections", kind: "features", description: "A balanced overview of what makes a product worth trying.", tags: ["benefits", "grid", "marketing"] },
  { slug: "footers", name: "Footers", category: "Sections", kind: "footer", description: "A considered final touch with the links people look for.", tags: ["links", "legal", "site map"] },
  { slug: "statistics-cards", name: "Statistics cards", category: "Dashboard", kind: "stats", description: "Make the numbers that matter easy to scan at a glance.", tags: ["analytics", "metrics", "dashboard"], featured: true },
  { slug: "charts", name: "Charts", category: "Dashboard", kind: "chart", description: "An understated area chart for trends that tell a story.", tags: ["analytics", "graph", "data"] },
  { slug: "activity-feeds", name: "Activity feeds", category: "Dashboard", kind: "activity", description: "A useful timeline of the small things moving your team forward.", tags: ["timeline", "updates", "dashboard"] },
  { slug: "data-tables", name: "Data tables", category: "Dashboard", kind: "table", description: "Bring rows of real-world information into clear focus.", tags: ["rows", "columns", "dashboard"] },
  { slug: "animated-buttons", name: "Animated buttons", category: "Animations", kind: "animated-button", description: "Subtle motion that makes a familiar interaction feel delightful.", tags: ["motion", "hover", "button"] },
  { slug: "hover-effects", name: "Hover effects", category: "Animations", kind: "hover", description: "A little depth and response when a card catches the cursor.", tags: ["motion", "card", "interaction"] },
  { slug: "loading-animations", name: "Loading animations", category: "Animations", kind: "loading", description: "A calm, lightweight indicator while something is on its way.", tags: ["spinner", "progress", "motion"] },
  { slug: "gradient-effects", name: "Gradient effects", category: "Animations", kind: "gradient", description: "A soft, shifting color accent without the visual noise.", tags: ["color", "motion", "background"] },
  { slug: "background-animations", name: "Background animations", category: "Animations", kind: "background", description: "A slow-moving ambient glow for moments that need a little magic.", tags: ["ambient", "motion", "glow"] },
];

export const templates = [
  { slug: "studio-dashboard", category: "Dashboard", title: "Studio dashboard", description: "A calm home for your team's work, metrics, and recent activity.", tags: ["Analytics", "Workspace"], kind: "dashboard" },
  { slug: "northstar-saas", category: "SaaS landing page", title: "Northstar", description: "An editorial landing page for a product with a clear point of view.", tags: ["Marketing", "SaaS"], kind: "landing" },
  { slug: "quiet-signin", category: "Authentication", title: "Quiet sign in", description: "A focused, welcoming entry point for your next product.", tags: ["Auth", "Minimal"], kind: "auth" },
  { slug: "clear-pricing", category: "Pricing", title: "Clear pricing", description: "A transparent pricing page that helps customers choose with confidence.", tags: ["Plans", "Conversion"], kind: "pricing" },
];
