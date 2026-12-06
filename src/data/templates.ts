import type { Template } from "../types/Template";

export const templates: Template[] = [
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
