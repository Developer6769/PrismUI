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

export const components: LibraryComponent[] = [
  { slug: "buttons", name: "Buttons", category: "Basic", kind: "button", description: "A considered collection of button styles for every action and state.", tags: ["action", "interactive", "cta"], featured: true },
  { slug: "badges", name: "Badges", category: "Basic", kind: "badge", description: "Small status indicators with just the right amount of personality.", tags: ["label", "status", "pill"], featured: true },
  { slug: "avatars", name: "Avatars", category: "Basic", kind: "avatar", description: "A simple way to put a face to a name, from solo to stacked.", tags: ["profile", "user", "image"], added: true },
  { slug: "cards", name: "Cards", category: "Basic", kind: "card", description: "Flexible containers for bringing related content together.", tags: ["container", "surface", "content"], featured: true },
  { slug: "inputs", name: "Inputs", category: "Basic", kind: "input", description: "Accessible text fields with labels, hints, and validation states.", tags: ["field", "text", "form"], added: true },
  { slug: "dividers", name: "Dividers", category: "Basic", kind: "divider", description: "Quiet separators that give related content a clear boundary.", tags: ["separator", "layout", "line"], added: true },
  { slug: "selects", name: "Selects", category: "Basic", kind: "select", description: "A compact choice control for short, familiar option lists.", tags: ["dropdown", "choice", "form"], added: true },
  { slug: "ratings", name: "Ratings", category: "Basic", kind: "rating", description: "A simple rating control for collecting quick, human feedback.", tags: ["stars", "feedback", "review"], added: true },
  { slug: "login-forms", name: "Login forms", category: "Forms", kind: "login", description: "A welcoming sign-in experience with all the essentials.", tags: ["authentication", "email", "password"] },
  { slug: "signup-forms", name: "Signup forms", category: "Forms", kind: "signup", description: "A low-friction first step for your next new user.", tags: ["register", "create account", "authentication"], added: true },
  { slug: "search-bars", name: "Search bars", category: "Forms", kind: "search", description: "Find what you need with a clear, keyboard-friendly search.", tags: ["query", "filter", "input"] },
  { slug: "checkboxes", name: "Checkboxes", category: "Forms", kind: "checkbox", description: "Straightforward selection controls for forms and settings.", tags: ["select", "form", "control"] },
  { slug: "toggles", name: "Toggles", category: "Forms", kind: "toggle", description: "A tactile on/off switch for preferences that take effect instantly.", tags: ["switch", "settings", "control"] },
  { slug: "radio-groups", name: "Radio groups", category: "Forms", kind: "radio", description: "A clear set of mutually exclusive choices.", tags: ["choice", "form", "control"], added: true },
  { slug: "range-sliders", name: "Range sliders", category: "Forms", kind: "range", description: "Choose a value along a tactile, adjustable scale.", tags: ["range", "slider", "input"], added: true },
  { slug: "file-uploads", name: "File uploads", category: "Forms", kind: "upload", description: "A friendly drop zone for selecting and reviewing files.", tags: ["file", "dropzone", "input"], added: true },
  { slug: "textareas", name: "Textareas", category: "Forms", kind: "textarea", description: "Comfortable multiline fields for notes and longer responses.", tags: ["message", "multiline", "form"], added: true },
  { slug: "date-pickers", name: "Date pickers", category: "Forms", kind: "date", description: "A clear date field that feels familiar and easy to scan.", tags: ["date", "calendar", "input"], added: true },
  { slug: "validation-states", name: "Validation states", category: "Forms", kind: "validation", description: "Helpful inline feedback that makes correcting a field straightforward.", tags: ["error", "feedback", "form"], added: true },
  { slug: "contact-forms", name: "Contact forms", category: "Forms", kind: "contact-form", description: "A friendly, focused way to help people get in touch.", tags: ["message", "email", "support"], added: true },
  { slug: "navbar", name: "Navbar", category: "Navigation", kind: "navbar", description: "A lightweight responsive navigation bar for product interfaces.", tags: ["header", "links", "navigation"], featured: true },
  { slug: "sidebar", name: "Sidebar", category: "Navigation", kind: "sidebar", description: "A compact, scannable way to move around a larger product.", tags: ["menu", "dashboard", "navigation"] },
  { slug: "breadcrumbs", name: "Breadcrumbs", category: "Navigation", kind: "breadcrumb", description: "Show people exactly where they are in a nested journey.", tags: ["path", "hierarchy", "navigation"] },
  { slug: "tabs", name: "Tabs", category: "Navigation", kind: "tabs", description: "Switch between related views without losing your place.", tags: ["toggle", "navigation", "content"], added: true },
  { slug: "pagination", name: "Pagination", category: "Navigation", kind: "pagination", description: "Move through long lists with a clear sense of progress.", tags: ["pages", "table", "navigation"] },
  { slug: "steppers", name: "Steppers", category: "Navigation", kind: "stepper", description: "A calm guide through a multi-step process.", tags: ["steps", "progress", "workflow"], added: true },
  { slug: "bottom-navigation", name: "Bottom navigation", category: "Navigation", kind: "bottom-nav", description: "A compact set of destinations for focused app layouts.", tags: ["menu", "mobile", "navigation"], added: true },
  { slug: "modals", name: "Modals", category: "Overlays", kind: "modal", description: "A focused layer for decisions that deserve the full attention.", tags: ["dialog", "overlay", "focus"] },
  { slug: "dialogs", name: "Dialogs", category: "Overlays", kind: "dialog", description: "Ask for confirmation with a clear, deliberate prompt.", tags: ["confirm", "alert", "overlay"] },
  { slug: "dropdowns", name: "Dropdowns", category: "Overlays", kind: "dropdown", description: "A tidy menu for secondary actions and contextual choices.", tags: ["menu", "actions", "popover"] },
  { slug: "tooltips", name: "Tooltips", category: "Overlays", kind: "tooltip", description: "Helpful context, right where it is needed and nowhere else.", tags: ["hint", "hover", "help"] },
  { slug: "toast-notifications", name: "Toast notifications", category: "Overlays", kind: "toast", description: "Brief, reassuring feedback for actions across your product.", tags: ["alert", "feedback", "notification"] },
  { slug: "alert-banners", name: "Alert banners", category: "Overlays", kind: "alert", description: "High-visibility feedback that stays close to the action.", tags: ["status", "banner", "feedback"], added: true },
  { slug: "accordions", name: "Accordions", category: "Overlays", kind: "accordion", description: "Expandable content that keeps longer pages easy to scan.", tags: ["disclosure", "content", "details"], added: true },
  { slug: "command-menus", name: "Command menus", category: "Overlays", kind: "command-menu", description: "A keyboard-ready starting point for fast actions and navigation.", tags: ["search", "actions", "keyboard"], added: true },
  { slug: "hero-sections", name: "Hero sections", category: "Sections", kind: "hero", description: "A confident opening for products with something to say.", tags: ["landing page", "marketing", "headline"], featured: true },
  { slug: "pricing-tables", name: "Pricing tables", category: "Sections", kind: "pricing", description: "Make the right plan easy to understand and even easier to choose.", tags: ["plans", "saas", "billing"] },
  { slug: "testimonials", name: "Testimonials", category: "Sections", kind: "testimonial", description: "Put thoughtful customer stories front and center.", tags: ["quote", "social proof", "reviews"] },
  { slug: "feature-grids", name: "Feature grids", category: "Sections", kind: "features", description: "A balanced overview of what makes a product worth trying.", tags: ["benefits", "grid", "marketing"] },
  { slug: "footers", name: "Footers", category: "Sections", kind: "footer", description: "A considered final touch with the links people look for.", tags: ["links", "legal", "site map"] },
  { slug: "logo-clouds", name: "Logo clouds", category: "Sections", kind: "logos", description: "A restrained row of trusted names and familiar partners.", tags: ["brands", "social proof", "grid"], added: true },
  { slug: "faq-sections", name: "FAQ sections", category: "Sections", kind: "faq", description: "Answer common questions in a tidy, approachable layout.", tags: ["questions", "support", "content"], added: true },
  { slug: "newsletter-signups", name: "Newsletter signups", category: "Sections", kind: "newsletter", description: "A simple invitation to stay in touch and hear what’s next.", tags: ["email", "subscription", "marketing"], added: true },
  { slug: "statistics-cards", name: "Statistics cards", category: "Dashboard", kind: "stats", description: "Make the numbers that matter easy to scan at a glance.", tags: ["analytics", "metrics", "dashboard"], featured: true },
  { slug: "charts", name: "Charts", category: "Dashboard", kind: "chart", description: "An understated area chart for trends that tell a story.", tags: ["analytics", "graph", "data"] },
  { slug: "activity-feeds", name: "Activity feeds", category: "Dashboard", kind: "activity", description: "A useful timeline of the small things moving your team forward.", tags: ["timeline", "updates", "dashboard"] },
  { slug: "data-tables", name: "Data tables", category: "Dashboard", kind: "table", description: "Bring rows of real-world information into clear focus.", tags: ["rows", "columns", "dashboard"] },
  { slug: "progress-bars", name: "Progress bars", category: "Dashboard", kind: "progress", description: "Show momentum with clear, unobtrusive progress indicators.", tags: ["progress", "status", "metric"], added: true },
  { slug: "timelines", name: "Timelines", category: "Dashboard", kind: "timeline", description: "Present milestones and project history in readable sequence.", tags: ["history", "milestone", "timeline"], added: true },
  { slug: "kanban-boards", name: "Kanban boards", category: "Dashboard", kind: "kanban", description: "Keep work moving with a clear, flexible board of tasks.", tags: ["tasks", "workflow", "projects"], added: true },
  { slug: "notification-panels", name: "Notification panels", category: "Dashboard", kind: "notifications", description: "Bring recent updates together in one quiet, useful panel.", tags: ["inbox", "updates", "dashboard"], added: true },
  { slug: "empty-states", name: "Empty states", category: "Dashboard", kind: "empty-state", description: "Turn a blank space into a clear, encouraging next step.", tags: ["onboarding", "zero data", "guidance"], added: true },
  { slug: "animated-buttons", name: "Animated buttons", category: "Animations", kind: "animated-button", description: "Subtle motion that makes a familiar interaction feel delightful.", tags: ["motion", "hover", "button"] },
  { slug: "hover-effects", name: "Hover effects", category: "Animations", kind: "hover", description: "A little depth and response when a card catches the cursor.", tags: ["motion", "card", "interaction"] },
  { slug: "loading-animations", name: "Loading animations", category: "Animations", kind: "loading", description: "A calm, lightweight indicator while something is on its way.", tags: ["spinner", "progress", "motion"] },
  { slug: "gradient-effects", name: "Gradient effects", category: "Animations", kind: "gradient", description: "A soft, shifting color accent without the visual noise.", tags: ["color", "motion", "background"] },
  { slug: "background-animations", name: "Background animations", category: "Animations", kind: "background", description: "A slow-moving ambient glow for moments that need a little magic.", tags: ["ambient", "motion", "glow"] },
  { slug: "skeleton-loaders", name: "Skeleton loaders", category: "Animations", kind: "skeleton", description: "Preserve layout while content arrives without a jarring shift.", tags: ["loading", "placeholder", "motion"], added: true },
  { slug: "marquee-text", name: "Marquee text", category: "Animations", kind: "marquee", description: "A gentle moving text ribbon for a touch of ambient motion.", tags: ["motion", "ticker", "type"], added: true },
];

export const templates = [
  { slug: "studio-dashboard", category: "Dashboard", title: "Studio dashboard", description: "A calm home for your team's work, metrics, and recent activity.", tags: ["Analytics", "Workspace"], kind: "dashboard" },
  { slug: "northstar-saas", category: "SaaS landing page", title: "Northstar", description: "An editorial landing page for a product with a clear point of view.", tags: ["Marketing", "SaaS"], kind: "landing" },
  { slug: "quiet-signin", category: "Authentication", title: "Quiet sign in", description: "A focused, welcoming entry point for your next product.", tags: ["Auth", "Minimal"], kind: "auth" },
  { slug: "clear-pricing", category: "Pricing", title: "Clear pricing", description: "A transparent pricing page that helps customers choose with confidence.", tags: ["Plans", "Conversion"], kind: "pricing" },
  { slug: "atelier-portfolio", category: "Portfolio", title: "Atelier portfolio", description: "A tactile creative portfolio for showing selected work and thoughtful process.", tags: ["Creative", "Editorial"], kind: "portfolio" },
  { slug: "fieldstore-commerce", category: "E-commerce", title: "Fieldstore", description: "A refined storefront for products that deserve room to tell their story.", tags: ["Shop", "Retail"], kind: "commerce" },
  { slug: "the-sunday-edit", category: "Editorial", title: "The Sunday Edit", description: "An inviting journal for essays, field notes, and considered recommendations.", tags: ["Blog", "Magazine"], kind: "editorial" },
  { slug: "early-access", category: "Waitlist", title: "Early access", description: "A warm launch page that turns anticipation into an engaged early audience.", tags: ["Launch", "Signup"], kind: "waitlist" },
  { slug: "fieldnotes-summit", category: "Event", title: "Fieldnotes Summit", description: "A lively, editorial home for a gathering of curious people and good ideas.", tags: ["Conference", "Schedule"], kind: "event" },
  { slug: "olive-and-oak", category: "Restaurant", title: "Olive & Oak", description: "A welcoming restaurant site for seasonal menus and memorable evenings.", tags: ["Dining", "Reservations"], kind: "restaurant" },
  { slug: "learn-at-your-pace", category: "Online course", title: "Learn at your pace", description: "A clear course landing page that turns a big skill into a practical next step.", tags: ["Education", "Learning"], kind: "course" },
  { slug: "orbit-product", category: "Product launch", title: "Orbit", description: "A focused product introduction with a crisp story and clear feature highlights.", tags: ["Product", "Launch"], kind: "product" },
  { slug: "small-hours-app", category: "Mobile app", title: "Small Hours", description: "A calm launch page for an app that helps make room for better daily habits.", tags: ["Mobile", "Wellness"], kind: "mobile-app" },
  { slug: "good-ground-fund", category: "Nonprofit", title: "Good Ground Fund", description: "A hopeful giving page that turns community support into local action.", tags: ["Community", "Giving"], kind: "nonprofit" },
  { slug: "stillwater-homes", category: "Real estate", title: "Stillwater Homes", description: "A considered property showcase for finding a place to feel at home.", tags: ["Property", "Listings"], kind: "real-estate" },
  { slug: "still-wellness", category: "Wellness", title: "Still Wellness", description: "A welcoming studio site for mindful movement, classes, and new beginnings.", tags: ["Movement", "Studio"], kind: "wellness" },
];

const categoryNames: ComponentCategory[] = ["Basic", "Forms", "Navigation", "Overlays", "Sections", "Dashboard", "Animations"];

export const categories: { name: ComponentCategory; count: number }[] = categoryNames.map((name) => ({
  name,
  count: components.filter((component) => component.category === name).length,
}));
